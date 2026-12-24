/* AI 스마트 횡단보도 작동 재연 (위에서 본 개념도, 20초 반복) */
const CROSS_LOOP = 20;
const CROSS_STEPS = [
  { at: 0, icon: "Cctv", title: "AI가 느린 보행자를 감지합니다", text: "카메라·센서가 횡단 시작과 이동속도를 파악합니다." },
  { at: 3.5, icon: "Timer", title: "필요한 시간을 계산합니다", text: "남은 거리 ÷ 속도 = 건너는 데 필요한 시간" },
  { at: 7, icon: "TrafficCone", title: "보행 신호를 자동으로 연장합니다", text: "부족한 만큼, 정해진 상한 안에서 늘립니다." },
  { at: 10, icon: "TriangleAlert", title: "차량과 보행자에게 알립니다", text: "바닥 LED·음성으로 안내하고 우회전 차량에 경고합니다." },
  { at: 16, icon: "ShieldCheck", title: "안전하게 횡단을 마칩니다", text: "보행자가 다 건넌 뒤 차량이 출발합니다." },
];

/* 우회전 차량: 위쪽 골목에서 내려와 서쪽으로 돌고, 횡단보도 앞에서 대기 */
function turnCar(t) {
  const d = 140 * ramp(t, 9, 11) + 110 * ramp(t, 11, 12) + 50 * ramp(t, 12, 12.8) + 800 * Math.pow(ramp(t, 16.8, 19.8), 2);
  if (d < 140) return { x: 810, y: -40 + d, angle: 90 };
  if (d < 250) {
    const a = (d - 140) / 110 * Math.PI / 2;
    return { x: 740 + 70 * Math.cos(a), y: 100 + 70 * Math.sin(a), angle: 90 + a * 180 / Math.PI };
  }
  return { x: 740 - (d - 250), y: 170, angle: 180 };
}

function CrossArt({ t }) {
  const walking = t >= 1 && t < 16;
  const y = 425 - 360 * ramp(t, 1, 16);
  const swing = walking ? Math.sin(t * 7) * 6 : 0;
  const extended = t >= 7;
  const green = t >= 1 && t < 16.4;
  const remain = !green ? 0 : Math.max(0, Math.ceil((extended ? 25 : 20) - (t - 1) * 5 / 3));
  const blink = Math.floor(t * 3) % 2 === 0;
  const warning = t >= 10 && t < 16;
  const car = turnCar(t);

  return html`
    <svg viewBox="0 0 1200 470" className="block w-full" role="img" aria-label="AI가 느린 보행자를 감지해 보행 신호를 연장하는 과정 애니메이션">
      <rect width="1200" height="470" fill="#102a56" />
      <rect y="78" width="1200" height="334" fill="#94a3b8" /><rect x="748" width="124" height="90" fill="#94a3b8" />
      <rect y="90" width="1200" height="310" fill="#1e293b" /><rect x="760" width="100" height="92" fill="#1e293b" />
      <path d="M0 245H412M628 245H1200" stroke="#facc15" strokeWidth="4" />
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => html`<rect key=${i} x="420" y=${99 + i * 38} width="200" height="23" fill="#e2e8f0" />`)}
      <path d="M650 100V240M390 250V390" stroke="#f8fafc" strokeWidth="7" />
      ${[407, 633].map((x) => html`<line key=${x} x1=${x} x2=${x} y1="94" y2="396" stroke=${warning && blink ? "#facc15" : green ? "#22c55e" : "#ef4444"} strokeWidth="9" strokeDasharray="14 12" />`)}

      <g transform=${`translate(${car.x} ${car.y}) rotate(${car.angle})`}>
        <rect x="-40" y="-22" width="80" height="44" rx="14" fill="#f97316" />
        <rect x="-18" y="-15" width="34" height="30" rx="8" fill="#0a1b3d" opacity=".5" />
        <circle cx="35" cy="-11" r="4" fill="#fef08a" /><circle cx="35" cy="11" r="4" fill="#fef08a" />
      </g>

      <path d="M350 92V38H388" stroke="#e2e8f0" strokeWidth="7" fill="none" />
      <rect x="382" y="27" width="36" height="22" rx="6" fill="#fff" /><circle cx="408" cy="38" r="5" fill="#2563eb" />
      ${t >= 1 && t < 10 && html`<path d=${`M400 46L474 ${y - 46}H566Z`} fill="#38bdf8" opacity=".16" />`}

      <g transform=${`translate(520 ${y})`}>
        <path d=${`M0 8L${-9 - swing} 32M0 8L${9 + swing} 32M0 -10V9M0 -5L-15 9M0 -5L17 5`} stroke="#0ea5e9" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M17 5L23 33" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
        <circle cy="-24" r="13" fill="#fcd9b6" stroke="#0f172a" strokeWidth="2" />
      </g>
      ${t >= 1 && t < 16 && html`<rect x="480" y=${y - 46} width="80" height="88" rx="10" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="9 6" />`}
      ${t >= 1.6 && t < 7 && html`<${Tag} x=${684} y=${Math.max(120, y - 20)} w=${220} color="#0369a1">어르신 · 0.8m/s 감지</${Tag}>`}

      <rect x="640" y="24" width="86" height="56" rx="12" fill="#0f172a" />
      <text x="683" y="64" textAnchor="middle" fontSize="36" fontWeight="800" fill=${green ? "#22c55e" : "#ef4444"}>${green ? remain : "정지"}</text>
      ${t >= 7 && t < 10 && html`<${Tag} x=${520} y=${52} w=${180} color="#16a34a">신호 +5초 연장</${Tag}>`}

      <rect x="24" y="112" width="350" height="122" rx="16" fill="#0a1b3d" />
      <text x="44" y="138" fontSize="15" fill="#94a3b8">AI 계산 (예시 값)</text>
      ${t < 3.5 && html`<text x="44" y="180" fontSize="22" fontWeight="800" fill="#fff">${t < 1.6 ? "보행자 확인 중…" : "이동속도 측정 중…"}</text>`}
      ${t >= 3.5 && html`<g fontSize="21" fontWeight="800" fill="#fff">
        <text x="44" y="169">필요 시간 16m ÷ 0.8m/s = 20초</text>
        <text x="44" y="199">남은 신호 15초</text>
        ${t >= 5 && html`<text x="44" y="224" fontSize="19" fill=${extended ? "#4ade80" : "#fca5a5"}>${extended ? "✔ 5초 연장해 20초 확보" : "⚠ 5초 부족"}</text>`}
      </g>`}

      ${warning && html`<${Tag} x=${776} y=${298} w=${270} color="#dc2626">⚠ 보행자 있음 · 일시정지</${Tag}>`}
      ${warning && html`<${Tag} x=${220} y=${320} w=${290} color="#7c3aed">“아직 건너는 중입니다”</${Tag}>`}
      ${t >= 16 && html`<${Tag} x=${520} y=${132} w=${210} color="#16a34a">✔ 안전하게 도착</${Tag}>`}
    </svg>`;
}

