/* 정적 콘텐츠: 메뉴, 문제점, AI 시스템, 통계, 국내 사례, 로드맵
   실증 수치와 출처 링크는 2026-12-23 에 확인한 자료입니다. */

const NAV = [
  { id: "home", label: "홈" },
  { id: "problems", label: "교통 문제" },
  { id: "systems", label: "AI 시스템" },
  { id: "dashboard", label: "통합 관제" },
  { id: "effects", label: "기대효과" },
  { id: "benchmark", label: "국내 사례" },
  { id: "roadmap", label: "도입 계획" },
];

const SOURCES = {
  its: { label: "목포시 교통정보센터", url: "https://its.mokpo.go.kr/its/main.view?lang=ko" },
  taas: { label: "한국도로교통공단 TAAS · 전남 목포시 최근 5년", url: "https://taas.koroad.or.kr/sta/acs/gus/selectTfcacdOccrrncSttusAnnual.do?menuId=WEB_KMP_OVT_MVT_TAC_TOA" },
  crossing2025: { label: "서울신문 (2025.11.27)", url: "https://www.seoul.co.kr/news/society/2025/11/27/20251127500063" },
  parkingFine: { label: "공공데이터포털 · 목포시 불법주정차 과태료 현황 (2024년분)", url: "https://www.data.go.kr/data/15152882/fileData.do" },
  parking2025: { label: "로컬세계 (2025.12.29)", url: "https://localsegye.co.kr/news/view/1065612619219654" },
  elder: { label: "한국도로교통공단 연구 보도 (2026.03.08)", url: "https://v.daum.net/v/20260308070007353" },
  incheon: { label: "경인방송 · 인천시 발표 보도", url: "https://news.ifm.kr/news/articleView.html?idxno=407931" },
  incheon2: { label: "경인일보 · 인천시 발표 보도", url: "https://www.kyeongin.com/article/1725826" },
  seoul: { label: "서울솔루션 · 불법주정차 무인단속 (서울시 정책자료)", url: "https://www.seoulsolution.kr/en/content/6532" },
  crosswalk: { label: "한국ITS학회 논문지 24(3), 2025 (KCI)", url: "https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003215836" },
  lpi: { label: "미국 FHWA · Leading Pedestrian Interval", url: "https://highways.dot.gov/safety/proven-safety-countermeasures/leading-pedestrian-interval" },
  glide: { label: "싱가포르 LTA · GLIDE", url: "https://lta.gov.sg/content/ltagov/en/getting_around/driving_in_singapore/intelligent_transport_systems/green_link_determining_system.html" },
  barcelona: { label: "Eurocities · 바르셀로나 디지털 트윈 (2023)", url: "https://eurocities.eu/stories/barcelona-shapes-the-future-of-city-planning/" },
  yongin: { label: "아시아경제 · 용인시 발표 보도 (2026.07.14)", url: "https://view.asiae.co.kr/article/2026071406443729322" },
  busan: { label: "부산광역시 보도자료 (2021.08.20)", url: "https://www.busan.go.kr/nbtnewsBU/1501123?curPage=1015" },
};

/* 목포 실제 자료 요약 */
const MOKPO_FACTS = [
  { label: "고령 보행자 안전 개선 여지(PSI)", value: "82", text: "160개 도시를 비교한 연구에서 부천 249, 포항 104에 이어 소개됐습니다. 클수록 사고를 더 줄일 여지가 큽니다.", source: "elder" },
  { label: "퇴근 시간 하당로 평균 속도", value: "13.3km/h", text: "2026년 12월 22일 18시 기록입니다. 6개 구간이 모두 서행이거나 혼잡했습니다.", source: "its" },
];

/* 목포시 교통사고 최근 5년: TAAS 에서 2026-12-24 조회. 보행자·노인 사고는 전체에 포함되며 서로 겹칠 수 있음 */
const ACCIDENT_YEARS = ["2021", "2022", "2023", "2024", "2025"];
const ACCIDENTS = [
  { label: "전체 교통사고", unit: "건", v: [1385, 1373, 1207, 1196, 1026] },
  { label: "전체 사망자", unit: "명", v: [20, 17, 10, 9, 12], strong: true },
  { label: "보행자 사고", unit: "건", v: [237, 251, 195, 205, 172] },
  { label: "보행자 사망자", unit: "명", v: [10, 9, 4, 7, 6], strong: true },
  { label: "노인 사고", unit: "건", v: [280, 267, 257, 263, 209] },
  { label: "노인 사망자", unit: "명", v: [10, 9, 6, 4, 7], strong: true },
];
const FACTS_2025 = [
  { icon: "Car", label: "교통사고", value: "1,026건", text: "12명이 숨지고 1,409명이 다쳤습니다. 2024년보다 사고는 170건 줄었지만 사망자는 3명 늘었습니다." },
  { icon: "PersonStanding", label: "보행자 사고", value: "172건", text: "6명이 숨지고 172명이 다쳤습니다. 전체 사고의 약 17%인데 사망자는 절반을 차지합니다." },
  { icon: "Accessibility", label: "노인 사고", value: "209건", text: "7명이 숨지고 228명이 다쳤습니다. 사망자는 2024년 4명에서 7명으로 늘었습니다." },
];

