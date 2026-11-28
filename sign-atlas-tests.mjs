import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {atlas, renderSignAtlas, matchingPhotos, renderDopplerCases} from './dist/sign-atlas.js';
import {clinicalCatalog, clinicalFor} from './dist/clinical-purpose.js';
import {verifiedPanels} from './dist/sign-photo-planes.js';
import {directionsFor} from './dist/view-directions.js';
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
const displayedFiles = new Set();
const stagesWithPanels = new Map();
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
  }
  for (const direction of new Set(['standard', ...directionsFor(view).map(option => option.id)])) {
    const selection = {...view, direction};
    const rendered = renderSignAtlas(selection);
    assert(!rendered.includes('비교 사진') && !rendered.includes('class="sign-comparison"'), view.id);
    const actual = [...rendered.matchAll(/<img src="([^"]+)"/g)].map(match => match[1]).sort();
    const expected = [];
    for (const record of current) {
      for (const photo of matchingPhotos(record, selection, clinical.key)) {
        assert.deepEqual(photo.stages, [view.trimester], photo.file);
        const renalEquivalent = ['kidneys','kidneysag','kidneycor'].includes(clinical.key) &&
          photo.views.includes(({axial:'kidneys',sagittal:'kidneysag',coronal:'kidneycor'})[direction]) &&
          (photo.directions || ['standard']).includes('standard');
        assert(renalEquivalent || (photo.views.includes(clinical.key) && (photo.directions || ['standard']).includes(direction)), photo.file);
        expected.push(photo.file);
        displayedFiles.add(photo.file);
        if (!stagesWithPanels.has(record)) stagesWithPanels.set(record, new Set());
        stagesWithPanels.get(record).add(view.trimester);
      }
    }
    assert.deepEqual(actual, expected.sort(), view.id + '/' + direction);
  }
  const other = records.filter(record => !current.includes(record));
  if (other.length) assert(html.includes('다른 분기에서 평가하는 소견 (' + other.length + ')'), view.id);
}
for (const record of atlas) {
  for (const original of record.photos || []) {
    for (const photo of verifiedPanels(record, original)) {
      assert(photo.views.length && photo.views.every(key => clinicalCatalog[key] || key.startsWith('doppler:')), photo.file);
      if (photo.crop) {
        assert(photo.size?.length === 2 && photo.size.every(n => n > 0), photo.file);
        const [x,y,w,h] = photo.crop;
        assert(x>=0 && y>=0 && w>0 && h>0 && x+w<1.00001 && y+h<1.00001, photo.file);
      }
    }
  }
}
const example = (type, trimester, options={}) => renderSignAtlas({...standards.find(v => v.type===type && v.trimester===trimester), ...options});
assert.match(example('cerebellum',2), /18주. Fig. 1A 오른쪽 후두와/);
assert(!example('cerebellum',2).includes('18주. Fig. 1A 왼쪽'));
assert(!example('ventricle',2,{direction:'sagittal'}).includes('inline-neuro-cpc-24w'));
assert(!example('nt',1).includes('inline-dv-reversed-12w'));
assert(renderDopplerCases('dv',1).includes('inline-dv-reversed-12w'));
assert(!renderDopplerCases('ua',1).includes('inline-dv-reversed-12w'));
assert(!renderDopplerCases('dv',3).includes('inline-dv-reversed-12w'));
assert(!example('lvot',2,{id:'lvot-ed'}).includes('inline-heart-as-lvot'));
assert(!example('threev',2).includes('inline-heart-paivs-3vt'));
assert(example('kidneys',3,{direction:'coronal'}).includes('verified-hydronephrosis-34w-coronal.webp'));
assert(!example('kidneys',3,{direction:'coronal'}).includes('verified-hydronephrosis-34w-axial.webp'));
assert(displayedFiles.size > 50, 'Previously verified same-plane cases should remain visible.');
for (const record of atlas.filter(r => r.photos?.some(p => p.file.includes('/inline-')))) {
  for (const trimester of record.stages) {
    const hasPlane = stagesWithPanels.get(record)?.has(trimester);
    const hasWaveform = ['ua','mca','dv'].some(key => matchingPhotos(record, {trimester}, 'doppler:' + key).length);
    if (!hasPlane && !hasWaveform) {
      const source = record.stageFigures?.[trimester];
      assert(source?.url && source.label, record.name + ' needs a source for trimester ' + trimester);
      assert((trimester === 2 && record.name.includes('Conducted premature atrial')) ||
        (trimester === 3 && record.name.includes('Intravesical ureterocele')), record.name);
    }
  }
}
const covered = new Set(atlas.flatMap(record => record.views));
assert.deepEqual([...covered].sort(), Object.keys(clinicalCatalog).sort());
const withFigures = atlas.filter(record => record.photos?.length || record.figure).length;
console.log(`${atlas.length} signs, ${covered.size} clinical topics, ${standards.length} trimester lessons + ${supplements.length} supplementary lessons, ${imageFiles.size} distinct embedded images; ${withFigures} signs with an image or figure link, ${atlas.filter(r=>r.rate).length} with a numeric frequency.`);
