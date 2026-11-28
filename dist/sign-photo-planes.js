// A finding's teaching topics may include follow-up views. The lists below describe
// the actual published scan, independently of those topics. Omitted images stay in the bibliography.
const single = {
  'neuro-hpe.jpg':['head'],
  'neuro-micrognathia.jpg':['facialprofile','oral-ears'],
  'neuro-hygroma-axial.jpg':['neck-survey'],
  'extra-neuro-aqueduct.jpg':['brain-sagittal'],
  'extra-neuro-mega-cisterna.webp':['cerebellum'],
  'extra-neuro-nuchal-fold.jpg':['cerebellum','neck-survey'],
  'heart-yonehara2022-fig1.jpg':['aoarch'],
  'heart-poenaru2022-fig2.jpg':['vessels'],
  'extra-heart-iaa.jpg':['vessels'],
  'extra-heart-tricuspid-atresia.jpg':['heart'],
  'body-cdh-21w.jpg':['diaphragm','thorax'],
  'body-duplex-31w.jpg':['kidneys'],
  'body-ectopic-17w.jpg':['kidneys'],
  'body-pffd-23w.jpg':['femur'],
  'body-fibular-hemimelia-23w.jpg':['tibia'],
  'body-mesomelia-20w.jpg':['forearm'],
  'body-radial-ray.jpg':['forearm'],
  'body-polydactyly-first.jpg':['hand'],
  'body-clubfoot-22w.jpg':['foot','tibia'],
  'body-double-bubble.jpg':['bowel'],
  'body-cpam-21w.jpg':['thorax'],
  'body-neuroblastoma-37w.jpg':['target-abdomen'],
  'extra-body-volvulus-third.jpg':['bowel'],
  'extra-body-pseudocyst-32w.jpg':['bowel'],
  'extra-body-rib-fractures-22w.jpg':['thorax'],
  'PMC9689386-6.jpg':['placental-insertion'],
  'PMC6878040-1.jpg':['vasa-previa'],
  'PMC10904929-1.jpg':['cervix'],
  'PMC9221944-1.jpg':['fluid'],
  'PMC12345825-2.jpg':['cervix'],
  'PMC7380867-1.jpg':['placenta'],
  'PMC8183528-1.jpg':['placenta'],
  'extra-obstetric-pericardial.jpg':['heart','thorax'],
  'extra-obstetric-anemia-mca.jpg':['doppler:mca'],
  'extra-obstetric-uv-thrombus.jpg':['free-cord'],
  'extra-obstetric-macroglossia.jpg':['facialprofile','profile','oral-ears'],
  'extra-obstetric-chorionic-bump.jpg':['placenta'],
};