const PROBLEMS = [
  {
    key: "walk", no: "①", icon: "Accessibility", title: "교통약자의 횡단보도 이용 불편",
    points: ["노년층의 느린 보행속도", "휠체어·목발 이용자의 횡단시간 부족", "보행 신호 종료에 대한 심리적 부담"],
    cause: "보행 신호 시간은 대체로 정해진 보행속도를 기준으로 고정됩니다. 그보다 천천히 걷는 사람은 신호가 끝날 때까지 차도에 남게 됩니다.",
    need: "실제 건너는 사람의 속도에 맞춰 신호를 조정하는 장치가 필요합니다.",
  },
  {
    key: "parking", no: "②", icon: "CircleParking", title: "불법주차 문제",
    points: ["불법주차 차량으로 인한 도로 폭 감소", "운전자 시야 확보 어려움", "횡단보도 주변 주차로 인한 보행자 위험"],
    cause: "주차 수요에 비해 안내가 부족하고, 인력 단속은 모든 시간·장소를 계속 살피기 어렵습니다.",
    need: "상시 감지와 함께, 단속 전에 가까운 주차장을 안내해 자진 이동을 돕는 체계가 필요합니다.",
  },
  {
    key: "jam", no: "③", icon: "TrafficCone", title: "특정 시간대 교통정체",
    points: ["출근·퇴근 시간 차량 집중", "명절·행사 기간 교통량 증가", "고정된 신호체계의 한계"],
    cause: "시간표대로 바뀌는 신호는 갑자기 늘어난 교통량이나 방향별 불균형에 바로 대응하기 어렵습니다.",
    need: "실시간 교통량을 반영한 신호 조정이 필요합니다.",
  },
];

