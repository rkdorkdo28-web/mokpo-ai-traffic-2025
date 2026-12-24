/* 도입부 애니메이션: AI를 도입한 스마트 도로의 모습 (위에서 본 개념도, 20초 반복) */
const LOOP = 41;
/* 3번 장면(11~27초)은 옆에서 본 견인 영상(TowArt)의 감지 단계부터 이어 재생 */
const TOW_FROM = 11, TOW_TO = 27, TOW_OFFSET = 3;
const SCENES = [
  { at: 0, icon: "ScanEye", title: "AI 카메라가 도로를 살핍니다", text: "차량과 보행자의 움직임을 실시간으로 분석합니다." },
  { at: 4, icon: "Accessibility", title: "느린 보행자를 위해 신호를 연장합니다", text: "어르신·휠체어 이용자를 감지하고 차량은 기다립니다." },
  { at: TOW_FROM, icon: "Truck", title: "불법주차를 감지해 견인 조치합니다", text: "이동 안내 후 담당자 확인을 거쳐 견인합니다." },
  { at: TOW_TO, icon: "TrafficCone", title: "막히는 쪽에 초록불을 더 길게 켭니다", text: "차가 적은 도로는 짧게, 정체된 도로는 길게 신호를 조절합니다." },
];
const sceneAt = (t) => SCENES.reduce((found, s, i) => (t >= s.at ? i : found), 0);
const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const CAR_LEN = 80, SPEED = 150;

const initialCars = () => ({
  east: [40, 250, 760, 1010].map((x, i) => ({ x, color: ["#3b82f6", "#e2e8f0", "#38bdf8", "#94a3b8"][i] })),
  west: [180, 420, 830, 1100].map((x, i) => ({ x, color: ["#94a3b8", "#60a5fa", "#e2e8f0", "#2563eb"][i] })),
});

/* 차량 이동: 빨간불이면 정지선 앞에서 멈추고 앞차와 간격 유지 */
function stepCars(cars, dt, red) {
  const move = (list, dir) => {
    const ordered = [...list].sort((a, b) => (b.x - a.x) * dir);
    let leader = null;
    const next = ordered.map((c) => {
      let x = c.x + SPEED * dt * dir;
      const beforeLine = dir > 0 ? c.x + CAR_LEN <= 526 : c.x >= 674;
      if (red && beforeLine) x = dir > 0 ? Math.min(x, 526 - CAR_LEN) : Math.max(x, 674);
      if (leader !== null) x = dir > 0 ? Math.min(x, leader - 100) : Math.max(x, leader + 100);
      leader = x;
      return { ...c, x };
    });
    return next.map((c) => {
      if (dir > 0 && c.x > 1220) return { ...c, x: Math.min(-100, ...next.map((o) => o.x - 130)) };
      if (dir < 0 && c.x < -100) return { ...c, x: Math.max(1220, ...next.map((o) => o.x + 130)) };
      return c;
    });
  };
  return { east: move(cars.east, 1), west: move(cars.west, -1) };
}

function RoadCar({ x, y, color, west, vertical }) {
  return html`<g transform=${`translate(${x} ${y})${vertical ? " rotate(90 40 22)" : ""}`}>
    <rect width=${CAR_LEN} height="44" rx="14" fill=${color} />
    <rect x="22" y="7" width="34" height="30" rx="8" fill="#0a1b3d" opacity=".5" />
    <circle cx=${west ? 5 : 75} cy="11" r="4" fill="#fef08a" /><circle cx=${west ? 5 : 75} cy="33" r="4" fill="#fef08a" />
  </g>`;
}

const Tag = ({ x, y, w, color, children }) => html`<g>
  <rect x=${x - w / 2} y=${y - 17} width=${w} height="34" rx="10" fill=${color} />
  <text x=${x} y=${y + 6} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">${children}</text>
</g>`;

