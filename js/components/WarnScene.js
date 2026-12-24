/* AI 보행자·차량 위험상황 경고 재연 (위에서 본 개념도, 20초 반복) */
const WARN_LOOP = 20;
const WARN_STEPS = [
  { at: 0, icon: "Cctv", title: "차량과 보행자의 위치·방향을 추적합니다", text: "건물에 가려 서로 보이지 않는 상황도 카메라는 확인합니다." },
  { at: 4.5, icon: "Timer", title: "수 초 뒤 경로가 겹치는지 계산합니다", text: "우회전 차량과 보행자의 예상 경로를 비교합니다." },
  { at: 8, icon: "TriangleAlert", title: "위험하면 LED·음성으로 즉시 경고합니다", text: "운전자와 보행자에게 동시에 알립니다." },
  { at: 15.5, icon: "ChartSpline", title: "반복 위험 지점을 개선 대상으로 선정합니다", text: "아차사고를 모아 시설 개선에 활용합니다." },
];

/* 아래쪽 골목에서 올라와 우회전, 횡단보도 앞에서 정지한 뒤 통과 */
function warnCar(t) {
  const d = 120 * ramp(t, 0, 4.5) + 70 * ramp(t, 4.5, 8) + 140 * ramp(t, 8, 11) + 800 * Math.pow(ramp(t, 15.5, 19), 2);
  if (d < 190) return { x: 470, y: 520 - d, angle: -90 };
  if (d < 300) {
    const a = (d - 190) / 110 * Math.PI / 2;
    return { x: 540 - 70 * Math.cos(a), y: 330 - 70 * Math.sin(a), angle: -90 + a * 180 / Math.PI };
  }
  return { x: 540 + (d - 300), y: 260, angle: 0 };
}

function WarnArt({ t }) {
  const car = warnCar(t);
  const y = 420 - 70 * ramp(t, 0, 4.5) - 30 * ramp(t, 4.5, 8) - 240 * ramp(t, 8, 15.5);
  const warning = t >= 8 && t < 13;
  const blink = Math.floor(t * 3) % 2 === 0;
  const lamp = warning && blink ? "#facc15" : "#475569";

  return html`
    <svg viewBox="0 0 1200 470" className="block w-full" role="img" aria-label="AI가 우회전 차량과 보행자의 충돌 위험을 예측해 경고하는 과정 애니메이션">
      <rect width="1200" height="470" fill="#102a56" />
      <rect y="98" width="1200" height="224" fill="#94a3b8" /><rect x="368" y="310" width="144" height="160" fill="#94a3b8" />
      <rect y="110" width="1200" height="200" fill="#1e293b" /><rect x="380" y="308" width="120" height="162" fill="#1e293b" />
      <path d="M0 210H612M748 210H1200M440 330V470" stroke="#facc15" strokeWidth="4" />
      ${[0, 1, 2, 3, 4, 5].map((i) => html`<rect key=${i} x="620" y=${118 + i * 32} width="120" height="20" fill="#e2e8f0" />`)}
      ${[608, 752].map((x) => html`<line key=${x} x1=${x} x2=${x} y1="112" y2="308" stroke=${lamp} strokeWidth="9" strokeDasharray="14 12" />`)}

      <rect x="520" y="334" width="118" height="136" rx="8" fill="#475569" />
      ${[350, 386, 422].map((wy) => html`<path key=${wy} d=${`M534 ${wy}H624`} stroke="#94a3b8" strokeWidth="14" strokeDasharray="18 16" />`)}
      <text x="579" y="463" textAnchor="middle" fontSize="15" fontWeight="800" fill="#e2e8f0">건물 (사각지대)</text>

      ${t >= 4.5 && t < 13 && html`<g fill="none" strokeWidth="6" strokeDasharray="14 10">
        <path d="M470 ${Math.min(car.y - 40, 330)}C470 280 500 260 540 260H680" stroke="#fb923c" />
        <path d=${`M680 ${Math.max(260, y - 30)}V260`} stroke="#f472b6" />
      </g>`}

      <g transform=${`translate(${car.x} ${car.y}) rotate(${car.angle})`}>
        <rect x="-40" y="-23" width="80" height="46" rx="14" fill="#f97316" />
        <rect x="-18" y="-15" width="34" height="30" rx="8" fill="#0a1b3d" opacity=".5" />
        <circle cx="35" cy="-11" r="4" fill="#fef08a" /><circle cx="35" cy="11" r="4" fill="#fef08a" />
        ${t < 8 && html`<rect x="-48" y="-31" width="96" height="62" rx="12" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="9 6" />`}
      </g>
      <g transform=${`translate(680 ${y})`}>
        <path d="M0 4L-9 24M0 4L9 24M0 -10V6M0 -5L-12 6M0 -5L12 6" stroke="#f472b6" strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cy="-21" r="11" fill="#fcd9b6" stroke="#0f172a" strokeWidth="2" />
        ${t < 8 && html`<rect x="-24" y="-38" width="48" height="70" rx="8" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="9 6" />`}
      </g>

      <path d="M800 108V46H776" stroke="#e2e8f0" strokeWidth="7" fill="none" />
      <rect x="744" y="35" width="36" height="22" rx="6" fill="#fff" /><circle cx="752" cy="46" r="5" fill="#2563eb" />

      ${t >= 1 && t < 4.5 && html`<g>
        <${Tag} x=${290} y=${400} w=${150} color="#0369a1">차량 추적 중</${Tag}>
        <${Tag} x=${815} y=${390} w=${170} color="#0369a1">보행자 추적 중</${Tag}>
      </g>`}
      ${t >= 5 && t < 8 && html`<g>
        <circle cx="680" cy="260" r=${blink ? 30 : 24} fill="none" stroke="#ef4444" strokeWidth="6" />
        <${Tag} x=${900} y=${260} w=${250} color="#dc2626">약 3초 뒤 충돌 위험</${Tag}>
      </g>`}

      <rect x="330" y="20" width="240" height="66" rx="12" fill="#0f172a" stroke=${lamp} strokeWidth="5" />
      <text x="450" y="62" textAnchor="middle" fontSize="28" fontWeight="800" fill=${warning ? "#facc15" : "#64748b"}>${warning ? "⚠ 보행자 주의" : "LED 경고판"}</text>
      ${warning && html`<${Tag} x=${900} y=${360} w=${290} color="#7c3aed">“우회전 차량이 있습니다”</${Tag}>`}
      ${t >= 11 && t < 15.5 && html`<${Tag} x=${430} y=${170} w=${200} color="#16a34a">✔ 차량 일시정지</${Tag}>`}

      ${t >= 15.5 && html`<g>
        <rect x="846" y="330" width="336" height="130" rx="16" fill="#0a1b3d" stroke="#475569" strokeWidth="2" />
        <text x="866" y="356" fontSize="15" fill="#94a3b8">월별 아차사고 누적 (예시 값)</text>
        ${[["4월", 2], ["5월", 4], ["6월", 7]].map(([month, n], i) => html`<g key=${month}>
          <rect x=${876 + i * 56} y=${432 - n * 9} width="30" height=${n * 9} rx="4" fill=${i === 2 ? "#ef4444" : "#38bdf8"} />
          <text x=${891 + i * 56} y="451" textAnchor="middle" fontSize="14" fill="#e2e8f0">${month}</text>
        </g>`)}
        <${Tag} x=${1110} y=${396} w=${126} color="#dc2626">개선 대상</${Tag}>
      </g>`}
    </svg>`;
}

const WarnScene = () => html`<${StepPlayer} Art=${WarnArt} steps=${WARN_STEPS} loop=${WARN_LOOP} />`;
