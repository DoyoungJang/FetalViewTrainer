import {clinicalFor} from './clinical-purpose.js?v=49';
import heart from './signs-heart.js?v=49';
import neuro from './signs-neuro.js?v=49';
import body from './signs-body.js?v=49';
import maternal from './signs-maternal.js?v=49';
import additionalHeart from './signs-heart-additions.js?v=51';
import additionalNeuro from './signs-neuro-additions.js?v=51';
import additionalBody from './signs-body-additions.js?v=51';
import additionalObstetric from './signs-obstetric-additions.js?v=51';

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

function photoMarkup(photo, comparison = false) {
  const age = photo.stages.length ? photo.stages.join('·') + '분기 증례' : '그림별 촬영 주수 미보고';
  return `<figure class="sign-photo"><a href="${escape(photo.file)}" target="_blank" rel="noopener" aria-label="${escape(photo.caption)} · 원본 크기로 열기"><img src="${escape(photo.file)}" loading="lazy" decoding="async" alt="${escape(photo.caption)}"></a>
    <figcaption><strong>${comparison ? '비교 사진 · ' : ''}${escape(age)}</strong> ${escape(photo.caption)}
    <small>${escape(photo.credit)} · ${link(photo.url, '원문 그림')}${photo.licenseUrl ? ' · ' + link(photo.licenseUrl, '이용 조건') : ''}</small></figcaption></figure>`;
}

function card(record, trimester, id, viewKey) {
  const photos = (record.photos || []).filter(photo => !photo.views || photo.views.includes(viewKey));
  const current = photos.filter(photo => photo.stages.includes(trimester));
  const fallback = !current.length && record.stages.includes(trimester) && record.showCaseAcrossStages
    ? photos[0] : null;
  const comparison = photos.filter(photo => photo !== fallback && !photo.stages.includes(trimester));
  const r = record.rate;
  return `<article class="sign-card" id="${escape(id)}"><h4>${escape(record.name)}</h4>
    <dl><dt>영상에서 찾을 소견</dt><dd>${escape(record.sign)}</dd>
    <dt>추가 확인</dt><dd>${escape(record.next)}</dd></dl>
    ${r ? `<div class="sign-rate"><span>${escape(r.kind)}</span><strong>${escape(r.value)}</strong><p>${escape(r.population)}</p>${link(r.url, r.label)}</div>` : `<p class="sign-no-rate">${escape(record.rateNote || '비교 가능한 연구 분모를 확인하지 못했습니다.')}</p>`}
    <div class="sign-photos">${fallback ? photoMarkup(fallback, true) : current.map(photo => photoMarkup(photo)).join('')}</div>
    ${comparison.length ? `<details class="sign-comparison"><summary>비교 증례 · 다른 분기 또는 주수 미보고 (${comparison.length})</summary><div class="sign-photos">${comparison.map(photo => photoMarkup(photo)).join('')}</div></details>` : ''}
    <div class="sign-sources">${record.figure ? `<div><b>원문 증례 그림</b> · ${link(record.figure.url, record.figure.label)}</div>` : ''}${link(record.source, record.sourceLabel)}</div>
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
    <p class="sign-intro">${trimester}분기 · ${escape(view.title || view.en || '')}. 수치마다 출생 유병률, 선별검사 관찰률, 확진군 내 비율 등 연구의 분모를 표시했습니다. 사진 아래에서 실제 촬영 단면과 주수를 확인할 수 있습니다.</p>
    ${caution}
    ${index}
    ${current.length ? `<div class="sign-list">${current.map(record => card(record, trimester, cardId(record), clinical.key)).join('')}</div>` : `<p class="clinical-phase sign-stage-limit">${escape(stageLimit)}</p>`}
    ${other.length ? `<details class="sign-other"><summary>다른 분기에서 평가하는 소견 (${other.length})</summary><div class="sign-list">${other.map(record => card(record, trimester, cardId(record), clinical.key)).join('')}</div></details>` : ''}
  </section>`;
}
