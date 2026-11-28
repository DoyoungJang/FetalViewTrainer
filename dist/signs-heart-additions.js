// Additional observed cardiac signs. A still image is not a complete fetal echocardiogram.
// Photo stages refer to the published image; [] means its exact gestational age was not stated.
const pmc=id=>`https://pmc.ncbi.nlm.nih.gov/articles/${id}/`;
const by4='https://creativecommons.org/licenses/by/4.0/';
const registry='https://www.cdc.gov/birth-defects/media/pdfs/2026/04/Data-Brief-Birth-Defects-National-Estimates-2018-2022.pdf';
const birth=(condition,value)=>({kind:`${condition} 출생 유병률`,value,population:'미국 11개 등록체계, 2018–2022. 생존출생 4,231,701건 분모에 모든 임신결과 증례를 포함한 값입니다. 초음파 소견의 양성예측도가 아닙니다.',url:registry+'#page=13',label:'CDC/NBDPN 2026 · p.13'});
const photo=(file,caption,credit,url,stages,licenseUrl=by4)=>({file:'cases/extra-heart-'+file,caption,credit,url,licenseUrl,stages});
const ebstein=pmc('PMC11122070');
const ta=pmc('PMC10772931');
const hlhs=pmc('PMC3917422');
const iaa=pmc('PMC10608239');
const arsa=pmc('PMC12033104');
const rhabdo='https://www.frontiersin.org/journals/pediatrics/articles/10.3389/fped.2026.1822341/full';
const byNc='https://creativecommons.org/licenses/by-nc/4.0/';
const atiyah='https://link.springer.com/article/10.1186/s13019-020-01195-y';
const verified=(file,views,stage,caption,credit,url,licenseUrl=by4,lessonIds)=>({
 file:'cases/verified-heart-'+file,views,stages:[stage],caption,credit,url,licenseUrl,...(lessonIds?{lessonIds}:{})
});
const tissue='https://onlinelibrary.wiley.com/doi/10.1002/uog.9070';