// Normalized panel boundaries refer to the unmodified source file (top left origin).
const panel = (views, caption, crop, options = {}) => ({views, caption, crop, ...options});
const panels = {
  'neuro-early-anomalies.webp':[
    panel(['profile'], '13주 2일. Fig. 2A 정중시상면에서 머리뼈 덮개가 보이지 않고 뇌 조직이 노출되어 있습니다.', [0,0,.248,.48], {finding:'무두개증–뇌노출증'}),
    panel(['nt'], '11–13주 6일 연구군. Fig. 2E 정중시상면에서 측정한 목덜미 투명대는 4.06 mm입니다.', [0,.515,.248,.48], {finding:'목덜미 투명대 증가'}),
  ],
  'neuro-lemon-banana.webp':[
    panel(['head'], '18주. Fig. 1A 왼쪽 축상면에서 전두골 윤곽이 안쪽으로 함몰됩니다.', [.014,.06,.285,.88], {finding:'레몬 징후'}),
    panel(['cerebellum'], '18주. Fig. 1A 오른쪽 후두와 축상면에서 화살촉이 앞으로 휘어진 소뇌를 가리킵니다.', [.303,.06,.272,.88], {finding:'바나나 징후'}),
    panel(['spine'], '18주. Fig. 1B 척추 종단면에서 곡선 화살표가 요천추부 척수수막류를 가리킵니다.', [.625,.04,.365,.91], {finding:'개방성 척추갈림증'}),
  ],
  'neuro-dwm.jpg':[
    panel(['cerebellum'],'22주. Fig. 1A 후두와 축상면에서 제4뇌실과 이어지는 낭성 공간과 소뇌 저형성이 보입니다.', [0,0,.485,1],{finding:'Dandy–Walker 기형'}),
    panel(['ventricle'],'22주. Fig. 1B 측뇌실 축상면에서 두 측뇌실이 넓어져 있습니다.', [.51,0,.49,1],{finding:'뇌실확장'}),
  ],
  'neuro-early-osb.jpg':[
    panel(['early-cerebellum'],'1분기. Fig. 6B의 후두와 축상면에서 중뇌가 뒤쪽 두개골에 가깝게 밀려 있습니다.',[.51,0,.48,.25],{finding:'초기 crash sign'}),
    panel(['spine'],'1분기. Fig. 6C 척추 종단면의 화살표가 척추 결손 부위를 가리킵니다.',[0,.275,1,.325],{finding:'개방성 척추갈림증'}),
  ],
  'neuro-low-conus.jpg':[
    panel(['conus','spinal-conus','spine'],'21주. Fig. 6B 척추 종단면에서 척수원뿔 끝이 L3 하단보다 아래에 있습니다.',[.379,0,.621,1],{stages:[2]}),
    panel(['conus','spinal-conus','spine'],'29주. Fig. 6A 척추 종단면에서 척수원뿔 끝이 요천추 경계 아래까지 내려와 있습니다.',[0,0,.364,1],{stages:[3]}),
  ],
  'neuro-cleft-lip.jpg':[
    panel(['face','oral-ears'],'원문 표기 26.4주. Fig. A 관상면의 화살표가 윗입술이 끊긴 부위를 가리킵니다.',[0,0,.485,.46]),
  ],
  'neuro-cleft-palate.jpg':[
    panel(['face'],'27주. Fig. A 시상면에서 윗입술의 틈을 확인합니다.',[0,0,.485,.475],{finding:'입술열',directions:['sagittal']}),
    panel(['oral-ears'],'27주. Fig. C 구개 관상면에서 약 0.9 cm의 경구개 결손이 보입니다.',[0,.526,.485,.46],{finding:'구개열'}),
  ],
  'neuro-mandibular-gap.jpg':[
    panel(['rnt','rnt-gap','early-face'],'12주. Fig. 2A 후비강 삼각형 관상면에서 정상 아래턱 틈을 확인할 수 없습니다.',[0,0,.295,1],{stages:[1],finding:'아래턱 틈 비가시성'}),
    panel(['facialprofile','oral-ears'],'12주. Fig. 2B 얼굴 시상면에서 아래턱이 작고 뒤로 물러나 있습니다.',[.31,0,.314,1],{stages:[1],finding:'소하악·후퇴하악'}),
    panel(['facialprofile','oral-ears'],'18주. Fig. 2C 얼굴 시상면에서 아래얼굴각(IFA)이 45°로 측정됩니다.',[.643,0,.35,1],{stages:[2],finding:'소하악·후퇴하악'}),
  ],
  'extra-neuro-absent-csp.jpg':[panel(['transfrontal','brain-coronal'],'26주 6일 관상면. 화살표가 중격이 없어 서로 연결되어 보이는 전두각을 가리킵니다.')],
  'extra-neuro-hemivertebra.jpg':[panel(['spine'],'19주 관상면의 화살표가 쐐기 모양 반척추를 가리킵니다.',undefined,{directions:['coronal']})],
  'extra-neuro-craniosynostosis.jpg':[panel(['facialprofile'],'2분기 증례. Fig. A 얼굴 시상면에서 앞으로 돌출된 이마를 봅니다. 개별 촬영 주수는 미보고입니다.',[0,0,.325,1])],
  'extra-neuro-cmv.jpg':[panel(['ventricle'],'35주. Fig. A 측뇌실 축상면에서 화살표가 뇌실 내 석회화를 가리킵니다.',[0,0,.476,1])],
  'heart-korniluk2026-fig2.webp':[
    panel(['heart'],'11–13주 6일 연구군. Fig. 2D 사강단면에서 중앙의 공통 방실 접합부가 보입니다.',[.758,0,.242,.493],{finding:'초기 방실중격 결손 의심'}),
    panel(['vessels'],'11–13주 6일 연구군. Fig. 2F 삼혈관·기관 단면에서 기관을 감싸는 U자 혈관 배열이 보입니다.',[.251,.517,.242,.48],{finding:'초기 기관 주위 U자 배열'}),
  ],
  'heart-herghelegiu2021-fig1.jpg':[
    panel(['heart'],'1분기. Fig. 1D 사강단면에서 작은 좌심실이 보입니다.',[.604,0,.187,1],{finding:'초기 좌심계 불균형'}),
    panel(['heart'],'1분기. Fig. 1E 사강단면에서 한쪽 심실로 들어가는 유입 신호만 보입니다.',[.806,0,.194,1],{finding:'초기 좌심실 유입 소실'}),
  ],
  'heart-herghelegiu2021-fig2.jpg':[panel(['vessels'],'1분기. Fig. 2D 삼혈관·기관 단면에서 굽은 단일 우세 혈관이 보입니다.',[.605,0,.186,1])],
  'heart-herghelegiu2021-fig3.jpg':[panel(['vessels'],'1분기. Fig. 3B 삼혈관·기관 단면의 곧은 우세 동맥입니다.',[.518,0,.482,1])],
  'heart-pmc6207888-fig2.jpg':[panel(['heart'],'27주 2일. Fig. 2a 사강단면에서 공통 방실 접합부와 중격 결손을 봅니다.',[0,0,.48,.46])],
  'heart-pmc8189142-f0002.jpg':[
    panel(['rvot'],'33주. Fig. 2A 우심실 유출로 단면의 화살표가 좁아진 동맥관을 가리킵니다.',[0,0,.337,1]),
    panel(['ductarch'],'33주. Fig. 2B 동맥관궁 단면의 화살표가 좁아진 동맥관을 가리킵니다.',[.352,0,.318,1]),
    panel(['threev'],'33주. Fig. 2C 삼혈관 단면의 화살표가 좁아진 동맥관을 가리킵니다.',[.681,0,.315,1]),
  ],
  'heart-pmc8189142-f0001.jpg':[panel(['heart'],'33주. Fig. 1A 사강단면에서 우심실의 비대와 확장을 관찰합니다.',[0,0,1,.525])],
  'extra-heart-ebstein.jpg':[panel(['heart'],'28주 6일. Fig. 1A 사강단면에서 커진 우심방을 확인합니다.',[0,0,.495,.456])],
  'body-gastroschisis-21w.jpg':[panel(['cord'],'21주. Fig. d에서 제대가 복벽 결손과 떨어진 곳으로 들어갑니다.',[.514,.518,.474,.473])],
  'body-hypospadias-24w.jpg':[panel(['genitalia'],'24주. Fig. 4a에서 작은 음경이 두 음낭 사이로 굽은 tulip sign이 보입니다.',[0,0,.532,1])],
  'body-clitoromegaly-25w.jpg':[
    panel(['genitalia'],'25주. Fig. b 외부 생식기 횡단면에서 화살표가 비대해진 음핵을 가리킵니다.',[.58,0,.418,1]),
    panel(['genitalia'],'25주. Fig. a 외부 생식기 시상면에서 화살표가 비대해진 음핵을 가리킵니다.',[0,0,.559,1],{directions:['sagittal']}),
  ],
  'body-syndactyly-first.jpg':[panel(['hand'],'13주 4일. 오른쪽 2D 손 단면에서 서로 분리되지 않은 손가락을 확인합니다.',[.514,0,.486,1])],
  'extra-body-distal-bowel-28w.jpg':[panel(['bowel'],'28주 5일. Fig. A의 2D 복부 단면에서 액체로 찬 확장 소장이 보입니다.',[0,0,.32,1])],
  'extra-body-chaos-17w.jpg':[panel(['thorax'],'17주. Fig. a 흉부 횡단면에서 커지고 밝은 양쪽 폐 사이로 심장이 압박되어 있습니다.',[0,0,.48,.48])],
  'PMC9689386-18.jpg':[panel(['placental-insertion'],'12주. Fig. 18A에서 막을 따라 태반으로 주행하는 제대혈관을 봅니다.',[0,0,.458,1])],
  'PMC9689386-24.jpg':[panel(['placental-insertion'],'17주경. Fig. 24A에서 제대혈관이 태반에 닿기 전에 갈라집니다.',[0,.045,.462,.9])],
  'PMC9689386-7.jpg':[panel(['placenta'],'21주. Fig. 7A 색도플러에서 주 태반과 부속엽 사이를 지나는 혈관을 봅니다.',[0,0,.438,1])],
  'PMC9689386-17.jpg':[panel(['vasa-previa'],'24주. Fig. 17 경질 색도플러에서 자궁경부 내구 주변을 지나는 태아 혈관을 확인합니다.',[0,.492,.445,.505])],
  'PMC9689386-8.jpg':[panel(['placenta'],'20주. Fig. 8A에서 태반 변연에 솟아 있는 선형 띠가 보입니다.',[0,0,.491,1])],
  'PMC9689386-11.jpg':[panel(['placenta'],'15주. Fig. 11B에서 태반 실질의 여러 낭성 공간이 보입니다.',[.493,.06,.505,.431])],
  'PMC9689386-13.jpg':[panel(['placenta'],'2분기. Fig. 13A 태아측 태반 종괴 내부의 혈류를 확인합니다.',[.009,.014,.335,.939])],
  'PMC9689386-1.jpg':[
    panel(['placenta','pas'],'24주 종단면. Fig. 1 왼쪽의 화살표가 불규칙한 태반 열공을 가리킵니다.',[0,0,.565,1],{finding:'불규칙한 태반 열공'}),
    panel(['placenta','pas'],'24주 종단면. Fig. 1 오른쪽 색도플러에서 태반의 국소 팽윤이 보입니다.',[.603,0,.397,1],{finding:'태반의 국소 팽윤'}),
  ],
  'PMC9689386-31.jpg':[
    panel(['free-cord'],'22주. Fig. 31B 제대 횡단면에서 두 혈관만 보입니다.',[.511,.07,.485,.407]),
    panel(['pelvis'],'22주. Fig. 31C 방광 옆으로 주행하는 제대동맥이 한쪽에만 보입니다.',[0,.526,.49,.454]),
  ],
  'PMC9689386-29.jpg':[panel(['cord'],'12주. Fig. 29B에서 태아 복벽에 삽입되는 제대의 낭종과 벌어진 인접 혈관을 봅니다.',[.502,0,.496,.92])],
};

