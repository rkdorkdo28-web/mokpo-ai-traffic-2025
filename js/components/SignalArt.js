/* 교통량에 따른 초록불 조절 장면 (s: 장면 시작부터의 초, 0~14) */
const SIG_V_GREEN = 2;   // 한산한 도로 초록 시작
const SIG_V_YELLOW = 4;  // 한산한 도로 노랑
const SIG_H_GREEN = 5;   // 정체 도로 초록 시작
const SIG_END = 14;

/* 출발 후 이동 거리: 처음 1초는 서서히 가속 */
const rolled = (tau) => (tau <= 0 ? 0 : tau < 1 ? 110 * tau * tau : 110 + 220 * (tau - 1));

function SignalLight({ x, y, color }) {
  return html`<g>
    <rect x=${x} y=${y} width="96" height="36" rx="18" fill="#0f172a" />
    ${[["red", "#ef4444"], ["yellow", "#facc15"], ["green", "#22c55e"]].map(([name, fill], i) => html`
      <circle key=${name} cx=${x + 20 + i * 28} cy=${y + 18} r="11" fill=${color === name ? fill : "#334155"} />`)}
  </g>`;
}

function SignalArt({ s }) {
  const vertical = s < SIG_V_GREEN ? "red" : s < SIG_V_YELLOW ? "green" : s < SIG_H_GREEN ? "yellow" : "red";
  const horizontal = s < SIG_H_GREEN ? "red" : "green";
  const colors = ["#ef4444", "#f97316", "#e2e8f0", "#60a5fa", "#fb7185", "#94a3b8"];

  /* 정체 도로: 두 차로에 6대씩 */
  const jam = [0, 1].flatMap((lane) => colors.map((color, k) => ({
    key: lane + "-" + k, color: colors[(k + lane * 2) % colors.length], y: 156 + lane * 43,
    x: 500 + k * 102 - rolled(s - SIG_H_GREEN - k * 0.45),
  })));
  /* 한산한 도로: 2대 */
  const few = [70, -30].map((y0, k) => ({ key: k, y: y0 + rolled(s - SIG_V_GREEN - k * 0.45) }));
  const left = jam.filter((c) => c.x >= 470).length;
  const hRemain = Math.max(0, 1 - Math.max(0, s - SIG_H_GREEN) / (SIG_END - SIG_H_GREEN));
  const vRemain = Math.max(0, 1 - Math.max(0, s - SIG_V_GREEN) / (SIG_V_YELLOW - SIG_V_GREEN));

  const bar = (y, label, seconds, ratio, live, color) => html`<g>
    <text x="524" y=${y + 17} fontSize="18" fontWeight="800" fill="#e2e8f0">${label}</text>
    <rect x="650" y=${y} width="380" height="22" rx="11" fill="#334155" />
    <rect x="650" y=${y} width=${380 * ratio * live} height="22" rx="11" fill=${color} />
    <text x="1046" y=${y + 18} fontSize="19" fontWeight="800" fill="#fff">30초 → ${seconds}초</text>
  </g>`;

  return html`
    <svg viewBox="0 0 1200 470" className="block w-full" role="img" aria-label="교통량에 따라 초록불 시간을 조절하는 교차로 애니메이션">
      <rect width="1200" height="470" fill="#102a56" />
      ${[[20, 20, 180], [224, 40, 80], [20, 360, 130], [176, 390, 130], [530, 20, 150], [1020, 18, 150]].map(([x, y, w]) => html`
        <rect key=${x + "-" + y} x=${x} y=${y} width=${w} height="66" rx="10" fill="#1a3a70" />`)}
      <rect y="138" width="1200" height="204" fill="#94a3b8" /><rect x="318" width="164" height="470" fill="#94a3b8" />
      <rect y="150" width="1200" height="180" fill="#1e293b" /><rect x="330" width="140" height="470" fill="#1e293b" />
      <path d="M0 242H320M482 242H1200M400 0V140M400 340V470" stroke="#facc15" strokeWidth="4" />
      <path d="M486 196H1200" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="14 12" opacity=".6" />
      <path d="M488 152V238M332 140H398" stroke="#f8fafc" strokeWidth="6" />

      ${jam.map((c) => html`<g key=${c.key}>
        <rect x=${c.x} y=${c.y} width="80" height="37" rx="12" fill=${c.color} />
        <rect x=${c.x + 26} y=${c.y + 6} width="34" height="25" rx="7" fill="#0a1b3d" opacity=".5" />
        ${horizontal === "red" && html`<rect x=${c.x + 75} y=${c.y + 6} width="5" height="25" rx="2" fill="#dc2626" />`}
      </g>`)}
      ${few.map((c) => html`<g key=${c.key}>
        <rect x="346" y=${c.y} width="40" height="72" rx="13" fill="#38bdf8" />
        <rect x="352" y=${c.y + 22} width="28" height="30" rx="7" fill="#0a1b3d" opacity=".5" />
      </g>`)}

      <${SignalLight} x=${212} y=${114} color=${vertical} />
      <${SignalLight} x=${492} y=${108} color=${horizontal} />
      <${Tag} x=${176} y=${76} w=${190} color="#0369a1">한산한 도로 · 2대</${Tag}>
      <${Tag} x=${860} y=${118} w=${230} color=${left > 4 ? "#dc2626" : "#16a34a"}>${left > 4 ? "정체 도로 · " + left + "대" : "정체 해소 중"}</${Tag}>

      <path d="M712 130V52H684" stroke="#e2e8f0" strokeWidth="7" fill="none" />
      <rect x="658" y="42" width="34" height="20" rx="6" fill="#fff" /><circle cx="668" cy="52" r="5" fill="#2563eb" />
      <${Tag} x=${842} y=${52} w=${220} color="#2563eb">AI가 차량 수를 분석</${Tag}>
      ${s < SIG_V_GREEN && jam.filter((c) => c.x < 1200).map((c) => html`<rect key=${c.key} x=${c.x - 4} y=${c.y - 3} width="88" height="43" rx="13" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="7 5" />`)}

      ${vertical === "green" && html`<${Tag} x=${200} y=${176} w=${170} color="#16a34a">초록불 짧게</${Tag}>`}
      ${horizontal === "green" && html`<${Tag} x=${590} y=${300} w=${170} color="#16a34a">초록불 길게</${Tag}>`}

      <rect x="500" y="356" width="680" height="102" rx="16" fill="#0a1b3d" />
      <text x="524" y="381" fontSize="15" fill="#94a3b8">초록불 시간 (예시 값)</text>
      ${bar(390, "한산한 도로", 15, 0.3, vertical === "green" ? vRemain : 1, "#38bdf8")}
      ${bar(424, "정체 도로", 50, 1, horizontal === "green" ? hRemain : 1, "#22c55e")}
    </svg>`;
}
