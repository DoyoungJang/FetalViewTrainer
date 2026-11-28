// Additional teaching cues, independently sourced; signs do not establish a diagnosis.
// Case figures are unchanged. Cohort statistics and the pictured cases may be different populations.
const pmc = (id, figure) => `https://pmc.ncbi.nlm.nih.gov/articles/${id}/${figure ? `#${figure}` : ''}`;
const by4 = 'https://creativecommons.org/licenses/by/4.0/';
const nc4 = 'https://creativecommons.org/licenses/by-nc/4.0/';
const nd4 = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';
const smfm57 = 'https://doi.org/10.1016/j.ajog.2021.06.079';
const teachingCase = {url:'https://thefetus.net/', sourceLinkLabel:'증례 제공처', licenseUrl:'https://thefetus.net/'};
const cpcCredit = '© 2001 Fernando Heredia · Heredia, Quiroz & Henríquez, Trisomy 18 (2002)';
const arachnoidCredit = '© 2014 Mayank Chowdhury · Suprasellar arachnoid cyst';
const reprint = 'Reprinted with permission from TheFetus.net';
const suprasellarSagittal = {
  ...teachingCase, file:'cases/verified-neuro-arachnoid-38w-sagittal.jpg', stages:[3],
  caption:'38주 뇌 시상면. 두개저 안장위 공간에서 둥근 낭종의 앞뒤 윤곽을 볼 수 있습니다. 출생 후에도 같은 병변을 확인했습니다.',
  credit:arachnoidCredit+' · Image 5 · '+reprint
};