const SYSTEMS = [
  {
    id: "crosswalk", icon: "PersonStanding", title: "AI 교통약자 맞춤형 스마트 횡단보도",
    summary: "느린 보행자를 감지해 필요할 때 보행 신호를 연장합니다.",
    features: ["AI 카메라·센서로 보행 이동속도 분석", "노년층·휠체어·목발 이용자 등 느린 보행자 감지", "필요 시 보행 신호 자동 연장", "바닥 LED 및 음성 안내", "우회전 차량 접근 시 경고"],
    problem: "고정된 보행 시간 안에 건너지 못한 보행자가 차도에 남아 위험해집니다.",
    tech: ["영상인식(객체 검출·추적)", "레이더/열화상 보행 감지 센서", "현장 처리(엣지) 장치와 신호제어기 연동", "바닥형 LED·음성 안내 장치"],
    how: ["카메라·센서가 횡단 시작과 이동속도를 파악", "남은 거리 ÷ 속도로 필요한 시간을 계산", "녹색 시간이 부족하면 정해진 상한 안에서 연장", "바닥 LED·음성으로 안내, 우회전 차량에 경고"],
    effect: "어르신과 휠체어·목발 이용자가 쫓기지 않고 건널 수 있습니다. 운전자는 아직 건너는 사람이 있음을 알 수 있습니다.",
    cases: [
      { name: "용인시 AI 스마트 횡단보도 (자동 신호 연장)", source: "yongin" },
      { name: "부산시 보행신호 자동연장 시범사업 추진", source: "busan" },
      { name: "국내 연구: 보행신호 4초 조정 후 잔류 보행량 49.9% 감소", source: "crosswalk" },
    ],
  },
  {
    id: "parking", icon: "Cctv", title: "AI 불법주차 감지 · 스마트 도로 관리",
    summary: "위험 구역의 주차를 감지하고 가까운 주차장을 안내합니다.",
    features: ["AI CCTV 불법주차 감지", "차량번호 인식", "횡단보도·소방도로 주변 주차 감지", "인근 공영·민간 주차장 안내", "통행 방해 구간 실시간 분석"],
    problem: "불법주차로 도로가 좁아지고 시야가 가려지며, 긴급차량 통행도 방해받습니다.",
    tech: ["AI CCTV 영상분석", "차량번호 인식(ANPR)", "주차장 정보 연계", "문자·전광판 안내"],
    how: ["금지구역에 정차한 차량을 감지", "설정 시간 초과 시 번호 인식 및 이동 안내", "가까운 주차장 위치 안내", "미이동 시 담당자 확인 후 법령에 따라 조치"],
    effect: "횡단보도 앞 시야가 트이고 통행이 편해집니다. 운전자는 주차할 곳을 안내받습니다.",
    note: "차량번호는 개인정보입니다. 도입 전 개인정보보호법 검토, 보관 기간·접근 권한 기준이 필요합니다.",
    cases: [{ name: "서울 무인 불법주차 단속: 조사 지점 평균 약 52% 감소 (2004년 도입 시기 평가, AI 방식 아님)", source: "seoul" }],
  },
  {
    id: "signal", icon: "TrafficCone", title: "AI 실시간 교통량 분석 · 신호 자동 최적화",
    summary: "교통량에 따라 녹색 시간을 조정하고 교차로를 연계합니다.",
    features: ["차량 대수·이동속도 분석", "교통량에 따른 녹색 시간 조정", "출퇴근 시간대 자동 최적화", "인접 교차로 녹색 신호 연계", "긴급차량 우선 신호"],
    problem: "교통량과 맞지 않는 신호 때문에 한쪽은 비어 있고 다른 쪽은 길게 대기합니다.",
    tech: ["스마트 교차로 카메라", "강화학습 기반 신호시간 산출", "신호 연동(좌회전·직진 연계)", "긴급차량 우선신호(EVP)"],
    how: ["차로별 교통량·속도 수집", "AI가 방향별 녹색 시간 후보 계산", "관제 담당자 검토·안전 한계값 적용", "인접 교차로와 시작 시점을 맞춰 반영"],
    effect: "대기 시간이 줄고 출퇴근 흐름이 부드러워지며, 구급·소방차 도착이 빨라질 수 있습니다.",
    cases: [
      { name: "인천시 10개 간선도로: 통행속도 4.4% 향상, 지체시간 8.0% 감소", source: "incheon" },
      { name: "싱가포르 GLIDE 적응형 신호", source: "glide" },
    ],
  },
  {
    id: "warning", icon: "TriangleAlert", title: "AI 보행자·차량 위험상황 실시간 경고",
    summary: "충돌 위험을 감지해 운전자와 보행자에게 동시에 알립니다.",
    features: ["차량·보행자 이동 경로 분석", "우회전 차량 충돌 위험 감지", "운전자 LED 경고", "보행자 음성 안내", "위험 교차로 사전 감지"],
    problem: "우회전 차량과 보행자가 서로 늦게 발견해 사고가 납니다.",
    tech: ["다중 객체 추적", "경로 예측·충돌 예상 시간(TTC) 계산", "LED 경고판·음성 장치", "아차사고 누적 분석"],
    how: ["차량과 보행자의 위치·방향 추적", "수 초 뒤 경로가 겹치는지 계산", "위험하면 LED·음성 즉시 경고", "반복 위험 지점을 개선 대상으로 선정"],
    effect: "운전자는 사각지대의 보행자를, 보행자는 다가오는 차량을 미리 알 수 있습니다.",
    cases: [
      { name: "용인시 스마트 횡단보도의 위험 음성·전광판 안내", source: "yongin" },
      { name: "참고(AI 아님): 미국 보행자 선행신호, 보행자-차량 충돌 13% 감소", source: "lpi" },
    ],
  },
];

/* 실제 실증·연구 결과 */
const EVIDENCE = [
  { value: 4.4, unit: "%", dir: "향상", label: "평균 차량 통행속도", who: "인천시 AI 신호 최적화", cond: "10개 주요 간선도로 적용 평균 (2023~2024년 사업)", source: "incheon" },
  { value: 8.0, unit: "%", dir: "감소", label: "차량 지체시간", who: "인천시 AI 신호 최적화", cond: "위와 동일한 사업", source: "incheon2" },
  { value: 52, unit: "%", dir: "감소", label: "1일 불법주차 대수", who: "서울시 무인 불법주차 단속", cond: "5개 조사 지점 평균(37~71%). 2004년 도입 시기 자료이며 AI 방식이 아님", source: "seoul" },
  { value: 49.9, unit: "%", dir: "감소", label: "횡단보도 잔류 보행량", who: "국내 신호 최적화 연구", cond: "현장 적용 시 보행신호를 4초 조정한 경우의 평균", source: "crosswalk" },
  { value: 13, unit: "%", dir: "감소", label: "교차로 보행자-차량 충돌", who: "미국 보행자 선행신호(LPI)", cond: "보행자에게 3~7초 먼저 신호를 주는 방식. AI 기술이 아님", source: "lpi" },
];

