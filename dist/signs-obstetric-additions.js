const pmc = (id, anchor = '') => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/${anchor ? '#' + anchor : ''}`;
const cc = (type, version = '4.0') => `https://creativecommons.org/licenses/${type}/${version}/`;
const image = (filename, stages, caption, credit, url, licenseUrl) => ({
  file: 'cases/extra-obstetric-' + filename, stages, caption, credit, url, licenseUrl
});
const frequency = (kind, value, population, url, label) => ({kind, value, population, url, label});
const pasStudy = pmc(12087432, 'aogs14943-tbl-0003');
const pasRate = (value, comparison) => frequency('유착태반 확진군 내 관찰 빈도', value,
  `유착태반 위험이 높아 평가한 임신 78건의 3분기 검사. 유착태반 63건과 비교한 비유착태반 15건에서도 ${comparison}건에 이 소견이 보였습니다.`,
  pasStudy, 'Bartels 등 · 표 3');
const tapsSource = pmc(7496878);
const tapsFigure = pmc(7496878, 'uog21948-fig-0001');
const tapsImages = 'https://doi.org/10.1515/jpm-2025-0384';
const taps33 = 'https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2024.1504772/full#F1';
const earlyStudy = 'https://doi.org/10.1002/uog.7663';
const neckSource = pmc(12391094);
const late = [2, 3];

