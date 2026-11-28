import {clinicalFor} from './clinical-purpose.js?v=49';
import {verifiedPanels} from './sign-photo-planes.js?v=52';
import heart from './signs-heart.js?v=52';
import neuro from './signs-neuro.js?v=52';
import body from './signs-body.js?v=52';
import maternal from './signs-maternal.js?v=49';
import additionalHeart from './signs-heart-additions.js?v=52';
import additionalNeuro from './signs-neuro-additions.js?v=52';
import additionalBody from './signs-body-additions.js?v=52';
import additionalObstetric from './signs-obstetric-additions.js?v=52';

export const atlas = [...neuro, ...additionalNeuro, ...heart, ...additionalHeart, ...body, ...additionalBody, ...maternal, ...additionalObstetric];
const byView = new Map();
for (const record of atlas) {
  for (const view of record.views) {
    if (!byView.has(view)) byView.set(view, []);
    byView.get(view).push(record);
  }
}

const escape = text => String(text).replace(/[&<>"']/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const link = (url, label) =>
  `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ↗</a>`;

function photoMarkup(photo) {
  const image = `<img src="${escape(photo.file)}" loading="lazy" decoding="async" alt="${escape(photo.caption)}">`;
  let media;
  if (photo.crop) {
    const [x,y,w,h] = photo.crop;
    const [width,height] = photo.size;
    media = `<div class="sign-panel-crop" style="aspect-ratio:${width*w}/${height*h};--panel-width:${100/w}%;--panel-x:${-100*x}%;--panel-y:${-100*y}%">${image}</div>`;
  } else {
    media = `<a href="${escape(photo.file)}" target="_blank" rel="noopener" aria-label="${escape(photo.caption)} · 원본 크기로 열기">${image}</a>`;
  }
  return `<figure class="sign-photo">${media}
    <figcaption><strong>${photo.stages[0]}분기 증례</strong> ${escape(photo.caption)}
    <small>${escape(photo.credit)} · ${link(photo.url, photo.sourceLinkLabel || '원문 그림')}${photo.creditUrl ? ' · ' + link(photo.creditUrl, photo.creditLabel || '사진 제공처') : ''}${photo.licenseUrl ? ' · ' + link(photo.licenseUrl, '이용 조건') : ''}</small></figcaption></figure>`;
}

const renalPlanes = {axial:'kidneys', sagittal:'kidneysag', coronal:'kidneycor'};
function isSelectedPlane(photo, viewKey, direction) {
  const allowed = photo.directions || ['standard'];
  if (photo.views.includes(viewKey) && allowed.includes(direction)) return true;
  // The same kidney plane can be selected in the lesson list or in its direction selector.
  return Object.values(renalPlanes).includes(viewKey) && allowed.includes('standard') &&
    photo.views.includes(renalPlanes[direction]);
}

export function matchingPhotos(record, view, viewKey) {
  if (!record.stages.includes(view.trimester)) return [];
  return (record.photos || []).flatMap(photo => verifiedPanels(record, photo)).filter(photo =>
    photo.stages.length === 1 && photo.stages[0] === view.trimester &&
    isSelectedPlane(photo, viewKey, view.direction || 'standard') &&
    (!photo.lessonIds || photo.lessonIds.includes(view.id)));
}

export function renderDopplerCases(key, trimester) {
  const cases = atlas.flatMap(record => matchingPhotos(record, {trimester}, 'doppler:' + key)
    .map(photo => `<div><h5>${escape(record.name)}</h5>${photoMarkup(photo)}</div>`));
  return cases.length ? `<section class="sign-doppler-cases"><h4>이 파형에서 보는 비정상 소견</h4><div class="sign-photos">${cases.join('')}</div></section>` : '';
}

const waveformLabels = {dv:'정맥관',ua:'제대동맥',mca:'중대뇌동맥'};
function waveformButtons(record, trimester) {
  return Object.entries(waveformLabels)
    .filter(([key]) => matchingPhotos(record, {trimester}, 'doppler:' + key).length)
    .map(([key, label]) => `<button type="button" class="case-waveform-button" data-case-doppler="${key}">${label} 도플러에서 증례 보기</button>`).join('');
}

function card(record, view, id, viewKey) {
  const current = matchingPhotos(record, view, viewKey);
  const r = record.rate;
  const stageFigure = record.stageFigures?.[view.trimester];
  return `<article class="sign-card" id="${escape(id)}"><h4>${escape(record.name)}</h4>
    <dl><dt>영상에서 찾을 소견</dt><dd>${escape(record.sign)}</dd>
    <dt>추가 확인</dt><dd>${escape(record.next)}</dd></dl>
    ${r ? `<div class="sign-rate"><span>${escape(r.kind)}</span><strong>${escape(r.value)}</strong><p>${escape(r.population)}</p>${link(r.url, r.label)}</div>` : `<p class="sign-no-rate">${escape(record.rateNote || '비교 가능한 연구 분모를 확인하지 못했습니다.')}</p>`}
    ${current.length ? `<div class="sign-photos">${current.map(photoMarkup).join('')}</div>` : ''}
    ${waveformButtons(record, view.trimester)}
    <div class="sign-sources">${stageFigure ? `<div><b>${view.trimester}분기 원문 증례</b> · ${link(stageFigure.url, stageFigure.label)}</div>` : ''}${record.figure ? `<div><b>원문 증례 그림</b> · ${link(record.figure.url, record.figure.label)}</div>` : ''}${!current.length && !record.figure && record.photos?.length ? link(record.photos[0].url, '증례 출처') + ' · ' : ''}${link(record.source, record.sourceLabel)}</div>
  </article>`;
}

export function renderSignAtlas(view) {
  const clinical = clinicalFor(view);
  if (!clinical) return '';
  const records = byView.get(clinical.key) || [];
  const trimester = clinical.trimester;
  const current = records.filter(record => record.stages.includes(trimester));
  const other = records.filter(record => !record.stages.includes(trimester));
  const stageLimit = trimester === 1 && clinical.key === 'genitalia'
    ? '초기 외성기는 발달 중입니다. 생식결절의 각도나 크기만으로 요도하열 또는 음핵 비대를 판정하기 어려워, 아래에는 중·후기 정밀검사의 단서와 증례를 실었습니다.'
    : '이 분기에 직접 적용할 수 있는 자료가 제한적입니다. 아래에서 다른 분기의 연구 결과를 비교할 수 있습니다.';
  const prefix = `case-${view.clinicalModule ? 'module' : 'view'}-${trimester}-${clinical.key}`;
  const cardId = record => prefix + '-' + records.indexOf(record);
  const index = current.length >= 5 ? `<details class="sign-index"><summary>이 분기의 소견 목록 (${current.length})</summary><ul>${current.map(record => `<li><a href="#${escape(cardId(record))}">${escape(record.name)}</a></li>`).join('')}</ul></details>` : '';
  const caution = [clinical.cycleNote, clinical.directionNote].filter(Boolean).map(note => `<p>${escape(note)}</p>`).join('');
  return `<section class="sign-atlas" aria-label="비정상 소견과 실제 증례">
    <h3>비정상 소견과 실제 증례</h3>
    <p class="sign-intro">${trimester}분기 · ${escape(view.title || view.en || '')}. 수치마다 출생 유병률, 선별검사 관찰률, 확진군 내 비율 등 연구의 분모를 표시했습니다. 선택한 분기와 단면에서 소견을 확인할 수 있는 증례만 표시합니다.</p>
    ${caution}
    ${index}
    ${current.length ? `<div class="sign-list">${current.map(record => card(record, view, cardId(record), clinical.key)).join('')}</div>` : `<p class="clinical-phase sign-stage-limit">${escape(stageLimit)}</p>`}
    ${other.length ? `<details class="sign-other"><summary>다른 분기에서 평가하는 소견 (${other.length})</summary><div class="sign-list">${other.map(record => card(record, view, cardId(record), clinical.key)).join('')}</div></details>` : ''}
  </section>`;
}
