/* AI 불법주차 감지 → 안내 → 미이동 견인 재연 (위에서 본 개념도, 22초 반복) */
const PARK_LOOP = 22;
const PARK_STEPS = [
  { at: 0, icon: "Cctv", title: "금지구역에 정차한 차량을 감지합니다", text: "횡단보도 앞 주차는 보행자를 가려 위험합니다." },
  { at: 5, icon: "Timer", title: "설정 시간이 지나면 이동을 안내합니다", text: "차량번호를 인식해 운전자에게 알림을 보냅니다." },
  { at: 9, icon: "CircleParking", title: "가까운 주차장을 알려줍니다", text: "인근 공영·민간 주차장 위치를 안내합니다." },
  { at: 12.5, icon: "TriangleAlert", title: "안내에도 이동하지 않으면 담당자가 확인합니다", text: "영상을 확인한 뒤 법령에 따라 견인을 요청합니다." },
  { at: 14.5, icon: "Truck", title: "견인해 횡단보도 앞 시야를 확보합니다", text: "차량을 견인한 뒤 보행자가 안전하게 건넙니다." },
];

/* 도착 → 정차 → 견인차에 끌려 오른쪽으로 빠져나감 */
function parkCar(t) {
  if (t < 16.4) return { x: -60 + 615 * (1 - Math.pow(1 - ramp(t, 0, 3), 2)), y: 295 };
  return { x: 555 + 800 * Math.pow(ramp(t, 16.4, 19), 2), y: 295 };
}