function SmartCityScene() {
  const [frame, setFrame] = useState(() => ({ t: 0, cars: initialCars() }));
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const boxRef = useRef(null);
  const visible = useRef(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    let raf, last;
    const loop = (now) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      if (visible.current) setFrame((f) => {
        const t = (f.t + dt) % LOOP;
        return { t, cars: stepCars(f.cars, dt, t >= 4 && t < 11) };
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const { t, cars } = frame;
  const idx = sceneAt(t);
  const scene = SCENES[idx];
  const red = t >= 4 && t < 11;
  const walk = ramp(t, 5, 10.6);
  const pedY = 362 - walk * 260;
  const extended = t >= 7 && t < 11;
  const remain = Math.max(0, Math.ceil((t < 7 ? 9 : 11) - t));
  const towing = t >= TOW_FROM && t < TOW_TO;
  const towT = TOW_OFFSET + (t - TOW_FROM);
  const shown = towing ? TOW_STEPS.reduce((found, s) => (towT >= s.at ? s : found), TOW_STEPS[0]) : scene;
  const signal = t >= TOW_TO;
  const jump = (i) => { setFrame((f) => ({ t: SCENES[i].at + 0.01, cars: f.cars })); setPlaying(true); };

  return html`
    <div ref=${boxRef} className="overflow-hidden rounded-3xl border border-white/10 bg-navy-900">
      ${towing && html`<div key="tow" className="pop"><${TowArt} t=${towT} /></div>`}
      ${signal && html`<div key="signal" className="pop"><${SignalArt} s=${t - TOW_TO} /></div>`}
      <svg viewBox="0 0 1200 470" style=${{ display: towing || signal ? "none" : "block" }} className="w-full" role="img" aria-label=${`AI 스마트 도로 애니메이션: ${scene.title}`}>
        <rect width="1200" height="470" fill="#102a56" />
        ${[[20, 14, 150], [190, 26, 110], [320, 10, 170], [760, 18, 130], [910, 8, 100], [1030, 24, 150], [30, 398, 190], [250, 410, 140], [420, 394, 180], [1070, 396, 110]].map(([x, y, w]) => html`
          <g key=${x + "-" + y}><rect x=${x} y=${y} width=${w} height="56" rx="10" fill="#1a3a70" /><rect x=${x + 12} y=${y + 12} width=${w - 24} height="8" rx="4" fill="#60a5fa" opacity=".35" /></g>`)}
        <rect y="88" width="1200" height="292" fill="#94a3b8" />
        <rect y="128" width="1200" height="212" fill="#1e293b" />
        <path d="M0 208H530M670 208H1200" stroke="#facc15" strokeWidth="4" />
        <path d="M0 278H530M670 278H1200" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="16 14" opacity=".6" />
        ${Array.from({ length: 9 }, (_, i) => html`<rect key=${i} x="544" y=${136 + i * 22} width="112" height="12" fill="#f1f5f9" />`)}
        <path d="M526 215V276M674 140V202" stroke="#f1f5f9" strokeWidth="6" />
        ${extended && html`<path className="dash" d="M534 130V338M666 130V338" stroke="#4ade80" strokeWidth="8" />`}

        ${cars.west.map((c, i) => html`<${RoadCar} key=${"w" + i} x=${c.x} y=${146} color=${c.color} west />`)}
        ${cars.east.map((c, i) => html`<${RoadCar} key=${"e" + i} x=${c.x} y=${221} color=${c.color} />`)}
        ${t < TOW_FROM && html`<${RoadCar} x=${400} y=${290} color="#f87171" />`}


        <!-- 보행자: 어르신(지팡이)과 휠체어 -->
        ${t >= 4 && t < 11.6 && html`<g>
          <circle cx="576" cy=${pedY} r="14" fill="#fbbf24" stroke="#0a1b3d" strokeWidth="3" />
          <path d=${`M590 ${pedY + 4}l14 14`} stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
          <circle cx="626" cy=${pedY + 8} r="20" fill="none" stroke="#38bdf8" strokeWidth="5" />
          <circle cx="626" cy=${pedY + 8} r="10" fill="#38bdf8" />
        </g>`}

        <!-- AI 카메라와 감지 범위 -->
        <polygon className="scan" points="716,62 520,340 690,340" fill="#38bdf8" />
        <path d="M748 118V56H718" stroke="#e2e8f0" strokeWidth="7" fill="none" />
        <rect x="694" y="46" width="34" height="20" rx="6" fill="#fff" /><circle cx="704" cy="56" r="5" fill="#2563eb" />
        <${Tag} x=${806} y=${58} w=${92} color="#2563eb">AI 카메라</${Tag}>

        <!-- 차량 신호등 -->
        <rect x="470" y="94" width="72" height="28" rx="14" fill="#0f172a" />
        <circle cx="486" cy="108" r="8" fill=${red ? "#ef4444" : "#475569"} />
        <circle cx="506" cy="108" r="8" fill="#475569" />
        <circle cx="526" cy="108" r="8" fill=${red ? "#475569" : "#22c55e"} />

        ${idx === 0 && [...cars.east, ...cars.west].map((c, i) => html`<rect key=${i} x=${c.x - 6} y=${i < 4 ? 215 : 140} width=${CAR_LEN + 12} height="56" rx="14" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8 6" />`)}

        ${red && t >= 4.6 && html`<g>
          <rect x="686" y="344" width="76" height="40" rx="10" fill="#0f172a" />
          <text x="724" y="373" textAnchor="middle" fontSize="24" fontWeight="800" fill="#4ade80">${remain}초</text>
        </g>`}
        ${extended && html`<${Tag} x=${836} y=${364} w=${132} color="#16a34a">+ 신호 연장</${Tag}>`}
      </svg>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4 text-white">
        <p className="flex min-w-64 flex-1 items-center gap-3" aria-live="off">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-600"><${Icon} name=${shown.icon} size=${24} /></span>
          <span><b className="block text-lg">${shown.title}</b><span className="text-slate-300">${shown.text}</span></span>
        </p>
        <div className="flex items-center gap-2">
          ${SCENES.map((s, i) => html`<button key=${s.at} onClick=${() => jump(i)} aria-label=${`장면 ${i + 1}: ${s.title}`} aria-pressed=${i === idx}
            className=${`h-10 w-10 cursor-pointer rounded-lg font-bold ${i === idx ? "bg-sky-400 text-navy-950" : "bg-white/10 hover:bg-white/20"}`}>${i + 1}</button>`)}
          <button onClick=${() => setPlaying(!playing)} aria-label=${playing ? "일시정지" : "재생"} className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg bg-white/10 hover:bg-white/20">
            <${Icon} name=${playing ? "Pause" : "Play"} size=${18} /></button>
        </div>
      </div>
    </div>`;
}

function SmartCityIntro() {
  return html`
    <section id="vision" className="anchor bg-navy-950 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <${SectionHead} dark page="INTRO · 미래의 도로" title="AI를 도입하면 목포의 도로는 이렇게 달라집니다"
          desc="번호를 누르면 원하는 장면을 볼 수 있습니다. 도입 후의 모습을 그린 개념 애니메이션이며 실제 운영 화면이 아닙니다." />
        <${SmartCityScene} />
      </div>
    </section>`;
}
