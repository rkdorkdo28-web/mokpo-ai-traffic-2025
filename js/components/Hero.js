/* 배경: 직접 그린 미래형 스마트 도로 일러스트 */
function SmartRoadArt() {
  const car = (y, color, dur, delay, rev) => html`
    <g className=${rev ? "car-rev" : "car"} style=${{ animationDuration: dur + "s", animationDelay: delay + "s" }}>
      <rect x="0" y=${y} width="86" height="30" rx="12" fill=${color} />
      <rect x="22" y=${y + 5} width="36" height="20" rx="6" fill="#0a1b3d" opacity=".55" />
      <circle cx=${rev ? 3 : 83} cy=${y + 8} r="3" fill="#fff" /><circle cx=${rev ? 3 : 83} cy=${y + 22} r="3" fill="#fff" />
    </g>`;
  return html`
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="1200" height="600" fill="#061229" />
      ${Array.from({ length: 24 }, (_, i) => html`<rect key=${i} x=${i * 52} y=${300 - 50 - (i * 37) % 130} width="40" height=${50 + (i * 37) % 130} fill="#102a56" opacity=".7" />`)}
      <rect y="300" width="1200" height="300" fill="#0a1b3d" />
      <rect y="360" width="1200" height="180" fill="#13233f" />
      <path d="M0 360H1200M0 540H1200" stroke="#60a5fa" strokeWidth="3" />
      <path className="dash" d="M0 405H1200M0 495H1200" stroke="#cbd5e1" strokeWidth="2" opacity=".5" />
      <path d="M0 448H1200M0 454H1200" stroke="#facc15" strokeWidth="2" opacity=".6" />
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => html`<rect key=${i} x="850" y=${366 + i * 22} width="90" height="11" fill="#e2e8f0" opacity=".75" />`)}
      ${car(370, "#3b82f6", 11, 0)} ${car(370, "#e2e8f0", 11, -5.5)} ${car(414, "#38bdf8", 14, -3)}
      ${car(462, "#94a3b8", 13, -2, true)} ${car(505, "#2563eb", 10, -6, true)}
      <polygon className="scan" points="975,190 790,540 1010,540" fill="#38bdf8" />
      <path d="M1000 360V180H972" stroke="#94a3b8" strokeWidth="8" fill="none" />
      <rect x="954" y="170" width="34" height="18" rx="5" fill="#e2e8f0" />
      <rect x="1006" y="190" width="30" height="72" rx="10" fill="#1e293b" />
      <circle cx="1021" cy="207" r="8" fill="#475569" /><circle cx="1021" cy="226" r="8" fill="#475569" /><circle cx="1021" cy="245" r="8" fill="#22c55e" />
      <path className="dash" d="M975 180C840 110 690 130 610 220S450 300 300 250" stroke="#38bdf8" strokeWidth="2" fill="none" opacity=".6" />
      ${[[300, 250], [610, 220], [975, 180]].map(([x, y]) => html`<circle key=${x} cx=${x} cy=${y} r="6" fill="#38bdf8" />`)}
    </svg>`;
}

function Hero() {
  return html`
    <section id="home" className="anchor relative flex min-h-screen items-center overflow-hidden">
      <${SmartRoadArt} />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/10"></div>
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-28">
        <div className="pop max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1.5 text-sm font-bold text-sky-200">
            <${Icon} name="MapPin" size=${16} />전라남도 목포시 · 정책 제안
          </p>
          <p className="mt-5 text-base font-bold tracking-widest text-sky-300">MOKPO AI SMART TRAFFIC</p>
          <p className="text-base text-slate-300">AI 기반 지능형 교통안전 및 교통관리 시스템</p>
          <h1 className="mt-4 text-[2rem] font-extrabold leading-tight text-white sm:text-6xl sm:leading-[1.15]">
            AI가 바꾸는 목포의 교통,<br/><span className="text-sky-300">시민의 안전</span>을 높이다.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">
            인공지능을 활용해 보행자의 안전을 지키고, 불법주차와 교통정체를 개선하는 목포형 스마트 교통 시스템을 제안합니다.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick=${() => scrollToId("systems")} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-lg font-bold text-white transition hover:bg-blue-500">
              AI 교통 시스템 알아보기<${Icon} name="ArrowRight" />
            </button>
            <button onClick=${() => scrollToId("effects")} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-4 text-lg font-bold text-white transition hover:bg-white/20">
              <${Icon} name="ChartColumn" />도입 기대효과 확인하기
            </button>
          </div>
          <p className="mt-8 text-sm text-slate-400">이 사이트는 정책 제안용 시제품입니다. AI 장비·시스템은 아직 설치되거나 연결되지 않았습니다.</p>
        </div>
      </div>
    </section>`;
}