export default [
 {
  views:['heart','orthogonal-4cv'],stages:[2,3],
  name:'삼첨판의 심첨측 변위 · Ebstein anomaly suspicion',
  sign:'4CV에서 삼첨판 중격엽 부착부가 비정상적으로 심첨 쪽에 있고, 그 위의 우심실 일부가 우심방에 포함된 듯 보입니다. 우심방 확장과 삼첨판 역류가 동반될 수 있습니다.',
  next:'판막 부착부·기능성 우심실·역류를 여러 각도에서 확인합니다. 큰 우심방만으로 진단하지 않으며, 삼첨판 이형성증과 구분하고 폐동맥판·동맥관 혈류도 평가합니다.',
  source:ebstein,sourceLabel:'Kavanaugh-McHugh et al. 2024 · 태아 Ebstein 증례',
  rate:birth('Ebstein 기형','생존출생 10,000건당 0.8 (95% CI 0.7–0.9)'),
  figure:{url:ebstein+'#jcdd-11-00147-f001',label:'Figure 1 · 28+6주, A 우심방 확장·삼첨판 역류; B 유출로·동맥관'},
  photos:[photo('ebstein.jpg','28+6주. Figure 1A: 확장된 우심방과 삼첨판 역류(화살표). B: 우심실 유출로와 역방향 동맥관 혈류. 심한 Ebstein 기형 증례의 동반 소견입니다.','Kavanaugh-McHugh et al. 2024, Figure 1 · CC BY 4.0',ebstein+'#jcdd-11-00147-f001',[3])]
 },
 {
  views:['heart','orthogonal-4cv'],stages:[2,3],
  name:'우방실 연결 소실 · Tricuspid atresia suspicion',
  sign:'우심방과 우심실 사이에 열리는 삼첨판과 유입 혈류가 보이지 않고, 밝은 조직 띠와 작은 우심실이 관찰됩니다.',
  next:'컬러 설정과 입사각을 바꾸어 유입 소실을 확인하고, 심실중격 결손·대혈관 연결·폐혈류를 조사합니다. 작은 우심실만으로 삼첨판폐쇄와 PA/IVS를 구분할 수 없습니다.',
  source:ta,sourceLabel:'Sourour & Powell 2023 · 산전 삼첨판폐쇄 증례',
  rate:birth('삼첨판폐쇄','생존출생 10,000건당 0.8 (95% CI 0.7–0.9)'),
  figure:{url:ta+'#fig1',label:'Figure 1 · 24주 4CV, 닫힌 삼첨판(*)·작고 두꺼운 우심실'},
  photos:[photo('tricuspid-atresia.jpg','24주 4CV. 별표는 폐쇄된 삼첨판 부위입니다. 우심실이 작고 두꺼우며 중격이 좌심실 쪽으로 돌출합니다. 이 증례에는 폐동맥판 결여도 동반되었습니다.','Sourour & Powell 2023, Figure 1 · CC BY 4.0',ta+'#fig1',[2])]
 },
 {
  views:['lvot','heart','threev','vessels','aoarch'],stages:[2,3],
  name:'좌심실 기능저하와 판막 개방 제한 · Critical aortic stenosis suspicion',
  sign:'대동맥판 개방이 제한되고 좌심실이 확장되면서 수축이 약해지거나 내막이 밝게 보일 수 있습니다. 대동맥궁 역행 혈류·좌심방에서 우심방으로의 단락은 추가 단서입니다.',
  next:'판막과 심실 기능, 승모판 유입·역류, 궁 혈류를 함께 평가합니다. 심박출량이 낮으면 협착이 심해도 속도가 높지 않을 수 있으며, 일부는 임신 중 좌심계 저형성으로 진행합니다.',
  source:pmc('PMC9324970'),sourceLabel:'Tulzer et al. 2022 · 중증 대동맥판 협착 태아 연구',
  rate:{kind:'시술 선정군 내 내막 섬유탄성증 소견',value:'103 / 103 (연구에서 모든 태아에 관찰)',population:'오스트리아 Linz, 2001–2020. 진행성 HLHS를 동반한 중증 AS로 태아 판막성형술을 받은 103태아의 선별된 집단입니다. 모든 태아 AS에 적용하는 빈도가 아닙니다.',url:pmc('PMC9324970'),label:'Tulzer et al. 2022 · Methods/Results'},
  figure:{url:pmc('PMC9324970')+'#uog24792-fig-0001',label:'Figure 1 · 27주 중증 AS·진행성 HLHS, 이완말 4CV의 심실·판막 치수'},

  photos:[
   {file:'cases/inline-heart-as-lvot.webp',views:['lvot'],lessonIds:['lvot'],stages:[2],caption:'24주 2일 좌심실 유출로 색도플러. AS 표시는 좁아진 대동맥판을 지나는 가는 혈류 제트, MI 표시는 승모판 역류입니다.',credit:'Walter 등, 2022 · Fig. 1, 화면 표시용 크기 조정',url:'https://www.mdpi.com/2077-0383/11/11/3058#fig1',licenseUrl:by4},
   {file:'cases/inline-heart-as-4cv.jpg',views:['heart'],caption:'24주 4CV. 중증 대동맥판 협착 증례의 크게 확장된 좌심실(LV)입니다. Figure 1A만 발췌했으며, 이 정지영상에서 판막 개방이나 수축 기능 자체를 판정할 수는 없습니다.',credit:'Tulzer et al. 2022, Frontiers in Pediatrics, Figure 1A · 패널 발췌 · CC BY 4.0',url:pmc('PMC9304816')+'#F1',licenseUrl:by4,stages:[2]},
   verified('as-4cv-28.webp',['heart'],3,'28주 4CV. 확장된 좌심실이 우심실을 밀고 있으며 좌심실 내막과 승모판하 구조물이 밝게 보입니다. 이 사진은 심실의 형태를 보여 주며 심주기는 명시되지 않았습니다.','Atiyah 등, 2020 · 증례 2, Fig. 4 · CC BY 4.0',atiyah+'#Fig4'),
   verified('as-lvot-31.webp',['lvot'],3,'31주 LVOT 색도플러. 중증 대동맥판 협착에서 판막을 지나는 전향 혈류가 보이지 않고 승모판 역류가 좌심방으로 향합니다. Fig. 2a의 좌측 패널입니다.','Atiyah 등, 2020 · 증례 1, Fig. 2a · 패널 발췌 · CC BY 4.0',atiyah+'#Fig2',by4,['lvot']),
   verified('as-arch-26w1.jpg',['aoarch'],2,'26주 1일 대동맥궁 장축 색도플러. 분지 혈관이 보이는 대동맥궁에서 역행 혈류가 확인됩니다. 같은 태아가 29주에 판막성형술을 받았습니다.','Yoon 등, 2017 · Fig. 1C · 패널 발췌 · CC BY-NC 3.0','https://doi.org/10.5468/ogs.2017.60.1.106','https://creativecommons.org/licenses/by-nc/3.0/'),
   {file:'cases/inline-heart-as-arch.jpg',views:['threev'],caption:'중증 대동맥판 협착 태아의 3혈관 단면 컬러 도플러. 동맥관의 전향 혈류(빨강)와 대동맥궁의 역행 혈류(파랑)가 대비됩니다. Figure 2A 발췌; 개별 촬영 주수는 원문에 명시되지 않았습니다.',credit:'Tulzer et al. 2022, Frontiers in Pediatrics, Figure 2A · 패널 발췌 · CC BY 4.0',url:pmc('PMC9304816')+'#F2',licenseUrl:by4,stages:[]}
  ]
 },
 {
  views:['heart','orthogonal-4cv','lvot','vessels','aoarch'],stages:[2,3],
  name:'작은 좌심실과 좌심계 폐쇄 · Hypoplastic left heart syndrome suspicion',
  sign:'좌심실과 대동맥이 뚜렷하게 작고 승모판 또는 대동맥판을 통한 혈류가 제한되거나 소실됩니다. 대동맥궁이 동맥관 쪽에서 역행성으로 공급될 수 있습니다.',
  next:'좌우 심실 차이만으로 확진하지 않습니다. 승모판·대동맥판·궁 전체와 난원공 및 폐정맥 도플러를 평가하고, 임신 중 변화와 출생 후 순환을 전문 심초음파로 확인합니다.',
  source:hlhs,sourceLabel:'Wenners et al. 2013 · 산전 HLHS 증례',
  rate:birth('HLHS','생존출생 10,000건당 2.6 (95% CI 2.4–2.7)'),
  figure:{url:hlhs+'#F1',label:'Figure 1 · 산전 4CV, 저형성 좌심실; 개별 촬영 주수 미기재'},
  photos:[photo('hlhs.jpg','Figure 1 산전 4CV: 작은 좌심실과 상대적으로 큰 우심계. 18주에 HLHS가 진단된 증례이며, 이 그림의 개별 촬영 주수는 원문에 따로 적혀 있지 않습니다.','Wenners et al. 2013, Figure 1 · CC BY 2.0',hlhs+'#F1',[],'https://creativecommons.org/licenses/by/2.0/')]
 },
 {
  views:['rvot','heart','high-sax','threev','threevpa','vessels','ductarch','pa-bifurcation'],stages:[2,3],
  name:'폐동맥판 전향 혈류 소실 · Pulmonary atresia with intact ventricular septum suspicion',
  sign:'심실중격 교통이 확인되지 않는 상태에서 폐동맥판 전향 혈류가 보이지 않습니다. 작거나 두꺼운 우심실, 삼첨판 역류, 동맥관에서 폐동맥으로 향하는 역행 공급이 동반될 수 있습니다.',
  next:'저속 컬러·여러 단면으로 극심한 협착과 폐쇄를 구분하고, 관상동맥 연결과 우심실 크기·기능을 평가합니다. 태아 초음파만으로 우심실 의존성 관상순환을 배제할 수 없습니다.',
  source:pmc('PMC3663157'),sourceLabel:'Polat & Danısman 2012 · 태아 PA/IVS 증례',
  rate:{kind:'PA/IVS 출생 발생률',value:'생존출생 100,000건당 4.5',population:'영국·아일랜드 인구기반 연구, 1991–1995 생존출생 PA/IVS 183예. 산전 진단과 임신결과의 영향을 받는 과거 출생 자료이며 현재 한국의 빈도가 아닙니다.',url:'https://pubmed.ncbi.nlm.nih.gov/9714114/',label:'Daubeney et al. 1998 · UK/Eire 연구'},
  figure:{url:pmc('PMC3663157')+'#F1',label:'Figure 1A · 시술 전 RVOT의 전향 혈류 소실; B/C는 28주 시술 후 회복 영상'},

  photos:[
   {...verified('pa-bifurcation-25.webp',['pa-bifurcation'],2,'25주 폐동맥 분기 색도플러. 좌·우 폐동맥(LPA·RPA)이 만나는 부위에 굴곡진 동맥관이 연결됩니다. 원문은 이 동맥관에서 두 폐동맥 가지로 혈류가 역행 공급된다고 설명합니다.','© 2016 Islam Badr · Sameh Abdel Latif Abdel Salam. Badr, Kamel & Abdel Salam, Ventriculo-coronary arterial communication in pulmonary atresia with intact ventricular septum, Image 4. Reprinted with permission from TheFetus.net.','https://thefetus.net/','https://thefetus.net/'),sourceLinkLabel:'증례 제공처'},
   verified('pa-4cv-32.webp',['heart'],3,'32주 4CV. 별표가 가리키는 우심실강이 매우 작고, 좌심실 벽은 두꺼워 보입니다. 이 태아에서는 폐동맥폐쇄·온전한 심실중격에 대동맥판 협착이 동반되었습니다.','Rivera 등, 2000 · Fig. 1 · CC BY-NC 4.0','https://www.scielo.br/j/abc/a/kBHMvdQ7fTcw6MG7738Bkhd/?lang=en',byNc),
   verified('pa-4cv-21.webp',['heart'],2,'21주 4CV. 폐동맥폐쇄·온전한 심실중격 증례에서 우심실강이 작고 우심실 벽이 두꺼워 보입니다. 폐동맥판의 혈류는 유출로에서 별도로 확인합니다.','Yozgat 등, 2020 · Fig. 1 · CC BY 4.0','https://doi.org/10.1155/2020/7581483'),
   {file:'cases/inline-heart-pa-rvot.png',views:['rvot'],lessonIds:['rvot'],stages:[2],caption:'24주 우심실 유출로 색도플러. 원문은 두꺼워진 폐동맥판(PV)을 거쳐 주폐동맥(MPA)으로 들어가는 전향 혈류가 검출되지 않았고 주폐동맥에 역행 혈류가 보였다고 보고했습니다. 이 사진이 보여 주는 소견은 폐동맥판 폐쇄이며, 심실중격은 별도 단면에서 평가합니다.',credit:'Zhang 등, 2016 · Fig. 6b 발췌',url:pmc('PMC4928259')+'#Fig6',licenseUrl:by4},
   {file:'cases/inline-heart-paivs-3vt.jpg',views:['vessels'],caption:'23주 PA/IVS 증례의 산전 3VT. 화살표가 폐쇄된 폐동맥 부위를 표시합니다. Figure 3B만 발췌했으며, 회색조 사진이므로 전향 혈류 소실은 별도의 컬러·PW 도플러로 확인해야 합니다.',credit:'Liu et al. 2019, Medicine, Figure 3B · 산전 패널 발췌 · CC BY 4.0',url:pmc('PMC6824646')+'#F3',licenseUrl:by4,stages:[2]}]
 },
 {
  views:['lvot','rvot','high-sax','pa-bifurcation'],stages:[2,3],
  name:'두 대혈관의 우심실 기시 · Double-outlet right ventricle suspicion',
  sign:'대동맥과 폐동맥의 기시를 각각 추적했을 때 두 동맥이 모두 주로 우심실에서 나옵니다. 심실중격 결손과 대혈관 위치 관계는 증례마다 다릅니다.',
  next:'평행한 혈관이나 대동맥 기승 한 장만으로 DORV라 하지 않습니다. 두 판막의 심실 연결, VSD 위치, 유출로 협착과 궁을 여러 단면에서 확인합니다.',
  source:pmc('PMC9551261'),sourceLabel:'2022 · DORV와 삼첨판폐쇄 산전 증례',
  rate:birth('DORV','생존출생 10,000건당 2.6 (95% CI 2.5–2.8)'),
  figure:{url:pmc('PMC9551261')+'#F4',label:'Figure 4 · 18주, 두 동맥의 우심실 우세 연결; 삼첨판폐쇄·폐동맥협착 동반'},

  photos:[
   verified('dorv-rvot-29w3.webp',['rvot'],3,'29주 3일 우심실 유출로. 태아 STIC 초음파의 3차원 혈류 재구성에서 대동맥(Ao)과 좁은 폐동맥(PA)이 모두 우심실(RV)에서 나옵니다. 폐동맥 협착을 동반한 Fallot형 DORV입니다.','Malho 등, 2024 · Fig. 4 · CC BY 4.0','https://www.scielo.br/j/abc/a/FsttNgvYhnxKFvvJptNDgwH/?format=pdf&lang=en#page=3'),
   verified('dorv-rvot-18.webp',['rvot'],2,'18주 우심실 유출로 장축. 작은 폐동맥(PA)과 대동맥(Ao)이 주로 우심실(RV)에 연결됩니다. 폐동맥 협착과 삼첨판폐쇄를 동반한 DORV 증례입니다.','Golbabaei 등, 2022 · Fig. 4 · CC BY-NC 4.0',pmc('PMC9551261')+'#F4',byNc),
   verified('dorv-sax-18.webp',['high-sax','pa-bifurcation'],2,'18주 대혈관 단축. 대동맥(Ao)이 폐동맥(PA)의 오른쪽 앞에 있고, 작은 폐동맥에서 좌우 가지(RPA·LPA)가 나뉩니다. 이 사진은 대혈관 위치 관계를 보여 주며 심실 기시는 장축에서 확인합니다.','Golbabaei 등, 2022 · Fig. 2 · CC BY-NC 4.0',pmc('PMC9551261')+'#F2',byNc),
   {file:'cases/inline-heart-dorv.jpg',views:['rvot'],caption:'태아 유출로 단면. 원문에서 두 유출로(OF1·OF2)가 우심실(RV)에서 기시하는 DORV로 제시한 Figure 19입니다. 개별 촬영 주수는 미기재이며, 두 혈관의 이름과 전체 연결은 연속 단면으로 확인해야 합니다.',credit:'Chaubal & Chaubal 2009, Indian Journal of Radiology and Imaging, Figure 19 · CC BY 2.0',url:pmc('PMC2747399')+'#F0019',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',stages:[]}]
 },
 {
  views:['vessels','aoarch','ductarch'],stages:[2,3],
  name:'대동맥궁 연속성 단절 · Interrupted aortic arch suspicion',
  sign:'3VT와 궁의 시상면을 연결해 보아도 상행대동맥에서 하행대동맥까지 이어지는 궁이 끊겨 보입니다. 작은 대동맥과 동맥관을 통한 하행대동맥 공급이 단서가 됩니다.',
  next:'한 단면의 미표출을 단절로 판단하지 않습니다. 목 혈관 분지와 궁 전체를 추적하여 협착과 구분하고 VSD·흉선·동반 이상을 확인합니다. 확진 후 유전 평가와 출생 계획을 세웁니다.',
  source:iaa,sourceLabel:'Vlădăreanu et al. 2023 · IAA type B 증례',
  rate:birth('대동맥궁 단절','생존출생 10,000건당 1.1 (95% CI 1.0–1.2)'),
  figure:{url:iaa+'#medicina-59-01838-f002',label:'Figure 2 · 22+3주 3VT, 상행대동맥궁의 연속성 소실'},
  photos:[photo('iaa.jpg','22+3주(영상 표기) 3VT. 상행대동맥궁(AOA)이 하행대동맥까지 이어지지 않고 PA·DA가 커 보입니다. VSD·폐동맥판 이형성·ARSA·22q11.2 결실을 동반한 증례입니다.','Vlădăreanu et al. 2023, Figure 2 · CC BY 4.0',iaa+'#medicina-59-01838-f002',[2])]
 },
 {
  views:['vessels','aoarch'],stages:[2,3],
  name:'기관 뒤를 지나는 우쇄골하동맥 · Aberrant right subclavian artery',
  sign:'3VT에서 머리 쪽으로 이동하면 우쇄골하동맥이 원위 대동맥궁에서 나와 기관 뒤를 지나 오른팔로 향합니다. 어깨 높이 횡단면에서는 뒤쪽 혈관이 직사각형의 한 변을 채울 수 있습니다.',
  next:'PW와 연속 추적으로 동맥 기시를 확인하여 기정맥과 구분합니다. ARSA 자체로 염색체 이상을 진단하지 않으며, 고립 여부·동반 구조 이상·기존 선별검사 결과를 함께 해석합니다.',
  source:arsa,sourceLabel:'Piura et al. 2024/2025 · ARSA 전향 연구',
  rate:{kind:'검사 집단 내 ARSA 관찰률',value:'6 / 138 (4.3%)',population:'이스라엘 단일 3차기관, 2022.9–2023.2. 14–38주 일반 또는 표적 기형검사 의뢰 138임신의 관찰값으로 일반 인구 유병률과 구분합니다.',url:arsa,label:'Piura et al. · Results'},
  figure:{url:arsa+'#Fig4',label:'Figure 4 · a 15주, b 23+6주; 어깨 높이 횡단면의 ARSA'},
  photos:[{file:'cases/verified-arsa-3vt-30w6.jpg',views:['vessels'],stages:[3],
    caption:'30주 6일. STIC 초음파의 삼혈관·기관 단면에서 이상 우쇄골하동맥이 기관 뒤로 주행합니다. 화살표는 기관입니다.',
    credit:'Malho et al. 2024, Fig. 2B · 해당 패널 발췌 · CC BY 4.0',url:'https://doi.org/10.36660/abc.20230580i',licenseUrl:by4}, photo('arsa.jpg','어깨 높이 횡단면 컬러. a: 15주, b: 23+6주. 노란 화살표가 기관 뒤에서 오른팔로 향하는 ARSA를 표시합니다. 표준 3VT보다 머리 쪽 단면입니다.','Piura et al. 2024/2025, Figure 4 · CC BY 4.0',arsa+'#Fig4',[2])]
 },
 {
  views:['heart','orthogonal-4cv','low-sax','lvot','rvot'],stages:[2,3],
  name:'심근 내 밝은 종괴 · Cardiac rhabdomyoma suspicion',
  sign:'심실벽이나 중격에 경계가 비교적 뚜렷한 밝은 종괴가 하나 또는 여러 개 보입니다. 큰 종괴는 유입로·유출로를 좁히거나 심실 내 공간을 차지할 수 있습니다.',
  next:'작은 유두근의 EIF와 구분하고 크기·위치·혈류 방해·리듬을 평가합니다. 횡문근종과 결절성경화증은 연관되지만 초음파 종괴만으로 둘을 확진하지 않으며 유전·다기관 평가가 필요합니다.',
  source:pmc('PMC12780576'),sourceLabel:'Zhao et al. 2026 · 태아 횡문근종 36예',
  rate:{kind:'횡문근종 증례군 내 다발성 병변',value:'25 / 36 (69.4%)',population:'중국 Gansu 단일기관, 2021.5–2023.12. 22–37주에 진단된 단태임신 36예. 복잡한 동반 기형 등을 제외한 집단이며 TSC 확률이 아닙니다.',url:pmc('PMC12780576'),label:'Zhao et al. 2026 · Results'},
  figure:{url:rhabdo+'#f2',label:'Figure 2 · 두 태아의 다발성 심실 종괴; 개별 촬영 주수 미기재'},
  photos:[photo('rhabdomyoma.webp','Figure 2 A/B: 서로 다른 태아에서 보이는 다발성 고에코 심실 종괴(흰 화살표). 원문의 내원 주수는 각각 27+2주·38+1주이나 개별 영상의 촬영 주수는 따로 명시되지 않았습니다.','Liu et al. 2026, Figure 2 · CC BY 4.0',rhabdo+'#f2',[])]
 },
 {
  views:['heart','orthogonal-4cv'],stages:[2],
  name:'유두근 부위 밝은 점 · Echogenic intracardiac focus (EIF)',
  sign:'심실 유두근 부근의 작은 점이 뼈와 비슷하게 밝고 다른 각도에서도 확인됩니다. 심실을 차지하는 종괴와 달리 단독 EIF는 구조적 심장기형이 아닙니다.',
  next:'다른 구조 이상·성장제한·표지자가 없는지 먼저 확인합니다. SMFM은 혈청 또는 cfDNA 선별 음성인 고립 EIF에 추가 심초음파·추적 초음파·출생 후 검사를 권하지 않습니다. 미선별 상태라면 염색체 선별 선택지를 상담합니다.',
  source:'https://publications.smfm.org/publications/394-society-for-maternal-fetal-medicine-consult-series-57/',sourceLabel:'SMFM Consult #57 · 2025 재확인',
  rate:{kind:'정상 핵형 분류군 내 고립 EIF 관찰률',value:'4,416 / 102,847 (4.29%)',population:'독일 단일 산전기관, 2000–2016, 14+0–21+6주. 출생 표현형 정상도 정상 핵형군에 포함한 후향 자료입니다. 이 수치는 EIF 태아의 다운증후군 확률이 아닙니다.',url:pmc('PMC7062549'),label:'Wrede et al. 2020 · Results'},
  figure:{url:'https://hasekidergisi.com/articles/doi/haseki.galenos.2021.7841',label:'Guleroglu et al. 2022, Figure 1 · 태아 좌심실 EIF; 개별 촬영 주수 미기재'},

  photos:[
   verified('eif-4cv-20.webp',['heart'],2,'20주 4CV. 화살표가 좌심실 안의 작고 밝은 점을 가리킵니다. 이 정지영상에서 확인하는 구조는 좌심실 EIF입니다.','Akinmoladun 등 · West African Journal of Radiology 27(1), Fig. 1 · CC BY-NC-SA 4.0','https://wajr.org/index.php/home/article/download/75/110/220#page=3','https://creativecommons.org/licenses/by-nc-sa/4.0/'),
   {file:'cases/inline-heart-eif.jpg',views:['heart'],caption:'13+1주(영상 표기) 4CV의 좌심실 EIF(화살표). 본문에는 12주 내원으로 기술되어 있어 촬영 주수는 화면 표기를 따랐습니다. 1분기 참고 증례이며, 이를 1분기 염색체 이상 선별 지표로 적용하는 근거는 아닙니다.',credit:'Koutras et al. 2021, Folia Medica, Figure 1 · 원본 PDF 그림 추출 · CC BY 4.0',url:'https://foliamedica.bg/article/54171/download/pdf/515498#page=2',licenseUrl:by4,stages:[1]}]
 },
 {
  views:['rhythm'],stages:[2,3],
  name:'조기 심방수축 뒤의 심실수축 · Conducted premature atrial contraction',
  sign:'M-mode 또는 동시 심방·심실 도플러에서 예상보다 일찍 발생한 심방수축 뒤에 심실수축이 이어집니다. 다음 심방 주기가 재설정되면서 리듬이 불규칙해집니다.',
  next:'심방과 심실을 함께 기록하여 차단된 PAC·PVC와 구분합니다. 빈도·반복 패턴·짧은 빈맥 구간·심기능을 확인하고 임상 위험에 맞춰 리듬을 추적합니다.',
  source:tissue,sourceLabel:'Tutschek & Schmidt 2011 · 태아 조직 도플러 연구',
  rate:{kind:'확인된 PAC 집단 내 동반 심장기형',value:'14 / 939 (1.5%)',population:'Amsterdam 2개 태아의학기관, 2007–2022. 확인된 PAC 전체 집단의 값이며 전도성 PAC만의 빈도가 아닙니다. 의뢰 전 알려진 심장기형 등은 제외했습니다.',url:'https://pubmed.ncbi.nlm.nih.gov/38030959/',label:'Bet et al. 2024 · PAC 코호트'},
  stageFigures:{2:{url:'https://www.tmftp.org/files/bilimselprogram/usg2015bildirikitabi.pdf#page=37',label:'Sanhal 등, 2015 · 임신 27주 M-mode 전도성 심방 조기수축 · Fig. 1, 37쪽'}},
  figure:{url:tissue+'#uog9070-fig-0002',label:'Figure 2b · 전도성 PAC의 조기 심방 신호와 뒤따르는 심실 신호; 주수 미기재'},

  photos:[
   verified('pac-35-1.webp',['rhythm'],3,'35주 1일 심방·심실 동시 M-mode. 심방 조기박동 뒤에 심실수축이 이어지는 전도성 심방 삼단맥입니다. 원문 Fig. 1B에서 같은 태아의 해당 리듬만 발췌했습니다.','Koh 등, 2024 · Perinatology, Fig. 1B · 패널 발췌 · CC BY-NC 4.0','https://doi.org/10.14734/PN.2024.35.2.76',byNc),
   {file:'cases/inline-heart-conducted-pac.jpg',views:['rhythm'],caption:'태아 심장의 컬러 M-mode. 심방벽 운동을 따라가면 정상 심방수축 두 번 뒤에 조기 심방수축이 나타납니다. 조기수축 직후에도 좌심실 유출로의 박출 신호가 보여 심실로 전도된 삼단맥임을 알 수 있습니다. 이 그림의 촬영 주수는 원문에 기재되지 않았습니다.',credit:'Chen 등, 2015 · China Medical Devices 30(6), 55–58 · Fig. 1 원본',url:'https://cs.china-cmd.org/zgylsb/CN/PDF/10.3969/j.issn.1674-1633.2015.06.012#page=3',licenseUrl:'https://creativecommons.org/licenses/by-nc-nd/4.0/',stages:[]}]
 },
 {
  views:['rhythm'],stages:[2,3],
  name:'선행 심방수축 없는 조기 심실수축 · Premature ventricular contraction suspicion',
  sign:'심방 간격은 규칙적인데 선행 심방수축 없이 심실이 일찍 수축하고, 이어 긴 휴지기가 나타날 수 있습니다. 심실 이단맥·삼단맥 패턴이 생길 수 있습니다.',
  next:'한 박동만으로 판단하지 않고 M-mode·동시 도플러에서 심방과 심실의 관계를 반복 확인합니다. 지속되면 구조·기능·심근질환과 전기적 질환 가능성을 평가하며 초음파로 QT 간격을 직접 확진하지 않습니다.',
  source:tissue,sourceLabel:'Tutschek & Schmidt 2011 · PVC의 조직 도플러·M-mode',
  rate:{kind:'조기수축 도플러 연구의 분석군 구성',value:'심실 조기수축 6 / 14명',population:'부정맥으로 의뢰되어 고립성 조기수축 파형을 분석할 수 있었던 14명 중 PVC 6명, PAC 8명이었습니다. 전체 태아의 PVC 발생빈도는 이 분석으로 추정할 수 없습니다.',url:'https://pubmed.ncbi.nlm.nih.gov/33164296/',label:'Teramachi 등 · 태아 도플러 연구'},
  figure:{url:tissue+'#uog9070-fig-0003',label:'Figure 3 · 같은 태아의 PVC: a/c 조직 도플러, b M-mode; 주수 미기재'},

  photos:[
   verified('pvc-23.webp',['rhythm'],2,'23주 심방·심실 동시 M-mode. 심방수축(검은 화살표)과 독립적으로 심실 조기수축(흰 화살표)이 일어나고 보상성 휴지기가 이어집니다.','Ponton 등, 2025 · Fig. 2 · CC BY 4.0',pmc('PMC12807535')+'#FIG2'),
   {file:'cases/inline-heart-pvc.jpg',views:['rhythm'],caption:'33주에 평가된 태아 부정맥 증례의 PW 도플러. 원문 Figure 1에서 연속 조기 심실박동(couplet)으로 확인한 파형입니다. 사진에 채취 혈관 이름은 명시되지 않았으며, 심방·심실 관계는 원문의 M-mode·PW 평가와 함께 해석합니다.',credit:'Gozar et al. 2021, International Journal of Environmental Research and Public Health, Figure 1 · CC BY 4.0',url:pmc('PMC8657716')+'#ijerph-18-12796-f001',licenseUrl:by4,stages:[3]}]
 }
];