export default [
  {
    views:['ventricle','head','brain-coronal','brain-sagittal'], stages:[2,3],
    name:'맥락얼기 안의 낭성 공간 · Choroid plexus cyst (CPC)',

    sign:'밝은 맥락얼기 내부에 경계가 뚜렷한 검은 낭성 공간이 보입니다. 뇌실 자체가 넓어진 것과 구별합니다.',
    next:'다른 구조 이상과 이전 염색체 선별 결과를 확인합니다. 고립성 CPC이고 혈청 또는 cfDNA 선별이 저위험이면 SMFM은 추가 염색체 평가를 권하지 않습니다. CPC 자체가 뇌조직 결손이나 18삼염색체 확진은 아닙니다.',
    source:smfm57, sourceLabel:'SMFM Consult #57 · CPC 해석',
    rate:{kind:'검사군 내 소견 관찰률',value:'10 / 1,024 (약 1.0%)',population:'인도 단일 태아의학센터, 2016.4–2017.3, 11–20주 비선택 초음파 검사 1,024건. 출생 유병률이나 염색체 이상 확률이 아닙니다.',url:pmc('PMC6133789'),label:'Shah, 2018 · 전향 관찰연구'},
    photos:[
      {file:'cases/inline-neuro-cpc-24w.png', views:['ventricle'], stages:[2], caption:'24주 측뇌실 축상면. 빨간 원 안의 오른쪽 맥락얼기 낭종은 5.1 × 6.7 mm입니다. 이 태아에서는 17p 전체 삼염색체가 동반되었습니다.',credit:'Li et al. 2021, Figure 1 · CC BY 4.0 · 상단 정보 줄을 제외한 초음파 영역 추출',url:pmc('PMC7843288','jcla23582-fig-0001'),licenseUrl:by4},
      {...teachingCase, file:'cases/verified-neuro-cpc-36w-axial.jpg', views:['ventricle'], stages:[3], caption:'36주 측뇌실 축상면. 밝은 맥락얼기 안에 둥근 무에코 공간이 남아 있습니다. 이 태아에서는 출산 후 18삼염색체가 확인되었습니다.',credit:cpcCredit+' · Figure 6 · '+reprint},
      {...teachingCase, file:'cases/verified-neuro-cpc-36w-sagittal.jpg', views:['brain-sagittal'], stages:[3], caption:'36주 측뇌실을 지나는 시상면. 맥락얼기를 따라가면 내부의 둥근 낭종이 보입니다. 18삼염색체가 동반된 증례입니다.',credit:cpcCredit+' · Figure 7 · '+reprint}
    ],
    figure:{url:pmc('PMC6398754','F1'),label:'Figure 1A–B · 18주 축상면, 큰 양측 CPC. 18삼염색체가 확인된 특정 증례이며 모든 CPC를 대표하지 않음'}
  },
  {
    views:['ventricle','head','brain-coronal','transcaudate'], stages:[2,3],
    name:'뇌실 주위 고에코·석회화 · Intracranial calcifications / CMV suspicion',
    sign:'뇌실 주위나 뇌실 내부에 유난히 밝은 점들이 보이며 뇌실확장·작은 낭종이 동반될 수 있습니다.',
    next:'여러 단면에서 반사 인공물과 구별하고 뇌실·피질 발달 및 전신 감염 단서를 확인합니다. 석회화는 CMV에 특이적이지 않으며 초음파만으로 감염을 확진하거나 배제할 수 없습니다.',
    source:pmc('PMC11606364'), sourceLabel:'Chen et al., 2025 · CMV 확진 증례',
    rate:{kind:'선천성 CMV 증례군의 뇌 석회화',value:'12 / 30명 (40%)',population:'Picone 등의 선천성 CMV 30례에서 산전 초음파로 확인한 뇌 석회화입니다. 모든 부위를 포함하며 뇌실 주위만의 빈도는 따로 제시하지 않았습니다.',url:'https://doi.org/10.1002/pd.4340',label:'Picone 등 · 태아 CMV 30례'},
    photos:[{file:'cases/extra-neuro-cmv.jpg',caption:'A: 35주 축상 초음파의 뇌실내 석회화(주황 화살표). B: 38주, 다발 낭종·뇌실확장과 단순한 피질 형태. 서로 다른 시점의 같은 CMV 증례입니다.',credit:'Chen et al. 2025, Figure 2 · CC BY-NC 4.0 · 원본 전체 패널',url:pmc('PMC11606364','F2'),licenseUrl:nc4,stages:[3]}],
    figure:{url:pmc('PMC11606364','F2'),label:'Figure 2A–B · 35주 석회화, 38주 낭종·뇌실확장'}
  },
  {
    views:['ventricle','head','brain-coronal','transcaudate'], stages:[2,3],
    name:'뇌실내 혈괴·뇌실 주위 고에코 · Fetal intracranial hemorrhage',
    sign:'뇌실 안의 밝은 덩어리, 불규칙한 맥락얼기·뇌실벽, 진행하는 뇌실확장이 출혈을 의심하게 합니다. 출혈 위치에 따라 경막하 공간의 고에코도 보입니다.',
    next:'혈괴·석회화·종괴를 구별하고 시간에 따른 변화, 태아 MRI와 출혈 원인 평가를 검토합니다. 고에코나 뇌실확장만으로 출혈을 단정하지 않습니다.',
    source:pmc('PMC11266850'), sourceLabel:'Kim et al., 2024 · 태아 두개내출혈 27례',
    rate:{kind:'질환군 내 특정 초음파 소견 관찰률',value:'뇌실내 고에코 혈괴 11 / 27 (40.7%)',population:'한국 연세의료원, 2012.12–2023.8, 산전 두개내출혈 27태아. 대부분 중증인 의뢰 증례군이며 일반 태아의 출혈 유병률이 아닙니다.',url:pmc('PMC11266850'),label:'Kim et al., 2024 · Table 1'},
    photos:[
      {file:'cases/extra-neuro-ich-26w.jpg',caption:'26주 축상 초음파: 경막하 출혈(화살표)과 측두두정 부위 출혈(화살촉). 이 중증 증례에는 태아 사망·수종이 동반되었습니다.',credit:'Kim et al. 2024, Figure 1 · CC BY-NC 3.0 · 원본 전체 패널',url:pmc('PMC11266850','f1-ogs-24097'),licenseUrl:'https://creativecommons.org/licenses/by-nc/3.0/',stages:[2]},
      {file:'cases/extra-neuro-hemorrhage.jpg',caption:'축상 초음파: 한쪽 뇌실확장과 뇌실내 1.2 × 0.6 cm 혈괴. 출생 후 MRI에서 오래된 뇌실내출혈을 확인했습니다. 개별 영상의 주수는 원문에 없습니다.',credit:'Kim et al. 2024, Figure 4 · CC BY-NC 3.0 · 원본',url:pmc('PMC11266850','f4-ogs-24097'),licenseUrl:'https://creativecommons.org/licenses/by-nc/3.0/',stages:[]}
    ],
    figure:{url:pmc('PMC11266850','f1-ogs-24097'),label:'Figure 1 · 26주, 경막하·측두두정 부위 출혈 초음파. 이 증례에는 태아 사망·수종이 동반됨'}
  },
  {
    views:['head','ventricle','transfrontal','transcaudate','brain-coronal','corpus-callosum'], stages:[2,3],
    name:'투명중격강 비가시성 · Absent CSP / septal agenesis suspicion',
    sign:'중기 표준면에서 전두각 사이의 투명중격강(CSP)이 보이지 않고, 관상면의 전두각이 네모나게 연결되어 보일 수 있습니다.',
    next:'단면과 주수를 확인한 뒤 뇌량·뇌낫·뇌실 및 뇌궁을 평가합니다. CSP 비가시성에는 여러 원인이 있습니다. 중격무형성만으로 중격시신경형성이상(SOD)을 확진하지 않으며 출생 후 시신경·내분비 평가가 필요할 수 있습니다.',
    source:pmc('PMC7069873'), sourceLabel:'Ben M’Barek et al., 2020 · 중격무형성 4증례',
    rate:{kind:'산전 정밀검사군의 출생 후 결과',value:'2 / 8명',population:'태아 MRI에서 다른 뇌기형 없이 투명중격 결손이 의심된 8명 중 2명이 출생 후 중격시신경형성이상(SOD) 진단 기준을 충족했습니다. 일시적 CSP 비가시성에도 적용할 수 있는 수치는 아닙니다.',url:'https://pubmed.ncbi.nlm.nih.gov/29944054/',label:'Vawter-Lee 등 · 출생 후 추적'},
    photos:[{file:'cases/extra-neuro-absent-csp.jpg',caption:'26+6주 관상 초음파: 중격이 없는 증례의 네모나고 서로 연결된 전두각(파란 화살표). 이 소견만으로 SOD 여부를 판정할 수 없습니다.',credit:'Ben M’Barek et al. 2020, Figure 1 · CC BY 4.0 · 원본',url:pmc('PMC7069873','ccr32666-fig-0001'),licenseUrl:by4,stages:[2]}],
    figure:{url:pmc('PMC7069873','ccr32666-fig-0001'),label:'Figure 1 · 26+6주 관상면, 연결된 전두각'}
  },
  {
    views:['ventricle','head','coronal-thalamic','brain-sagittal','brain-coronal'], stages:[2,3],
    name:'측뇌실·제3뇌실 확장 조합 · Aqueductal stenosis suspicion',
    sign:'양측 측뇌실과 제3뇌실이 함께 커지지만 제4뇌실·후두와는 비교적 유지되는 조합이 수도관 부위 폐쇄를 의심하게 합니다.',
    next:'정중시상면과 MRI로 폐쇄 위치 및 동반 이상을 확인합니다. 출혈·감염·종괴 등 원인이 다양하고 뇌실확장만으로 수도관협착을 확진할 수 없습니다.',
    source:pmc('PMC11844214'), sourceLabel:'Emery et al., 2024 · NAFTNet 전향 연구',
    rate:{kind:'선택 질환군의 진단 성능 · 초음파 민감도',value:'32 / 39 (82%)',population:'NAFTNet 11센터, 2015.4–2022.10. 중증 뇌실확장으로 산전·출생 후 결과가 짝지어진 56례 중 수도관협착 확진 39례가 분모입니다. 일반 선별 정확도나 출생 유병률이 아닙니다.',url:pmc('PMC11844214'),label:'Emery et al., 2024 · Table 2 / Figure 4'},
    photos:[{file:'cases/extra-neuro-aqueduct.jpg',caption:'20주 5일 신경초음파. 화살표는 확장된 제3뇌실 뒤오목, 별표는 수도관협착 부위입니다. KIDINS220 변이가 동반된 증례입니다.',credit:'Ghannad-Zadeh 등, 2025 · Fig. 1c 발췌',url:pmc('PMC12137044','pd6804-fig-0001'),licenseUrl:by4,stages:[2]}],
    figure:{url:pmc('PMC12137044','pd6804-fig-0001'),label:'Figure 1a–c · 20+5주 수도관협착 증례의 축상·시상 초음파; d·e는 병리 절편'}
  },
  {
    views:['cerebellum','posterior-fossa','coronal-cerebellar','brain-sagittal'], stages:[2,3],
    name:'넓은 대조 · Mega cisterna magna',
    sign:'후두와의 대조 전후경이 10 mm를 넘지만 충부 형태는 정상이고 제4뇌실의 낭성 확장이 없는지 확인합니다.',
    next:'정중시상면으로 충부·제4뇌실 연결과 주변 압박을 확인해 Blake낭, Dandy–Walker 기형, 거미막낭종을 구별합니다. 한 단면에서 넓게 보인다는 이유로 고립성·양성 경과를 확정하지 않습니다.',
    source:'https://doi.org/10.1177/08830738241282037', sourceLabel:'Kim et al., 2024 · 고립성 거대대조 71례',
    rate:{kind:'선택 질환군의 추적 경과 · 자궁내 소실률',value:'48 / 71 (67.6%)',population:'한국 18개 대학병원, 2010–2019, 산전 고립성 거대대조 71례. 다른 기형·염색체 이상·선천감염을 제외한 코호트이며 아래 FLNA 증례군의 경과나 일반 유병률이 아닙니다.',url:'https://doi.org/10.1177/08830738241282037',label:'Kim et al., 2024 · 다기관 후향 연구'},
    photos:[{file:'cases/extra-neuro-mega-cisterna.webp',caption:'26주 4일 후두와 횡단면. 소뇌 뒤의 대조 전후경이 약 11 mm입니다. 출생 후 몰리브덴 보조인자 결핍증을 확인한 증례입니다.',credit:'Alonzo Martínez 등, 2020 · Fig. 1B 발췌',url:pmc('PMC6999763','F0001'),licenseUrl:'https://creativecommons.org/licenses/by-nc/3.0/',stages:[2]}],
    figure:{url:pmc('PMC13674898','jmu.JMU-D-25-00041-f001'),label:'Figure 1a·d · 23주·22주 대조 확대; FLNA 관련 증례'}
  },
  {
    views:['head','brain-sagittal','posterior-fossa','facialprofile'], stages:[2,3],
    name:'두개골 결손을 통한 돌출 · Encephalocele',
    sign:'두개골의 국소 결손과 이어지는 머리 바깥 주머니가 보이며, 내부에 뇌조직이 포함될 수 있습니다.',
    next:'뼈 결손과 주머니의 연결, 내용물 및 혈관을 다면에서 확인합니다. 위치·크기만으로 수막류와 뇌류, 예후를 확정하지 말고 두개내 구조와 동반 기형을 평가합니다.',
    source:pmc('PMC10783659'), sourceLabel:'Méndez et al., 2023 · 후두부 뇌류 증례',
    rate:{kind:'출생 유병률 · 뇌류 전체 범주',value:'생존출생 10,000명당 1.1건',population:'미국 11개 등록사업, 2018–2022년. 생존출생 4,231,701명을 분모로 하고 모든 임신결과의 뇌류 사례를 포함한 추정치입니다. 후두부 뇌류만의 빈도는 아닙니다.',url:'https://www.cdc.gov/birth-defects/media/pdfs/2026/04/Data-Brief-Birth-Defects-National-Estimates-2018-2022.pdf#page=13',label:'CDC/NBDPN · 2018–2022 추정치'},
    photos:[{file:'cases/extra-neuro-encephalocele.jpg',caption:'20주 산전 초음파: 후두부 두개골 결손과 연결되는 뇌류. 주머니의 연속성과 내부 내용을 함께 봅니다.',credit:'Méndez et al. 2023, Figure 1 · CC BY-NC-SA 4.0 · 원본',url:pmc('PMC10783659','F1'),licenseUrl:'https://creativecommons.org/licenses/by-nc-sa/4.0/',stages:[2]}],
    figure:{url:pmc('PMC10783659','F1'),label:'Figure 1 · 20주 후두부 뇌류의 산전 초음파'}
  },
  {
    views:['head','ventricle','brain-sagittal','brain-coronal'], stages:[2,3],
    name:'중앙 낭성 구조 안의 빠른 혈류 · Vein of Galen aneurysmal malformation (VGAM)',
    sign:'뇌 뒤쪽 정중선의 검은 낭성 구조에 색도플러를 적용하면 빠르고 복잡한 혈류와 연결 정맥이 드러납니다.',
    next:'무혈류 거미막낭종과 구별하고 정맥 배출 경로, 뇌실·뇌조직 및 심장 부담·수종을 평가합니다. 낭성 공간만으로 진단하지 않습니다.',
    source:pmc('PMC5296625'), sourceLabel:'Puvabanditsin et al., 2017 · 산전 VGAM 증례',
    rate:{kind:'독일 전국 연구의 최소 발생빈도 추정',value:'생존출생 약 58,100명당 최소 1명',population:'2년 동안 새로 진단된 30명을 바탕으로 생존출생 수 대비 빈도를 추정했습니다. 산전 초음파에서 발견된 사례만 센 수치와 구분합니다.',url:'https://pubmed.ncbi.nlm.nih.gov/33895584/',label:'독일 전국 역학 연구 · 2021'},
    photos:[{file:'cases/extra-neuro-vgam.jpg',caption:'36주 5일. 회색조와 색도플러를 나란히 보면 정맥낭으로 이어지는 빠른 혈류가 확인됩니다.',credit:'Puvabanditsin 등, 2017 · Fig. 1A 발췌',url:pmc('PMC5296625','F1'),licenseUrl:nc4,stages:[3]}],
    figure:{url:pmc('PMC5296625','F1'),label:'Figure 1A · 36+5주 VGAM 회색조·색도플러; B·C는 MRI'}
  },
  {
    views:['head','ventricle','brain-coronal','brain-sagittal','posterior-fossa'], stages:[2,3],
    name:'뇌 밖에서 누르는 무혈류 낭종 · Fetal arachnoid cyst',

    sign:'뇌실 바깥의 경계가 분명한 액체 공간이 뇌조직을 밀거나 압박합니다. 내부 색도플러 혈류는 보이지 않습니다.',
    next:'혈류 설정을 조절해 혈관기형을 배제하고 뇌실 연결·뇌조직 소실 여부를 확인합니다. 신경초음파·MRI와 추적으로 공뇌증, 후두와 액체 공간 및 동반 뇌량 이상을 구별합니다.',
    source:pmc('PMC12168088'), sourceLabel:'Hong et al., 2025 · 한국 다기관 거미막낭종 연구',
    rate:{kind:'산전 의심 질환군 내 동반 CNS 이상률',value:'11 / 37 (29.7%)',population:'한국 16개 대학병원, 2010–2019, 뇌 밖의 동반 기형이 없는 산전 거미막낭종 의심 37태아. 일부 출생 후 진단이 달라졌으며 일반 유병률이나 모든 확진 낭종의 위험률이 아닙니다.',url:pmc('PMC12168088'),label:'Hong et al., 2025 · Results'},
    photos:[
      {file:'cases/inline-neuro-arachnoid-24w.jpg', views:['head'], stages:[2],caption:'24주 머리 축상면. 캘리퍼 사이의 경계가 뚜렷한 무에코 낭종은 15.1 mm입니다. 이 증례에서는 주변 압박이 뚜렷하지 않았으며 출생 후 영상에서 거미막낭종을 확인했습니다.',credit:'Abdelmoula et al. 2025, Figure 2 · CC BY-NC-ND 4.0 · 단일 초음파 원본',url:pmc('PMC11930672','fig0002'),licenseUrl:nd4},
      {file:'cases/verified-neuro-arachnoid-ventricle-third.jpg', views:['ventricle'], stages:[3],caption:'3분기 측뇌실 축상면. 노란 별표가 대뇌 반구 사이의 거미막낭종이며, 빨간 화살표는 확장된 측뇌실 후두각입니다. 29주 발견 후 32주에 의뢰된 아이카디증후군 증례로, 그림의 정확한 촬영일은 따로 보고되지 않았습니다.',credit:'Bannour et al. 2026, Cureus, Figure 2 · CC BY 4.0 · 단일 초음파 원본',url:'https://doi.org/10.7759/cureus.101877',licenseUrl:by4},
      {...teachingCase, file:'cases/verified-neuro-arachnoid-38w-coronal.jpg', views:['brain-coronal'], stages:[3],caption:'38주 뇌 관상면. 정중선 아래쪽의 검은 공간이 안장위 거미막낭종입니다. 출생 후에도 같은 병변을 확인했습니다.',credit:arachnoidCredit+' · Image 3 · '+reprint},
      {...suprasellarSagittal, views:['brain-sagittal']},
      {...suprasellarSagittal, views:['head'], directions:['sagittal']}
    ],
    figure:{url:pmc('PMC11180026','Fig1'),label:'Figure 1c · 31+1주 초음파, 약 5 cm의 큰 거미막낭종과 주변 압박; a·b·d·e는 MRI'}
  },
  {
    views:['neck-survey','cerebellum','head'], stages:[2],
    name:'중기 목덜미주름 증가 · Thickened second-trimester nuchal fold',
    sign:'소뇌·후두골이 포함된 축상면에서 후두골 바깥부터 피부 바깥까지의 연조직이 두껍습니다. SMFM의 15–20주 기준은 6 mm 이상입니다. 초기 정중시상면 NT와 다른 계측입니다.',
    next:'비스듬한 단면과 목 자세를 확인하고 주수에 맞게 해석합니다. 동반 이상·이전 선별 결과에 따라 의미가 달라집니다. 저위험 cfDNA 이후의 고립성 소견에는 SMFM이 추가 염색체 평가를 권하지 않습니다.',
    source:smfm57, sourceLabel:'SMFM Consult #57 · Nuchal fold',
    rate:{kind:'선택된 검사군의 염색체 이상 확인률',value:'고립성 1 / 27 (3.7%) · 구조 이상 동반 11 / 31 (35.5%)',population:'중국 광저우, 2009–2016, 주수별 NF 기준으로 유전검사를 받은 72태아의 하위군 비교. 당시 의뢰·검사군의 값으로 현재 저위험 cfDNA 임신의 개인 위험에 적용할 수 없습니다.',url:pmc('PMC6257687'),label:'Li et al., 2018 · Results / Table 1'},
    photos:[{file:'cases/extra-neuro-nuchal-fold.jpg',caption:'21+3주 정밀검사의 축상면: NF 7.19 mm. 소뇌·대조와 후두부 피부가 함께 보입니다. 화면 GA 20w4d는 소뇌 계측 환산값이며 논문이 보고한 검사 주수와 구별합니다.',credit:'Papamichail et al. 2024, Figure 2 · CC BY 4.0 · 원본',url:pmc('PMC11017580','Fig2'),licenseUrl:by4,stages:[2]}],
    figure:{url:pmc('PMC11017580','Fig2'),label:'Figure 2 · 논문상 21+3주 축상면의 두꺼운 NF; 초기 NT 영상이 아님'}
  },
  {
    views:['head','facialprofile','profile','brain-coronal'], stages:[2,3],
    name:'두개골 형태·봉합선 이상 · Craniosynostosis suspicion',
    sign:'머리 모양의 비정상적인 변화와 함께 봉합선의 저에코 간격이 사라지거나 뼈가 이어져 보이면 조기유합을 의심합니다. 돌출된 이마가 동반될 수 있습니다.',
    next:'표적 2D·3D 검사로 여러 봉합선과 두개골 형태를 확인하고 얼굴·사지의 동반 소견을 평가합니다. 단순 두형 변화나 BPD 한 값만으로 진단하지 않으며 일부 유형은 산전 발견이 어렵습니다.',
    source:'https://doi.org/10.21037/qims-2025-aw-2282', sourceLabel:'Tang et al., 2026 · 산전 두개골조기유합 증례',
    rate:{kind:'출생 유병률 · 모든 유형 합계',value:'생존출생 10,000명당 약 6.0건',population:'핀란드 전국 등록·의무기록 검토, 1987–2010. 생존출생 1,447,958명 중 864례(Table 5). 모든 봉합선 유형을 합한 값이며 특정 초음파 모양의 양성률은 아닙니다.',url:'https://doi.org/10.1002/bdr2.2319',label:'Vuola et al., 2024 · Table 5'},
    photos:[{file:'cases/extra-neuro-craniosynostosis.jpg',caption:'25주 이후 의뢰된 증례(검사 계측은 24+5주 상당). A: 돌출된 이마의 시상면. B: 관상면에서 사라진 관상봉합선 간격. C: 정상 뇌량·뇌량주위동맥. 개별 촬영일의 정확한 주수는 별도 명시되지 않았습니다.',credit:'Tang et al. 2026, Figure 1 · CC BY-NC-ND 4.0 · 원본 전체 패널, 변경 없음',url:'https://doi.org/10.21037/qims-2025-aw-2282',licenseUrl:nd4,stages:[2]}],
    figure:{url:pmc('PMC12971315','f1'),label:'Figure 1A–C · 약 25주 증례의 이마·관상봉합선·뇌량 초음파'}
  },
  {
    views:['spine','spinal-conus'], stages:[2,3],
    name:'쐐기 모양 척추체·국소 굽음 · Hemivertebra',
    sign:'관상면에서 척추체 한쪽이 덜 형성되어 쐐기 모양을 이루고 척추 골화선이 국소적으로 꺾이거나 좌우 비대칭으로 보입니다.',
    next:'연속 관상·시상·축상면으로 척추체 수와 결손 위치를 확인하고 피부·척수 및 심장·신장·사지의 동반 이상을 평가합니다. 척추가 굽었다는 사실만으로 반척추나 개방성 척추갈림증을 확진하지 않습니다.',
    source:pmc('PMC10999555'), sourceLabel:'Dorjey & Gyeltshen, 2024 · 산전 반척추 증례',
    rate:{kind:'질환군 내 다른 구조 이상 동반률',value:'47 / 109 (43.1%)',population:'중국 광저우 여성아동의료센터, 2015–2021, 산전 반척추 109태아. 3차 의뢰센터의 선택 코호트로 일반 출생 유병률이나 개별 증례의 유전질환 확률이 아닙니다.',url:pmc('PMC9498835','genes-13-01623-t001'),label:'Zhou et al., 2022 · Table 1'},
    photos:[{file:'cases/extra-neuro-hemivertebra.jpg',caption:'19주 관상 초음파: 파란 화살표가 쐐기 모양의 반척추를 가리킵니다. 이 증례에는 9번 염색체 미세결실이 확인되었습니다.',credit:'Dorjey & Gyeltshen 2024, Figure 2 · CC BY 4.0 · 원본',url:pmc('PMC10999555','ccr38750-fig-0002'),licenseUrl:by4,stages:[2]}],
    figure:{url:pmc('PMC10999555','ccr38750-fig-0002'),label:'Figure 2 · 19주 관상면, 반척추의 쐐기 모양 척추체'}
  }
];