function ParkArt({ t }) {
  const car = parkCar(t);
  const parked = t >= 3 && t < 16.4;
  const ignored = t >= 12.5;
  /* 견인차: 앞쪽에서 후진해 연결한 뒤 함께 이동 */
  const truckX = t < 16.4 ? 1300 - 620 * ramp(t, 14.5, 15.9) : car.x + 125;
  const childY = 368 - 290 * ramp(t, 18.8, 21.5);
  const wait = Math.floor(5 * ramp(t, 5, 7));
  const blink = Math.floor(t * 3) % 2 === 0;

  return html`
    <svg viewBox="0 0 1200 470" className="block w-full" role="img" aria-label="AI가 불법주차를 감지해 안내한 뒤 미이동 차량이 견인되는 과정 애니메이션">
      <rect width="1200" height="470" fill="#102a56" />
      <rect y="108" width="1200" height="234" fill="#94a3b8" />
      <rect y="120" width="1200" height="210" fill="#1e293b" /><rect x="955" y="325" width="90" height="30" fill="#1e293b" />
      <path d="M0 225H612M768 225H1200" stroke="#facc15" strokeWidth="4" />
      ${[0, 1, 2, 3, 4, 5].map((i) => html`<rect key=${i} x="620" y=${128 + i * 34} width="140" height="21" fill="#e2e8f0" />`)}
      <line x1="300" x2="618" y1="325" y2="325" stroke="#ef4444" strokeWidth="9" />
      <rect x="300" y="348" width="170" height="34" rx="8" fill="#7f1d1d" />
      <text x="385" y="371" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">주차 금지구역</text>

      <rect x="900" y="352" width="280" height="110" rx="14" fill="#334155" />
      <path d="M1050 362V452M1110 362V452" stroke="#cbd5e1" strokeWidth="3" />
      <rect x="1118" y="366" width="50" height="50" rx="10" fill="#2563eb" />
      <text x="1143" y="404" textAnchor="middle" fontSize="36" fontWeight="800" fill="#fff">P</text>
      <text x="888" y="404" textAnchor="end" fontSize="19" fontWeight="800" fill="#93c5fd">공영주차장 · 120m</text>
      ${t >= 9 && !ignored && html`<path d="M620 295H920Q1000 295 1000 375V400" fill="none" stroke="#38bdf8" strokeWidth="6" strokeDasharray="16 12" strokeDashoffset=${-t * 60} />`}

      <path d="M470 110V36H508" stroke="#e2e8f0" strokeWidth="7" fill="none" />
      <rect x="500" y="25" width="38" height="22" rx="6" fill="#fff" /><circle cx="528" cy="36" r="5" fill="#2563eb" />
      ${parked && html`<path d="M522 47L492 266H618Z" fill="#38bdf8" opacity=".16" />`}

      <g transform=${`translate(690 ${childY})`}>
        <path d="M0 4L-8 22M0 4L8 22M0 -10V6M0 -5L-11 6M0 -5L11 6" stroke="#f472b6" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cy="-20" r="10" fill="#fcd9b6" stroke="#0f172a" strokeWidth="2" />
      </g>

      <g transform=${`translate(${car.x} ${car.y})`}>
        <rect x="-55" y="-25" width="110" height="50" rx="15" fill="#ef4444" />
        <rect x="-24" y="-17" width="46" height="34" rx="9" fill="#0a1b3d" opacity=".5" />
        <circle cx="48" cy="-13" r="4" fill="#fef08a" /><circle cx="48" cy="13" r="4" fill="#fef08a" />
        ${parked && blink && html`<g fill="#facc15"><circle cx="-50" cy="-22" r="6" /><circle cx="-50" cy="22" r="6" /><circle cx="50" cy="-22" r="6" /><circle cx="50" cy="22" r="6" /></g>`}
      </g>

      ${t >= 14.5 && html`<g transform=${`translate(${truckX} 295)`}>
        <path d="M-60 0H-74" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
        <rect x="-64" y="-27" width="128" height="54" rx="9" fill="#f59e0b" />
        <rect x="-54" y="-17" width="60" height="34" rx="4" fill="#78350f" />
        <rect x="22" y="-21" width="30" height="42" rx="7" fill="#0a1b3d" opacity=".6" />
        <rect x="8" y="-10" width="10" height="20" rx="4" fill=${blink ? "#ef4444" : "#fde047"} />
        <text x="-24" y="6" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">견인</text>
      </g>`}

      ${t >= 3.3 && t < 14.5 && html`<rect x="490" y="260" width="130" height="70" rx="10" fill="none" stroke="#f87171" strokeWidth="4" strokeDasharray="10 6" />`}
      ${t >= 3.3 && t < 9 && html`<${Tag} x=${470} y=${238} w=${200} color="#dc2626">⚠ 불법주차 감지</${Tag}>`}
      ${t >= 13.2 && t < 16.4 && html`<${Tag} x=${470} y=${238} w=${270} color="#7c3aed">✔ 담당자 확인 · 견인 요청</${Tag}>`}
      ${t >= 3.3 && t < 18.5 && html`<${Tag} x=${832} y=${92} w=${230} color="#b45309">보행자가 가려짐</${Tag}>`}

      ${t >= 5 && t < 16.4 && html`<g>
        <rect x="24" y="14" width="330" height="158" rx="18" fill="#0f172a" stroke="#475569" strokeWidth="3" />
        <text x="44" y="42" fontSize="15" fill="#94a3b8">운전자 휴대전화 알림 (예시)</text>
        <text x="44" y="72" fontSize="20" fontWeight="800" fill="#fff">차량번호 12가 ○○○○ 인식</text>
        <text x="44" y="102" fontSize="20" fontWeight="800" fill="#fca5a5">정차 ${wait}분 · 이동해 주세요</text>
        ${t >= 9 && html`<g>
          <rect x="40" y="116" width="298" height="42" rx="10" fill=${ignored ? "#b91c1c" : "#1d4ed8"} />
          <text x="189" y="143" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">${ignored ? "⚠ 안내 후에도 미이동" : "P 공영주차장 120m 안내"}</text>
        </g>`}
      </g>`}

      ${t >= 18.8 && html`<${Tag} x=${520} y=${270} w=${190} color="#16a34a">✔ 시야 확보</${Tag}>`}
    </svg>`;
}

const ParkScene = () => html`<${StepPlayer} Art=${ParkArt} steps=${PARK_STEPS} loop=${PARK_LOOP} />`;
