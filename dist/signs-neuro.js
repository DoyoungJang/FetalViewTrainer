// Evidence-backed teaching cues. A cue is not a diagnosis or an individual risk estimate.
// Original figure panels are reproduced unchanged; stage labels describe the pictured case.
const pmc = id => `https://pmc.ncbi.nlm.nih.gov/articles/${id}/`;
const by = 'https://creativecommons.org/licenses/by/4.0/';
const nc = 'https://creativecommons.org/licenses/by-nc/3.0/';
const nd = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';
const cdc2026 = 'https://www.cdc.gov/birth-defects/media/pdfs/2026/04/Data-Brief-Birth-Defects-National-Estimates-2018-2022.pdf#page=13';
const cdcPopulation = '미국 11개 등록사업, 2018–2022년; 생존 출생 4,231,701명 분모에 모든 임신결과의 사례를 포함.';
const earlyOSB = {
  file:'cases/neuro-early-osb.jpg',
  caption:'1분기 개방성 척추갈림증, 증례 3. B: 축상면 crash sign(화살표). C: 종단면 척추 결손. D: 같은 결손의 3D 영상. A는 커진 맥락얼기와 제3뇌실 비가시성. 정확한 주수는 그림 설명에 없음.',
  credit:'Ungureanu et al. 2023, Figure 6 · CC BY-NC-SA 4.0 · 원본 전체 패널',
  url:pmc('PMC10832886')+'#F6',licenseUrl:'https://creativecommons.org/licenses/by-nc-sa/4.0/',stages:[1]
};
const earlyAnomalies = {
  file:'cases/neuro-early-anomalies.webp',
  caption:'11+0–13+6주 연구의 Figure 2. A: 두개골 덮개가 없는 무두개증–뇌노출증(영상 표기 13+2주). E: NT 4.06 mm. B·C·D·F·G·H는 별개의 다른 기형 증례.',
  credit:'Korniluk et al. 2026, Figure 2 · CC BY 4.0 · 원본 전체 패널',
  url:pmc('PMC13565941')+'#jcm-15-06560-f002',licenseUrl:by,stages:[1]
};
const lemonBanana = {
  file:'cases/neuro-lemon-banana.webp',
  caption:'18주. A 왼쪽 축상면: 전두골 함몰 lemon sign(화살표). A 오른쪽 후두와: 휘어진 소뇌 banana sign(화살촉). B 척추 종단면: 요천추 척수수막류(곡선 화살표).',
  credit:'Khadka et al. 2026, Figure 1 · CC BY 4.0 · 원본 전체 패널',
  url:pmc('PMC13722087')+'#FIG1',licenseUrl:by,stages:[2]
};
const acc = {
  file:'cases/neuro-acc.webp',
  caption:'완전 뇌량무형성. a(왼쪽) 정중시상면: 뇌량이 보이지 않음. b(오른쪽) 축상면: 후두각이 두드러지게 넓어진 colpocephaly. 개별 영상의 주수는 원문 그림 설명에 없음.',
  credit:'Alpay et al. 2026, Figure 2 · CC BY-NC-ND 4.0 · 원본 전체 패널, 변경 없음',
  url:pmc('PMC13536589')+'#Fig2',licenseUrl:nd,stages:[]
};
const dwm = {
  file:'cases/neuro-dwm.jpg',
  caption:'22주 Goldston 증후군 의심 증례. A 축상면: 제4뇌실과 통하는 큰 후두와 낭성 공간(빨간 화살표), 소뇌형성저하·충부 무형성. B 축상면: 양측 뇌실확장(초록 화살표); 대뇌낫은 유지(파란 화살표).',
  credit:'Gupta et al. 2024, Figure 1 · CC BY 4.0 · 원본 전체 패널',
  url:pmc('PMC11583831')+'#FIG1',licenseUrl:by,stages:[2]
};
const hpe = {
  file:'cases/neuro-hpe.jpg',
  caption:'16주 무엽성 전전뇌증 축상면. 하나의 큰 뇌실(별), 융합된 시상(노란 화살표), 얇게 남은 대뇌 조직(빨간 화살표).',
  credit:'Mohamed et al. 2024, Figure 1 · CC BY 4.0',
  url:pmc('PMC11531783')+'#FIG1',licenseUrl:by,stages:[2]
};
const earlyHPE = {
  file:'cases/neuro-early-hpe.webp',
  caption:'12주에 진단된 무엽성 전전뇌증 증례의 시상면. 화살표는 단일 뇌실. 원본 화면의 계산 주수는 11+2주이므로 이 그림을 정확히 12주 촬영으로 단정하지 않음.',
  credit:'Qazi et al. 2026, Figure 1 · CC BY-NC-ND 4.0 · 원본 그대로',
  url:pmc('PMC13523262')+'#Fig1',licenseUrl:nd,stages:[1]
};
const cleftLip = {
  file:'cases/neuro-cleft-lip.jpg',
  caption:'원문 표기 26.4주. A 관상면: 윗입술의 틈(화살표). B 축상면: 치조궁 결손. C·D는 구개 평가 영상이며 이 증례의 구개열을 확진한 패널이 아님.',
  credit:'Lee et al. 2017, Figure 2 · CC BY-NC 3.0 · 원본 전체 패널',
  url:pmc('PMC5207358')+'#f2-usg-16025',licenseUrl:nc,stages:[2]
};
const cleftPalate = {
  file:'cases/neuro-cleft-palate.jpg',
  caption:'27주 구순구개열. A 시상면: 윗입술 틈. B 축상면: 치조궁 단절. C 관상면: 약 0.9 cm 경구개 결손. D: 결손을 지나는 색도플러 신호.',
  credit:'Lee et al. 2017, Figure 1 · CC BY-NC 3.0 · 원본 전체 패널',
  url:pmc('PMC5207358')+'#f1-usg-16025',licenseUrl:nc,stages:[2]
};
const mandibularGap = {
  file:'cases/neuro-mandibular-gap.jpg',
  caption:'A: 12주 RNT 관상면에서 정상 mandibular gap이 보이지 않음(화살표). B: 같은 태아의 작고 후퇴한 턱. C: 같은 태아 18주 추적에서 IFA 45°.',
  credit:'Lamanna et al. 2023, Figure 2 · CC BY 4.0 · 원본 전체 패널',
  url:pmc('PMC10455370')+'#jcm-12-05365-f002',licenseUrl:by,stages:[1,2]
};
const micrognathia = {
  file:'cases/neuro-micrognathia.jpg',
  caption:'26주 얼굴 정중시상면. 뒤로 물러난 턱과 inferior facial angle(IFA) 46.2°. 이 단일 증례의 각도를 모든 주수의 독립 확진 기준으로 사용하지 않음.',
  credit:'Lu et al. 2020, Figure 1 · CC BY 4.0',
  url:pmc('PMC7004690')+'#F1',licenseUrl:by,stages:[2]
};
const cataracts = {
  file:'cases/neuro-cataracts.jpg',
  caption:'양측 선천백내장 안와 영상. a: 24+5주, b: 32주에서 고에코 수정체(화살표). c는 정상 24주 비교 영상이며 이상 증례가 아님.',
  credit:'Rouxel et al. 2022, Figure 1 · CC BY-NC-ND 4.0 · 원본 전체 패널, 변경 없음',
  url:pmc('PMC9768307')+'#fig1',licenseUrl:nd,stages:[2,3]
};
const microtia = {
  file:'cases/neuro-microtia.jpg',
  caption:'양측 소이증의 귀 부위 시상면. 화살표가 작고 비정상적인 귓바퀴를 가리킴. 개별 증례 주수는 그림 설명에 없음.',
  credit:'Wei et al. 2014, Figure 1 · CC BY 3.0',
  url:pmc('PMC4094846')+'#fig1',licenseUrl:'https://creativecommons.org/licenses/by/3.0/',stages:[]
};
const hygroma = {
  file:'cases/neuro-hygroma-axial.jpg',
  caption:'16+5주 경부 횡단면. 두개골 바깥쪽 뒤목의 낭성 공간과 내부 격막이 보이는 낭성 수종. 1분기 NT 계측 영상은 아님.',
  credit:'Kohli et al. 2024, Figure 2 · CC BY 4.0',
  url:pmc('PMC11008316')+'#FIG2',licenseUrl:by,stages:[2]
};
const blakePouch = {
  file:'cases/neuro-blake-pouch.jpg',
  caption:'Blake 주머니 낭종. A 축상면: 제4뇌실 뒤쪽으로 이어지는 열쇠구멍 모양 공간. B 3D 재구성 시상면: 형태가 유지된 충부의 약한 상방 회전. 개별 영상 주수는 그림 설명에 없음.',
  credit:'Guo et al. 2024, Figure 1 · CC BY-NC-ND 4.0 · 원본 전체 패널, 변경 없음',
  url:pmc('PMC11660839')+'#Fig1',licenseUrl:nd,stages:[]
};
const lowConus = {
  file:'cases/neuro-low-conus.jpg',
  caption:'척추 종단면. A: 29주, 척수원뿔이 요천추 경계 아래까지 내려옴. B: 21주, L3 하단보다 아래에 위치. 이 두 영상에서는 지방성 종말끈이 동반되지 않음.',
  credit:'Upasani et al. 2016, Figure 6 · CC BY-NC 4.0 · 원본 전체 패널',
  url:pmc('PMC4945507')+'#F6',licenseUrl:'https://creativecommons.org/licenses/by-nc/4.0/',stages:[2,3]
};
const anophthalmia = {
  file:'cases/neuro-anophthalmia.jpg',
  caption:'20+4주 Fraser 증후군 의심 증례. 위쪽 화살표: 왼쪽 안구가 관찰되지 않는 부위. 아래쪽 화살표: 동반된 심한 뇌실확장. 양측 안와를 나란히 비교하는 표준면은 아님.',
  credit:'Rana 2025, Figure 1 · CC BY 4.0',
  url:pmc('PMC12701852')+'#FIG1',licenseUrl:by,stages:[2]
};

