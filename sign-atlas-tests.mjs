import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {atlas, renderSignAtlas} from './dist/sign-atlas.js';
import {clinicalCatalog, clinicalFor} from './dist/clinical-purpose.js';
import {phases} from './dist/data.js';
import {supplementModules} from './dist/supplement-catalog.js';

const imageFiles = new Set();
const validStages = stages => Array.isArray(stages) && stages.every(t => [1,2,3].includes(t));
const https = url => assert.equal(new URL(url).protocol, 'https:', url);
const names = new Set();
for (const record of atlas) {
  assert(record.name && record.sign && record.next && record.sourceLabel, record.name);
  assert(!names.has(record.name), 'Duplicate sign: ' + record.name);
  names.add(record.name);
  assert(record.rate || record.rateNote, 'Missing frequency context: ' + record.name);
  assert(record.photos?.length || record.figure, 'Missing case evidence: ' + record.name);
  assert(record.views.length && record.views.every(key => clinicalCatalog[key]), record.name);
  assert(validStages(record.stages) && record.stages.length, record.name);
  https(record.source);
  if (record.rate) {
    const {kind, value, population, label, url} = record.rate;
    assert(kind && value && population && label, record.name);
    https(url);
  }
  if (record.figure) {
    assert(record.figure.label, record.name);
    https(record.figure.url);
  }
  for (const photo of record.photos || []) {
    assert(photo.credit && photo.caption && validStages(photo.stages), record.name);
    https(photo.url);
    https(photo.licenseUrl);
    assert.match(photo.file, /^(?:cases|ultrasound)\/[\w.-]+\.(?:jpg|jpeg|png|webp)$/i);
    if (!imageFiles.has(photo.file)) {
      const image = await readFile('dist/' + photo.file);
      assert(image.length > 1000, photo.file);
      imageFiles.add(photo.file);
    }
  }
}
for (const file of await readdir('dist/cases')) assert(imageFiles.has('cases/' + file), 'Unused case image: ' + file);

const standards = phases.flatMap(p => p.lessons);
const supplements = supplementModules.flatMap(module => module.trimesters.map(trimester => ({...module, trimester, clinicalModule:true})));
const inlineCasesSeen = new Set();
for (const view of [...standards, ...supplements]) {
  const clinical = clinicalFor(view);
  const records = atlas.filter(record => record.views.includes(clinical.key));
  assert(records.length, clinical.key);
  const html = renderSignAtlas(view);
  assert.equal(html.match(/class="sign-card"/g)?.length, records.length, view.id);
  assert(!html.includes('undefined'), view.id);
  const current = records.filter(record => record.stages.includes(view.trimester));
  assert.equal(html.includes('sign-stage-limit'), current.length === 0, view.id);
  const primaryCards = html.split('<details class="sign-other">')[0];
  for (const record of current) {
    assert(primaryCards.includes(record.name.replaceAll('&', '&amp;')), 'Missing active sign: ' + record.name);
    if (!record.showCaseAcrossStages) continue;
    const card = primaryCards.split('<article class="sign-card"').slice(1)
      .find(section => section.includes('<h4>' + record.name + '</h4>')).split('</article>')[0];
    const visible = card.split('<details')[0];
    const eligible = record.photos.filter(photo => !photo.views || photo.views.includes(clinical.key));
    const sameStage = eligible.find(photo => photo.stages.includes(view.trimester));
    const example = sameStage || eligible[0];
    for (const photo of record.photos.filter(photo => !eligible.includes(photo))) assert(!card.includes(photo.file), record.name);
    assert(visible.includes('src="' + example.file + '"'), 'Case photo hidden: ' + record.name);
    assert.equal(visible.includes('비교 사진 · '), !sameStage, record.name);
    assert.equal(card.split('src="' + example.file + '"').length, 2, record.name);
    inlineCasesSeen.add(record.name);
  }
  const other = records.filter(record => !current.includes(record));
  if (other.length) assert(html.includes('다른 분기에서 평가하는 소견 (' + other.length + ')'), view.id);
}
assert.equal(inlineCasesSeen.size, 14, 'Expected an inline ultrasound for each of the fourteen formerly link-only findings');
const covered = new Set(atlas.flatMap(record => record.views));
assert.deepEqual([...covered].sort(), Object.keys(clinicalCatalog).sort());
const withFigures = atlas.filter(record => record.photos?.length || record.figure).length;
console.log(`${atlas.length} signs, ${covered.size} clinical topics, ${standards.length} trimester lessons + ${supplements.length} supplementary lessons, ${imageFiles.size} distinct embedded images; ${withFigures} signs with an image or figure link, ${atlas.filter(r=>r.rate).length} with a numeric frequency.`);
