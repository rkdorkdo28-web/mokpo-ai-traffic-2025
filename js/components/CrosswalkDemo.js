/* 스마트 횡단보도 체험: 14m 횡단보도, 기본 녹색 17초, 최대 15초 연장 (가정값) */
const WALKERS = [
  { id: "adult", label: "일반 성인", speed: 1.2 },
  { id: "senior", label: "노년층", speed: 0.7 },
  { id: "crutch", label: "목발 이용", speed: 0.55 },
  { id: "wheel", label: "휠체어", speed: 0.65 },
];
const CROSS_LEN = 14, BASE_GREEN = 17, MAX_EXT = 15, DETECT_AT = 4;

function CrosswalkDemo({ onLog }) {
  const [who, setWho] = useState("senior");
  const [ai, setAi] = useState(true);
  const [rightTurn, setRightTurn] = useState(true);
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);

  const w = WALKERS.find((x) => x.id === who);
  const need = CROSS_LEN / w.speed;
  const ext = ai && need > BASE_GREEN ? Math.min(MAX_EXT, Math.ceil(need + 2 - BASE_GREEN)) : 0;
  const applied = t >= DETECT_AT ? ext : 0;
  const green = BASE_GREEN + applied;
  const end = BASE_GREEN + ext;
  const stopAt = Math.max(Math.min(need, end), 0);
  const progress = Math.min(1, t / need);
  const done = t >= stopAt && t > 0;
  const stranded = done && need > end;
  const warn = ai && rightTurn && running && progress > 0.2 && progress < 0.95;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setT((v) => v + 0.2), 66); // 3배속
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (running && t >= stopAt) {
      setRunning(false);
      if (ext) onLog(`${w.label} 감지 → 보행 신호 ${ext}초 연장 (체험)`);
    }
  }, [t, running]);

  const reset = (fn) => { fn(); setT(0); setRunning(false); };
  const remain = Math.max(0, Math.ceil(green - t));
  const y = 196 - progress * 152;

  return html`
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-lg font-extrabold text-white"><${Icon} name="PersonStanding" />스마트 횡단보도 체험</h3>
        <${SimBadge} />
      </div>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-bold text-slate-300">보행자 유형</p>
          <div className="grid grid-cols-2 gap-2">
            ${WALKERS.map((x) => html`<button key=${x.id} aria-pressed=${who === x.id} onClick=${() => reset(() => setWho(x.id))}
              className=${`cursor-pointer rounded-xl px-3 py-3 font-bold transition ${who === x.id ? "bg-blue-600 text-white" : "bg-white/10 text-slate-200 hover:bg-white/20"}`}>
              ${x.label}<span className="block text-sm font-normal opacity-80">${x.speed}m/s 가정</span></button>`)}
          </div>
          <label className="mt-4 flex cursor-pointer items-center gap-3 text-slate-100">
            <input type="checkbox" className="h-5 w-5 accent-blue-500" checked=${ai} onChange=${(e) => reset(() => setAi(e.target.checked))} />AI 신호 연장 적용</label>
          <label className="mt-2 flex cursor-pointer items-center gap-3 text-slate-100">
            <input type="checkbox" className="h-5 w-5 accent-blue-500" checked=${rightTurn} onChange=${(e) => setRightTurn(e.target.checked)} />우회전 차량 접근 상황</label>
          <button onClick=${() => { setT(0); setRunning(true); }} disabled=${running}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3 text-lg font-extrabold text-navy-950 hover:bg-sky-300 disabled:cursor-default disabled:opacity-50">
            <${Icon} name="Play" />${running ? "횡단 중…" : "횡단 시작 (3배속)"}
          </button>
          <p aria-live="polite" className=${`mt-3 min-h-14 rounded-xl p-3 font-semibold ${stranded ? "bg-red-500/25 text-red-100" : "bg-white/10 text-slate-100"}`}>
            ${stranded ? `신호가 끝났지만 ${Math.round((1 - progress) * CROSS_LEN)}m가 남았습니다. 차도에 남게 됩니다.` :
              done ? `안전하게 횡단 완료${ext ? ` (신호 ${ext}초 연장)` : ""}.` :
              applied ? `느린 보행자 감지! 보행 신호 ${ext}초 연장, 음성 안내 중.` :
              running ? "횡단 중입니다. AI가 이동속도를 분석합니다." : `14m 횡단에 약 ${Math.round(need)}초 필요 · 기본 녹색 ${BASE_GREEN}초`}
          </p>
        </div>
        <svg viewBox="0 0 300 230" className="w-full self-center rounded-xl bg-slate-700" role="img" aria-label="횡단보도 모의 화면">
          <rect width="300" height="36" fill="#475569" /><rect y="204" width="300" height="26" fill="#475569" />
          ${[0, 1, 2, 3, 4, 5, 6].map((i) => html`<rect key=${i} x="100" y=${44 + i * 22} width="100" height="12" fill="#e2e8f0" opacity=".8" />`)}
          ${applied && !done ? html`<g><path className="dash" d="M90 40V200M210 40V200" stroke="#4ade80" strokeWidth="7" /></g>` : null}
          <circle cx="150" cy=${y} r="13" fill=${stranded ? "#ef4444" : "#fbbf24"} stroke="#0a1b3d" strokeWidth="3" />
          ${who === "wheel" && html`<circle cx="150" cy=${y} r="21" fill="none" stroke="#fbbf24" strokeWidth="3" />`}
          <rect x="222" y="6" width="72" height="44" rx="9" fill="#0f172a" />
          <text x="258" y="37" textAnchor="middle" fontSize="26" fontWeight="800" fill=${remain > 0 ? "#4ade80" : "#f87171"}>${remain}초</text>
          ${rightTurn && html`<g>
            <rect x=${warn ? 18 : -14} y="128" width="66" height="40" rx="12" fill="#60a5fa" />
            ${warn && html`<g className="pop"><rect x="4" y="6" width="150" height="34" rx="8" fill="#ef4444" /><text x="79" y="29" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">⚠ 보행자 주의</text></g>`}
          </g>`}
        </svg>
      </div>
    </div>`;
}
