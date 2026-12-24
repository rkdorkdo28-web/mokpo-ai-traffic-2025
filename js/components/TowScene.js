/* 불법주차 감지 → 견인 애니메이션 (옆에서 본 개념도, 19초 반복) */
const TOW_LOOP = 19;
const TOW_STEPS = [
  { at: 0, icon: "Car", title: "횡단보도 앞에 불법주차", text: "주차 금지 구역에 차량이 멈춰 섭니다." },
  { at: 3, icon: "ScanEye", title: "AI CCTV가 감지하고 번호를 인식", text: "금지 구역에 머문 시간을 확인합니다." },
  { at: 6, icon: "MessageSquare", title: "운전자에게 이동 안내", text: "가까운 주차장을 알려 주고 자진 이동을 기다립니다." },
  { at: 9, icon: "UserCheck", title: "미이동 시 담당자 확인 후 견인 요청", text: "AI 판단만으로 견인하지 않고 사람이 확인합니다." },
  { at: 12, icon: "Truck", title: "견인 조치, 도로 확보", text: "보행자와 운전자의 시야가 다시 트입니다." },
];

/* 영상 그림: 시각 t(초)를 받아 그린다. 단독 재생과 도입부 영상에서 함께 사용 */
function TowArt({ t }) {
  const step = TOW_STEPS.reduce((found, s) => (t >= s.at ? s : found), TOW_STEPS[0]);
  const ease = (p) => p * p * (3 - 2 * p);
  const arrive = ease(ramp(t, 0, 2.6));       // 차량 진입
  const truckIn = ease(ramp(t, 9.8, 12));     // 견인차 후진 접근
  const lift = ease(ramp(t, 12.3, 13.6));     // 앞바퀴 들기
  const away = ramp(t, 14, 17.6) ** 2;        // 견인 이동
  const carX = -200 + arrive * 590 + away * 1100;
  const truckX = 1220 - truckIn * 615 + away * 1100;
  const spin = (carX + away * 400) * 2;

  const wheel = (cx, turn) => html`<g transform=${`translate(${cx} -18) rotate(${turn})`}>
    <circle r="19" fill="#0f172a" /><circle r="9" fill="#cbd5e1" /><path d="M-8 0H8M0-8V8" stroke="#475569" strokeWidth="2" />
  </g>`;

  return html`
      <svg viewBox="0 -15 1200 470" className="block w-full" role="img" aria-label=${`불법주차 견인 애니메이션: ${step.title}`}>
        <rect y="-15" width="1200" height="470" fill="#bfdbfe" />
        ${[[0, 130, 170], [185, 90, 130], [330, 150, 190], [760, 110, 150], [925, 160, 130], [1070, 100, 130]].map(([x, h, w]) => html`
          <g key=${x}><rect x=${x} y=${300 - h} width=${w} height=${h} fill="#1a3a70" opacity=".75" />
          ${[0, 1, 2].map((i) => html`<rect key=${i} x=${x + 18 + i * ((w - 36) / 3)} y=${318 - h} width="20" height="16" rx="3" fill="#fef9c3" opacity=".8" />`)}</g>`)}
        <rect y="300" width="1200" height="155" fill="#1e293b" />
        <path d="M0 300H1200" stroke="#94a3b8" strokeWidth="10" />
        <path d="M0 306H820" stroke="#facc15" strokeWidth="5" />
        ${[0, 1, 2, 3, 4].map((i) => html`<path key=${i} d=${`M${850 + i * 38} 316h22l-34 110h-22z`} fill="#e2e8f0" />`)}

        <!-- 주차 금지 표지 -->
        <path d="M340 300V190" stroke="#475569" strokeWidth="7" />
        <circle cx="340" cy="174" r="28" fill="#2563eb" stroke="#ef4444" strokeWidth="7" /><path d="M322 156l36 36" stroke="#ef4444" strokeWidth="7" />

        <!-- AI CCTV -->
        <path d="M700 300V62H640" stroke="#475569" strokeWidth="9" fill="none" />
        <rect x="604" y="52" width="48" height="28" rx="8" fill="#fff" stroke="#0a1b3d" strokeWidth="2" /><circle cx="614" cy="66" r="8" fill="#2563eb" />
        <${Tag} x=${766} y=${62} w=${108} color="#2563eb">AI CCTV</${Tag}>
        ${t >= 3 && t < 12 && html`<polygon className="scan" points="612,78 380,300 610,300" fill="#2563eb" />`}

        <!-- 불법주차 차량 -->
        <g transform=${`translate(${carX} 372)`}>
          <g transform=${`rotate(${-9 * lift} 42 -18)`}>
            <path d="M6 -26q0-30 22-34h24l26-32q6-8 18-8h40q12 0 20 10l22 30q20 3 20 22v14q0 8-8 8H14q-8 0-8-10z" fill="#ef4444" />
            <path d="M66 -60l22-28h24v28zM120 -88h16q8 0 12 6l16 22h-44z" fill="#dbeafe" />
            <rect x="164" y="-44" width="14" height="9" rx="3" fill="#fef08a" />
            <rect x="12" y="-40" width="34" height="14" rx="2" fill="#fff" /><text x="29" y="-29" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">00가0000</text>
            ${wheel(42, spin)} ${wheel(146, spin)}
          </g>
        </g>

        <!-- 견인차 -->
        ${t >= 9.8 && html`<g transform=${`translate(${truckX} 372)`}>
          <rect x="0" y="-52" width="150" height="28" rx="4" fill="#f59e0b" />
          <path d="M146 -24v-96q0-8 8-8h46q10 0 16 10l20 36q6 6 6 16v42z" fill="#fbbf24" />
          <path d="M160 -112h38q6 0 10 6l18 34h-66z" fill="#dbeafe" />
          <path d=${`M112 -52L30 -104L${-34} ${-42 - lift * 16}`} stroke="#334155" strokeWidth="10" fill="none" strokeLinejoin="round" />
          <circle cx="-34" cy=${-42 - lift * 16} r="8" fill="#0f172a" />
          <rect x="166" y="-142" width="34" height="14" rx="5" fill=${Math.floor(t * 5) % 2 ? "#f97316" : "#fde047"} />
          <text x="72" y="-32" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">견 인</text>
          ${wheel(52, truckX * 2)} ${wheel(196, truckX * 2)}
        </g>`}

        <!-- 단계별 안내 -->
        ${t >= 3 && t < 12.3 && html`<rect x=${carX - 10} y="262" width="210" height="122" rx="12" fill="none" stroke="#ef4444" strokeWidth="5" strokeDasharray="12 7" />`}
        ${t >= 3.6 && t < 6 && html`<${Tag} x=${480} y=${232} w=${290} color="#dc2626">불법주차 감지 · 00가0000</${Tag}>`}
        ${t >= 6 && t < 9 && html`<g className="pop">
          <rect x="300" y="112" width="300" height="104" rx="16" fill="#fff" stroke="#2563eb" strokeWidth="4" />
          <path d="M440 214l20 28 14-28z" fill="#2563eb" />
          <text x="450" y="148" textAnchor="middle" fontSize="21" fontWeight="800" fill="#0a1b3d">📱 차량을 이동해 주세요</text>
          <text x="450" y="178" textAnchor="middle" fontSize="18" fill="#334155">인근 주차장 안내 P</text>
          <text x="450" y="204" textAnchor="middle" fontSize="18" fontWeight="800" fill="#dc2626">미이동 시 견인될 수 있습니다</text>
        </g>`}
        ${t >= 9 && t < 12.3 && html`<${Tag} x=${480} y=${232} w=${260} color="#7c3aed">✔ 담당자 확인 · 견인 요청</${Tag}>`}
        ${t >= 17.4 && html`<${Tag} x=${480} y=${232} w=${230} color="#16a34a">✔ 도로·시야 확보</${Tag}>`}
      </svg>`;
}

