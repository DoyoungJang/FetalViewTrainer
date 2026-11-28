// Observed signs prompt a complete fetal echocardiogram; none is a diagnosis from one still.
// Photo stages describe the published case, not the applicability of the teaching sign.
// Empty photo stages mean that gestational age was not reported for that figure.
const isuog='https://www.isuog.org/education/visuog/obstetrics/heart/';
const ase='https://www.asecho.org/wp-content/uploads/2023/07/PIIS0894731723002067-1.pdf';
const tof='https://www.isuog.org/static/uploaded/1b10958f-fd64-4aa7-a04fd60e905bffe2.pdf';
const early='https://pmc.ncbi.nlm.nih.gov/articles/PMC3945260/';
const rhythm='https://pmc.ncbi.nlm.nih.gov/articles/PMC11204159/';
const duct='https://pmc.ncbi.nlm.nih.gov/articles/PMC8189142/';
const daa='https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2024.1398623/full';
const by4='https://creativecommons.org/licenses/by/4.0/';
const registry='https://www.cdc.gov/birth-defects/media/pdfs/2026/04/Data-Brief-Birth-Defects-National-Estimates-2018-2022.pdf';
const birthRate=(condition,value)=>({kind:`${condition} 출생 유병률`,value,population:'미국 11개 등록체계, 2018–2022. 생존출생 4,231,701건 분모·모든 임신결과 증례 포함. 초음파 소견 빈도가 아닙니다.',url:registry+'#page=13',label:'CDC/NBDPN 2026 · p.13'});
const firstPatterns='https://pmc.ncbi.nlm.nih.gov/articles/PMC8347903/';
const firstPhoto=(number,caption)=>({file:`cases/heart-herghelegiu2021-fig${number}.jpg`,caption,credit:`Herghelegiu et al. 2021, Figure ${number} · CC BY 4.0`,url:`${firstPatterns}#jcm-10-03206-f00${number}`,licenseUrl:by4,stages:[1]});
const kornPhoto=caption=>({file:'cases/heart-korniluk2026-fig2.webp',caption,credit:'Korniluk et al. 2026, Figure 2 · CC BY 4.0',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13565941/#jcm-15-06560-f002',licenseUrl:by4,stages:[1]});
const arrhythmiaPhoto=(number,caption)=>({
 file:`cases/heart-pmc11204159-jcdd-11-00163-f${number}.jpg`,caption,
 credit:`Killen & Strasburger 2024, Figure ${Number(number)} · CC BY 4.0`,
 url:`${rhythm}#jcdd-11-00163-f${number}`,licenseUrl:by4,stages:[]
});

export default [
 {
  views:['bicaval','uv-pw'],stages:[1],name:'제대정맥의 하대정맥 직접 유입 · Extrahepatic umbilical venous drainage',
  sign:'하대정맥 유입부를 복부 쪽으로 따라가면 제대정맥이 정맥관을 거치지 않고 하대정맥에 직접 연결될 수 있습니다.',
  next:'양대정맥면에서 IVC–우심방 연결을 확인한 뒤 복부 시상 컬러로 전환해 제대정맥·간내 문맥·정맥관을 추적합니다. 정맥관 신호가 한 프레임에 잡히지 않는 것만으로 무형성을 진단할 수 없습니다.',
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770524/',sourceLabel:'Souka et al., 2022 · 초기 정맥관 검사',
  rate:{kind:'11–13주 검사군에서 정맥관 무형성 빈도',value:'13 / 8,304 (0.15%)',population:'두 기관에서 정맥관 컬러 검사를 받은 태아. 이 수치는 모든 배액 형태의 무형성을 포함하며 이 중 약 1/3에서 하대정맥 유입을 관찰했습니다.',url:'https://pubmed.ncbi.nlm.nih.gov/36569677/',label:'Souka et al., 2022'},
  photos:[{file:'cases/heart-PMC9770524-fig2.jpg',stages:[1],caption:'11–13주 검사군. 복부 시상 컬러 보조면에서 검은 화살표가 하대정맥으로 직접 들어가는 제대정맥을 표시합니다. 개별 촬영 주수 미보고.',credit:'Souka et al., 2022 · Fig. 2 · CC BY 3.0',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9770524/#FIG2',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}]
 },
 {
  views:['threevpa','threev','lvot','rvot'],stages:[1],name:'초기 폐동맥–대동맥 크기 불균형 · Early pulmonary artery disproportion',
  sign:'폐동맥 줄기가 대동맥보다 가늘고 유출로를 추적했을 때 대동맥 기승과 유출부 심실중격 결손이 같이 보이면 팔로 사징을 의심합니다.',
  next:'회색조와 컬러로 반월판 기시와 폐동맥 분지를 확인합니다. 1분기 해상도와 컬러 번짐을 고려하고 중기 심초음파에서 재평가합니다.',
  source:tof,sourceLabel:'Yoo et al. · TOF의 혈관 크기와 유출로 소견',rate:birthRate('TOF','4.9/10,000 (95% CI 4.7–5.1)'),
  figure:{url:'https://www.glowm.com/article/heading/vol-18--ultrasound-in-obstetrics--firsttrimester-ultrasound-examination-of-fetal-anatomy/id/419353#:~:text=Tetralogy%20of%20Fallot%20(TOF)%20in%20a',label:'Video 20a · 13주 5일, 작은 폐동맥과 대동맥 기승을 보여주는 연속 영상'}
 },
 {
  views:['heart','orthogonal-4cv'],name:'공통 방실접합부 · Atrioventricular septal defect (AVSD)',
  sign:'심장 십자부(crux)가 정상적으로 이어지지 않고, 낮은 심방중격 결손·유입부 VSD와 공통 방실판막이 보입니다.',
  next:'판막의 열림·닫힘과 부착 높이를 여러 단면에서 확인합니다. dropout과 구분하며, 부분형은 두 유입 혈류가 분리될 수 있습니다.',stages:[2,3],
  source:isuog+'abnormal-4-chamber-view/septal-defects/atrioventricular-septal-defect.html',sourceLabel:'ISUOG VISUOG · AVSD / Diagnosis',
  rate:birthRate('AVSD','6.3/10,000 (95% CI 6.1–6.6)'),
  photos:[{file:'cases/verified-avsd-4cv-30w6.jpg',stages:[3],views:['heart'],lessonIds:['4ch','4ch-ed'],
    caption:'30주 6일, 이완기 사강단면. 실제 STIC 초음파 볼륨에서 재구성한 색도플러로 공통 방실판막을 지나는 H자 유입이 보입니다. 이완기 내의 세부 시점은 미보고입니다.',
    credit:'Malho et al. 2024, Fig. 2A · CC BY 4.0',url:'https://doi.org/10.36660/abc.20230580i',licenseUrl:by4}, {file:'cases/heart-pmc6207888-fig2.jpg',caption:'27주 2일, 완전형 AVSD 쌍태아의 4CV. a·c: 중격 결손, b·d: 방실판막 역류. c의 결손 사이 dropout은 하나의 큰 구멍처럼 보이는 인공물입니다.',credit:'Ling & Dayan 2018, Figure 2 · CC BY (원문 표기)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6207888/#fig2',licenseUrl:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6207888/#clp_a',stages:[2]}]
 },
 {
  views:['heart'],name:'초기 방실중격 결손 의심 · Early AVSD suspicion',
  sign:'초기 4CV에서 심장 중심부의 정상 분리가 불분명하고 색도플러 유입 혈류가 중앙에서 서로 통합니다.',
  next:'11–14주 증례의 단서입니다. 작은 구조와 색 번짐 때문에 확진할 수 없으며 전문 초기 심초음파와 중기 재평가가 필요합니다.',stages:[1],
  source:early,sourceLabel:'Drăgușin et al. 2012 · 11–14주 구조 이상 증례',
  rate:birthRate('AVSD','6.3/10,000 (95% CI 6.1–6.6)'),
  photos:[kornPhoto('11+0–13+6주 연구의 실제 증례. D: 4CV 색도플러 AVSD(별). F는 RAA, G는 CAT이며 나머지 패널은 다른 이상입니다. 개별 주수 미기재.')],
  figure:{url:early+'#F1ab',label:'Figure 1 A–B · 초기 AVSD의 색도플러; 개별 주수 미기재'}
 },
 {
  views:['heart','vessels','aoarch'],name:'초기 좌심계 불균형 · Early left-heart disproportion',
  sign:'4CV의 좌심실 폭과 3VT의 좌측 유출 혈류가 우측보다 현저히 작습니다.',
  next:'초기 증례에서 보인 단서이며 비스듬한 단면·부적절한 색 설정을 먼저 배제합니다. 판막·유출로·궁을 추적해 원인을 구분합니다.',stages:[1],
  source:early,sourceLabel:'Drăgușin et al. 2012 · 초기 좌심계 저형성 증례',
  rate:birthRate('감별 질환 CoA','5.8/10,000 (95% CI 5.5–6.0)'),
  photos:[firstPhoto(1,'1분기 4CV 모음: D의 작은 좌심실이 해당 단서입니다. A는 정상, C는 공통 유입, E는 한쪽 유입만 보이는 별도 패턴. 개별 주수 미기재.')],
  figure:{url:early+'#F3',label:'Figure 3 · 초기 4CV(A–B)와 3VT(C–D)의 작은 좌심계; 개별 주수 미기재'}
 },
 {
  views:['heart','lvot','vessels','aoarch'],name:'초기 좌심실 유입 소실 · Early HLHS suspicion',
  sign:'초기 4CV에서 한쪽 심실만 채워지고, 3VT에서는 곧게 주행하는 하나의 우세 혈관만 보입니다.',
  next:'HLHS와 다른 단심실 연결을 감별합니다. 승모판·대동맥판·궁의 혈류를 전문 심초음파로 확인해야 합니다.',stages:[1],
  source:firstPatterns,sourceLabel:'Herghelegiu et al. 2021 · 초기 심장기형 29예 / Table 2',
  rate:birthRate('HLHS','2.6/10,000 (95% CI 2.4–2.7)'),
  photos:[firstPhoto(1,'1분기 4CV의 E: 한쪽 심실 유입만 관찰. 다른 패널은 별도 패턴이며 개별 주수 미기재.')]
 },
 {
  views:['vessels','aoarch','ductarch'],name:'초기 기관 주위 U자 배열 · Early right aortic arch suspicion',
  rate:{"kind": "1분기 검사군 내 고립성 우측궁 빈도", "value": "18 / 33,202 (10,000건당 5.4)", "population": "11+0–13+6주에 선별검사를 받은 단태임신. 이중궁은 별도로 집계했습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/31578117/", "label": "Vigneswaran et al. · 1분기 코호트"},
  sign:'초기 3VT에서 대동맥궁이 기관 오른쪽에 있고 좌측 동맥관과 U자 배열을 이룹니다.',
  next:'3VT의 의심 단서입니다. 궁 장축·분지·동맥관 연결을 전문 검사로 확인하며 모든 우측 궁이 혈관륜은 아닙니다.',stages:[1],
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13565941/',sourceLabel:'Korniluk et al. 2026 · 11+0–13+6주 연구 / Figure 2F',
  photos:[kornPhoto('F: 초기 3VT의 RAA와 U자 배열. 11+0–13+6주 연구이며 개별 주수 미기재. 장축궁 사진은 아니며 나머지 패널은 다른 증례입니다.')]
 },
 {
  views:['lvot','rvot','vessels'],name:'초기 하나의 굽은 종격 혈관 · Early TGA suspicion',
  sign:'양 심실 유입이 보이지만 초기 3VT에는 곡선형 우세 혈관 하나만 관찰됩니다.',
  next:'선택된 TGA 증례의 단서입니다. LVOT·RVOT 기시와 분지를 추적해야 하며 한 혈관만 보인다고 TGA를 확진하지 않습니다.',stages:[1],
  source:firstPatterns,sourceLabel:'Herghelegiu et al. 2021 · 초기 TGA 증례 / Figure 2D',
  rate:birthRate('d-TGA','2.6/10,000 (95% CI 2.4–2.7)'),
  photos:[firstPhoto(2,'1분기 3VT의 D: 굽은 단일 우세 혈관. A는 정상이며 나머지는 별도 패턴. 개별 주수 미기재; LVOT·RVOT 직접 사진은 아닙니다.')]
 },
 {
  views:['lvot','rvot','vessels','pa-bifurcation'],name:'초기 단일 동맥에서 나오는 폐동맥 · Early common arterial trunk suspicion',
  sign:'초기 3VT에서 곧은 우세 동맥 하나가 보이고 폐동맥 분지가 그 혈관에서 나옵니다.',
  next:'이 연구의 단일 증례는 중기 전문 심초음파로 확인했습니다. 다른 원추동맥간 이상과 감별이 필요합니다.',stages:[1],
  source:firstPatterns,sourceLabel:'Herghelegiu et al. 2021 · 초기 CAT 증례 / Figure 3',
  rate:birthRate('Common truncus','0.7/10,000 (95% CI 0.6–0.7)'),
  photos:[firstPhoto(3,'1분기 3VT: A 폐동맥 분지, B 곧은 우세 동맥. 개별 주수 미기재.')]
 },
 {
  views:['heart','orthogonal-4cv','low-sax'],name:'근육부 중격 교통 · Muscular ventricular septal defect (VSD)',
  sign:'근육부 중격의 국소 단절이 다른 방향에서도 재현되고, 색도플러에서 그 위치를 통과하는 혈류가 보입니다.',
  next:'측방 4CV와 심실 단축면으로 위치를 확인합니다. 평행 입사에 의한 dropout·색 번짐을 배제하며, 작은 VSD는 보이지 않을 수 있습니다.',stages:[2,3],
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10493366/',sourceLabel:'Hata et al. 2023 · 작은 VSD의 양방향 단락 증례',
  rate:{kind:'완전 추적된 근육부 VSD군의 결과',value:'출생 후 1년 내 폐쇄 33/44 (75%)',population:'터키, 2007.8–2012.7의 단독 근육부 VSD 76태아 중 1년 추적 완료 44명. 31명 추적 소실·1명 사망; 출생 유병률이 아닙니다.',url:'https://pubmed.ncbi.nlm.nih.gov/24976775/',label:'Erol et al. 2014 · Results'},
  figure:{url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10493366/#ajum12351-fig-0003',label:'Figure 3 · 28주 4일, 4CV 색도플러의 근육부 VSD 양방향 혈류; 단축면 사진은 아님'}
 },
 {
  views:['lvot','rvot','high-sax','pa-bifurcation'],name:'평행 대혈관과 심실–동맥 불일치 · Transposition of the great arteries (TGA)',
  sign:'두 대혈관이 교차하지 않고 나란히 주행하며, 좌심실에서 나온 혈관이 좌·우 폐동맥으로 분지하고 대동맥은 우심실에서 나옵니다.',
  next:'분지를 이용해 혈관 이름을 확인하고 각 심실 기시를 끝까지 추적합니다. 평행 주행만으로 TGA를 확진하지 않으며 정상 4CV도 배제 근거가 아닙니다.',stages:[2,3],
  source:isuog+'abnormal-outflow-tracts/transposition-of-the-great-arteries.html',sourceLabel:'ISUOG VISUOG · TGA / Sonographic findings',
  rate:birthRate('d-TGA','2.6/10,000 (95% CI 2.4–2.7)'),
  photos:[{file:'cases/heart-masci2024-fig3.webp',caption:'24주 6일 복합 TGA 증례. A: 장축의 앞쪽 Ao·뒤쪽 PA와 VSD, B: 비스듬한 궁 단면의 DAA. 폐동맥판 이상·협착도 동반하며 단순 TGA 예시는 아닙니다.',credit:'Masci et al. 2024, Figure 3 · CC BY 4.0',url:'https://www.frontiersin.org/journals/cardiovascular-medicine/articles/10.3389/fcvm.2024.1351530/full#F3',licenseUrl:by4,stages:[2]}]
 },
 {
  views:['lvot','high-sax'],name:'대동맥 기승과 유출부 중격 결손 · Tetralogy of Fallot (TOF) suspicion',
  sign:'LVOT에서 대동맥근이 VSD 위에 걸쳐 양 심실 쪽으로 열리고, 높은 단축면에서 유출부 중격 편위와 폐동맥하 협착이 보입니다.',
  next:'폐동맥판·주폐동맥·심실 기시를 함께 확인해 TOF와 DORV 등을 구분합니다. 협착 정도는 임신 중 변할 수 있습니다.',stages:[2,3],
  source:tof,sourceLabel:'Yoo et al. 1999 · 태아 TOF 20예 / Figures 4, 7',
  rate:birthRate('TOF','4.9/10,000 (95% CI 4.7–5.1)'),
  figure:{url:tof+'#page=3',label:'Figure 4 · LVOT의 VSD와 대동맥 기승; 개별 주수 미기재 (Figure 7 단축면은 p.5)'}
 },
 {
  views:['threev','threevpa','rvot'],name:'작은 폐동맥과 큰 대동맥 · TOF-associated great-artery disproportion',
  sign:'3VV에서 주폐동맥이 상행대동맥보다 작고, 대동맥이 앞쪽·폐동맥이 뒤쪽으로 어긋나 보일 수 있습니다.',
  next:'정확한 단면·주수별 크기를 확인하고 VSD·대동맥 기승·유출로 협착을 찾습니다. PA/Ao 불균형 하나로 TOF를 진단하지 않습니다.',stages:[2,3],
  source:tof,sourceLabel:'Yoo et al. 1999 · Table 2, Figure 5',
  rate:{kind:'확진 질환군 내 소견 관찰률',value:'20/20 (100%)',population:'한국 Samsung Cheil/Sejong, 1995.8–1997.12; 산전 TOF 중 출생 후 또는 부검으로 확인된 20태아. 작은 PA·큰 Ao 소견이며 선별검사 민감도나 출생 유병률이 아닙니다.',url:tof,label:'Yoo et al. 1999 · Table 2'},
  figure:{url:tof+'#page=4',label:'Figure 5 · 3VV의 작은 주폐동맥·큰 상행대동맥; 개별 주수 미기재'}
 },
 {
  views:['rvot','threevpa','high-sax'],name:'폐동맥판 돔 모양과 협착 후 확장 · Valvular pulmonary stenosis',
  sign:'폐동맥판이 두껍고 수축기에 돔처럼 제한적으로 열리며, 판막 직후 주폐동맥 확장과 난류가 동반될 수 있습니다.',
  next:'판막 형태·각도를 보정한 속도·동맥관 흐름을 함께 확인합니다. PA 직경은 판륜 직경과 구별하고, 경증은 놓치거나 이후 진행할 수 있습니다.',stages:[2,3],
  source:isuog+'abnormal-outflow-tracts/pulmonary-stenosis.html',sourceLabel:'ISUOG VISUOG · Pulmonary stenosis / Ultrasound findings',
  rate:birthRate('폐동맥판 폐쇄·협착 합산','11.3/10,000 (95% CI 11.0–11.7; 협착 단독 수치 아님)'),
  figure:{url:'https://link.springer.com/article/10.1186/s12887-025-06078-6/figures/2',label:'Figure 2 · 산전 폐동맥 혈류 속도 상승. 19주 진단 증례이나 해당 촬영 주수 미기재; 판막 돔 형태 사진은 아님'}
 },
 {
  views:['pa-bifurcation','lvot','rvot','threev'],name:'하나의 동맥간에서 나오는 폐동맥 · Common arterial trunk suspicion',
  sign:'심실 위에서 하나의 큰 동맥간과 하나의 반월판만 확인되고, 폐동맥 분지가 그 동맥간에서 직접 나옵니다.',
  next:'폐동맥 기시를 직접 추적하고 TOF/폐동맥폐쇄 및 다른 유출로 이상과 구분합니다. 단면에서 두 번째 혈관이 안 보이는 것만으로 확진하지 않습니다.',stages:[2,3],
  source:isuog+'abnormal-outflow-tracts.html',sourceLabel:'ISUOG VISUOG · Abnormal outflow tracts / Common arterial trunk',
  rate:birthRate('Common truncus','0.7/10,000 (95% CI 0.6–0.7)'),
  figure:{url:'https://www.mdpi.com/2077-0383/13/20/6143#fig_body_display_jcm-13-06143-f002',label:'Wittek et al. 2024, Figure 2 · 22+0주 type 1 동맥간, 2D(a–b)·색도플러(c)'}
 },
 {
  views:['vessels','aoarch'],name:'기관 오른쪽 대동맥궁 · Right aortic arch',
  rate:{"kind": "중기 검사군 내 고립성 우측궁 빈도", "value": "23 / 43,083 (0.05%)", "population": "두 센터의 18–22주 정규 형태 선별검사. 다른 심장 결손과 동반된 우측궁까지 포함한 수치는 아닙니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/26918379/", "label": "중기 형태 선별 코호트"},
  sign:'3VT에서 대동맥궁이 기관 오른쪽을 지납니다. 좌측 동맥관이 함께 있으면 기관 주위에 U자 배열이 보일 수 있습니다.',
  next:'궁의 분지·동맥관 쪽·하행대동맥을 추적해 혈관륜 여부를 확인합니다. 우측 대동맥궁 모두가 혈관륜은 아닙니다.',stages:[2,3],
  source:isuog+'abnormal-3-vessels-view.html',sourceLabel:'ISUOG VISUOG · Abnormal three-vessel view / Aortic arch',
  figure:{url:tof+'#page=4',label:'Figure 6b · 태아 횡단 대동맥궁면에서 기관 오른쪽 궁; 개별 주수 미기재'}
 },
 {
  views:['vessels','aoarch'],name:'기관을 둘러싼 두 궁 · Double aortic arch (DAA)',
  sign:'상행대동맥이 좌·우 궁으로 갈라지고 기관 양쪽을 돌아 하행대동맥으로 합쳐져 O자 혈관륜을 만듭니다.',
  next:'연속 단면에서 두 궁과 분지를 확인합니다. 작은 궁·폐쇄 구간은 산전에 불분명할 수 있어 출생 후 해부학 확인이 필요합니다.',stages:[2,3],
  source:daa,sourceLabel:'Jiang et al. 2024 · DAA 31태아 연구 / Figure 4',
  rate:{kind:'DAA군 내 좌궁 우세형 분포',value:'2/31 (6.5%)',population:'중국 Fujian 단일기관, 2011–2023의 DAA 31태아 중 좌궁 우세형. 아래 사진의 형태에 대한 비율이며 출생 유병률이 아닙니다.',url:daa,label:'Jiang et al. 2024 · Results'},
  photos:[{file:'cases/heart-jiang2024-daa-fig4.webp',caption:'좌궁 우세 DAA. A–B: 3VT의 O자 혈관륜, C: 대동맥궁 장축 색도플러. 해당 태아의 주수는 그림 설명에 미기재.',credit:'Jiang et al. 2024, Figure 4 · CC BY 4.0',url:daa+'#F4',licenseUrl:by4,stages:[]}]
 },
 {
  views:['aoarch','vessels','threev','heart'],name:'작은 대동맥궁·협부 · Coarctation of the aorta suspicion',
  sign:'우심실·폐동맥에 비해 좌심실·대동맥이 작고, 횡대동맥궁 또는 협부의 국소 협소가 보입니다.',
  next:'궁의 연속성·분지·혈류 및 주수별 계측을 함께 평가합니다. 크기 불균형은 간접 단서이며 산전 위양성·위음성이 있어 추적이 필요합니다.',stages:[2,3],
  source:isuog+'abnormal-4-chamber-view/cardiac-disproportion/coarctation-of-the-aorta.html',sourceLabel:'ISUOG VISUOG · Coarctation / Diagnosis',
  rate:birthRate('CoA','5.8/10,000 (95% CI 5.5–6.0)'),
  photos:[{file:'cases/heart-yonehara2022-fig1.jpg',caption:'35주 대동맥궁 장축의 다소 작은 협부(3.8 mm, 원문 z −2.4). 출생 후 동맥관이 닫히며 CoA가 뚜렷해진 증례로, 이 계측값은 보편적 진단 기준이 아닙니다.',credit:'Yonehara et al. 2022, Figure 1 · CC BY 4.0',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9650936/#FIG1',licenseUrl:by4,stages:[3]}]
 },
 {
  views:['ductarch','rvot','threev'],name:'국소 동맥관 협착 · Ductus arteriosus constriction',
  rate:{"kind": "3분기 심초음파 검사군의 빈도", "value": "435 / 16,079 (2.7%)", "population": "브라질 한 기관의 11년간 3분기 심초음파 편의표본. 동반 기형을 제외한 자료로 일반 임신 집단에 직접 적용할 수 없습니다.", "url": "https://abccardiol.org/wp-content/uploads/2021/07/Revista_ABC_ingles_MAIO_ok.x47225.pdf", "label": "브라질 태아심장학 지침 · 해당 기관 자료"},
  sign:'동맥관의 국소 내강이 좁고 그 부위에 가속된 혈류가 나타나며, 우심실 부담·삼첨판 역류가 동반될 수 있습니다.',
  next:'동맥관 PW의 수축기·이완기 속도와 PI, 우심실 기능을 함께 평가합니다. 단일 2D 내강 크기나 난류만으로 확진하지 않습니다.',stages:[2,3],
  source:duct,sourceLabel:'Battistoni et al. 2021 · 태아 동맥관 수축 증례',
  photos:[{file:'cases/heart-pmc8189142-f0002.jpg',caption:'33주 증례의 동맥관 수축(화살표). A: RVOT, B: 동맥관궁, C: 3VV.',credit:'Battistoni et al. 2021, Figure 2 · CC BY 4.0',url:duct+'#F0002',licenseUrl:by4,stages:[3]}]
 },
 {
  views:['heart'],name:'우심실 비대·확장과 역류 · Right ventricular pressure-load signs',rate:{"kind": "조기 동맥관 폐쇄군 내 우심실 비대", "value": "11 / 15", "population": "태아 동맥관 이상 의뢰 증례군 중 조기 폐쇄 15예에서 관찰한 우심실 비대. 다른 원인의 우심실 압력 부하에는 이 비율을 적용하지 않습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/28745124/", "label": "태아 동맥관 기능이상 의뢰 연구"},
  sign:'우심실 벽이 두껍고 내강이 커지며, 삼첨판 역류 또는 심낭액이 동반됩니다.',
  next:'폐동맥판·동맥관·리듬·심실 기능으로 원인을 구분합니다. 이 사진은 동맥관 수축 증례이며 우심실 비대 자체가 특정 진단은 아닙니다.',stages:[2,3],
  source:duct,sourceLabel:'Battistoni et al. 2021 · Figure 1',
  photos:[{file:'cases/heart-pmc8189142-f0001.jpg',caption:'33주. A: 4CV의 우심실 비대·확장과 소량 심낭액, B: 삼첨판 역류 도플러.',credit:'Battistoni et al. 2021, Figure 1 · CC BY 4.0',url:duct+'#F0001',licenseUrl:by4,stages:[3]}]
 },
 {
  views:['bicaval','situs','heart','threev'],name:'간내 IVC 단절과 기정맥 연속 · Interrupted IVC with azygos continuation',
  rate:{"kind": "산전 검사군 내 진단 빈도", "value": "21 / 28,567 (0.07%)", "population": "태아 검사 후향 연구에서 확인한 하대정맥 단절·기정맥 연속. 동반 기형이 있는 증례를 포함합니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/29609227/", "label": "하대정맥 단절 산전 진단 코호트"},
  sign:'Bicaval 면에서 간내 IVC의 연속성이 끊기고, 횡단면에서 하행대동맥 뒤에 확장된 기정맥이 나란히 보이며 SVC가 커질 수 있습니다.',
  next:'기정맥이 SVC로 이어지는 경로를 추적하고 심방·복부 배열을 평가합니다. 단독 변이도 가능하며 이 소견만으로 이소성증을 확진하지 않습니다.',stages:[2,3],
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3959062/',sourceLabel:'Giang et al. 2014 · 산전 IVC 단절 증례',
  figure:{url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3959062/#F3',label:'Figure 3 · 25주 bicaval 면의 간내 IVC 단절과 확장 기정맥 (Figures 1–2 횡단면)'}
 },
 {
  views:['threev','vessels','bicaval'],name:'좌측 추가 정맥 · Persistent left superior vena cava (PLSVC) suspicion',
  sign:'3VV/3VT에서 폐동맥 왼쪽에 네 번째 혈관이 보이고, 심장 쪽으로 내려가는 정맥 경로가 확인됩니다.',
  next:'관상정맥동·우측 SVC·폐정맥을 추적하여 상행 수직정맥과 구분합니다. 우측 bicaval 면이 정상이어도 좌측 SVC를 배제할 수 없습니다.',stages:[2,3],
  source:isuog+'other/heterotaxy-syndrome.html',sourceLabel:'ISUOG VISUOG · Heterotaxy / Systemic venous connections',
  rate:{kind:'검사집단 내 PLSVC 발견 비율',value:'6/1,897 (원문 0.31%)',population:'루마니아 단일기관의 24개월 산전 이상 선별검사 집단. 두 증례는 재평가 의뢰였으며 일반 출생 유병률이 아닙니다.',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9316240/',label:'Poenaru et al. 2022 · Results'},
  photos:[
   {file:'cases/heart-poenaru2022-fig2.jpg',caption:'22주 1일, 3VT의 네 혈관: 좌측 PLSVC·폐동맥·대동맥궁·우측 SVC.',credit:'Poenaru et al. 2022, Figure 2 · CC BY 4.0',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9316240/#jcm-11-04020-f002',licenseUrl:by4,stages:[2]},
   {file:'cases/heart-poenaru2022-fig4.jpg',caption:'같은 22주 1일 증례의 PLSVC 시상면 pipe sign. 붉은 윤곽은 원문 저자의 표시이며 우측 bicaval 면은 아닙니다.',credit:'Poenaru et al. 2022, Figure 4 · CC BY 4.0',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9316240/#jcm-11-04020-f004',licenseUrl:by4,stages:[2]}
  ]
 },
 {
  views:['situs','bicaval'],name:'대동맥 옆 반기정맥 · Hemiazygos continuation / systemic venous anomaly',
  rate:{"kind": "선별된 심초음파군의 관련 변이 빈도", "value": "14 / 7,250 (0.19%)", "population": "심장 내 구조가 정상인 IVC 단절과 기정맥 또는 반기정맥 연속을 합산한 수치입니다. 반기정맥 단독 빈도는 제시되지 않았습니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/35355279/", "label": "태아 심초음파 증례군, 2022"},
  sign:'상복부 횡단면에서 대동맥 옆에 추가 정맥이 보이고 정상 IVC 경로가 확인되지 않습니다.',
  next:'추가 혈관을 반기정맥·PLSVC까지 추적해 연결을 확인합니다. 횡단면 두 혈관만으로 IVC 단절이나 이소성증을 확진하지 않습니다.',stages:[2,3],
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9316240/',sourceLabel:'Poenaru et al. 2022 · Case 3 / Figures 10–13',
  photos:[{file:'cases/heart-poenaru2022-fig10.jpg',caption:'주수 미기재. 상복부 횡단면의 대동맥(Ao)·반기정맥(H)·위(S). IVC 이상·PLSVC·우측 SVC 부재가 함께 있는 증례이며 bicaval 사진은 아닙니다.',credit:'Poenaru et al. 2022, Figure 10 · CC BY 4.0',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9316240/#jcm-11-04020-f010',licenseUrl:by4,stages:[]}]
 },
 {
  views:['pulmonary-veins'],name:'좌심방 뒤 상행 집합혈관 · Anomalous pulmonary venous collector suspicion',rate:{"kind": "중기 저장 영상의 좌심방 뒤 합류부 관찰률", "value": "TAPVR군 6.8% · 대조군 8.3%", "population": "고립성 TAPVR 21예와 대조군 84예를 맞춘 연구의 Table 1 보고값. 이 표지는 두 군에서 유의한 차이가 없었습니다. 상행 혈관과 폐정맥 연결은 표적 영상에서 직접 추적합니다.", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9825205/#tab1", "label": "중기 TAPVR 영상 사례대조 연구"},
  sign:'좌심방 뒤에 별도의 정맥 집합혈관이 있고 머리쪽으로 이어집니다.',
  next:'모든 폐정맥의 배액처를 확인합니다. 일부 정상 좌심방 유입이 보여도 부분 폐정맥 연결 이상을 배제하지 않으며 PLSVC·삼심방심과 구분합니다.',stages:[2,3],
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9316240/',sourceLabel:'Poenaru et al. 2022 · Case 4 / Figures 16–17',
  photos:[{file:'cases/heart-poenaru2022-fig17.jpg',caption:'좌심방 뒤 집합혈관을 보이는 태아 심장 영상. 원문의 PAPVC·삼심방심 의심 증례이며 그림의 정확한 주수·표준 단면은 미기재; 물음표도 원문 표시입니다.',credit:'Poenaru et al. 2022, Figure 17 · CC BY 4.0',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9316240/#jcm-11-04020-f017',licenseUrl:by4,stages:[]}]
 },
 {
  views:['situs'],name:'심장·복부 좌우 배열 불일치 · Abnormal situs / heterotaxy suspicion',
  rate:{"kind": "출생 유병률 · 좌우 배열 기형 합계", "value": "생존출생 10,000명당 1.1건", "population": "미국 NBDPS 1998–2007 비증후군성 heterotaxy 378건과 완전내장역위 139건을 합산했습니다. 한 단면의 양성률은 별도입니다.", "url": "https://stacks.cdc.gov/view/cdc/31586", "label": "Lin et al. · 미국 NBDPS"},
  sign:'태아 좌우를 정한 뒤 위와 심첨이 서로 다른 쪽에 있거나, 대동맥·IVC 및 간의 배열이 일반적인 situs solitus와 다릅니다.',
  next:'거울상 배열, 이소성증, 심장 위치 이동을 구분합니다. 위 한 장면으로 심방 이성증이나 비장 상태를 판단하지 않고 전체 연결을 확인합니다.',stages:[1,2,3],
  source:isuog+'other/heterotaxy-syndrome.html',sourceLabel:'ISUOG VISUOG · Heterotaxy / Diagnosis',
  figure:{url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12049186/#j_jou.2025.0012_fig_001',label:'Figure 1 · situs inversus with levocardia, 원문 주수 24.2주; TAPVC 동반 증례'}
 },
 {
  views:['pulmonary-veins','heart'],name:'좌심방 뒤 정맥 합류부 · Total anomalous pulmonary venous connection (TAPVC) suspicion',
  sign:'폐정맥의 좌심방 유입이 확인되지 않고, 좌심방 뒤에 별도 합류부 또는 상·하행하는 수직정맥이 보입니다.',
  next:'저속 색도플러로 각 폐정맥과 최종 배액처를 직접 추적하고 폐쇄 여부를 평가합니다. 단순 미시각화는 확진이 아니며 일부 정상 유입만으로 PAPVC를 배제하지 않습니다.',stages:[2,3],
  source:isuog+'abnormal-4-chamber-view/cardiac-disproportion/tapvr.html',sourceLabel:'ISUOG VISUOG · TAPVC / Diagnosis',
  rate:birthRate('TAPVC','1.5/10,000 (95% CI 1.4–1.6)'),
  figure:{url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12049186/#j_jou.2025.0012_fig_002',label:'Figure 2 · TAPVC 증례의 비정상 혈관, 원문 주수 24.2주; 전체 연결 확인은 본문 참조'}
 },
 {
  views:['low-sax'],name:'국소 심실벽 팽창 · Ventricular aneurysm suspicion',rateNote:"보고된 태아 증례에서는 심실류와 게실을 구분합니다. 확인한 자료에는 같은 기준으로 검사한 전체 태아 수가 없어 심실류 자체의 산전 유병률을 계산할 수 없습니다.",
  sign:'심실 단축면에서 벽의 국소 얇아짐과 바깥쪽 팽창이 보이고 수축 움직임이 주변과 다릅니다.',
  next:'다른 단면과 cine로 실제 병변인지 확인하고 수축성·연결 목·중격을 평가합니다. 드문 증례의 단서로 게실 등과 감별이 필요합니다.',stages:[2,3],
  source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5843455/',sourceLabel:'2018 증례 · Concurrent septal and right ventricular aneurysms',
  figure:{url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5843455/#f1-eajm-50-1-50',label:'Figure 1b · 22주 심실 단축면의 우심실벽 얇아짐·국소 팽창; 1a는 4CV'}
 },
 {
  views:['uv-pw'],name:'제대정맥 박동성 · Umbilical venous pulsations',
  rate:{"kind": "고위험 의뢰군의 도플러 관찰률", "value": "9 / 209 (4.3%)", "population": "24–41주 고위험 의뢰군에서 제대정맥 파형을 평가했습니다. 임신 초기의 생리적 박동과 구분합니다.", "url": "https://pubmed.ncbi.nlm.nih.gov/1477020/", "label": "Pulsatile umbilical venous flow"},
  sign:'보통 연속적인 제대정맥 혈류에 심장 주기와 연동된 반복적 굴곡이 나타납니다.',
  next:'중·후기에는 샘플 위치·움직임을 확인한 뒤 리듬·정맥관·심기능·수종을 함께 평가합니다. UV만으로 부정맥 기전을 판단하지 않습니다.',stages:[2,3],
  source:ase,sourceLabel:'ASE 2023 · Table 12 / Cardiovascular profile; 사진은 Killen & Strasburger 2024',
  photos:[arrhythmiaPhoto('005','주수 미기재. B: UV 박동성, A: 정맥관 왕복 혈류, C: 수종. 짧은 VA 빈맥 증례의 서로 다른 검사입니다.')]
 },
 {
  views:['rhythm'],name:'차단된 심방 이단맥 · Blocked atrial bigeminy',
  sign:'조기 심방수축 뒤에 심실수축이 따라오지 않고, 심방 간격이 짧음–김 패턴으로 반복됩니다.',
  next:'M-mode 또는 동시 심방·심실 도플러로 방실차단과 구분합니다. 심실 박동수만으로 판정하지 않습니다.',stages:[2,3],
  source:rhythm,sourceLabel:'Killen & Strasburger 2024 · Figure 1',
  rate:{kind:'확진 PAC군에서 빈맥 부정맥 발생률',value:'32/939 (3.4%)',population:'네덜란드 Amsterdam 2기관, 2007–2022; 확진 PAC 939태아의 산전·산후 빈맥 부정맥. 차단 이단맥만의 빈도가 아닙니다.',url:'https://pubmed.ncbi.nlm.nih.gov/38030959/',label:'Fetal premature atrial contractions, 2024 · Results'},
  photos:[arrhythmiaPhoto('001','주수 미기재. A: M-mode, B: 간정맥 도플러. a′는 심실로 전달되지 않는 조기 심방수축입니다.')]
 },
 {
  views:['rhythm'],name:'빠른 심방수축과 다대일 전도 · Atrial flutter',
  sign:'심방수축이 매우 빠르고 심실수축보다 많으며, 예시에서는 심방 2회당 심실 1회입니다.',
  next:'심방·심실 빈도와 전도비를 각각 기록하고 기능·수종을 확인합니다. 전도비는 모든 증례에서 2:1인 것은 아닙니다.',stages:[2,3],
  source:rhythm,sourceLabel:'Killen & Strasburger 2024 · Figure 2',
  rate:{kind:'의뢰 빈맥군의 심방조동 구성비',value:'45/159 (28.3%)',population:'Toronto·London·네덜란드 다기관, 1998–2008의 연속 AF/SVT 의뢰 159태아. 전체 임신의 발생률이 아닙니다.',url:'https://pubmed.ncbi.nlm.nih.gov/21931080/',label:'Jaeggi et al. 2011 · Methods and Results'},
  photos:[arrhythmiaPhoto('002','주수 미기재. 심방조동 M-mode에서 심방 움직임이 심실 움직임의 두 배로 보입니다.')]
 },
 {
  views:['rhythm'],name:'짧은 VA 간격 빈맥 · Short-VA supraventricular tachycardia',
  sign:'규칙적 빈맥에서 심실 사건 뒤 다음 심방 사건까지의 VA 간격이 AV 간격보다 짧습니다.',
  next:'동시 유입–유출 또는 SVC–Ao 도플러로 시간 관계를 확인합니다. 심박수 하나로 빈맥 기전을 확정하지 않습니다.',stages:[2,3],
  source:rhythm,sourceLabel:'Killen & Strasburger 2024 · Figure 3',
  rate:{kind:'의뢰 빈맥군의 SVT 전체 구성비',value:'114/159 (71.7%)',population:'Toronto·London·네덜란드 다기관, 1998–2008의 AF/SVT 159태아. 짧은 VA 이외 SVT도 포함하며 일반 발생률이 아닙니다.',url:'https://pubmed.ncbi.nlm.nih.gov/21931080/',label:'Jaeggi et al. 2011 · Methods and Results'},
  photos:[arrhythmiaPhoto('003','주수 미기재. 짧은 VA 빈맥: A는 승모판 유입–대동맥 유출, B는 SVC–Ao 동시 도플러입니다.')]
 },
 {
  views:['rhythm'],name:'심방·심실 해리 · Complete atrioventricular block',
  sign:'심방은 규칙적으로 뛰지만 느린 심실 박동과 독립적으로 움직여 일정한 AV 관계가 없습니다.',
  next:'M-mode/도플러로 독립된 두 리듬을 확인하고 차단된 조기수축과 구분합니다. 심장 구조·기능 및 관련 원인 평가가 필요합니다.',stages:[2,3],
  source:ase,sourceLabel:'ASE 2023 · Rhythm assessment / Figure 15; 사진은 Killen & Strasburger 2024',
  rate:{kind:'고도 AV block군의 모체 항체 연관률',value:'80% (항체 정보가 있는 162임신)',population:'다국가 다기관, 2000–2007의 단독 2·3도 AV block 175태아 연구. anti-Ro/SSA 연관 비율이며 3도 차단의 출생 유병률이 아닙니다.',url:'https://pubmed.ncbi.nlm.nih.gov/21986286/',label:'Eliasson et al. 2011 · Methods and Results'},
  photos:[arrhythmiaPhoto('012','주수 미기재. 3도 AV block: A는 일반 M-mode, B는 색 M-mode로 심방·심실 해리를 보여줍니다.')]
 }
];