export default [
  {
    views:['head','early-head','earlybrain','profile'],
    name:'무두개증–뇌노출증 · Acrania–exencephaly',
    rate:{"kind": "1분기 선별 코호트 내 무두개증 빈도", "value": "48 / 100,997", "population": "11–13주 단태임신 정규 초음파에서 비염색체성 구조 이상을 조사한 연구의 무두개증 건수입니다.", "url": "https://fetalmedicine.org/var/pdf/publications/1151.pdf", "label": "Syngelaki et al. · Table 1"},
    sign:'11–14주에 밝은 두개골 덮개가 연속적으로 보이지 않고, 그 위로 불규칙한 뇌 조직이 노출됩니다.',
    next:'골화 시기·장비 설정을 확인하고 다른 단면에서 두개골 결손을 재확인합니다. CRL만 정상이라고 두개골 기형을 배제하지 않습니다.',
    stages:[1],source:'https://doi.org/10.1002/uog.26106',sourceLabel:'ISUOG 2023 · 11–14주 검사 / Head',
    photos:[earlyAnomalies]
  },
  {
    views:['earlybrain','early-head'],name:'초기 전전뇌증 의심 · Early holoprosencephaly',
    rate:{"kind": "1분기 선별 코호트 내 무엽형 빈도", "value": "10 / 100,997", "population": "비염색체성 이상을 조사한 단태임신 코호트의 무엽성 전전뇌증. 다른 아형이나 염색체 이상 동반 건까지 합한 빈도는 아닙니다.", "url": "https://fetalmedicine.org/var/pdf/publications/1151.pdf", "label": "Syngelaki et al. · Table 1"},
    sign:'대뇌의 좌우 분리와 정중선이 불완전하고, 정상적인 양측 맥락얼기의 나비 모양 대신 하나의 큰 뇌실 공간이 보입니다.',
    next:'축상·관상면에서 대뇌낫과 시상 분리를 확인합니다. 1분기 CSP 비가시성만으로 전전뇌증이나 뇌량무형성을 판단하지 않습니다.',
    stages:[1],source:'https://www.isuog.org/education/visuog/obstetrics/brain/abnormal-csp/holoprosencephaly.html',sourceLabel:'ISUOG VISUOG · Holoprosencephaly / Diagnosis',
    photos:[earlyHPE,hpe]
  },
  {
    views:['head','transfrontal','coronal-thalamic','brain-coronal'],name:'전전뇌증 · Holoprosencephaly',
    sign:'심한 형태에서는 대뇌낫·반구간열이 없고 시상이 붙어 있으며 단일 뇌실이 보입니다. 경한 형태는 앞쪽 대뇌의 분리만 불완전할 수 있습니다.',
    next:'정중선과 얼굴을 여러 단면에서 확인하고 전문 신경초음파로 유형과 동반 이상을 구분합니다.',
    stages:[2,3],source:'https://www.isuog.org/education/visuog/obstetrics/brain/abnormal-csp/holoprosencephaly.html',sourceLabel:'ISUOG VISUOG · Holoprosencephaly / Diagnosis',
    rate:{kind:'출생 유병률',value:'출생 10,000명당 0.49예',population:'영국 북부 1985–1998년 등록 출생 531,686명; 생존 출생과 24주 초과 사산을 포함한 HPE 출생 유병률. 임신중절 포함 총 유병률과 구별.',url:'https://pubmed.ncbi.nlm.nih.gov/11349198/',label:'Bullen et al. 2001 · 인구 기반 등록연구'},
    photos:[hpe,earlyHPE]
  },
  {
    views:['head'],name:'레몬 징후 · Lemon sign',
    sign:'머리 축상면에서 양측 전두골이 안쪽으로 오목하게 들어갑니다.',
    next:'개방성 척추갈림증의 간접 단서입니다. 척추 결손과 후두와를 직접 확인하며, 주수가 진행되어 이 징후가 사라져도 척추갈림증을 배제하지 않습니다.',
    stages:[2,3],source:'https://pubmed.ncbi.nlm.nih.gov/2178424/',sourceLabel:'Van den Hof et al. 1990 · Lemon/banana 원문 연구',
    rate:{kind:'질환군 내 표지자 관찰률',value:'≤24주 98%; >24주 13%',population:'런던 단일기관 신경관결손 고위험 의뢰 1,561임신 중 개방성 척추갈림증 130태아; 각 주수 하위군의 비율.',url:'https://pubmed.ncbi.nlm.nih.gov/2178424/',label:'Van den Hof et al. 1990'},
    photos:[lemonBanana]
  },
  {
    views:['head'],name:'머리 크기 이상 의심 · Abnormal head size',rate:{"kind": "소두증의 등록 유병률", "value": "출생 10,000건당 1.53건", "population": "유럽 15개국 24개 EUROCAT 등록사업의 소두증 추정치입니다. 기관별 정의가 달랐으며, 산전 HC 편차 전체나 대두증의 빈도는 포함하지 않습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/27623840/", "label": "EUROCAT 소두증 연구"},
    sign:'정확한 TTP에서 측정한 HC가 해당 주수의 기준 곡선에서 작거나 크고, 추적 계측에서도 불균형이 지속됩니다.',
    next:'주수·계측면·머리 모양을 먼저 확인합니다. BPD 하나 또는 단일 HC만으로 소두증·대두증을 확진하지 않습니다.',
    stages:[2,3],source:'https://doi.org/10.1002/uog.22145',sourceLabel:'ISUOG CNS Part 1 · Biometry and head shape',
    figure:{url:pmc('PMC10008251')+'figure/F3/',label:'Gouveia et al. 2023, Figure 3 · 23+6주 머리 계측: 추적에서 작아진 HC; 단일 영상만으로 원인 확진 불가'}
  },
  {
    views:['ventricle','coronal-thalamic','coronal-cerebellar','brain-coronal'],name:'뇌실확장 · Ventriculomegaly',
    sign:'뇌실방의 안쪽 벽 사이 폭이 10 mm 이상입니다. 맥락얼기가 뇌실 벽에서 떨어져 늘어진 모습이 동반될 수 있습니다.',
    next:'표준 축상면에서 폭을 재측정하고 양측·정중선·뇌실 내 구조를 평가합니다. 확장 정도와 원인은 별도로 확인합니다.',
    stages:[2,3],source:'https://doi.org/10.1002/uog.22145',sourceLabel:'ISUOG CNS Part 1 · Transventricular plane',
    rate:{kind:'등록 출생 수 기준 총 유병률',value:'10,000명당 7.8예',population:'영국 북부 1994–2008년 등록 출생 454,080명 중 18–24주 단태아 경도·중등도 뇌실확장 355예. 모든 중증도를 합친 수치가 아님.',url:'https://pubmed.ncbi.nlm.nih.gov/21422858/',label:'Sethna et al. 2011'},
    photos:[dwm]
  },
  {
    views:['corpus-callosum','brain-sagittal','transcaudate'],name:'뇌량무형성 · Agenesis of the corpus callosum',
    sign:'충분히 발달한 시기의 정확한 정중시상면에서 뇌량의 일부 또는 전체가 보이지 않으며 뇌량주위동맥 경로도 비정상일 수 있습니다.',
    next:'관상·시상면을 함께 확인하고 부분 무형성과 관찰 실패를 구별합니다. 1분기 뇌량 비가시성은 이 진단의 근거가 아닙니다.',
    stages:[2,3],source:'https://www.isuog.org/education/visuog/obstetrics/brain/abnormal-csp/agenesis-of-the-corpus-callosum.html',sourceLabel:'ISUOG VISUOG · Corpus callosum agenesis',
    rate:{kind:'출생 유병률',value:'10,000 생존 출생당 1.8예(무형성+형성저하)',population:'미국 캘리포니아 1983–2003년(2001·2002 제외) 3,440,576 생존 출생 중 1세 이내 뇌량무형성 472예와 형성저하 158예. ACC만의 비율이 아님.',url:pmc('PMC2574703'),label:'Glass et al. 2008 · 인구 기반 등록연구'},
    photos:[acc]
  },
  {
    views:['ventricle','transcaudate','brain-coronal','coronal-cerebellar'],name:'후두각 우세 확장 · Colpocephaly',rate:{"kind": "뇌량 무형성군 내 주수별 관찰률", "value": "24주 미만 7/34 · 24주 이상 24/35", "population": "태아 뇌량 무형성의 간접 징후를 평가한 연구. 분모는 주수별 검사 건수로, 후기 검사에서 후두각 확장이 더 흔했습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/23671008/", "label": "Paladini et al. · 주수별 신경초음파"},
    sign:'측뇌실 뒤쪽이 앞쪽보다 두드러지게 넓어져 눈물방울 모양을 보입니다. 앞뿔이 벌어지거나 평행하게 배열될 수 있습니다.',
    next:'뇌량 이상의 간접 징후이므로 정중시상면에서 뇌량을 직접 확인합니다. 이 모양만으로 완전·부분 뇌량무형성을 구분할 수 없습니다.',
    stages:[2,3],source:pmc('PMC13536589'),sourceLabel:'Alpay et al. 2026 · ACC 원문 연구 / Figure 2',photos:[acc]
  },
  {
    views:['cerebellum','posterior-fossa','coronal-cerebellar','brain-coronal','brain-sagittal'],name:'바나나 징후 · Banana sign',
    sign:'소뇌가 뒤쪽 두개골에 밀착하여 휘어진 초승달 모양을 보이고 대조가 좁아지거나 보이지 않습니다.',
    next:'Chiari II 및 개방성 척추갈림증을 의심하는 단서로 척추 전장을 확인합니다. 바나나 모양이 없다고 결손을 배제하지 않습니다.',
    stages:[2,3],source:'https://pubmed.ncbi.nlm.nih.gov/2178424/',sourceLabel:'Van den Hof et al. 1990 · Cerebellar signs',
    rate:{kind:'질환군 내 표지자 관찰률',value:'≤24주 banana sign 72%',population:'고위험 의뢰군에서 확인된 개방성 척추갈림증 130태아 연구의 ≤24주 하위군. 전체 주수의 소뇌 이상 95%와 서로 다른 지표.',url:'https://pubmed.ncbi.nlm.nih.gov/2178424/',label:'Van den Hof et al. 1990'},
    photos:[lemonBanana]
  },
  {
    views:['cerebellum','posterior-fossa','coronal-cerebellar','brain-sagittal','brain-coronal'],name:'Dandy–Walker 기형 · Dandy–Walker malformation',
    sign:'후두와 낭성 확장과 제4뇌실 교통이 보이고, 정중시상면에서 작은 또는 결손된 충부의 상방 회전과 천막 위치 이상을 확인합니다.',
    next:'축상면의 큰 공간 하나로 진단하지 않습니다. 충부 크기·형태, fastigium, 천막·정맥동 교회 위치를 함께 평가합니다.',
    stages:[2,3],source:'https://doi.org/10.1002/uog.11071',sourceLabel:'Gandolfi Colleoni et al. 2012 · 후두와 감별 / Table 1',
    rate:{kind:'모든 임신결과 포함 총 유병률',value:'100,000 출생당 6.79예',population:'EUROCAT 17개국 28개 등록사업, 2002–2015년; 출생 8,028,454명에서 DWM 562예. 생존 출생·20주 이후 태아사망·기형에 따른 임신중절 포함; DW variant는 별도 분석.',url:'https://pubmed.ncbi.nlm.nih.gov/31302658/',label:'Santoro et al. 2019 · EUROCAT'},photos:[dwm]
  },
  {
    views:['posterior-fossa','brain-sagittal'],name:'Blake 주머니 낭종 의심 · Blake’s pouch cyst',rate:{"kind": "후두개와 액체 저류군의 산전 분류 비율", "value": "32 / 105", "population": "17–28주 후두개와 액체 저류로 평가받은 태아 중 Blake 주머니 낭종으로 분류된 수. 일반 임신에서의 유병률은 별도입니다.", "url": "https://doi.org/10.1002/uog.11071", "label": "후두개와 액체 저류 다기관 연구"},
    sign:'제4뇌실 뒤쪽 낭성 공간과 충부의 상방 회전이 보이지만, 충부 크기·형태와 천막 위치가 보존될 수 있습니다.',
    next:'Dandy–Walker 기형·충부형성저하와 감별합니다. 초기 주수의 발달 과정과 추적 변화를 고려해야 합니다.',
    stages:[2,3],source:'https://doi.org/10.1002/uog.11071',sourceLabel:'Gandolfi Colleoni et al. 2012 · 후두와 감별 / Table 1',photos:[blakePouch]
  },
  {
    views:['early-cerebellum','earlybrain','early-head'],name:'초기 crash sign · Posterior displacement of midbrain',
    rate:{"kind": "확진 척추갈림증군의 crash sign 관찰률", "value": "48 / 53 (90.6%)", "population": "11–13주에 발견된 척추갈림증의 초기 영상을 후향적으로 판독한 결과입니다. 전체 선별검사의 민감도는 별도입니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/30977215/", "label": "Ushakov et al. · Crash sign"},
    sign:'1분기 축상면에서 중뇌가 후방으로 밀려 뒤쪽 두개골 가까이 붙고 정상 후방 공간이 줄어든 모습입니다.',
    next:'개방성 척추갈림증의 간접 단서로 척추·정중시상면 후두와를 확인합니다. 초기 축상면에서 성숙한 소뇌 충부를 판정하지 않습니다.',
    stages:[1],source:pmc('PMC10832886'),sourceLabel:'Ungureanu et al. 2023 · First-trimester OSB / Figure 6B',photos:[earlyOSB]
  },
  {
    views:['early-posterior-fossa'],name:'두개내 투명대 비가시성 · Non-visualized intracranial translucency',
    rate:{"kind": "선별된 개방성 척추갈림증군 내 완전 소실", "value": "2 / 6", "population": "4개 기관에서 11–13주 후두부 구조 이상으로 발견한 6예. 나머지 4예에서는 액체가 일부 보였으나 정상 후두부 랜드마크가 달랐습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/21984530/", "label": "Chaoui et al. · 1분기 증례군"},
    sign:'정확한 정중시상면에서 뇌간 뒤의 제4뇌실 투명대(IT)가 좁아지거나 구분되지 않습니다.',
    next:'비정중면·작은 태아·해상도 문제를 먼저 배제합니다. 개방성 척추갈림증에서도 IT가 보이는 예가 있어 단독 배제검사로 쓸 수 없습니다.',
    stages:[1],source:pmc('PMC10832886'),sourceLabel:'Ungureanu et al. 2023 · Figures 5D, 7B',
    figure:{url:pmc('PMC10832886')+'#F5',label:'Figure 5D · 1분기 정중시상면의 보이지 않는 IT; E는 병리 표본'}
  },
  {
    views:['spine','spinal-conus'],name:'개방성 척추갈림증 · Open spina bifida',
    sign:'척추 후방의 뼈와 피부 연속성이 끊어지거나, 결손 밖으로 돌출된 낭과 신경 조직이 보입니다.',
    next:'축상·관상·시상면으로 결손 높이와 범위를 확인합니다. 뇌의 간접 징후가 정상이어도 척추 관찰을 생략하지 않습니다.',
    stages:[1,2,3],source:'https://doi.org/10.1002/uog.3865',sourceLabel:'Ghi et al. 2006 · Open and closed spina bifida',
    rate:{kind:'생존 출생 수 기준 총 유병률',value:'무뇌증 비동반 척추갈림증 전체: 10,000명당 3.5예',population:cdcPopulation+' 개방형만의 빈도는 아님.',url:cdc2026,label:'CDC / NBDPN 2026 · 보충표 p.13'},photos:[earlyOSB,lemonBanana]
  },
  {
    views:['conus','spinal-conus','spine'],name:'낮은 척수원뿔 · Low-lying conus medullaris',rate:{"kind": "낮은 척수원뿔군의 척추 형성 이상 동반 비율", "value": "9 / 37 (24.3%)", "population": "한 기관에서 L3보다 아래에 척수원뿔이 있다고 평가한 임신 37건. 개방성 척추갈림증 3건, 견인척수증후군 6건이었습니다. 이 연구 기준은 주수별 정상 위치를 대신하지 않습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/36564726/", "label": "태아 3D 초음파 추적 연구"},
    sign:'척수원뿔 끝이 해당 주수의 예상 위치보다 아래에 있으며, 종말끈·주변 지방성 또는 낭성 병변이 동반될 수 있습니다.',
    next:'척추 분절을 정확히 세고 피부·척추관을 함께 평가합니다. 모든 임신 주수에 같은 척추 높이를 적용하거나 영상 하나로 tethered cord syndrome을 확진하지 않습니다.',
    stages:[2,3],source:'https://pubmed.ncbi.nlm.nih.gov/26930644/',sourceLabel:'Mottet et al. 2016 · 태아 척수원뿔 위치, 17주 이후 연구',photos:[lowConus]
  },
  {
    views:['face','early-face','oral-ears'],name:'입술열 · Cleft lip',
    sign:'코–윗입술 관상면에서 윗입술의 연속선이 한쪽 또는 양쪽에서 끊어집니다. 치조궁의 단절·돌출이 동반될 수 있습니다.',
    next:'축상면 치조궁과 구개를 추가 확인합니다. 정상 윗입술이 고립성 구개열을 배제하지 않으며 1분기에는 작은 결손을 놓칠 수 있습니다.',
    stages:[1,2,3],source:pmc('PMC5207358'),sourceLabel:'Lee et al. 2017 · 구순·구개열 표적 초음파 연구',
    rate:{kind:'생존 출생 수 기준 총 유병률',value:'입술열만 3.4예; 입술열+구개열 6.5예 / 10,000명',population:cdcPopulation,url:cdc2026,label:'CDC / NBDPN 2026 · 보충표 p.13'},photos:[cleftLip,cleftPalate],
    figure:{url:'https://www.medultrason.ro/medultrason/index.php/medultrason/article/download/581/564#page=4',label:'Araujo Júnior et al. 2015, Figure 9 · 13주 양측 구순·구개열 3D 영상 (PDF p.112)'}
  },
  {
    views:['oral-ears','face'],name:'구개열 · Cleft palate',
    sign:'구개의 밝은 선이 끊어지거나 비강과 구강이 비정상적으로 연결되어 보입니다. 틈을 지나는 유체 흐름이 보조 단서가 될 수 있습니다.',
    next:'입술·치조궁·경구개·연구개를 구분해 평가합니다. 그림자와 비스듬한 단면은 가짜 결손을 만들며 색도플러 흐름 부재만으로 구개열을 배제할 수 없습니다.',
    stages:[2,3],source:pmc('PMC5207358'),sourceLabel:'Lee et al. 2017 · 구개열 감별 / Figure 1',
    rate:{kind:'생존 출생 수 기준 총 유병률',value:'입술열 없는 구개열: 10,000명당 6.4예',population:cdcPopulation+' 그림의 구순구개열과 다른 분류.',url:cdc2026,label:'CDC / NBDPN 2026 · 보충표 p.13'},photos:[cleftPalate,{
      file:'cases/verified-palate-34w.jpg', stages:[3], views:['oral-ears'],
      caption:'34주. 구개를 지나는 관상 단층 초음파에서 파란 화살표가 비강과 구강 사이의 비정상적인 연결을 가리킵니다.',
      credit:'Fujito et al. 2025, Fig. 2 · 하단 중앙 관상 패널 · CC BY 4.0',url:pmc('PMC11928233')+'#FIG2',licenseUrl:by
    }]
  },
  {
    views:['rnt','rnt-gap','early-face'],name:'후비강 삼각형 결손 · Abnormal retronasal triangle',
    rate:{"kind": "구개열 확진군 내 RNT 이상", "value": "5 / 5", "population": "출생 후 구개열이 확인된 5예의 저장된 1분기 3D 볼륨을 재판독한 소규모 연구입니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/20014330/", "label": "초기 후비강 삼각형 원 연구"},
    sign:'코 뒤 관상면에서 상악골 전두돌기 두 선과 일차 구개가 만드는 삼각형의 아래쪽 밝은 선이 끊어집니다.',
    next:'RNT는 주로 일차 구개의 초기 선별 단서입니다. 재현되는 결손을 다른 단면에서 확인하며 정상 RNT로 이차·연구개열을 배제하지 않습니다.',
    stages:[1],source:'https://pubmed.ncbi.nlm.nih.gov/20014330/',sourceLabel:'Sepulveda et al. 2010 · Retronasal triangle 원문 연구',
    photos:[{file:'cases/verified-rnt-cleft-first.jpg', stages:[1], views:['early-face','rnt','rnt-gap'],
        caption:'1분기 코 뒤 관상면. Fig. 4E에서 후비강 삼각형 바닥인 일차 구개의 밝은 선이 정중부에서 넓게 끊겨 있습니다. 이 사진의 개별 촬영 주수는 미보고입니다.',
        credit:'Iliescu et al. 2015, Fig. 4E · 해당 패널 발췌 · CC BY-NC 4.0',url:'https://doi.org/10.5005/jp-journals-10009-1411',licenseUrl:'https://creativecommons.org/licenses/by-nc/4.0/'}],
    figure:{url:'https://www.thieme-connect.com/products/ejournals/pdf/10.1007/s40556-020-00262-7.pdf#page=3',label:'Lakshmy et al. 2020, Figure 2b · 1분기 일측 구순구개열의 비정상 RNT; 같은 그림의 다른 단면과 비교'}
  },
  {
    views:['rnt-gap','facialprofile','early-face'],name:'상악 틈 징후 · Maxillary gap',
    sign:'11–13주 얼굴 정중시상면에서 상악의 밝은 선에 틈이 있거나 정중 상악 신호가 크게 소실됩니다.',
    next:'구순구개열의 표지자입니다. 정상 태아에서도 작은 틈이 관찰되므로 RNT·입술·치조궁을 함께 평가합니다.',
    stages:[1],source:'https://pubmed.ncbi.nlm.nih.gov/26277990/',sourceLabel:'Chaoui et al. 2015 · Maxillary gap',
    rate:{kind:'질환군 내 표지자 관찰률',value:'고립성 CLP 65%; 다른 기형 동반 CLP 96%',population:'11–13주 저장 영상을 후향 평가한 CLP 86예(고립 37, 동반기형 49)와 정상 대조 86예; 정상 대조에서도 7% 관찰. 개인의 질환 확률이 아님.',url:'https://pubmed.ncbi.nlm.nih.gov/26277990/',label:'Chaoui et al. 2015'},
    figure:{url:'https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2026.1818315/full#F2',label:'Hu et al. 2026, Figure 2A · 12+1주 정중시상면 maxillary gap 1.97 mm; B–E는 24+1주, F는 병리사진'}
  },
  {
    views:['rnt-gap','rnt','facialprofile','early-face'],name:'아래턱 틈 비가시성 · Absent mandibular gap',
    rate:{"kind": "선별된 소하악군 내 gap 비가시성", "value": "9 / 9", "population": "평가 가능한 소하악 9예 중 7예는 턱뼈가 틈을 채웠고 2예는 심한 후퇴로 보이지 않았습니다. 정상 비교군 204명에서는 틈이 보였습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/22009662/", "label": "RNT의 아래턱 틈 원 연구"},
    sign:'RNT보다 아래에서 정상적으로 보이는 양측 하악골 사이의 틈이 작거나 보이지 않고 턱이 뒤로 물러나 있습니다.',
    next:'소하악·후퇴하악의 초기 단서입니다. 얼굴 정중시상면과 주수에 맞는 턱 계측으로 재평가하며 상악 틈 징후와 혼동하지 않습니다.',
    stages:[1],source:pmc('PMC10455370'),sourceLabel:'Lamanna et al. 2023 · Facial anomalies / Figure 2',photos:[mandibularGap]
  },
  {
    views:['facialprofile','oral-ears'],name:'소하악·후퇴하악 · Micrognathia / retrognathia',
    rate:{"kind": "신생아 중환자 등록군의 소하악 진단 비율", "value": "3,236 / 215,762 (1.5%)", "population": "북미 3차 신생아 중환자실 등록 환아에서의 빈도. 일반 출생 또는 산전 초음파의 소하악 유병률과 분모가 다릅니다.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10872910/", "label": "북미 CHND 중환자실 코호트"},
    sign:'얼굴 옆모습에서 턱이 작거나 입술보다 뒤로 후퇴하며, 정상적인 이마–코–입술–턱의 균형이 깨집니다.',
    next:'정확한 시상면, 하악 계측, 혀·구개 및 동반 이상을 확인합니다. 턱 모양 하나로 특정 증후군을 진단하지 않습니다.',
    stages:[1,2,3],source:'https://pubmed.ncbi.nlm.nih.gov/12099566/',sourceLabel:'Lee et al. 2002 · Fetal mandible evaluation',photos:[micrognathia,mandibularGap]
  },
  {
    views:['facialprofile'],name:'코뼈 비가시성 · Absent nasal bone',
    sign:'11–14주 정확한 정중시상면에서 코 피부 아래의 밝은 코뼈 선이 보이지 않습니다.',
    next:'입사각과 피부 선을 재확인합니다. 이는 염색체 이상의 선별 표지자이며 단독 진단이 아니고, 주수·인종·다른 선별 결과의 영향을 받습니다.',
    stages:[1],source:'https://pubmed.ncbi.nlm.nih.gov/11728540/',sourceLabel:'Cicero et al. 2001 · 11–14주 nasal bone 연구',
    rate:{kind:'질환군 내 표지자 관찰률',value:'21번 삼염색체 43/59(73%)',population:'산모 나이·NT 선별 후 융모막검사 전 평가한 선택군 701태아, 11–14주. 정상 핵형에서는 3/603(0.5%); 일반 임신군의 양성예측도가 아님.',url:'https://pubmed.ncbi.nlm.nih.gov/11728540/',label:'Cicero et al. 2001'},
    figure:{url:'https://actascientific.com/ASCR/pdf/ASCR-06-0629.pdf#page=2',label:'Abdelkafi et al. 2025, Figure 2 · 12주 코뼈 비가시성과 증가된 NT의 시상면; Figure 3은 병리사진'}
  },
  {
    views:['orbit','early-face'],name:'초기 단안·결합안 의심 · Cyclopia / synophthalmia',
    rate:{"kind": "국제 등록 자료의 cyclopia 총 유병률", "value": "출생 100,000건당 1.0건", "population": "국제 20개 감시사업 자료. 95% 신뢰구간 0.89–1.14. 개별 1분기 영상에서 단안이 검출될 확률과 구분합니다.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4484722/", "label": "ICBDSR · Cyclopia 다국가 연구"},
    sign:'11–14주 얼굴 관상·축상면에서 정상적으로 분리된 두 안와 대신 중앙의 단일 안와 또는 융합된 눈 구조가 보입니다. 코 위의 돌출 구조(proboscis)가 동반될 수 있습니다.',
    next:'다른 단면에서 양측 안와와 수정체를 재확인하고 전전뇌증 등 뇌 정중선 이상을 함께 평가합니다. 증례 보고는 관찰 가능성을 보여주며 일반 검사 민감도를 뜻하지 않습니다.',
    stages:[1],source:'https://pubmed.ncbi.nlm.nih.gov/19221775/',sourceLabel:'Dane et al. 2009 · 12+4주 2D·3D 초음파 증례',
    figure:{url:'https://www.medultrason.ro/medultrason/index.php/medultrason/article/download/581/564#page=4',label:'Araujo Júnior et al. 2015, Figure 10a · 12주 단안의 3D 초음파; 10b는 병리사진 (PDF p.112)'}
  },
  {
    views:['orbit'],name:'무안구·소안구 의심 · Anophthalmia / microphthalmia',
    sign:'양측 안와를 같은 수준에서 비교할 때 안구·수정체가 보이지 않거나 한쪽 또는 양쪽 안구가 현저히 작습니다.',
    next:'태아 자세·그림자·단면 오류를 배제하고 다른 단면에서 확인합니다. 안와 뼈만 보인다고 안구가 정상인 것은 아닙니다.',
    stages:[2,3],source:'https://pubmed.ncbi.nlm.nih.gov/18570241/',sourceLabel:'2008 · 태아 무안구증 산전 진단 원문',
    rate:{kind:'생존 출생 수 기준 총 유병률',value:'무안구증+소안구증: 10,000명당 2.1예',population:cdcPopulation,url:cdc2026,label:'CDC / NBDPN 2026 · 보충표 p.13'},photos:[anophthalmia]
  },
  {
    views:['orbit'],name:'선천백내장 · Congenital cataract',
    sign:'정상 수정체의 어두운 중심 대신 내부가 밝게 차거나, 고에코 점 또는 이중 고리 모양이 보입니다.',
    next:'양측 안구·다른 장기를 평가하고 출생 후 안과 평가 등으로 확인합니다. 초음파 양상만으로 원인 질환을 특정하지 않습니다.',
    stages:[2,3],source:'https://pubmed.ncbi.nlm.nih.gov/33728625/',sourceLabel:'Qin et al. 2021 온라인/2022 · 선천백내장 41예',
    rate:{kind:'질환군 내 형태 관찰률',value:'치밀한 고에코 수정체 16/41(39.0%)',population:'4개 의뢰기관, 2004년 8월–2019년 2월; 해부학검사 788,751건에서 산전 진단 후 확인된 백내장 41태아. 출생 유병률 또는 전체 검사 민감도가 아님.',url:'https://pubmed.ncbi.nlm.nih.gov/33728625/',label:'Qin et al. · 41예 원문 연구'},
    photos:[cataracts,{
      file:'cases/verified-cataract-orbit-axial-2t.jpg',views:['orbit'],stages:[2],
      caption:'2분기 안와 축상면. 양쪽 수정체(L) 내부의 밝은 에코를 화살촉으로 표시했습니다. 개별 촬영 주수는 원문에 기재되지 않았습니다.',
      credit:'Mak & Leung, 2019 · Fig. 13 · CC BY-NC 3.0',
      url:pmc('PMC6323313')+'#f13-usg-18031',licenseUrl:'https://creativecommons.org/licenses/by-nc/3.0/'
    }]
  },
  {
    views:['oral-ears'],name:'소이증 · Microtia',
    sign:'귓바퀴가 작거나 비정상적인 모양이며, 반대쪽과 크기·형태가 뚜렷하게 다를 수 있습니다.',
    next:'귀를 직접 포함한 단면에서 양측을 확인합니다. 자세 때문에 안 보이는 귀를 무이증으로 판단하지 않으며 귀 위치만으로 염색체 이상을 진단하지 않습니다.',
    stages:[2,3],source:pmc('PMC4094846'),sourceLabel:'Wei et al. 2014 · Fetal external ear screening',
    rate:{kind:'연평균 출생 빈도',value:'10,000 출생당 2.13예',population:'영국 웨일스 2000–2018년 출생 소이증 101명 자료연계 연구; ONS의 연도별 생존 출생 수를 분모로 산출.',url:pmc('PMC8033003'),label:'Jovic et al. 2021'},photos:[microtia]
  },
  {
    views:['nt','neck-survey'],name:'목덜미 투명대 증가 · Increased nuchal translucency',
    rate:{"kind": "1분기 NT 증가 관찰률", "value": "3,717 / 557,896 (0.7%)", "population": "덴마크 2008–2018년 단태임신 중 NT 측정과 결과가 등록된 집단. 연구 기준은 NT ≥3.5 mm였습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/40017000/", "label": "덴마크 전국 NT 코호트, 2025"},
    sign:'11–14주 정중시상면에서 목덜미 피부 아래의 투명한 공간이 CRL에 대한 기준보다 두껍습니다.',
    next:'태아 목 중립 자세와 양막 분리를 확인하여 재측정합니다. 증가된 NT는 여러 원인의 선별 소견으로 특정 염색체 이상을 확진하지 않습니다.',
    stages:[1],source:'https://doi.org/10.1002/uog.26106',sourceLabel:'ISUOG 2023 · 11–14주 검사 / Nuchal translucency',photos:[earlyAnomalies]
  },
  {
    views:['nt','neck-survey'],name:'낭성 수종 · Cystic hygroma',
    sign:'목 뒤·옆쪽에 큰 액체 공간이 보이고 내부 격막이 동반될 수 있습니다. 단순한 NT 두께 증가보다 넓게 퍼진 낭성 병변입니다.',
    next:'병변 범위, 태아 수종과 동반 구조 이상을 확인합니다. 경부 종괴의 종류와 유전적 원인은 추가 평가가 필요합니다.',
    stages:[1,2,3],source:pmc('PMC4143208'),sourceLabel:'Sanhal et al. 2014 · Septated cystic hygroma 69예',
    rate:{kind:'질환군 내 동반 염색체 이상률',value:'28/69(40.6%)',population:'터키 Akdeniz 대학 2000년 3월–2013년 12월 격막성 낭성 수종 69임신 후향연구. 일반 임신 유병률이나 개별 태아의 확률이 아님.',url:pmc('PMC4143208'),label:'Sanhal et al. 2014'},photos:[hygroma]
  }
];
