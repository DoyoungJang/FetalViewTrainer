// Additional body signs. Case figures illustrate findings; they do not establish screening sensitivity.
const pmc = (id, figure) => `https://pmc.ncbi.nlm.nih.gov/articles/${id}/${figure ? `figure/${figure}/` : ''}`;
const by2 = 'https://creativecommons.org/licenses/by/2.0/';
const by4 = 'https://creativecommons.org/licenses/by/4.0/';
const nc3 = 'https://creativecommons.org/licenses/by-nc/3.0/';
const ncnd4 = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';
const photo = (file, caption, credit, url, licenseUrl, stages) => ({file:`cases/extra-body-${file}.jpg`,caption,credit,url,licenseUrl,stages});

export default [
  {
    views:['thorax','abdomen','target-abdomen'],
    name:'상부 식도 주머니 · Upper esophageal pouch / suspected esophageal atresia',
    sign:'목·상부 흉부 시상면에서 기관 뒤의 막힌 관 모양 공간이 삼킴에 따라 차고 비워집니다. 작은 위와 양수과다가 동반될 수 있습니다.',
    next:'충만·배출 주기를 반복 관찰하고 혈관과 구별합니다. 기관식도루가 있으면 위가 보일 수 있고, 주머니 미관찰도 식도폐쇄를 배제하지 못합니다. 정밀검사에서 연관 기형과 필요시 MRI를 검토합니다.',
    stages:[2,3],source:pmc('PMC2766887'),sourceLabel:'Garg 2009 · Upper neck pouch case',
    rate:{kind:'출생 유병률 · 미국 보정 등록추정',value:'식도폐쇄/기관식도루 등록범주: 2.40/10,000',population:'미국 출생기형 감시자료, 2016–2020의 인종·민족 보정 추정. 분모는 생존출생, 분자는 등록된 임신 결과 전체. Pouch 소견 자체의 빈도·민감도가 아님.',url:pmc('PMC10898112'),label:'Stallings et al. 2024 · Table 4'},
    figure:{url:pmc('PMC2766887','F0002'),label:'Fig. 2 · 27주 목 시상면, 무에코성 상부 식도 주머니'},
    photos:[photo('esophageal-pouch-27w','27주 목 시상면. 흰 화살표의 무에코성 주머니와 주변 혈관의 색도플러 신호를 비교합니다.','Garg 2009, Fig. 2; CC BY 2.0',pmc('PMC2766887','F0002'),by2,[2])]
  },
  {
    views:['bowel','abdomen','target-abdomen'],
    name:'여러 소장 고리의 확장 · Dilated small-bowel loops / suspected distal obstruction',
    sign:'복부 여러 곳에 액체로 찬 관 모양 장 고리가 넓어져 보입니다. 직경의 증가, 내용물·장벽 변화와 연동운동을 함께 관찰합니다.',
    next:'주수와 장 분절을 고려해 반복 계측하고 폐쇄·운동장애·염전 등을 감별합니다. 정상 중기 검사 뒤에도 나타날 수 있으며 초음파만으로 폐쇄 위치·개수를 정확히 정하지 못할 수 있습니다.',
    stages:[2,3],source:pmc('PMC10923836'),sourceLabel:'Li et al. 2024 · Fetal bowel dilatation cohort',
    rate:{kind:'소견군 내 분포 · 선택 코호트',value:'공장/회장 확장: 35/86 (40.7%)',population:'중국 안후이 단일 병원, 2018.6–2022.12. 검사 태아 43,562명 중 연구에 포함된 장확장 86례의 분포. 다태·외부 출생·불완전 추적 제외; 일반 임신의 폐쇄 유병률이 아님.',url:pmc('PMC10923836'),label:'Li et al. 2024 · Methods / Table 1'},
    figure:{url:pmc('PMC10923836','fig4'),label:'Fig. 4A–C · 28+5주 소장 확장; 산후 원위 공장폐쇄 확인'},
    photos:[photo('distal-bowel-28w','28+5주. A: 2D 복부 영상의 액체로 찬 확장 장. B–C: 같은 소장의 3D 형태. 산후 원위 공장폐쇄가 확인된 사례.','Li et al. 2024, Fig. 4; CC BY 4.0',pmc('PMC10923836','fig4'),by4,[3])]
  },
  {
    views:['bowel','abdomen','target-abdomen'],
    name:'장간막 소용돌이 · Whirlpool sign / suspected fetal volvulus',
    sign:'복부 횡단면에서 장과 장간막이 중심 줄기 주위로 동심원·나선처럼 감깁니다. 색도플러로 혈관 주행을 추적하면 꼬임을 파악하는 데 도움이 됩니다.',
    next:'새로운 장확장·장벽 변화·운동 감소와 함께 보이면 신속한 태아의학 평가가 필요합니다. 혈관의 좌우 위치만으로 진단하지 않으며 소용돌이가 보이지 않아도 염전이 배제되지 않습니다.',
    stages:[2,3],source:pmc('PMC5960549'),sourceLabel:'Best et al. 2018 · Antenatal volvulus case',
    rate:{kind:'장염전 확진군에서 보인 소견',value:'16 / 17명',population:'중국 단일기관에서 수술·병리로 확인한 태아 장염전 17례 중 산전 초음파에 전형적인 소용돌이가 보인 수입니다. 진단 주수는 24–33주였습니다.',url:'https://doi.org/10.13471/j.cnki.j.sun.yat-sen.univ(med.sci).2021.0415',label:'광둥 단일기관 · 장염전 17례'},
    figure:{url:pmc('PMC5960549','fig1'),label:'Fig. 1b · 3분기 장간막 주위 소용돌이; 31+5주부터 평가한 사례'},
    photos:[photo('volvulus-third','3분기 복부 횡단면. 장과 혈관이 꼬인 장간막 주위를 동심원처럼 둘러쌉니다. 개별 패널의 촬영 주수는 미기재입니다.','Best 등, 2018 · Fig. 1b 발췌, CC BY',pmc('PMC5960549','fig1'),pmc('PMC5960549')+'#copyright',[3])]
  },
  {
    views:['bowel','abdomen','target-abdomen'],
    name:'태변 가성낭종 의심 · Suspected meconium pseudocyst',
    sign:'장 고리 옆의 복합 낭성 종괴 안에 에코성 내용물이 보이며 두꺼운 벽이나 밝은 석회화 테두리가 동반될 수 있습니다. 석회화가 없는 사례도 있습니다.',
    next:'낭종의 위치·장과의 관계를 여러 면에서 추적하고 장확장·복수·변화를 확인합니다. 다른 복부 종괴와 감별하며 필요시 MRI와 소아외과 평가를 연계합니다. 석회화 부재만으로 배제하지 않습니다.',
    stages:[2,3],source:pmc('PMC2936322'),sourceLabel:'Valladares et al. 2010 · Non-calcified meconium pseudocyst',
    rate:{kind:'태변복막염군 내 가성낭종의 빈도',value:'7 / 41명 (17.1%)',population:'태아 태변복막염 41례 중 산전 초음파에서 복강 내 가성낭종이 보인 비율입니다. 일반 임신에서의 발생률은 이 연구로 추정할 수 없습니다.',url:'https://doi.org/10.1080/14767058.2023.2250045',label:'태아 태변복막염 임상 연구 · 2023'},
    figure:{url:pmc('PMC2936322','F1'),label:'Fig. 1 · 32주(원문 32.3) 복부 횡단면; 혼합 에코 종괴, 석회화 없음'},
    photos:[photo('pseudocyst-32w','32주(원문 32.3) 복부 횡단면. 왼쪽 복부를 차지한 혼합 에코 종괴. 이 사례에는 석회화가 보이지 않았습니다.','Valladares et al. 2010, Fig. 1; CC BY 2.0',pmc('PMC2936322','F1'),by2,[3])]
  },
  {
    views:['pelvis','genitalia','bowel','target-abdomen'],
    name:'항문 표적 모양 이상 · Absent or abnormal anal target sign',
    sign:'회음부 횡단면에서 밝은 중심 점막과 어두운 주변 괄약근의 표적 모양이 없거나 위치·모양이 비정상입니다.',
    next:'정확한 회음부 면과 관상·시상면에서 재확인하고 장·비뇨생식기·척추를 평가합니다. 초기 주수나 불리한 자세의 미관찰은 폐쇄와 다릅니다. 정상 표적 모양도 일부 낮은 항문직장기형을 배제하지 못합니다.',
    stages:[2,3],source:pmc('PMC11717739'),sourceLabel:'Huijgen et al. 2025 · Prenatal signs and postnatal ARM',
    rate:{kind:'질환군 내 소견 관찰률 · 선택 코호트',value:'없거나 비정상인 target: 17/22 (77.3%)',population:'네덜란드 Erasmus MC, 2014–2021에 치료한 항문직장기형 115명 중 산전 정밀검사 32명, target 평가 가능한 22명. 의뢰·후향 선택군으로 일반 선별검사의 민감도나 유병률이 아님.',url:pmc('PMC11717739'),label:'Huijgen et al. 2025 · Results 3.2'},
    figure:{url:pmc('PMC10923836','fig9'),label:'Fig. 9A · 31+6주 회음부, target sign 부재; 요직장중격 기형 사례'},
    photos:[photo('anal-target-31w','31+6주 회음부 영상. 화살표 위치에서 정상적인 항문 target 모양이 보이지 않는 요직장중격 기형 사례.','Li et al. 2024, Fig. 9A; CC BY 4.0; A 패널 추출',pmc('PMC10923836','fig9'),by4,[3])]
  },
  {
    views:['pelvis','kidneys','kidneycor','target-abdomen'],
    name:'방광 안의 요관류 · Intravesical ureterocele',
    stageFigures:{3:{url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13061477/#jiaps_232_25-f001',label:'Paul 등, Fig. 1a · 32주 태아 방광 내 요관류. 촬영 방향 미기재'}},

    sign:'방광 안에 얇은 벽으로 둘러싸인 둥근 무에코 공간이 보여 방광 속에 작은 방광이 있는 것처럼 보입니다. 같은 쪽 요관·신우의 확장이 동반될 수 있습니다.',
    next:'충만·배뇨 중 모양과 요관 연결을 확인하고 중복 집합계·상극·반대 신장을 살핍니다. 방광 밖의 골반 낭종과 구별하며 산후 신장·방광 검사로 구조와 폐쇄 여부를 확인합니다.',
    stages:[2,3],source:pmc('PMC13061477'),sourceLabel:'Paul et al. 2026 · Antenatal giant ureterocele case',
    rate:{kind:'산전 발견·출생 후 확인된 요관류의 아형',value:'방광내형 7 / 22명 (32%)',population:'산전 요관류가 의심되고 출생 후 확진된 22명 중 방광내형은 7명, 방광외형은 15명이었습니다. 분모는 전체 임신이 아닌 확진군입니다.',url:'https://pubmed.ncbi.nlm.nih.gov/31307746/',label:'Antenatally detected ureterocele · 산전·산후 대조 연구'},
    figure:{url:pmc('PMC13061477','jiaps_232_25-f001'),label:'Fig. 1a · 32주 방광 내부 낭성 병변; 1b는 산후 초음파'},
    photos:[{file:'cases/inline-ureterocele.png', views:['pelvis'], stages:[2],
      caption:'21주 6일 태아 방광 단면. 방광 안의 얇은 벽으로 둘러싸인 작은 낭성 공간이 요관류입니다. 이 증례에는 오른쪽 중복 집합계와 수신증이 동반되었습니다.',
      credit:'Solinho et al. 2023, Figure 1a · CC BY-NC-SA 4.0 · a 패널 추출',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10413404/#jmu.jmu_8_22-f001',licenseUrl:'https://creativecommons.org/licenses/by-nc-sa/4.0/'}]
  },
  {
    views:['pelvis','genitalia','target-abdomen'],
    name:'딸낭종 징후 · Daughter cyst sign / suspected fetal ovarian cyst',
    sign:'태아 복부·골반의 낭종 벽 안쪽에 작은 둥근 무에코성 낭종이 붙어 보입니다. 방광과 분리된 위치와 내부 구조를 함께 확인합니다.',
    next:'신장·장·방광과의 관계를 확인하고 크기와 내부 에코를 추적합니다. 이 징후는 난소 기원을 지지하지만 보이지 않는다고 배제하지 않습니다. 복합화나 부유물만으로 염전·괴사를 확정하지 않습니다.',
    stages:[2,3],source:pmc('PMC8700714'),sourceLabel:'Hara et al. 2021 · Fetal ovarian cyst series',
    rate:{kind:'태아 난소낭종군에서 딸낭종이 보인 비율',value:'4 / 12명 (33%)',population:'29–35주에 영상으로 진단된 소규모 난소낭종 증례군입니다. 이 소견이 없어도 난소에서 기원한 낭종일 수 있습니다.',url:'https://doi.org/10.3390/children12070934',label:'태아·신생아 난소낭종 임상 연구 · 2025'},
    figure:{url:pmc('PMC8700714','diagnostics-11-02224-f004'),label:'Fig. 4 · 난소낭종 내부 daughter cyst; 해당 영상의 면·주수 미기재'},
    photos:[
      photo('ovarian-daughter-33w','33주 복부 횡단면. Right와 Left로 표시된 양측 난소낭종 안쪽에 작은 딸낭종이 보입니다.','Văduva 등, 2025 · Fig. 3',pmc('PMC12293522','children-12-00934-f003'),by4,[3]),
      photo('ovarian-daughter','태아 난소낭종의 벽 안쪽에 작은 원형 무에코 낭종이 보입니다. 원문은 이 영상의 정확한 면과 주수를 제시하지 않습니다.','Hara et al. 2021, Fig. 4; CC BY 4.0',pmc('PMC8700714','diagnostics-11-02224-f004'),by4,[])
    ]
  },
  {
    views:['cord','abdomen','thorax','target-abdomen'],
    name:'태반에 붙은 복벽 결손 · Body stalk anomaly',
    sign:'큰 복벽·흉복벽 결손으로 나온 장기가 태반에 가깝게 붙고 사이의 제대가 없거나 매우 짧습니다. 심한 척추 굽음과 비정상적인 몸의 자세가 함께 보일 수 있습니다.',
    next:'2D 여러 면에서 몸·태반·제대 관계를 확인하고 척추·사지·심장을 평가합니다. 독립된 제대를 가진 제대탈장, 복벽갈림증과 구별하며 3D는 공간 관계를 보조합니다.',
    stages:[1,2,3],source:pmc('PMC10003745'),sourceLabel:'Pappalardo et al. 2023 · First-trimester body stalk cases',
    rate:{kind:'초기 초음파 관찰률 · 다기관 코호트',value:'Body stalk anomaly: 14/106,727 (약 1/7,623)',population:'10–14주 목덜미 투명대·산모 나이 선별 다기관 프로젝트, 1997년 발표. 검사 태아 분모이며 생존출생 유병률이 아님; 초록에 모집 연도 미기재.',url:'https://pubmed.ncbi.nlm.nih.gov/9476328/',label:'Daskalakis et al. 1997 · 10–14-week screening'},
    figure:{url:pmc('PMC10003745','jcm-12-01896-f003'),label:'Fig. 3 · 13주 case 2, 2D와 Realistic Vue의 몸통·복벽 변형'},
    photos:[photo('body-stalk-13w','13주 사례. 2D와 3D에서 큰 흉복벽 결손과 비정상적인 몸의 형태를 비교합니다. 장기–태반 부착은 전체 검사에서 확인한 소견입니다.','Pappalardo et al. 2023, Fig. 3; CC BY 4.0; 상단 장비 화면 부분 제외',pmc('PMC10003745','jcm-12-01896-f003'),by4,[1])]
  },
  {
    views:['femur','humerus','forearm','tibia','thorax'],
    name:'장골·갈비뼈 골절 소견 · Long-bone or rib fractures / bone fragility',
    sign:'뼈의 밝은 윤곽이 끊기거나 꺾이고 비정상적인 각도·불규칙한 윤곽이 보입니다. 여러 갈비뼈의 불연속과 작은 흉곽이 동반될 수 있습니다.',
    next:'서로 직교하는 면에서 진짜 불연속을 확인하고 모든 장골·갈비뼈·골화 정도를 평가합니다. 굽음만으로 골절이나 골형성부전증을 확정하지 않으며 유전검사와 산후 영상이 아형 판단에 필요할 수 있습니다.',
    stages:[2,3],source:pmc('PMC2713834'),sourceLabel:'Lee et al. 2002 · Prenatal skeletal cases',
    rate:{kind:'골형성부전증 IIA형 증례군의 영상 조합',value:'5 / 5명',population:'II형 6례의 기술 연구에서 IIA형 5명 모두 장골 다발골절 및 염주 모양 갈비뼈와 함께 뼈 단축·저석회화가 보였습니다. 이 소규모 연구는 모든 OI 아형의 빈도를 대표하지 않습니다.',url:'https://pubmed.ncbi.nlm.nih.gov/9622170/',label:'Tongsong 등 · II형 골형성부전증 6례'},
    figure:{url:pmc('PMC2713834','F2'),label:'Fig. 2B–C · 22주 사지 변형과 다발 갈비뼈 골절; D는 사후 X선'},
    photos:[
      photo('fracture-arm-22w','22주 OI II형 사례. B: 열린 화살표의 골절 관련 변형과 짧은 상지 뼈.','Lee et al. 2002, Fig. 2B; CC BY-NC 3.0; B 패널 추출',pmc('PMC2713834','F2'),nc3,[2]),
      photo('rib-fractures-22w','22주 같은 사례의 흉곽 횡단면. C: 화살표의 다발 갈비뼈 골절과 좁아진 흉곽.','Lee et al. 2002, Fig. 2C; CC BY-NC 3.0; C 패널 추출',pmc('PMC2713834','F2'),nc3,[2])
    ]
  },
  {
    views:['hand','foot'],
    name:'고정된 엄지 벌림 · Hitchhiker thumb posture',
    sign:'여러 방향과 움직임을 관찰해도 엄지가 손에서 요측으로 크게 벌어진 자세를 유지합니다. 짧은 사지나 엄지발가락의 유사한 벌림이 함께 보일 수 있습니다.',
    next:'일시적인 손 펼침과 구별하고 양손·발·다른 골격을 함께 확인합니다. Diastrophic dysplasia 등 SLC26A2 관련 질환을 고려하지만 이 자세 하나로 질환을 확정하지 않습니다.',
    stages:[2,3],source:'https://www.ncbi.nlm.nih.gov/books/NBK1350/',sourceLabel:'GeneReviews · Diastrophic Dysplasia',
    rateNote:'GeneReviews는 diastrophic dysplasia의 신뢰할 만한 유병률 자료가 부족하다고 명시합니다. 질환의 대략적 추정치를 태아 hitchhiker thumb 소견의 빈도로 표시하지 않습니다.',
    figure:{url:pmc('PMC8480210','f2'),label:'Fig. 2B–C · 27주 3D의 엄지 벌림; A는 엄지발가락 벌림'},
    photos:[photo('hitchhiker-27w','27주 3D. A: 벌어진 엄지발가락. B–C: 별표의 벌어진 엄지손가락. 이 사례의 특정 유전 아형은 검사로 확정되지 않았습니다.','de Souza Lima et al. 2021, Fig. 2; CC BY-NC-ND 4.0; 원본 figure, 변경 없음',pmc('PMC8480210','f2'),ncnd4,[2])]
  },
  {
    views:['thorax','diaphragm'],
    name:'양측 폐 팽창과 기도 확장 · Suspected congenital high airway obstruction syndrome (CHAOS)',
    sign:'양측 폐가 매우 크고 밝아 심장을 가운데로 압박하며 횡격막이 평평해지거나 뒤집힙니다. 막힌 부위 아래 기관·기관지가 액체로 넓어져 보일 수 있습니다.',
    next:'목에서 기관지까지 기도 연속성을 정밀 평가하고 양측 폐 병변과 감별합니다. MRI가 폐쇄 위치 평가를 보조할 수 있습니다. 통로·누공이 있으면 전형적인 폐 팽창이 약할 수 있습니다.',
    stages:[2,3],source:pmc('PMC10742956'),sourceLabel:'Heriseanu et al. 2023 · Prenatal CHAOS case',
    rate:{kind:'CHAOS 증례군 내 영상 소견',value:'5 / 5명',population:'1997–2002년 한 기관에서 진료한 5례 모두 밝고 큰 폐, 확장된 기도, 뒤집힌 횡격막과 복수가 보였습니다. 의뢰 증례군을 일반 임신의 질환 빈도로 환산할 수 없습니다.',url:'https://pubmed.ncbi.nlm.nih.gov/12778398/',label:'CHAOS 자연경과 연구 · 5례'},
    figure:{url:pmc('PMC10742956','diagnostics-13-03658-f001'),label:'Fig. 1a–d · 17주 폐 팽창·압박된 심장, 기도 폐쇄, 편평한 횡격막, 복수'},
    photos:[photo('chaos-17w','17주 산전 영상. a: 밝고 큰 양측 폐와 압박된 심장. b: 기도 폐쇄 부위. c: 편평한 횡격막. d: 동반 복수.','Heriseanu et al. 2023, Fig. 1; CC BY 4.0',pmc('PMC10742956','diagnostics-13-03658-f001'),by4,[2])]
  },
  {
    views:['pelvis','genitalia','target-abdomen'],
    name:'방광 뒤 자궁·질 확장 · Hydrometrocolpos',
    sign:'방광 뒤에 길쭉하거나 분엽성인 액체 공간이 있고 위쪽 자궁 형태와 이어집니다. 질·자궁이 중복되면 나란한 두 낭성 구조로 보일 수 있습니다.',
    next:'방광과의 분리를 여러 면·배뇨 주기에서 확인하고 요관·신장·회음부·항문을 함께 평가합니다. 단순 난소낭종과 구별하며 배출로 폐쇄나 총배설강 기형의 범위는 추가·산후 평가가 필요합니다.',
    stages:[2,3],source:pmc('PMC11971741'),sourceLabel:'Xu et al. 2025 · Cloacal malformation with hydrometrocolpos',
    rate:{kind:'산전 질·자궁질수종군에서 동반한 항문직장 기형',value:'11 / 20명 (55%)',population:'산전 hydro(metro)colpos로 확인된 20명의 출생 후 추적 결과입니다. 일반 임신의 자궁질수종 발생률은 이 연구로 추정할 수 없습니다.',url:'https://pubmed.ncbi.nlm.nih.gov/29478043/',label:'Prenatal Diagnosis of Hydro(metro)colpos · 20례'},
    figure:{url:pmc('PMC11971741','Fig1'),label:'Fig. 1A–D · 29주 방광 뒤 양측 자궁·질 확장, 2D와 3D inversion'},
    photos:[photo('hydrometrocolpos-29w','29주. A–B: 방광 뒤 분엽성 액체 공간. C–D: 3D inversion으로 표시한 중복 자궁·질. BL=방광, UT=자궁.','Xu et al. 2025, Fig. 1; CC BY-NC-ND 4.0; 원본 figure, 변경 없음',pmc('PMC11971741','Fig1'),ncnd4,[3])]
  }
];