/* 목포 제안 목표 (예측·정책 제안 수치) */
const TARGETS = [
  { label: "보행자 잔류량", min: 30, max: 50, dir: "감소", icon: "Footprints" },
  { label: "불법주차", min: 30, max: 50, dir: "감소", icon: "CircleParking" },
  { label: "차량 지체시간", min: 5, max: 10, dir: "감소", icon: "Timer" },
  { label: "도로 통행시간", min: 5, max: 10, dir: "개선", icon: "Route" },
  { label: "교통사고", min: 5, max: 15, dir: "감소", icon: "ShieldCheck" },
];

const commons = (path) => "https://thumb.wikimedia.org/wikipedia/commons/thumb/" + path;
const commonsPage = (name) => "https://commons.wikimedia.org/wiki/File:" + name;

const CASES = [
  {
    city: "용인시", title: "AI 스마트 횡단보도", source: "yongin",
    photo: commons("1/16/Yongin_City_Hall.JPG/960px-Yongin_City_Hall.JPG"),
    alt: "용인시청 전경", credit: "hyolee2 · CC BY-SA 3.0", file: commonsPage("Yongin_City_Hall.JPG"),
    tech: "AI가 보행자·차량 움직임을 분석해 교통약자가 시간 안에 못 건너면 보행 신호를 연장하고, 전광판·음성으로 위험을 알립니다.",
    result: "2026년 6월까지 29곳 설치, 17곳 추가 설치 계획(총 46곳). 사고 감소 효과 수치는 확인되지 않았습니다.",
    mokpo: "어린이·노인보호구역, 전통시장·병원 주변부터 시범 설치하는 방식을 그대로 참고할 수 있습니다.",
  },
  {
    city: "인천시", title: "AI 교통신호 최적화", source: "incheon",
    photo: commons("7/70/South_Korea%2C_Incheon%2C_Songdo_%2801%29%2C_street_scene.jpg/960px-South_Korea%2C_Incheon%2C_Songdo_%2801%29%2C_street_scene.jpg"),
    alt: "인천 송도의 거리 풍경", credit: "Vincent van Zeijst · CC BY-SA 4.0", file: commonsPage("South_Korea,_Incheon,_Songdo_(01),_street_scene.jpg"),
    tech: "스마트 교차로에서 모은 차로별 교통정보를 강화학습에 활용해 시간대별 최적 신호시간을 산출합니다.",
    result: "10개 간선도로 평균 통행속도 4.4% 향상, 지체시간 8.0% 감소, 연간 경제적 편익 약 98.9억 원(분석치).",
    mokpo: "상습 정체 교차로의 교통량 수집부터 시작해 효과를 전후 비교한 뒤 확대할 수 있습니다.",
  },
  {
    city: "부산시", title: "보행신호 자동연장 시범", source: "busan",
    photo: commons("c/c7/BlueBusan.jpg/960px-BlueBusan.jpg"),
    alt: "부산 도시 전경", credit: "RedPhosphorous · CC BY-SA 4.0", file: commonsPage("BlueBusan.jpg"),
    tech: "AI 영상인식으로 보행 시간 안에 건너지 못한 어린이·노약자·장애인을 감지해 보행 신호를 자동 연장합니다.",
    result: "2021년 교통약자 보행취약지 6곳 시범사업(시비 3억 원) 추진을 발표했습니다. 운영 결과 수치는 확인되지 않았습니다.",
    mokpo: "소규모 시범(수 곳)으로 시작해 오감지율과 이용자 만족도를 검증하는 모델로 적합합니다.",
  },
];

const ROADMAP = [
  { step: 1, title: "AI 스마트 횡단보도 시범 설치", icon: "PersonStanding", when: "1년차 (제안)", goal: "노인·어린이 보호구역 등 3~5곳 시범 설치, 실태조사 병행", effect: "잔류 보행자 감소, 교통약자 체감 안전 향상", check: "잔류 보행량, 신호 연장 오작동률" },
  { step: 2, title: "AI 불법주차 감지 시스템 구축", icon: "Cctv", when: "1~2년차 (제안)", goal: "횡단보도·소방도로 주변 감지와 주차장 안내 연계", effect: "시야 확보, 통행 방해 감소", check: "불법주차 대수, 자진 이동률" },
  { step: 3, title: "AI 교통신호 최적화", icon: "TrafficCone", when: "2년차 (제안)", goal: "상습 정체 간선축의 신호 연동과 긴급차량 우선 신호", effect: "지체시간 감소, 통행속도 개선", check: "지체시간, 통행속도" },
  { step: 4, title: "목포형 AI 통합 교통관리 플랫폼 구축", icon: "LayoutDashboard", when: "3년차 이후 (제안)", goal: "1~3단계 데이터를 하나의 관제 화면으로 통합", effect: "신속한 상황 대응, 데이터 기반 교통정책", check: "대응 시간, 교통사고 건수" },
];