export default [
  {
    name:'태아 심낭삼출 · Fetal pericardial effusion',
    views:['heart','orthogonal-4cv','thorax'], stages:late,
    sign:'사방단면에서 심장 표면과 심낭 사이를 벌리는 무에코 액체층의 위치와 최대 두께를 봅니다. 얇은 생리적 심낭액과 흉강의 액체를 구분합니다.',
    next:'다른 각도에서 두께를 확인하고 심장 구조·리듬, 흉수, 복수, 피부부종을 살핍니다. 그림의 태아는 복수와 제대정맥 혈전도 있었습니다.',
    source:pmc(11717086), sourceLabel:'Suryadevara 등 · 태아 심낭삼출 증례',
    rate:frequency('저위험군에서 2 mm 초과 심낭액이 보인 비율','10 / 506명 (2%)','2분기 저위험 임신을 전향적으로 검사했습니다. 연구에서는 2 mm 이하의 얇은 액체층이 흔했습니다. 이 수치는 특정 질환의 유병률과 구분됩니다.','https://pubmed.ncbi.nlm.nih.gov/9397111/','Dizon-Townson 등 · 506명 전향 연구'),
    photos:[image('pericardial.jpg',[2],'26주 흉부 횡단면. 화살표가 심장 외곽의 심낭액을 가리킵니다.','Suryadevara 등 · Fig. 2',pmc(11717086,'jmu.jmu_11_23-F2'),cc('by-nc-sa'))]
  },
  {
    name:'빈혈 의심 중대뇌동맥 최고수축기속도 상승 · Elevated MCA-PSV',
    views:['head','chorionicity','fluid'], stages:late,
    sign:'빈혈이 의심되면 머리 생체계측면에서 두개저 쪽으로 내려가 윌리스동맥고리를 찾습니다. 중대뇌동맥 기시부에서 혈류와 평행에 가깝게 최고수축기속도를 구하고 주수별 중앙값의 배수(MoM)로 표시합니다.',
    next:'수혈 전 위험군에서는 1.5 MoM을 초과하면 중등도 이상 빈혈 가능성을 평가합니다. 태동 중의 측정과 큰 입사각을 피하고 측정 이력과 수혈 여부를 함께 확인합니다.',
    source:pmc(13477193), sourceLabel:'Ochieng 등 · 동종면역성 태아 빈혈의 연속 도플러',
    rate:frequency('적혈구 동종면역에 의한 빈혈 위험군의 질환 구성','중등도 4 / 111명 · 중증 31 / 111명','태아 혈액으로 확인한 위험군에서의 빈혈 정도입니다. MCA-PSV 양성인 태아만을 대상으로 한 비율과 구분됩니다.','https://pubmed.ncbi.nlm.nih.gov/10620643/','Mari 등 · 전향 진단 연구'),
    photos:[
      {...image('anemia-mca.jpg',[2],'20주 2일 MCA-PSV 43.49 cm/s(1.7 MoM). 세 측정 화면에서 수축기 최고점을 비교합니다.','Ochieng 등, 2026 · Fig. 2G–I 발췌',pmc(13477193,'F2'),cc('by')), views:['doppler:mca']},
      {file:'cases/verified-obstetric-anemia-mca-33w3.webp',stages:[3],views:['doppler:mca'],caption:'33주 3일 TAPS 공혈아(F2)의 중대뇌동맥 펄스도플러. 수축기 최고속도는 화면에서 96.06 cm/s이고, 논문에서는 2.0 MoM으로 보고했습니다.',credit:'Zhang 등, 2025 · Fig. 1D 파형과 표본 위치 발췌',url:taps33,licenseUrl:cc('by')}
    ]
  },
  {
    name:'작은 쌍태아 제대동맥의 지속적 이완기말 혈류 소실·역류 · Type II selective FGR',
    views:['chorionicity','free-cord','abdomen'], stages:late,
    sign:'단일융모막 선택적 성장제한에서 작은 태아의 제대동맥을 확인합니다. 연속된 맥박마다 이완기 말에 혈류가 기준선에 닿거나 기준선을 넘어 반대 방향으로 흐릅니다.',
    next:'태아 호흡이나 움직임이 없는 구간에서 낮은 벽필터로 확인합니다. 측정 시간을 늘려 주기적으로 순방향 혈류가 회복되는 III형과 구분합니다.',
    source:pmc(12087895), sourceLabel:'Mazer Zumaeta 등 · sFGR 제대동맥 도플러',
    rate:frequency('단일융모막 선택적 성장제한군의 II형','30 / 134임신','18–26주에 진단된 선택적 성장제한 임신에서 작은 태아의 제대동맥으로 분류한 결과입니다.','https://pubmed.ncbi.nlm.nih.gov/17542039/','Gratacós 등 · 원 분류 코호트'),
    photos:[
      {...image('sfgr-ii.jpg',[],'제대동맥 파형에서 이완기말 혈류가 지속적으로 소실된 II형 증례입니다.','Mazer Zumaeta 등, 2022 · Fig. 2 원본',pmc(12087895,'F2'),cc('by-nc-nd')),views:['doppler:ua']},
      {file:'cases/verified-obstetric-sfgr2-17w.webp',stages:[2],views:['doppler:ua'],caption:'17주 작은 쌍태아(A)의 제대동맥에서 각 심박의 이완기말 혈류가 기준선에 닿습니다. 이 검사에서는 II형 양상이었고 사흘 뒤 검사에서 간헐적 소실·역류가 확인되어 III형으로 재분류했습니다.',credit:'Ghosh 등, 2023 · Fig. 2 초음파 영역 발췌',url:'https://www.ijcriog.com/archive/article-full-text/100144Z08DG2023#f2',licenseUrl:cc('by')}
    ]
  },
  {
    name:'제왕절개 흉터에 착상한 임신낭 · Cesarean scar pregnancy',
    views:['placenta','pas','cervix'], stages:[1],
    sign:'질식 초음파에서 임신낭·영양막이 자궁 하부 전벽의 이전 제왕절개 흉터에 자리하고, 방광과 임신낭 사이 근층이 국소적으로 얇아 보입니다.',
    next:'시상면과 횡단면 모두에서 내구, 경관, 흉터와 영양막의 상대 위치를 봅니다. 색도플러로 착상부 혈류를 확인해 경부임신, 낮은 자궁내 착상 및 진행 중인 유산을 감별합니다.',
    source:'https://doi.org/10.1002/uog.27604', sourceLabel:'Verberkt 등 · 1분기 제왕절개 흉터임신 표준 초음파 평가',
    rate:frequency('보고된 임신 단위 빈도','약 1,800–2,216임신당 1건','표준 검사법 논문에서 인용한 서로 다른 연구의 추정 범위입니다. 개인의 흉터임신 재발 위험과는 다릅니다.','https://doi.org/10.1002/uog.27604','Verberkt 등 · 표준 획득법 및 문헌 빈도'),
    figure:{url:'https://obgyn.onlinelibrary.wiley.com/doi/full/10.1002/uog.27604#uog27604-fig-0001',label:'Fig. 1a–b · 질식 시상면과 횡단면에서 본 흉터 착상'},

    photos:[{file:'cases/inline-scar-pregnancy.jpg',stages:[1],views:['placenta','cervix'],caption:'6주 질식 자궁 시상면. 자궁 하부 전벽의 흉터에 임신낭(GS)이 있습니다. 자궁강(E)과 자궁경관(Cx)을 따라가면 흰 화살표가 가리키는 얇은 근층(2 mm)이 보입니다.',credit:'Kutlešić 등, 2020 · Fig. 1',url:pmc(7598584,'medicina-56-00496-f001'),licenseUrl:cc('by')}]
  },
  {
    name:'지속성 우측 제대정맥 · Persistent right umbilical vein (PRUV)',
    views:['abdomen','target-abdomen','situs','cord'], stages:late,
    sign:'태아 좌우를 정하고 복부둘레 횡단면에서 제대정맥을 간 안까지 따라갑니다. 간내형에서는 제대정맥이 위 쪽으로 휘고 담낭이 위와 제대정맥 사이에 놓입니다.',
    next:'색도플러로 문맥 연결과 정맥관을 확인하고 심장 및 다른 장기의 동반 소견을 살핍니다.',
    source:pmc(7547413), sourceLabel:'Li 등 · PRUV 초음파 코호트',
    rate:frequency('산전 검사군 내 빈도','756 / 435,428건 (0.17%)','16–40주 검사군. 역위 및 좌우 배열을 정하기 어려운 태아는 제외했습니다.',pmc(7547413),'Li 등 · 대상 및 결과'),
    photos:[image('pruv.jpg',[],'복부 횡단면. ST(위)와 제대정맥 사이에 GB(담낭)가 보입니다.','Li 등, 2020 · Fig. 2',pmc(7547413,'Fig2'),cc('by'))]
  },
  {
    name:'복강 내 제대정맥류 · Fetal intra-abdominal umbilical vein varix',
    views:['cord','abdomen','target-abdomen','uv-pw'], stages:late,
    sign:'복벽 삽입부와 간 사이에서 제대정맥의 일부가 둥글게 넓어집니다. 무에코 공간에 색도플러를 얹고 제대정맥 내강과 이어지는지 추적합니다.',
    next:'확장부의 내경과 인접 정상 부위의 내경을 비교하고 혈류, 내강의 혈전과 동반 구조 이상을 기록합니다.',
    source:pmc(4038683), sourceLabel:'Lee 등 · 국내 산전 진단 연구',
    rate:frequency('산전 검사군 내 빈도','121 / 43,995건 (약 2.8 / 1,000)','한국 단일기관의 임신 43,995건에서 확인했습니다. 같은 임신의 반복 검사는 분모에서 한 번만 셌습니다.',pmc(4038683),'Lee 등 · 연구 결과'),
    photos:[image('uv-varix.jpg',[3],'33주 하복부 횡단면. 회색조(A)에서 16.9 mm로 확장된 내강이 보이고 같은 위치에 색혈류(B)가 채워집니다.','Lee 등, 2014 · Fig. 1',pmc(4038683,'F1'),cc('by-nc','3.0'))]
  },
  {
    name:'제대정맥 내 혈전 · Umbilical vein thrombosis',
    views:['free-cord','uv-pw'], stages:late,
    sign:'제대 횡단면에서 정맥 내에 혈류가 차지 않는 덩이가 남습니다. 일부 개통된 정맥 내강과 인접한 두 제대동맥을 각각 추적합니다.',
    next:'저속 혈류를 검출하도록 색 설정을 조절한 뒤 종단면과 펄스도플러로 재확인합니다. 이 증례에서는 태아 복수와 심낭삼출도 보였습니다.',
    source:pmc(11717086), sourceLabel:'Suryadevara 등 · 제대정맥 혈전 증례',
    rateNote:'단일 증례 보고로, 전체 임신 또는 제대정맥류에서 혈전이 생기는 빈도는 산출할 수 없습니다.',
    photos:[image('uv-thrombus.jpg',[2],'26주 제대 횡단면. 화살표가 제대정맥의 혈전을 가리킵니다.','Suryadevara 등 · Fig. 3',pmc(11717086,'jmu.jmu_11_23-F3'),cc('by-nc-sa'))]
  },
  {
    name:'제대 진결절의 고리 징후 · Hanging-noose sign of a true cord knot',
    views:['free-cord'], stages:late,
    sign:'제대의 한 분절이 고리를 만들고 그 안을 다른 분절이 통과합니다. 횡단면의 제대를 둘러싼 고리를 발견하면 연속 단면에서 주행을 따라갑니다.',
    next:'색도플러 또는 입체 혈관영상으로 고리와 관통 분절을 연결해 확인합니다. 겹쳐 보이는 제대와 가성 결절도 비슷하게 보일 수 있습니다.',
    source:pmc(5154319), sourceLabel:'Bohîlțea 등 · 분만 코호트와 산전 증례',
    rate:frequency('분만 시 확인된 진결절','133 / 18,500건 (약 0.7%)','부쿠레슈티 단일기관 5년간의 분만. 산전 고리 징후의 검출률은 별도 지표입니다.',pmc(5154319),'Bohîlțea 등 · 분만 결과'),
    photos:[image('true-knot.jpg',[],'HD Flow에서 제대 고리 안으로 다른 분절이 통과하는 모습을 추적합니다.','Bohîlțea 등, 2016 · Fig. 2, 상단 여백 제거',pmc(5154319,'F2'),cc('by','2.0'))]
  },
  {
    name:'단독 태아 복수 · Isolated fetal ascites',
    views:['abdomen','target-abdomen','bowel'], stages:late,
    sign:'복수는 복벽 안쪽에서 간 표면과 장고리를 둘러싸는 무에코 띠로 보입니다. 액체가 태아 복벽 바깥의 양수와 구분되는지 봅니다.',
    next:'흉수, 심낭삼출, 피부부종을 함께 조사합니다. 단독 복수가 확인되면 장과 요로·골반을 살피고 이후 다른 구획에 체액이 생기는지도 평가합니다.',
    source:pmc(8286023), sourceLabel:'Sablok 등 · 단독 복수 23례',
    rate:frequency('단독 복수군에서 구조 이상이 확인된 비율','10 / 23건 (43.4%, 원문 보고)','단독 복수로 의뢰된 태아 중 기저 염색체·유전 원인 없이 구조 이상을 확인한 사례입니다.',pmc(8286023),'Sablok 등 · 원인별 분석'),
    photos:[image('ascites.jpg',[],'복수가 동반된 태아 질수종(hydrocolpos) 증례. 원문은 해당 증례를 24주 이후로 기술합니다.','Sablok 등, 2021 · Fig. 1',pmc(8286023,'F1'),cc('by-nc-sa'))]
  },
  {
    name:'두 구획 이상의 체액 저류 · Hydrops fetalis',
    views:['abdomen','thorax','heart','fluid'], stages:[1,2,3],
    sign:'복수, 흉수, 병적 심낭삼출, 전신 피부부종 중 두 구획 이상에서 태아 체액 저류를 확인합니다. 양수과다나 태반 비후는 동반 소견으로 별도로 기록합니다.',
    next:'복부와 흉부를 모두 훑고 심장 구조와 리듬을 확인합니다. 모체 적혈구 항체와 태아 빈혈 등 원인을 평가해야 면역성·비면역성 수종을 구분할 수 있습니다.',
    source:pmc(13240947), sourceLabel:'Al Hassan 등 · 세 가지 원인의 태아수종 증례',
    rate:frequency('비면역성 태아수종의 보고 유병률','임신 약 1,700–3,000건당 1건','비면역성 수종에 대한 임신 단위의 문헌 추정치입니다.', 'https://doi.org/10.1038/s41436-018-0352-6','Sparks 등 · 연구 배경'),
    photos:[image('hydrops.jpg',[3],'28주 증례. 같은 영상에서 흉강과 복강에 저류된 액체를 확인합니다.','Al Hassan 등, 2026 · Fig. 3C 발췌',pmc(13240947,'F0003'),cc('by-nc'))]
  },
  {
    name:'쌍태 간 태반 에코 차이 · Placental dichotomy in TAPS',
    views:['placenta','chorionicity'], stages:late,
    sign:'단일융모막 쌍태임신에서 공혈아 쪽 태반이 더 두껍고 밝게, 수혈아 쪽은 더 얇고 어둡게 보일 수 있습니다.',
    next:'같은 영상 설정에서 두 태반 영역을 비교한 뒤 두 태아의 중대뇌동맥 최고수축기속도(MCA-PSV)를 각각 측정합니다. 태반 모양만으로 TAPS를 확진할 수 없습니다.',
    source:tapsSource, sourceLabel:'Tollenaar 등 · TAPS 단일융모막 쌍태 코호트',
    rate:frequency('TAPS 진단군 내 소견 빈도','40 / 91임신 (44%)','자연발생 및 레이저 치료 후 발생한 TAPS를 포함하는 산전 진단군입니다.',tapsSource,'Tollenaar 등 · 태반 분석'),
    figure:{url:tapsFigure,label:'Fig. 1a · 두 태반 영역의 에코 비교'},

    photos:[
      {file:'cases/inline-taps-placenta-20w.jpg',stages:[2],views:['placenta'],caption:'20주 0일 태반 실질 비교 단면. 뒤쪽 공혈아 영역은 두껍고 밝고 앞쪽 수혈아 영역은 얇고 어둡습니다. 원문에는 모체 기준 탐촉자 방향이 표시되지 않았습니다.',credit:'Klaritsch, 2026 · Fig. 5 왼쪽 패널 발췌',url:tapsImages,licenseUrl:cc('by')},
      {file:'cases/verified-obstetric-taps-placenta-32w3.webp',stages:[3],views:['placenta'],caption:'32주 3일 단일융모막 쌍태의 태반 실질 비교 단면. 오른쪽 공혈아 영역(D)이 왼쪽 수혈아 영역(R)보다 두껍고 밝습니다. 원문에는 모체 기준 탐촉자 방향이 표시되지 않았습니다.',credit:'Bae 등, 2016 · Fig. 1, 바깥 여백 제거',url:pmc(5120076,'F1'),licenseUrl:cc('by-nc','3.0')}
    ]
  },
  {
    name:'TAPS 수혈아의 별이 빛나는 하늘 모양 간 · Starry-sky liver',
    views:['abdomen','target-abdomen','chorionicity'], stages:late,
    sign:'수혈아의 어두워진 간 실질을 배경으로 문맥 분지의 벽이 유난히 밝게 두드러집니다.',
    next:'쌍태 사이의 간 에코와 태반을 비교하고 양측 MCA-PSV를 확인합니다. 단태아에서도 비슷한 간 에코가 나타날 수 있습니다.',
    source:tapsSource, sourceLabel:'Tollenaar 등 · 수혈아 간 영상 분석',
    rate:frequency('간 영상을 평가할 수 있었던 TAPS 수혈아','53 / 80명 (66%)','TAPS 91임신 중 간 기록이 누락되거나 판독이 어려운 11건은 이 분석에서 제외했습니다.',tapsSource,'Tollenaar 등 · 간 소견 분석'),
    figure:{url:tapsFigure,label:'Fig. 1c · 수혈아의 간과 문맥 분지'},

    photos:[
      {file:'cases/inline-taps-liver-19w.jpg',stages:[2],views:['abdomen'],caption:'19주 0일 수혈아 복부 횡단면. 어두운 간 실질에 문맥 가지의 벽이 밝게 드러나 별이 흩어진 듯 보입니다.',credit:'Klaritsch, 2026 · Fig. 5 오른쪽 패널 발췌',url:tapsImages,licenseUrl:cc('by')},
      {file:'cases/verified-obstetric-taps-liver-33w3.webp',stages:[3],views:['abdomen'],caption:'33주 3일 수혈아(F1)의 복부둘레 측정 횡단면. 간 실질에서 밝은 문맥 가지가 두드러집니다. 촬영 주수는 원본 상단의 GA 표기를 따랐습니다.',credit:'Zhang 등, 2025 · Fig. 1C의 복부 단면 발췌',url:taps33,licenseUrl:cc('by')}
    ]
  },
  {
    name:'작은 쌍태아 제대동맥의 간헐적 이완기말 혈류 소실·역류 · Type III selective FGR',
    views:['chorionicity','free-cord','abdomen'], stages:late,
    sign:'단일융모막 쌍태의 복부둘레와 추정체중을 비교한 뒤 작은 태아의 제대동맥에서 여러 주기의 파형을 기록합니다. 순방향 이완기말 혈류와 소실 또는 역류가 주기적으로 교대합니다.',
    next:'작은 태아의 제대를 정확히 식별하고 충분히 긴 기록을 확보합니다. 지속적으로 소실 또는 역류하는 II형과 구분합니다.',
    source:pmc(12087895), sourceLabel:'Mazer Zumaeta 등 · sFGR 분류 및 도플러 증례',
    rate:frequency('단일융모막 선택적 성장제한군의 III형','65 / 134임신','18–26주에 진단된 선택적 성장제한 임신을 분류한 연구입니다. 일반 쌍태임신의 비율과 구분됩니다.','https://doi.org/10.1002/uog.4046','Gratacós 등 · 원 분류 코호트'),
    figure:{url:pmc(12087895,'F3'),label:'Fig. 3 · 작은 태아의 제대동맥 펄스도플러'},

    photos:[
      {file:'cases/inline-sfgr-iii.jpg',stages:[2],views:['doppler:ua'],caption:'17주 3일, 작은 쌍태아(A)의 제대동맥 펄스도플러입니다. 여러 심박을 따라가며 이완기말 혈류가 순방향인 구간과 소실되거나 역류하는 구간이 교대하는지 보세요.',credit:'Ghosh 등, 2023 · Fig. 3',url:'https://www.ijcriog.com/archive/article-full-text/100144Z08DG2023#f3',licenseUrl:cc('by')},
      {file:'cases/verified-obstetric-sfgr3-33w5.webp',stages:[3],views:['doppler:ua'],caption:'33주 5일 작은 쌍태아의 제대동맥 펄스도플러. 이완기말 혈류가 기준선까지 사라졌다가 다음 주기들에서 다시 나타납니다. 촬영 주수는 원본 상단의 GA 표기를 따랐습니다.',credit:'Santhanam 등, 2022 · Fig. 3, 제대동맥과 파형 영역 발췌',url:'https://www.intechopen.com/chapters/84640#F3',licenseUrl:cc('by','3.0')}
    ]
  },
  {
    name:'태반 아래 자궁근층 얇아짐 · Myometrial thinning in PAS',
    views:['placenta','pas'], stages:late,
    sign:'태반과 장막 사이 자궁근층의 가장 얇은 부위가 1 mm 미만이거나 분간하기 어려워집니다.',
    next:'전벽 하부와 제왕절개 흉터를 여러 각도로 확인합니다. 자궁 하부가 얇아지는 임신 후기에는 태반 열공이나 혈관 소견도 함께 확인합니다.',
    source:pmc(13695033), sourceLabel:'Dall’Asta 등 · 유착태반의 초음파 표지',
    rate:pasRate('45 / 63건',4),
    photos:[image('pas-myometrium.webp',[],'태반 아래 근층 두께를 잰 위치가 노란색으로 표시되어 있습니다.','Dall’Asta 등, 2026 · Fig. 3 원본',pmc(13695033,'pmf270489-fig-0003'),cc('by-nc-nd'))]
  },
  {
    name:'자궁–방광 경계선 단절 · Bladder wall interruption in PAS',
    views:['placenta','pas'], stages:late,
    sign:'자궁 장막과 방광 후벽 사이의 밝은 선이 국소적으로 끊깁니다. 주변의 연속된 경계와 비교해 위치와 길이를 기록합니다.',
    next:'방광을 적절히 채우고 탐촉자 각도와 압력을 바꿔 다시 봅니다. 이 소견 하나로 방광 조직의 침범 깊이를 판정할 수 없습니다.',
    source:pmc(13627801), sourceLabel:'Zeng 등 · 유착태반 영상 소견',
    rate:pasRate('24 / 63건',1),
    photos:[image('pas-bladder.webp',[],'노란 표시 부위에서 밝은 방광 경계선이 끊겨 보입니다.','Zeng 등, 2026 · Fig. 1c 발췌',pmc(13627801,'fig0005'),cc('by-nc'))]
  },
  {
    name:'자궁–방광 사이 과혈관성 · Uterovesical hypervascularity',
    views:['placenta','pas'], stages:late,
    sign:'색도플러에서 자궁 전벽과 방광 후벽 사이로 여러 방향의 혈관 신호가 빽빽하게 보입니다.',
    next:'색 번짐을 줄인 뒤 태반 아래 혈류와 자궁–방광 경계의 혈류를 나누어 봅니다. 경계를 건너는 개별 혈관도 따로 확인합니다.',
    source:pmc(13627801), sourceLabel:'Zeng 등 · 유착태반 색도플러 증례',
    rate:pasRate('39 / 63건',4),
    photos:[image('pas-flow.webp',[],'자궁–방광 경계에 모여 있는 혈관을 색도플러로 봅니다.','Zeng 등, 2026 · Fig. 1d 발췌',pmc(13627801,'fig0005'),cc('by-nc'))]
  },
  {
    name:'지속적으로 돌출된 큰 혀 · Macroglossia',
    views:['facialprofile','profile','oral-ears'], stages:late,
    sign:'측면과 입술 정면에서 입안에 들어가지 않는 큰 혀가 반복 관찰됩니다. 움직임을 보면서 입을 벌리거나 잠시 혀를 내민 프레임과 구분합니다.',
    next:'복벽, 신장 크기, 복부둘레와 양수량을 같이 평가합니다. 과성장이나 제대탈장이 동반되면 Beckwith–Wiedemann 증후군 등의 가능성을 살핍니다.',
    source:pmc(12075991), sourceLabel:'Yamamoto 등 · 산전 거대설 증례',
    rate:frequency('주산기 BWS 진단군에서 보고된 거대설','11 / 14명 (78.6%)','단일기관 BWS 증례군으로 산전에 BWS를 진단한 경우는 4명이었습니다. 이 값은 산전 선별 민감도를 뜻하지 않습니다.','https://pubmed.ncbi.nlm.nih.gov/26542939/','Le Vaillant 등 · BWS 14례'),
    photos:[image('macroglossia.jpg',[3],'31주 얼굴 초음파. 입술 밖으로 혀가 돌출되어 있습니다.','Yamamoto 등, 2025 · Fig. 1A 발췌',pmc(12075991,'FIG1'),cc('by'))]
  },
  {
    name:'태아 갑상샘종 · Fetal goiter',
    views:['neck-survey','profile','facialprofile'], stages:late,
    sign:'얼굴 측면에서 턱 아래 앞목이 불룩하면 경부 횡단면으로 전환해 기관 양옆 갑상샘이 대칭적으로 커졌는지 봅니다.',
    next:'갑상샘 크기를 주수와 비교하고 내부 혈류, 목 과신전, 양수량, 심박수를 확인합니다. 갑상샘 기능은 모체 병력과 검사 결과를 함께 해석합니다.',
    source:pmc(10404307), sourceLabel:'Parra Meza 등 · 21주 갑상샘종',
    rate:frequency('태아 경부 종괴 의뢰군의 원인 구성','1 / 18건','경부 종괴로 진단된 단일기관 후향 증례군에서 선천성 갑상샘종이 차지한 비율입니다.',neckSource,'Zhang 등 · 경부 종괴 18례'),
    photos:[image('goiter.jpg',[2],'21주 태아의 목 시상면. 앞목의 갑상샘종이 윤곽을 앞으로 밀어냅니다.','Parra Meza 등, 2023 · Fig. 2',pmc(10404307,'FIG2'),cc('by','3.0'))]
  },
  {
    name:'앞목의 고형·낭성 종괴 · Cervical teratoma',
    views:['neck-survey','profile','facialprofile'], stages:late,
    sign:'앞목을 차지하는 큰 비균질 종괴 안에 고형 조직과 여러 낭성 공간이 섞여 보입니다. 목이 뒤로 젖혀지고 기도나 식도가 밀릴 수 있습니다.',
    next:'경부 종단면과 횡단면에서 종괴의 위치와 기도 주행, 삼킴과 양수량을 평가합니다. 원문 증례는 출생 후 병리로 미성숙 기형종을 확인했습니다.',
    source:neckSource, sourceLabel:'Zhang 등 · 경부 기형종 증례',
    rate:frequency('태아 경부 종괴 의뢰군의 원인 구성','1 / 18건','경부 종괴로 진단된 단일기관 18례 중 기형종이 1례였습니다.',neckSource,'Zhang 등 · 경부 종괴 18례'),
    photos:[image('teratoma.jpg',[2],'23주 2D 초음파. 두 방향에서 앞목 종괴 안의 고형부와 낭성부를 비교합니다.','Zhang 등, 2025 · Fig. 5a–b 발췌',pmc(12391094,'F5'),cc('by'))]
  },
  {
    name:'융모막 융기 · Chorionic bump',
    views:['placenta','placental-insertion'], stages:[1],
    sign:'초기 임신낭의 융모막 표면에서 불룩한 종괴가 낭 안으로 돌출합니다. 내부 에코는 다양하며 색도플러에서 내부 혈류가 보이지 않는지 확인합니다.',
    next:'난황낭이나 배아와의 위치 관계, 태아 심박동을 기록합니다. 융모막과 자궁벽 사이에 퍼지는 융모막하혈종과 위치를 비교합니다.',
    source:pmc(6029338), sourceLabel:'Younesi 등 · 초기 질식 초음파 연구',
    rate:frequency('1분기 검사군 내 관찰 빈도','8 / 1,900건 (약 0.4%)','두 기관에서 1분기 질식 초음파를 시행한 임신을 대상으로 한 수치입니다.',pmc(6029338),'Younesi 등 · 연구 결과'),
    photos:[image('chorionic-bump.jpg',[1],'7주 1일 질식 초음파. 융모막에서 임신낭 안으로 돌출한 병변을 확인합니다.','Younesi 등, 2017 · Fig. 1 원본',pmc(6029338,'F1'),cc('by-nc-nd'))]
  },
  {
    name:'1분기 삼첨판 역류 파형 · First-trimester tricuspid regurgitation',
    views:['heart','nt','orthogonal-4cv'], stages:[1],
    sign:'11–13주 6일 심첨 사방단면에서 삼첨판을 가로질러 펄스도플러를 놓습니다. 수축기의 절반 이상 지속되고 최고속도가 60 cm/s를 넘는 역방향 신호를 확인합니다.',
    next:'판막 닫힘 때의 짧은 신호나 인접 대동맥·폐동맥 파형이 섞이지 않았는지 확인합니다. 단독으로 염색체 상태를 판정할 수 없습니다.',
    source:'https://old.fetalmedicine.org/fmf-certification-2/tricuspid-flow', sourceLabel:'Fetal Medicine Foundation · 1분기 삼첨판 혈류 획득 기준',
    rate:frequency('11–13주대 선별검사군의 삼첨판 역류','정배수체 181 / 19,614 (0.9%) · 21번 삼염색체 68 / 122 (55.7%)','각 핵형 집단에서 이 파형이 관찰된 비율입니다. 역류가 보였을 때의 개인별 질환 확률과는 분모가 다릅니다.',earlyStudy,'Kagan 등 · 표 1'),
    photos:[image('early-tr.jpg',[1],'13주 21번 삼염색체 증례. 수축기에 기준선 반대쪽으로 길고 빠른 역류 신호가 반복됩니다.','Teixeira 등, 2023 · Fig. 4B 발췌',pmc(10280996,'F4'),cc('by'))]
  },
  {
    name:'1분기 정맥관 a파 역류 · Reversed ductus venosus a-wave',
    views:['nt','uv-pw'], stages:[1],
    sign:'태아 정중시상에 가까운 단면에서 색도플러로 제대정맥에서 분기하는 좁은 정맥관을 찾습니다. 정맥관 입구에서 심방 수축기의 a파가 기준선을 넘어 반대로 흐르는지 확인합니다.',
    next:'제대정맥이나 간정맥의 파형이 섞이지 않도록 표본용적을 줄여 여러 주기를 확인합니다. NT, 심장 구조, 다른 선별 결과와 함께 해석합니다.',
    source:earlyStudy, sourceLabel:'Kagan 등 · 1분기 도플러 및 선별검사 코호트',
    rate:frequency('11–13주대 선별검사군의 정맥관 a파 역류','정배수체 622 / 19,614 (3.2%) · 21번 삼염색체 81 / 122 (66.4%)','핵형이 확인된 각 집단에서 역류가 관찰된 비율입니다.',earlyStudy,'Kagan 등 · 표 1'),
    figure:{url:'https://www.jcog.com.tr/pdf/?pdf=2ff0bba668fca9f490786f6f336f8d43',label:'Yılmaz Baran 등 · Fig. 2, 21번 삼염색체 태아의 정맥관 역류 파형'},

    photos:[{file:'cases/inline-dv-reversed-12w.png',stages:[1],views:['doppler:dv'],caption:'12주 정맥관 펄스도플러. 왼쪽 파형에서 S파와 D파는 기준선 위에 있고 심방 수축기의 a파는 기준선 아래로 내려갑니다. 원문에서 21번 삼염색체가 확인된 증례입니다.',credit:'Murta 등, 2001 · Fig. 1 초음파 영역 발췌',url:'https://www.scielo.br/j/rbgo/a/Z6RxTjR6sGxGJpzv8BSsZ6J/?format=pdf#page=4',licenseUrl:cc('by-nc')}]
  }
];