/* 단계 버튼·재생 버튼이 있는 공용 재생기 */
function StepPlayer({ Art, steps, loop: length }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const [fast, setFast] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let raf, last;
    const loop = (now) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      setT((v) => (v + dt * (fast ? 2 : 1)) % length);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, fast]);

  const idx = steps.reduce((found, s, i) => (t >= s.at ? i : found), 0);
  const step = steps[idx];
  return html`
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-navy-900">
      <${Art} t=${t} />
      <div className="flex items-center gap-4 px-5 py-4 text-white">
        <p className="flex flex-1 items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-600"><${Icon} name=${step.icon} size=${24} /></span>
          <span><b className="block text-lg">${step.title}</b><span className="text-slate-300">${step.text}</span></span>
        </p>
        <div className="flex items-center gap-2">
          ${steps.map((s, i) => html`<button key=${s.at} onClick=${() => { setT(s.at + 0.01); setPlaying(true); }} aria-label=${`${i + 1}단계: ${s.title}`} aria-pressed=${i === idx}
            className=${`h-10 w-10 cursor-pointer rounded-lg font-bold ${i === idx ? "bg-sky-400 text-navy-950" : "bg-white/10 hover:bg-white/20"}`}>${i + 1}</button>`)}
          <button onClick=${() => setPlaying(!playing)} aria-label=${playing ? "일시정지" : "재생"} className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg bg-white/10 hover:bg-white/20">
            <${Icon} name=${playing ? "Pause" : "Play"} size=${18} /></button>
          <button onClick=${() => setFast(!fast)} aria-label="2배속" aria-pressed=${fast}
            className=${`h-10 cursor-pointer rounded-lg px-3 font-bold ${fast ? "bg-amber-400 text-navy-950" : "bg-white/10 hover:bg-white/20"}`}>2배속</button>
        </div>
      </div>
    </div>`;
}

const CrossScene = () => html`<${StepPlayer} Art=${CrossArt} steps=${CROSS_STEPS} loop=${CROSS_LOOP} />`;
