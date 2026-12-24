/* 발표 모드: 1280×720 슬라이드를 창 크기에 맞춰 통째로 축소·확대하므로 잘리지 않습니다. */
const W = 1280, H = 720;

function Frame({ page, title, desc, dark, children, source }) {
  return html`
    <div className=${`flex h-full flex-col px-14 pb-8 pt-10 ${dark ? "bg-navy-950 text-white" : "bg-slate-50"}`}>
      <p className=${`text-base font-bold tracking-[0.18em] ${dark ? "text-sky-300" : "text-blue-600"}`}>${page}</p>
      <h2 className=${`mt-1 text-4xl font-extrabold ${dark ? "text-white" : "text-navy-900"}`}>${title}</h2>
      ${desc && html`<p className=${`mt-2 text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>${desc}</p>`}
      <div className="mt-5 flex min-h-0 flex-1 flex-col justify-center">${children}</div>
      ${source && html`<p className=${`mt-3 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>${source}</p>`}
    </div>`;
}

function TitleSlide() {
  return html`
    <div className="relative h-full overflow-hidden text-white">
      <${SmartRoadArt} />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/10"></div>
      <div className="relative flex h-full flex-col justify-center px-20">
        <p className="text-xl font-bold tracking-widest text-sky-300">MOKPO AI SMART TRAFFIC</p>
        <p className="text-xl text-slate-300">AI 기반 지능형 교통안전 및 교통관리 시스템</p>
        <h1 className="mt-6 text-6xl font-extrabold leading-[1.2]">AI가 바꾸는 목포의 교통,<br/><span className="text-sky-300">시민의 안전</span>을 높이다.</h1>
        <p className="mt-6 max-w-3xl text-2xl leading-relaxed text-slate-200">인공지능을 활용해 보행자의 안전을 지키고, 불법주차와 교통정체를 개선하는 목포형 스마트 교통 시스템을 제안합니다.</p>
        <p className="mt-10 text-lg text-slate-400">전라남도 목포시 · 정책 제안</p>
      </div>
    </div>`;
}

function ProblemsSlide() {
  return html`
    <${Frame} page="교통 문제" title="목포의 도로에서 해결해야 할 세 가지"
      source="그림은 개념도이며, 문제 설명은 정책 제안의 가정입니다. 도입 전 실태조사가 필요합니다.">
      <div className="grid grid-cols-3 gap-5">
        ${PROBLEMS.map((p) => html`
          <article key=${p.key} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <${ProblemArt} kind=${p.key} />
            <div className="p-5">
              <h3 className="min-h-14 text-xl font-extrabold text-navy-900">${p.no} ${p.title}</h3>
              <ul className="mt-2 space-y-1 text-[17px]">${p.points.map((t) => html`<li key=${t}>• ${t}</li>`)}</ul>
              <p className="mt-3 border-t border-slate-100 pt-3 text-[17px] font-semibold text-blue-700">${p.need}</p>
            </div>
          </article>`)}
      </div>
    </${Frame}>`;
}

function OverviewSlide({ go }) {
  return html`
    <${Frame} page="AI 시스템" title="AI 스마트 교통 시스템 4가지" desc="모두 도입을 제안하는 기능입니다. 카드를 누르면 해당 설명으로 이동합니다.">
      <div className="grid grid-cols-4 gap-4">
        ${SYSTEMS.map((s, i) => html`
          <button key=${s.id} onClick=${() => go("sys-" + s.id)} className="flex h-80 cursor-pointer flex-col rounded-3xl border border-slate-200 bg-white p-5 text-left hover:border-blue-500 hover:shadow-xl">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy-900 text-sky-300"><${Icon} name=${s.icon} size=${34} /></span>
            <span className="mt-4 text-base font-bold text-blue-600">시스템 ${i + 1}</span>
            <span className="mt-1 text-xl font-extrabold leading-snug text-navy-900">${s.title}</span>
            <span className="mt-3 text-[17px] leading-relaxed text-slate-600">${s.summary}</span>
          </button>`)}
      </div>
    </${Frame}>`;
}

function SystemSlide({ s, no }) {
  const box = (n, title, body, extra = "") => html`
    <section className=${`rounded-2xl border border-slate-200 bg-white px-4 py-3 ${extra}`}>
      <h3 className="mb-2 flex items-center gap-2 text-lg font-extrabold text-navy-900">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-600 text-sm text-white">${n}</span>${title}</h3>
      <div className="text-[17px] leading-normal">${body}</div>
    </section>`;
  return html`
    <${Frame} page=${`AI 시스템 ${no} / ${SYSTEMS.length}`} title=${s.title} desc=${s.summary}
      source=${s.note ? "유의사항 · " + s.note : "도입 제안 기능이며 아직 설치·연결되지 않았습니다."}>
      <div className="grid grid-cols-3 gap-3">
        ${box(1, "기존 문제점", s.problem)}
        ${box(2, "AI 도입 기술", html`<ul>${s.tech.map((t) => html`<li key=${t}>• ${t}</li>`)}</ul>`)}
        ${box(4, "시민이 체감하는 효과", s.effect)}
        ${box(3, "작동 원리", html`<ol className="grid grid-cols-4 gap-3">${s.how.map((t, i) => html`
          <li key=${t} className="rounded-xl bg-blue-50 p-3"><b className="block text-blue-600">${i + 1}단계</b>${t}</li>`)}</ol>`, "col-span-3 order-4")}
      </div>
    </${Frame}>`;
}

function DashboardSlide() {
  const [scenarioId, setScenarioId] = useState("am");
  const [ai, setAi] = useState(false);
  const [tick, setTick] = useState(0);
  const [roads, setRoads] = useState(null);
  const [status, setStatus] = useState("loading");
  const [focus, setFocus] = useState(null);
  const layers = useMemo(() => ({ traffic: true, jam: true, parking: true, crosswalk: true }), []);
  const scenario = SCENARIOS.find((s) => s.id === scenarioId);
  const m = metrics(scenario, ai, tick);

  useEffect(() => {
    let alive = true;
    loadRoads().then((r) => { if (alive) { setRoads(r); setStatus(r ? "ready" : "error"); } });
    const id = setInterval(() => setTick((t) => t + 1), 2500);
    return () => { alive = false; clearInterval(id); };
  }, []);

  const ranking = roads ? [...new Set(roads.map((r) => r.name))]
    .map((name) => ({ name, value: Math.round(roadCongestion(name, scenario, ai, tick) * 100) }))
    .sort((a, b) => b.value - a.value).slice(0, 3) : [];
  const btn = (on, color = "bg-blue-600 text-white") => `cursor-pointer rounded-xl px-4 py-2 font-bold ${on ? color : "bg-white/10 text-slate-200"}`;
  const kpis = [
    ["실시간 교통량", m.volume.toLocaleString(), "대/시"], ["평균 속도", m.speed, "km/h"], ["혼잡도", m.congestion, "/100"],
    ["불법주차 감지", m.parking, "건"], ["보행자 감지", m.pedestrians, "명"], ["교통약자 감지", m.vulnerable, "명"],
    ["신호 연장", ai ? m.extensions : 0, "회"], ["위험 경고", 1, "건"],
  ];

  return html`
    <${Frame} dark page="통합 관제" title="AI 통합 교통관제 대시보드"
      source="도로 형상·이름은 OpenStreetMap 데이터, 교통상태·감지 지점·수치는 모두 시뮬레이션입니다. 실제 시스템과 연결되어 있지 않습니다.">
      <div className="flex flex-wrap items-center gap-2">
        <${SimBadge} />
        ${SCENARIOS.map((s) => html`<button key=${s.id} onClick=${() => setScenarioId(s.id)} className=${btn(s.id === scenarioId)}>${s.label}</button>`)}
        <button onClick=${() => setAi(!ai)} className=${"ml-auto " + btn(ai, "bg-emerald-500 text-navy-950")}>AI 적용 가정 ${ai ? "ON" : "OFF"}</button>
      </div>
      <div className="mt-3 grid grid-cols-8 gap-2">
        ${kpis.map(([label, v, unit]) => html`
          <div key=${label} className="rounded-xl bg-white/10 px-3 py-2">
            <p className="text-sm text-slate-300">${label}</p>
            <p className="text-2xl font-extrabold tabular-nums">${v}<span className="ml-1 text-sm text-slate-400">${unit}</span></p>
          </div>`)}
      </div>
      <div className="mt-3 grid grid-cols-[1fr_320px] gap-3">
        <${MokpoMap} roads=${roads} status=${status} scenario=${scenario} ai=${ai} tick=${tick} layers=${layers} focus=${focus} />
        <div className="rounded-2xl bg-white/5 p-4">
          <h3 className="text-lg font-extrabold">혼잡 구간 순위</h3>
          ${ranking.length === 0 && html`<p className="mt-2 text-slate-300">${status === "error" ? "도로 데이터를 불러오지 못했습니다." : "불러오는 중…"}</p>`}
          ${ranking.map((r) => html`<button key=${r.name} onClick=${() => setFocus({ name: r.name, at: Date.now() })} className="mt-2 flex w-full cursor-pointer justify-between gap-2 rounded-lg bg-white/10 px-3 py-2 text-left">
            <b>${r.name}</b><span style=${{ color: levelOf(r.value / 100).color }}>${r.value}</span></button>`)}
          <h3 className="mt-3 text-lg font-extrabold">지도 범례</h3>
          ${[["#22c55e", "원활"], ["#f59e0b", "서행"], ["#ef4444", "혼잡"], ["#7c3aed", "P 불법주차 감지 구역(가상)"], ["#2563eb", "횡 스마트 횡단보도(가상)"]].map(([c, l]) => html`
            <p key=${l} className="mt-1 flex items-center gap-2"><i className="h-3 w-5 rounded" style=${{ background: c }}></i>${l}</p>`)}
        </div>
      </div>
    </${Frame}>`;
}


function EvidenceSlide() {
  return html`
    <${Frame} page="기대효과 ①" title="국내외 실제 사례 · 연구 결과" desc="다른 지역에서 보고된 결과입니다. 지표와 조건이 서로 달라 직접 비교할 수 없습니다.">
      <div className="grid grid-cols-5 gap-4">
        ${EVIDENCE.map((e) => html`
          <article key=${e.label} className="flex h-96 flex-col rounded-3xl border-2 border-blue-600 bg-white p-5">
            <p className="min-h-12 text-base font-bold text-blue-700">${e.who}</p>
            <p className="mt-3 text-5xl font-extrabold text-navy-900"><${CountUp} value=${e.value} decimals=${e.value === 52 || e.value === 13 ? 0 : 1} /><span className="text-2xl">%</span></p>
            <p className="mt-2 text-xl font-bold">${e.label} ${e.dir}</p>
            <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600">${e.cond}</p>
            <a className="text-sm font-semibold text-blue-700 underline" href=${SOURCES[e.source].url} target="_blank" rel="noreferrer noopener">${SOURCES[e.source].label}</a>
          </article>`)}
      </div>
    </${Frame}>`;
}

function TargetSlide() {
  return html`
    <${Frame} page="기대효과 ②" title="목포 도입 시 제안 목표" desc="달성된 결과가 아닌 예측·정책 제안 목표입니다. 시범사업으로 검증해야 합니다.">
      <div className="grid grid-cols-5 gap-4">
        ${TARGETS.map((t) => html`
          <article key=${t.label} className="rounded-3xl border-2 border-dashed border-amber-500 bg-amber-50 p-5">
            <${Icon} name=${t.icon} size=${32} className="text-amber-700" />
            <p className="mt-3 whitespace-nowrap text-4xl font-extrabold text-navy-900"><${CountUp} value=${t.min} />~<${CountUp} value=${t.max} /><span className="text-2xl">%</span></p>
            <p className="mt-2 text-xl font-bold">${t.label} ${t.dir}</p>
          </article>`)}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        ${[["시민이 느끼는 변화", ["신호에 쫓기지 않고 횡단", "횡단보도 앞 시야 확보", "위험 상황을 소리와 빛으로 안내"]],
           ["운전자가 느끼는 변화", ["대기 신호와 정체 감소", "가까운 주차장 안내"]]].map(([title, items]) => html`
          <div key=${title} className="rounded-3xl bg-navy-900 p-6 text-white">
            <h3 className="text-2xl font-extrabold">${title}</h3>
            <ul className="mt-3 space-y-2 text-xl">${items.map((i) => html`<li key=${i}>✓ ${i}</li>`)}</ul>
          </div>`)}
      </div>
    </${Frame}>`;
}


function RoadmapSlide() {
  return html`
    <${Frame} page="도입 계획" title="작게 시작해 검증하며 넓히는 4단계" source="시기와 규모는 제안안이며 예산·타당성 검토에 따라 달라집니다.">
      <ol className="relative grid grid-cols-4 gap-4">
        <div className="absolute left-[12.5%] right-[12.5%] top-9 h-1 bg-blue-200"></div>
        ${ROADMAP.map((r) => html`
          <li key=${r.step} className="relative flex flex-col items-center">
            <span className="grid h-20 w-20 place-items-center rounded-full border-4 border-slate-50 bg-blue-600 text-white"><${Icon} name=${r.icon} size=${34} /></span>
            <div className="mt-3 flex h-96 w-full flex-col rounded-3xl border border-slate-200 bg-white p-4">
              <p className="text-base font-bold text-blue-600">${r.step}단계 · ${r.when}</p>
              <h3 className="mt-1 min-h-14 text-lg font-extrabold leading-snug text-navy-900">${r.title}</h3>
              <p className="mt-3 text-sm font-bold text-slate-500">목표</p><p className="text-base leading-relaxed">${r.goal}</p>
              <p className="mt-3 text-sm font-bold text-slate-500">기대효과</p><p className="text-base font-semibold leading-relaxed text-blue-800">${r.effect}</p>
            </div>
          </li>`)}
      </ol>
    </${Frame}>`;
}

function EndSlide() {
  const items = [
    ["TriangleAlert", "현재 문제는?", "교통약자 횡단 불편, 불법주차, 특정 시간대 정체"],
    ["Bot", "AI로 어떻게?", "보행 신호 연장, 주차 감지·안내, 신호 최적화, 위험 경고"],
    ["Users", "어떤 효과?", "시민은 더 안전하게 걷고, 운전자는 덜 막히고 주차를 안내받습니다"],
  ];
  return html`
    <div className="flex h-full flex-col justify-center bg-navy-950 px-20 text-white">
      <h2 className="text-5xl font-extrabold">시민 중심의 스마트 교통도시, 목포</h2>
      <div className="mt-10 grid grid-cols-3 gap-5">
        ${items.map(([icon, q, a]) => html`
          <div key=${q} className="rounded-3xl bg-white/10 p-6"><${Icon} name=${icon} size=${36} className="text-sky-300" />
            <h3 className="mt-3 text-2xl font-extrabold">${q}</h3><p className="mt-2 text-xl leading-relaxed text-slate-200">${a}</p></div>`)}
      </div>
      <p className="mt-12 text-4xl font-extrabold text-sky-300">감사합니다.</p>
    </div>`;
}

const SLIDES = [
  { id: "title", name: "표지", render: () => html`<${TitleSlide} />` },
  { id: "promo", name: "홍보영상", render: () => html`<${Frame} dark page="INTRO · 홍보영상" title="AI 스마트시티 홍보영상"><video src="https://wwwssh5571-ctrl.github.io/mokpo-ai-traffic/assets/promo.mp4" controls autoPlay playsInline preload="auto" className="h-[550px] w-full rounded-3xl bg-black object-contain" /></${Frame}>` },
  { id: "problems", name: "교통 문제", render: () => html`<${ProblemsSlide} />` },
  { id: "overview", name: "AI 시스템 4가지", render: (go) => html`<${OverviewSlide} go=${go} />` },
  ...SYSTEMS.map((s, i) => ({ id: "sys-" + s.id, name: s.title, render: () => html`<${SystemSlide} s=${s} no=${i + 1} />` })),
  { id: "dashboard", name: "통합 관제 대시보드", render: () => html`<${DashboardSlide} />` },
  { id: "evidence", name: "실제 사례 결과", render: () => html`<${EvidenceSlide} />` },
  { id: "targets", name: "목포 제안 목표", render: () => html`<${TargetSlide} />` },
  { id: "roadmap", name: "단계별 도입 계획", render: () => html`<${RoadmapSlide} />` },
  { id: "end", name: "마무리", render: () => html`<${EndSlide} />` },
];


SLIDES.splice(SLIDES.findIndex((s) => s.id === "sys-crosswalk") + 1, 0, { id: "cross-anim", name: "횡단보도 작동 과정", render: () => html`<${Frame} dark page="AI 시스템 1 · 작동 과정" title="AI 스마트 횡단보도는 이렇게 작동합니다" source="도입 시의 흐름을 그린 개념 애니메이션입니다. 거리·속도·시간은 설명용 예시 값입니다."><div className="mx-auto w-[1060px]"><${CrossScene} /></div></${Frame}>` });

SLIDES.splice(SLIDES.findIndex((s) => s.id === "sys-parking") + 1, 0, { id: "park-anim", name: "불법주차 감지 과정", render: () => html`<${Frame} dark page="AI 시스템 2 · 작동 과정" title="불법주차는 이렇게 감지하고 조치합니다" source="도입 시의 흐름을 그린 개념 애니메이션입니다. 번호판·거리·시간은 설명용 예시이며, 개인정보 보호 기준이 필요합니다. 견인은 담당자 확인과 법령에 따릅니다."><div className="mx-auto w-[1060px]"><${ParkScene} /></div></${Frame}>` });

SLIDES.splice(SLIDES.findIndex((s) => s.id === "sys-signal") + 1, 0, { id: "wave-anim", name: "신호 최적화 과정", render: () => html`<${Frame} dark page="AI 시스템 3 · 작동 과정" title="신호는 이렇게 분석하고 맞춰집니다" source="도입 시의 흐름을 그린 개념 애니메이션입니다. 차량 수와 신호 시간은 설명용 예시 값입니다."><div className="mx-auto w-[1060px]"><${WaveScene} /></div></${Frame}>` });

SLIDES.splice(SLIDES.findIndex((s) => s.id === "sys-warning") + 1, 0, { id: "warn-anim", name: "위험 경고 과정", render: () => html`<${Frame} dark page="AI 시스템 4 · 작동 과정" title="위험은 이렇게 예측하고 알립니다" source="도입 시의 흐름을 그린 개념 애니메이션입니다. 시간과 건수는 설명용 예시 값입니다."><div className="mx-auto w-[1060px]"><${WarnScene} /></div></${Frame}>` });

const BAR_H = 56;
const fit = () => Math.min(window.innerWidth / W, (window.innerHeight - BAR_H) / H);
const fromHash = () => Math.min(SLIDES.length - 1, Math.max(0, (parseInt(location.hash.slice(1), 10) || 1) - 1));

function Deck() {
  const [i, setI] = useState(fromHash);
  const [scale, setScale] = useState(fit);
  const [list, setList] = useState(false);

  const move = useCallback((d) => setI((n) => Math.min(SLIDES.length - 1, Math.max(0, n + d))), []);
  const go = useCallback((id) => { setI(SLIDES.findIndex((s) => s.id === id)); setList(false); }, []);
  const fullscreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();

  useEffect(() => { history.replaceState(null, "", "#" + (i + 1)); }, [i]);
  useEffect(() => {
    const onResize = () => setScale(fit());
    const onKey = (e) => {
      const onControl = e.target.closest && e.target.closest("button, a, input, video");
      if ((e.key === " " || e.key === "Enter") && onControl) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); move(1); }
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); move(-1); }
      else if (e.key === "Home") setI(0);
      else if (e.key === "End") setI(SLIDES.length - 1);
      else if (e.key === "Escape") setList(false);
      else if (e.code === "KeyF") fullscreen();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("resize", onResize); window.removeEventListener("keydown", onKey); };
  }, []);

  const ctl = "flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 font-bold text-white hover:bg-white/15 disabled:cursor-default disabled:opacity-30";
  return html`
    <div className="fixed inset-0 bg-black">
      <div className="absolute inset-x-0 top-0 flex items-center justify-center overflow-hidden" style=${{ bottom: BAR_H }}>
        <div style=${{ width: W * scale, height: H * scale }}>
          <div key=${i} className="slide pop overflow-hidden bg-slate-50" style=${{ width: W, height: H, scale: String(scale), transformOrigin: "0 0" }}>
            ${SLIDES[i].render(go)}
          </div>
        </div>
      </div>
      ${list && html`
        <div className="absolute inset-x-0 top-0 z-[1200] overflow-y-auto bg-navy-950/97 p-6" style=${{ bottom: BAR_H }}>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2 sm:grid-cols-3">
            ${SLIDES.map((s, n) => html`<button key=${s.id} onClick=${() => go(s.id)} className=${`cursor-pointer rounded-xl p-3 text-left font-bold text-white ${n === i ? "bg-blue-600" : "bg-white/10 hover:bg-white/20"}`}>${n + 1}. ${s.name}</button>`)}
          </div>
        </div>`}
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-navy-950 px-3" style=${{ height: BAR_H }}>
        <div className="absolute left-0 top-0 h-1 bg-sky-400 transition-all" style=${{ width: `${((i + 1) / SLIDES.length) * 100}%` }}></div>
        <a href="index.html" className=${ctl}><${Icon} name="X" />나가기</a>
        <button onClick=${() => setList(!list)} className=${ctl}><${Icon} name="LayoutGrid" />목차</button>
        <span className="flex-1"></span>
        <button aria-label="이전 슬라이드" onClick=${() => move(-1)} disabled=${i === 0} className=${ctl}><${Icon} name="ChevronLeft" />이전</button>
        <span className="min-w-20 text-center font-bold tabular-nums text-white">${i + 1} / ${SLIDES.length}</span>
        <button aria-label="다음 슬라이드" onClick=${() => move(1)} disabled=${i === SLIDES.length - 1} className=${ctl}>다음<${Icon} name="ChevronRight" /></button>
        <span className="flex-1"></span>
        <button onClick=${fullscreen} className=${ctl}><${Icon} name="Maximize" />전체화면(F)</button>
      </div>
    </div>`;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${Deck} />`);
