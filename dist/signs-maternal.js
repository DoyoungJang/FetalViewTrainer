const pmc = id => 'https://pmc.ncbi.nlm.nih.gov/articles/' + id + '/';
const pubmed = id => 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/';
const placentaPaper = pmc('PMC9689386');
const pasPaper = pmc('PMC12087432');
const maternal = ['placenta', 'placental-insertion'];
const midLate = [2, 3];
const all = [1, 2, 3];
const rate = (kind, value, population, url, label) => ({kind, value, population, url, label});

function casePhoto(id, number, anchor, stages, caption, credit, license = 'by/4.0') {
  return {file: 'cases/' + id + '-' + number + '.jpg', stages, caption, credit,
    url: pmc(id) + '#' + anchor, licenseUrl: 'https://creativecommons.org/licenses/' + license + '/'};
}
function placentaPhoto(number, stages, caption) {
  const anchor = 'diagnostics-12-02810-f' + String(number).padStart(3, '0');
  return casePhoto('PMC9689386', number, anchor, stages, caption, 'Santana et al., 2022 · Fig. ' + number + ' · CC BY 4.0');
}
function record(views, stages, name, sign, next, photos, rateValue, source = placentaPaper, sourceLabel = 'Santana et al. · 2022') {
  return {views, stages, name, sign, next, photos, rate: rateValue, source, sourceLabel};
}
const insertRate = (value, what) => rate('단태임신 등록 빈도',value,'노르웨이 출생등록 연구에서 확인한 '+what+'의 빈도. 쌍태임신은 별도 집계.',pubmed(23936197),'Ebbing et al., 2013');
const pasRate = n => rate('PAS군 내 소견 관찰 수',n+' / 63명','두 전문 센터의 PAS 의심 임신 78명 중 분만 시 PAS로 확인된 63명의 3분기 검사. Table 3의 실제 관찰 건수.',pasPaper+'#aogs14943-tbl-0003','Bartels et al. · Table 3');
const pasViews = ['placenta','pas'];
const pasFollow = '이전 자궁 수술력·태반 위치와 다른 회색조 및 컬러 소견을 함께 평가합니다.';
const records = [
  record(maternal,all,'막성 제대 삽입 · Velamentous cord insertion','제대 혈관이 태반판에 닿기 전에 갈라져 양막을 따라 주행합니다.','컬러로 태반까지 연속 추적하고 내자궁구 주변 혈관을 확인합니다.',[placentaPhoto(18,[1],'12주. 분리된 제대 혈관과 막 내 삽입부.'),placentaPhoto(6,[2],'20주. 두 엽 사이 막에 삽입되는 제대의 컬러 도플러.')],insertRate('1.5%','막성 삽입')),
  record(maternal,midLate,'변연 제대 삽입 · Marginal cord insertion','제대가 태반판의 가장자리에 직접 연결됩니다.','가장자리까지의 거리와 혈관이 막을 통과하는지 기록합니다.',[placentaPhoto(23,[],'태반 변연의 제대 삽입부. HD-Flow 도플러.')],insertRate('6.3%','변연 삽입')),
  record(maternal,midLate,'분지형 제대 삽입 · Furcate insertion','태반에 닿기 전 동·정맥이 각각의 가지로 벌어져 삽입됩니다.','혈관이 분리되는 지점과 각 가지의 삽입 경로를 추적합니다.',[placentaPhoto(24,[2],'17주경. 태반에 닿기 전 갈라지는 제대 혈관.')],rate('기관 병리 연구 빈도','0.16%','베를린 대학병원 병리 자료, 1993–2016년. 외부 의뢰 증례도 포함한 형태 분석과 기관 내 발생 빈도를 구분.',pubmed(32769224),'Kosian et al., 2020')),
  record(maternal,midLate,'이엽 태반 · Bilobate placenta','비슷한 크기의 태반 조직 두 덩이가 막으로 연결됩니다.','연결 혈관과 제대 삽입부를 찾고 내구를 지나는지 살핍니다.',[placentaPhoto(5,[],'컬러 도플러와 3D 영상으로 확인한 이엽 태반.')],rate('정밀초음파 발견률','129 / 6,454 (2.0%)','2018–2022년 20+0–23+6주 단태임신의 정규 형태 검사.',pubmed(37548399),'Giouleka et al., 2023')),
  record(maternal,midLate,'부속 태반엽 · Succenturiate lobe','큰 주 태반과 떨어진 작은 태반엽이 보이고 두 조직 사이로 막 내 혈관이 이어집니다.','혈관과 내구의 관계를 질식 컬러 도플러에서 확인합니다.',[placentaPhoto(7,[2],'21주. 주 태반과 부속엽 사이의 혈관. 원도판 A·B 초음파 패널 발췌.')],rate('단태임신에서의 빈도','294 / 28,256 (1.04%)','단태임신 코호트에서 확인한 부속 태반엽. 분모는 해당 기관의 단태임신입니다.',pubmed(27172636),'Ma et al., 2016')),
  record(['placenta','cervix'],midLate,'내구를 덮는 태반 · Placenta previa','종단면에서 태반 조직이 내자궁구 위를 덮습니다.','질식 초음파로 태반 끝과 내구를 함께 확인합니다. 중기 저위태반은 후기에 위치가 달라질 수 있습니다.',[placentaPhoto(3,[],'경질 초음파. 위쪽 두 패널은 내구를 덮는 태반, 아래쪽은 저위 예시.')],rate('출생 시 전치태반 유병률','1,000건당 2.65 (95% CI 2.53–2.79)','핀란드 2000–2010년, 22주 이후 단태 분만. 중기 저위태반의 발견률과 분모가 다릅니다.',pubmed(25808834),'핀란드 전국 등록 연구')),
  record(['placenta','vasa-previa','placental-insertion','cervix'],midLate,'내구를 지나는 태아 혈관 · Vasa previa','태반 조직이나 제대의 보호를 받지 않는 혈관이 내구 위 또는 가까운 막 안에 보입니다.','컬러와 펄스 도플러로 태아 동맥 또는 정맥을 확인하고 모체 혈관·일시적 제대 선진과 구분합니다.',[placentaPhoto(17,[2],'24주. 내구 주변의 태아 동맥을 컬러 및 PW로 확인한 III형 증례.'),casePhoto('PMC6878040',1,'ccr32432-fig-0001',[2],'24주 의뢰 증례. 흰 화살표가 내구 위 혈관을 가리킵니다.','Aoki et al., 2019 · Fig. 1 · CC BY 4.0')],rate('임신당 통합 발생률','1,000건당 0.79 (95% CI 0.59–1.01)','2,278,561건의 임신, 전치혈관 1,320건. 개별 연구를 가중한 통합치.',pubmed(37730391),'Zhang et al., 2023')),
  record(['placenta'],midLate,'태반 가장자리의 선반 모양 · Placental shelf','태반 가장자리가 안쪽으로 솟아 얇은 선반처럼 보입니다.','다른 단면에서도 가장자리와 이어지는지 확인합니다. 양막 시트와 감별합니다.',[placentaPhoto(8,[2],'20주. 가장자리 융기와 선형 띠가 보이는 circumvallate placenta 예시.')],rate('초음파 소견 발견률','정밀초음파의 0.20%','2012–2021년 단태임신 연구. 산전 초음파로 분류한 179예이며 병리 확진율과 다릅니다.',pubmed(37336232),'Prenatal Ultrasound Findings of Circumvallate Placenta')),
  record(['placenta'],midLate,'두꺼운 다낭성 태반 · Multicystic placentomegaly','두꺼워진 태반에 크기가 다른 낭성 공간이 포도송이처럼 모여 보입니다. 태반 중간엽 이형성을 감별합니다.','태반 혈관의 분포와 태아 성장을 살피고 포상기태 등 다른 원인을 평가합니다.',[placentaPhoto(11,[2],'15주. 다낭성 공간을 동반한 태반 중간엽 이형성 증례.')],rate('병리 자료 내 질환 빈도','약 0.002% (2 / 약 95,265)','18년간 한 병리과의 추정 태반 검사 수를 분모로 한 중간엽 이형성 빈도.', 'https://doi.org/10.1111/j.1600-0412.2012.01397.x','Placental mesenchymal dysplasia and population incidence')),
  record(['placenta'],midLate,'태반 종괴의 공급 혈관 · Vascular placental mass','태아면에 돌출된 종괴 안으로 공급 혈관과 가지가 이어지면 융모막혈관종을 고려합니다.','혈종과 구별하고 크기·태아 혈류·심장 크기·양수량을 평가합니다.',[placentaPhoto(13,[2],'20주·26주 영상. 태아면에서 돌출된 융모막혈관종.'),placentaPhoto(12,[3],'31주. 종괴 내부에서 갈라지는 혈관.')],rate('기관 내 병리 확진 빈도','175 / 102,399 (0.17%)','중국 서부의 한 3차 병원. 현미경에서만 확인되는 작은 융모막혈관종도 포함합니다.',pmc('PMC10210461'),'Ma et al., 2023')),
  record(maternal,midLate,'융모막판 낭종 · Chorionic plate cyst','제대 삽입부 주변의 태반 태아면에 벽이 얇은 무에코 공간이 보입니다.','내용물과 내부 혈류를 확인해 혈관성 병변과 구분합니다.',[placentaPhoto(14,[],'태반 표면 낭종을 가리키는 화살표. 원도판 A·B 초음파 패널 발췌.')],rate('표면 낭종군에서 동반 성장제한 비율','4 / 34 (12%)','태반 표면 낭종이 초음파로 확인된 34건 중 성장제한을 보인 수입니다. 표면 낭종 자체의 유병률은 이 연구로 산출할 수 없습니다.',pubmed(12054300),'Brown et al., 2002')),
  record(pasViews,midLate,'불규칙한 태반 열공 · Abnormal placental lacunae','태반 내 불규칙한 저에코 공간에 기저판에서 유입되는 혈류가 보입니다.',pasFollow,[placentaPhoto(1,[2],'24주 종단면. 흰 화살표는 열공, 컬러 영상은 혈관 증가와 국소 팽윤을 보여줍니다.')],pasRate(52),pasPaper,'Bartels et al. · PAS 체크리스트'),
  record(pasViews,midLate,'태반–근층 경계 소실 · Loss of retroplacental clear zone','태반 기저부와 근층 사이의 저에코 띠가 부분적으로 사라집니다.','프로브 압박을 줄이고 각도를 바꿔 실제 경계 소실인지 확인합니다.',[{file:'cases/PAS-fig2-B.jpg',stages:[],caption:'화살표 부위에서 태반 뒤 저에코 경계가 소실되었습니다. 개별 주수 미보고.',credit:'Liu et al., 2026 · Fig. 2B 초음파 패널 발췌 · CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',url:pmc('PMC13593438')+'#F2'}],pasRate(46),pasPaper,'Bartels et al. · PAS 체크리스트'),
  record(pasViews,midLate,'태반의 국소 팽윤 · Placental bulge','태반 부위의 자궁 외곽선이 인접 자궁벽에 비해 바깥으로 불룩합니다.',pasFollow,[placentaPhoto(1,[2],'24주. 우측 컬러 패널의 붉은 화살표가 태반의 팽윤을 표시합니다.')],pasRate(39),pasPaper,'Bartels et al. · PAS 체크리스트'),
  record(pasViews,midLate,'교량 혈관 · Bridging vessels','컬러 도플러에서 혈관이 자궁 근층과 장막을 넘어 방광 쪽으로 이어져 보입니다.','태반 아래 혈류 증가만 있는 경우와 구분하고 방광벽·자궁 외곽선을 함께 봅니다.',[{file:'cases/PAS-fig2-D.jpg',stages:[],caption:'태반 기저부의 교량 혈관을 컬러 도플러로 관찰한 증례입니다. 개별 주수 미보고.',credit:'Liu et al., 2026 · Fig. 2D 초음파 패널 발췌 · CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',url:pmc('PMC13593438')+'#F2'}],pasRate(20),pasPaper,'Bartels et al. · PAS 체크리스트'),
  record(['free-cord','pelvis'],all,'두 혈관 제대 · Two-vessel cord','횡단면에서 한 동맥과 한 정맥이 보이고 골반 컬러 영상에서는 방광 한쪽에만 동맥이 보입니다.','혈류 감도를 조정하고 자유 제대와 방광 양옆을 각각 관찰합니다.',[placentaPhoto(31,[2],'22주. 컬러 제대 횡단면의 두 혈관과 방광 주변 주행.'),placentaPhoto(30,[],'방광 옆을 지나는 단일 제대동맥, 컬러 도플러.')],rate('단태임신 등록 빈도','4,241 / 918,933 (0.46%)','노르웨이 1999–2014년, 16주를 넘긴 단태임신의 단일 제대동맥.','https://doi.org/10.1002/uog.20359','Ebbing et al. · Norway')),
  record(['free-cord','cord'],all,'제대 내 낭성 공간 · Umbilical cord cyst','제대 혈관과 별개인 무혈류 낭성 공간이 제대 내부에서 보입니다.','위치·개수·지속 여부를 확인하고 복벽 결손이나 혈관 확장을 감별합니다.',[placentaPhoto(29,[1],'12주. 태아 복벽 부착부의 낭종, 출혈성 내용물 및 벌어진 인접 혈관.')],rate('초기 선별검사 발견률','29 / 859 (3.4%)','7–13주의 생존 단태아 초음파 선별군. 후기까지 지속하는 낭종의 빈도와 다릅니다.',pubmed(9052602),'Ross et al., 1997')),
  record(['free-cord','placental-insertion'],midLate,'제대의 고에코성 종괴 · Umbilical cord hemangioma','제대동맥 주변이 고에코성 종괴처럼 두꺼워지고 제대가 방추형으로 팽대합니다.','혈류와 제대 혈관의 압박, 가성낭종 동반 여부를 확인합니다.',[placentaPhoto(26,[],'2D 컬러 및 파워 도플러. 제대동맥 주변의 고에코성 병변.')]),
  record(['free-cord','placental-insertion'],midLate,'제대의 무혈류성 종괴 · Umbilical cord hematoma','제대가 국소적으로 팽대하고 혈종 내부에는 컬러 신호가 없습니다.','제대 혈관 내강의 혈류, 시술력과 시간에 따른 에코 변화를 확인합니다.',[placentaPhoto(28,[],'태아 수혈 후 제대 태반 삽입부에 생긴 혈종. 화살표 부위에 내부 혈류가 없습니다.')],rate('자발성 제대혈종의 출생 빈도 추정','약 1 / 5,500 출생','문헌에서 보고한 자발성 혈종의 추정치입니다. 아래 태아 시술 후 발생한 증례에는 이 수치를 적용할 수 없습니다.',pubmed(8547999),'자발성 제대혈종 임상 보고')),
  record(['free-cord'],[3],'제대동맥 내 혈전 · Umbilical artery thrombosis','동맥 내강의 에코성 물질과 혈류 소실이 보입니다.','인접 구간과 이전 두 동맥 기록을 비교하여 선천성 단일 제대동맥과 감별합니다.',[placentaPhoto(33,[3],'32·34·35주 연속 관찰. 제대동맥 혈전 범위의 변화.')],rate('단일 병원 분만군에서의 빈도','8 / 약 8,400건','산전 초음파 또는 분만 후 병리로 확인한 8건. 산전 검출률과 구분합니다.','https://doi.org/10.1186/s12884-021-04264-9','제대동맥 혈전 증례군, 2021')),
  record(['cervix'],[2],'짧은 닫힌 경부 · Short cervical length','표준 질식 시상면에서 내구–외구 사이의 닫힌 경부 길이가 중기 단태임신 기준 25 mm 이하입니다.','방광을 비우고 압박을 최소화해 반복 측정합니다. 열린 깔때기 부분은 길이에서 제외합니다.',[casePhoto('PMC10904929',1,'FIG1',[2],'18주 4일. 경부 길이 7.2 mm와 양막의 깔때기 모양 돌출.','Salvi et al., 2024 · Fig. 1 · CC BY 4.0')],rate('중기 선별검사 발견률','157 / 17,590 (0.89%)','조산 과거력이 없는 단태임신, 18–24주 질식 경부길이 검사에서 25 mm 이하.',pubmed(26928150),'Son et al., 2016'),pmc('PMC10904929'),'Salvi et al., 2024'),
  record(['cervix'],midLate,'내구 깔때기형 개대 · Cervical funneling','양막이 열린 내구를 통해 경관 안으로 들어와 Y·V·U 모양이 보입니다.','남은 닫힌 경부 길이와 방광·탐촉자 압박에 따른 모양 변화를 확인합니다.',[casePhoto('PMC10904929',1,'FIG1',[2],'18주 4일. 열린 내구와 경관 쪽으로 돌출한 양막.','Salvi et al., 2024 · Fig. 1 · CC BY 4.0')],rate('중기 선별군 내 소견 관찰률','294 / 6,819 (4.3%)','22–24주 단태임신 질식 경부 검사. 연구에서는 내구가 5 mm 이상 벌어져 3분간 지속될 때로 정의했습니다.','https://doi.org/10.1046/j.1469-0705.2001.00437.x','To et al., 2001'),pmc('PMC10904929'),'Salvi et al., 2024'),
  record(['cervix'],midLate,'내구 주변의 양수 침전물 · Amniotic fluid sludge','질식 시상면에서 내구 근처 양수 속에 고에코성 입자가 뭉쳐 있습니다.','경부 길이, 양막과의 위치·동반 증상을 함께 평가합니다. 이 소견만으로 감염을 확정하지 않습니다.',[],rate('조산 고위험군 내 관찰률','66 / 281 (23.5%)','13–29주 질식초음파를 받은 무증상 조산 고위험군.',pubmed(17712870),'Kusanovic et al., 2007'),pmc('PMC8521637')+'#F1','Yeo et al. · Fig. 1'),
  record(['fluid'],midLate,'깊은 양수 주머니 · Polyhydramnios','단태임신에서 제대와 태아 조직이 없는 단일 최대수직주머니가 8 cm 이상이거나 AFI가 24 cm 이상입니다.','같은 방식으로 재측정하고 위·장관, 삼킴 관련 이상, 산모 당대사를 함께 살핍니다.',[casePhoto('PMC9221944',1,'diagnostics-12-01340-f001',[2],'26주. 네 구역의 주머니를 합한 AFI 27.42 cm.','Preda et al., 2022 · Fig. 1 · CC BY 4.0')],rate('3분기 선별 집단에서의 진단 빈도','AFI >24 cm 0.15% · 최대 주머니 >8 cm 0.36%','1·2분기 기형 선별검사를 시행한 단일 대학병원의 36개월 후향 조사. 연구는 엄격한 초과 기준을 사용했습니다.',pubmed(10027132),'3분기 양수과다 원 연구'),pubmed(30048635),'SMFM Consult #46'),
  record(['fluid'],midLate,'얕은 양수 주머니 · Oligohydramnios','태아 조직·제대를 제외한 최대수직주머니가 2 cm 미만입니다.','축에 맞춰 재측정하고 양막파수 가능성, 신장·방광, 태아 성장과 태반 기능을 확인합니다.',[],rate('만삭 검사법별 판정률','SDP군 2.2% · AFI군 9.8%','독일 4개 병원 만삭 단태임신 1,052명 무작위 배정 SAFE 연구. 연구의 SDP 판정은 2 × 1 cm 주머니 유무 기준.','https://doi.org/10.1002/uog.14924','Kehl et al. · SAFE trial'),'https://doi.org/10.1002/jum.16406','AIUM 표준 산과 검사'),
  {
    views:['cervix'],stages:[1],name:'내구 아래의 착상 · Cervical ectopic pregnancy',
    sign:'질식 시상면에서 태낭이 자궁내구 아래 경부 조직에 위치합니다. 경관을 통과 중인 임신 조직과 감별해야 합니다.',
    next:'내구와 태낭의 상대 위치, 경부 조직에 대한 고정 여부, 주변 혈류를 확인합니다.',
    photos:[casePhoto('PMC12345825',2,'diagnostics-15-01956-f002',[1],'경부에 위치한 태낭과 배아. Fig. 2A만 발췌했습니다. 연구군 6–11주, 개별 주수 미보고.','Szmygin et al., 2025 · Fig. 2A · CC BY 4.0')],
    rate:rate('자궁외임신 수술군 내 위치별 비율','1.9%','한국 2009–2015년 건강보험 표본. 수술 코드로 위치를 분류한 자궁외임신 중 경부 임신의 비율.',pmc('PMC6251880'),'건강보험 표본을 이용한 국내 연구'),
    source:pmc('PMC12345825'),sourceLabel:'Szmygin et al., 2025 · 경부 임신 증례군'
  },
  {
    views:['fluid','chorionicity'],stages:midLate,name:'쌍태 양수과소–양수과다 연쇄 · Twin–twin transfusion syndrome (TTTS)',
    sign:'단일융모막 이양막 쌍태에서 공혈아 쪽 최심 수직주머니는 작고 수혈아 쪽은 커집니다. 공혈아가 막에 밀착돼 보일 수 있습니다.',
    next:'각 양막강에서 주머니를 따로 측정하고 양측 방광, 제대동맥·정맥관 도플러와 수종을 확인합니다.',
    rate:rate('단일융모막 이양막 임신군 진단률','48건 (19.6%)','핀란드 후향 코호트의 단일융모막 이양막 임신. 95% 신뢰구간 15.1–24.4%.',pmc('PMC9564548'),'핀란드 쌍태 코호트'),
    source:'https://doi.org/10.1111/1471-0528.18055',sourceLabel:'RCOG Green-top 51',
    figure:{url:pmc('PMC2698059')+'figure/F1/',label:'Fig. 1 · 22주, 공혈아 주위의 양수과소와 상대아의 양수과다'}
  },
  record(['placenta'],midLate,'태반 후방 혈종 · Retroplacental hematoma / suspected abruption',
    '태반과 자궁벽 사이가 벌어지고 국소 혈종이나 기저부 비후가 보입니다. 혈종은 시기에 따라 태반과 비슷한 에코로 보일 수도 있습니다.',
    '출혈·통증·자궁 수축·태아 상태를 함께 평가합니다. 조기박리는 초음파에서 혈종이 보이지 않아도 발생할 수 있습니다.',
    [casePhoto('PMC7380867',1,'F1',[3],'30주. 화살표가 태반 후방의 혈종을 가리킵니다. Fig. 1A 초음파 패널만 발췌했습니다.','Moukit et al., 2020 · Fig. 1A · CC BY 4.0')],
    rate('분만 등록군에서의 조기박리 빈도','9,592 / 1,446,154 (약 0.66%)','노르웨이 1967–1991년 출생등록. 임상적 조기박리의 빈도이며 혈종의 초음파 검출률은 별도입니다.',pubmed(8607333),'노르웨이 출생등록 코호트'),pmc('PMC7380867'),'Moukit et al. · 산전 초음파와 분만 후 확인'),
  record(['placenta'],[1],'융모막하 혈종 · Subchorionic hematoma',
    '자궁벽과 융모막 사이에 초승달처럼 휘어진 액체 또는 저에코 공간이 보입니다.',
    '태낭과 구분해 위치와 크기를 기록합니다. 태반 뒤 혈종이나 두 번째 태낭과의 관계를 다른 단면에서도 확인합니다.',
    [casePhoto('PMC8183528',1,'F0001',[1],'1분기. 흰 화살표와 캘리퍼가 자궁벽과 융모막 사이의 혈종을 표시합니다. 개별 촬영 주수 미보고.','Li et al., 2021 · Fig. 1 · CC BY 4.0')],
    rate('1분기 초음파 코호트 내 관찰률','815건 (1.87%)','1분기 검사에서 확인한 융모막하 혈종으로, 해당 후향 코호트에서의 관찰률입니다.',pubmed(36100729),'1분기 융모막하혈종 코호트, 2022'),pmc('PMC8183528'),'Li et al. · 초기 경질 초음파'),
  record(['chorionicity'],all,'무심체 쌍태의 역행 관류 · TRAP sequence','단융모막 쌍태에서 심장 형성이 심하게 비정상인 태아로 제대동맥 혈류가 거꾸로 들어갑니다.','색과 PW로 혈관과 방향을 확인합니다. 단순 심박 미관찰과 구분하고 펌프 태아의 심기능을 평가합니다.',[casePhoto('PMC10772415',4,'F4',[2],'펌프 태아 계측 약 27주인 증례. 무심체 태아의 제대동맥 역행 혈류. Fig. 4B 도플러 부분 발췌.','Amer et al., 2024 · Fig. 4B · CC BY 3.0','by/3.0')],rate('단융모막 쌍태 중 추정 빈도','약 1%','RCOG 가이드라인이 제시한 단융모막 쌍태 기준. 전체 임신을 분모로 하지 않습니다.','https://doi.org/10.1111/1471-0528.18055','RCOG Green-top 51'),'https://doi.org/10.1046/j.1469-0705.1999.13020143.x','12주 경질 컬러 도플러 원문'),
];
const figures = {
  'Amniotic fluid sludge': {url:pmc('PMC8521637')+'#F1', label:'Fig. 1 · 20주 3일, 내구 주변 sludge의 경질 초음파 패널'},
  'Oligohydramnios': {url:'https://www.glowm.com/pdf/Ultrasound_in_obstetrics_and_gynecology-chapter10.pdf',label:'Fig. 10.22 · 최대수직주머니 2 cm 미만의 실제 양수과소 영상'}
};
for (const item of records) {
  if (item.name.endsWith(' · Umbilical cord hemangioma')) {
    item.rateNote = '다기관 병리 연구에서 자체 증례 4건과 기존 문헌의 52건을 분석했습니다. 전체 분만 수가 제시되지 않아 일반 임신에서의 유병률은 계산할 수 없습니다.';
    item.source = pubmed(39056566);
    item.sourceLabel = '제대혈관종 다기관 증례군 및 문헌 검토, 2024';
  }
  const figure = figures[item.name.split(' · ')[1]];
  if (figure) item.figure = figure;
}
export default records;