const sizes = {
  'neuro-early-anomalies.webp':[1600, 594],
  'neuro-lemon-banana.webp':[1600, 667],
  'neuro-dwm.jpg':[750, 312],
  'neuro-early-osb.jpg':[276, 403],
  'neuro-low-conus.jpg':[671, 227],
  'neuro-cleft-lip.jpg':[710, 641],
  'neuro-cleft-palate.jpg':[794, 535],
  'neuro-mandibular-gap.jpg':[799, 331],
  'extra-neuro-absent-csp.jpg':[709, 406],
  'extra-neuro-hemivertebra.jpg':[664, 495],
  'extra-neuro-craniosynostosis.jpg':[798, 188],
  'extra-neuro-cmv.jpg':[733, 356],
  'heart-korniluk2026-fig2.webp':[1600, 594],
  'heart-herghelegiu2021-fig1.jpg':[765, 165],
  'heart-herghelegiu2021-fig2.jpg':[762, 164],
  'heart-herghelegiu2021-fig3.jpg':[682, 350],
  'heart-pmc6207888-fig2.jpg':[759, 831],
  'heart-pmc8189142-f0002.jpg':[780, 285],
  'heart-pmc8189142-f0001.jpg':[750, 943],
  'extra-heart-ebstein.jpg':[715, 1074],
  'body-gastroschisis-21w.jpg':[587, 587],
  'body-hypospadias-24w.jpg':[750, 379],
  'body-clitoromegaly-25w.jpg':[750, 479],
  'body-syndactyly-first.jpg':[750, 257],
  'extra-body-distal-bowel-28w.jpg':[790, 214],
  'extra-body-chaos-17w.jpg':[696, 544],
  'PMC9689386-18.jpg':[722, 351],
  'PMC9689386-24.jpg':[721, 388],
  'PMC9689386-7.jpg':[739, 281],
  'PMC9689386-17.jpg':[727, 414],
  'PMC9689386-8.jpg':[751, 450],
  'PMC9689386-11.jpg':[728, 453],
  'PMC9689386-13.jpg':[732, 323],
  'PMC9689386-1.jpg':[733, 388],
  'PMC9689386-31.jpg':[750, 557],
  'PMC9689386-29.jpg':[733, 286],
};

export function verifiedPanels(record, photo) {
  const file = photo.file.split('/').pop();
  if (panels[file]) {
    const finding = record.name.split(' · ')[0];
    return panels[file].filter(p => !p.finding || p.finding === finding).map(p => ({
      ...photo, ...p, size:sizes[file],
      credit:p.crop ? photo.credit.replace(/ · 원본 전체 패널(?:, 변경 없음)?/g, '') + ' · 해당 패널 확대' : photo.credit,
    }));
  }
  if (photo.views) return [photo];
  return single[file] ? [{...photo, views:single[file]}] : [];
}
