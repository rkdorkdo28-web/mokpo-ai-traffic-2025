/* AI 교통량 분석 → 신호 최적화·연동 재연 (위에서 본 개념도, 20초 반복) */
const WAVE_LOOP = 20;
const WAVE_STEPS = [
  { at: 0, icon: "Cctv", title: "차로별 교통량과 속도를 수집합니다", text: "스마트 교차로 카메라가 차량 수를 셉니다." },
  { at: 5, icon: "Timer", title: "AI가 녹색 시간 후보를 계산합니다", text: "막히는 방향은 길게, 한산한 방향은 짧게 잡습니다." },
  { at: 8.5, icon: "ShieldCheck", title: "담당자가 검토하고 안전 한계를 적용합니다", text: "보행에 필요한 최소 시간은 지킵니다." },
  { at: 12, icon: "TrafficCone", title: "교차로를 연계해 신호를 반영합니다", text: "다음 교차로도 시간에 맞춰 초록불을 켭니다." },
];

function WaveArt({ t }) {
  /* 동서 방향: A는 12초, B는 13.5초에 초록 (연동) */
  const lightA = t >= 12 ? "green" : "red";
  const lightB = t >= 13.5 ? "green" : "red";
  const cross = (end) => (t < end - 1 ? "green" : t < end ? "yellow" : "red");
  const colors = ["#ef4444", "#f97316", "#e2e8f0", "#60a5fa"];
  const cars = [0, 1].flatMap((lane) => colors.map((color, k) => ({
    key: lane + "-" + k, color: colors[(k + lane * 2) % 4], y: 247 + lane * 42,
    x: 252 - k * 84 + rolled(t - 12 - k * 0.3),
  })));
  const crossY = -80 + 620 * ramp(t, 1, 6);

  return html`
    <svg viewBox="0 0 1200 470" className="block w-full" role="img" aria-label="AI가 교통량을 분석해 이어진 두 교차로의 신호를 맞추는 과정 애니메이션">
      <rect width="1200" height="470" fill="#102a56" />
      <rect y="138" width="1200" height="204" fill="#94a3b8" />
      ${[400, 820].map((x) => html`<rect key=${x} x=${x - 62} width="124" height="470" fill="#94a3b8" />`)}
      <rect y="150" width="1200" height="180" fill="#1e293b" />
      ${[400, 820].map((x) => html`<rect key=${x} x=${x - 50} width="100" height="470" fill="#1e293b" />`)}
      <path d="M0 240H338M462 240H758M882 240H1200" stroke="#facc15" strokeWidth="4" />
      <path d="M344 244V328M764 244V328" stroke="#f8fafc" strokeWidth="6" />

      ${cars.map((c) => html`<g key=${c.key}>
        <rect x=${c.x} y=${c.y} width="70" height="34" rx="11" fill=${c.color} />
        <rect x=${c.x + 22} y=${c.y + 5} width="30" height="24" rx="6" fill="#0a1b3d" opacity=".5" />
        ${t < 5 && c.x > -60 && html`<rect x=${c.x - 4} y=${c.y - 3} width="78" height="40" rx="12" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="7 5" />`}
      </g>`)}
      ${[375, 795].map((x, i) => html`<g key=${x}>
        <rect x=${x - 17} y=${crossY - i * 40} width="34" height="60" rx="11" fill="#38bdf8" />
        <rect x=${x - 11} y=${crossY - i * 40 + 18} width="22" height="26" rx="6" fill="#0a1b3d" opacity=".5" />
      </g>`)}

      <${SignalLight} x=${240} y=${344} color=${lightA} />
      <${SignalLight} x=${660} y=${344} color=${lightB} />
      <${SignalLight} x=${462} y=${96} color=${cross(12)} />
      <${SignalLight} x=${882} y=${96} color=${cross(13.5)} />
      <${Tag} x=${400} y=${444} w=${130} color="#334155">교차로 A</${Tag}>
      <${Tag} x=${820} y=${444} w=${130} color="#334155">교차로 B</${Tag}>

      <path d="M320 138V60H300" stroke="#e2e8f0" strokeWidth="7" fill="none" />
      <rect x="270" y="50" width="34" height="20" rx="6" fill="#fff" /><circle cx="280" cy="60" r="5" fill="#2563eb" />
      ${t < 5 && html`<${Tag} x=${150} y=${188} w=${200} color="#0369a1">동서 방향 8대</${Tag}>`}
      ${t >= 1 && t < 5 && html`<${Tag} x=${560} y=${66} w=${160} color="#0369a1">남북 방향 1대</${Tag}>`}

      ${t >= 5 && html`<g>
        <rect x="16" y="10" width="244" height="120" rx="16" fill="#0a1b3d" stroke="#475569" strokeWidth="2" />
        <text x="32" y="34" fontSize="15" fill="#94a3b8">녹색 시간 (예시 값)</text>
        <text x="32" y="62" fontSize="20" fontWeight="800" fill="#4ade80">동서 30초 → 50초</text>
        <text x="32" y="89" fontSize="20" fontWeight="800" fill="#7dd3fc">남북 30초 → 15초</text>
        <text x="32" y="117" fontSize="17" fontWeight="800" fill=${t < 8.5 ? "#fde047" : "#fff"}>${t < 8.5 ? "후보안 계산 중…" : t < 10 ? "담당자 검토 중…" : "✔ 담당자 승인"}</text>
      </g>`}

      ${t >= 10 && t < 12.5 && html`<${Tag} x=${1050} y=${66} w=${250} color="#7c3aed">보행 최소 시간 확인 ✔</${Tag}>`}
      ${t >= 12 && html`<${Tag} x=${170} y=${188} w=${190} color="#16a34a">A 초록불 길게</${Tag}>`}
      ${t >= 13.5 && html`<${Tag} x=${610} y=${188} w=${230} color="#16a34a">B도 이어서 초록불</${Tag}>`}
      ${t >= 16 && html`<${Tag} x=${1050} y=${188} w=${210} color="#16a34a">✔ 멈춤 없이 통과</${Tag}>`}
    </svg>`;
}

const WaveScene = () => html`<${StepPlayer} Art=${WaveArt} steps=${WAVE_STEPS} loop=${WAVE_LOOP} />`;
