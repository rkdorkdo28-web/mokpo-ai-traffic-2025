function Roadmap() {
  const [sel, setSel] = useState(1);
  const s = ROADMAP[sel - 1];
  return html`
    <section id="roadmap" className="anchor py-20">
      <div className="mx-auto max-w-7xl px-4">
        <${SectionHead} page="PAGE 7 · 도입 계획" title="작게 시작해 검증하며 넓히는 4단계"
          desc="단계를 눌러 목표와 기대효과를 확인하세요. 시기와 규모는 제안안이며 예산·타당성 검토에 따라 달라집니다." />
        <ol className="relative grid gap-3 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-1 rounded bg-slate-200 lg:block">
            <div className="h-1 rounded bg-blue-600 transition-all duration-500" style=${{ width: `${(sel - 1) * 25 + 12.5}%` }}></div>
          </div>
          ${ROADMAP.map((r) => html`
            <li key=${r.step} className="relative">
              <button onClick=${() => setSel(r.step)} aria-pressed=${sel === r.step}
                className=${`flex h-full w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition lg:flex-col lg:border-0 lg:bg-transparent lg:p-0 lg:text-center ${sel === r.step ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white"}`}>
                <span className=${`grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 border-slate-50 transition ${r.step <= sel ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"}`}><${Icon} name=${r.icon} size=${28} /></span>
                <span><span className="block text-sm font-bold text-blue-600">${r.step}단계 · ${r.when}</span><span className="font-extrabold text-navy-900">${r.title}</span></span>
              </button>
            </li>`)}
        </ol>
        <div key=${sel} className="pop mt-8 grid gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-3">
          ${[["Target", "목표", s.goal], ["Sparkles", "기대효과", s.effect], ["ClipboardCheck", "다음 단계 전 확인 지표", s.check]].map(([icon, t, body]) => html`
            <div key=${t} className="rounded-2xl bg-slate-50 p-5"><p className="flex items-center gap-2 font-bold text-blue-700"><${Icon} name=${icon} />${t}</p><p className="mt-2 text-lg leading-relaxed">${body}</p></div>`)}
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button onClick=${() => setSel(Math.max(1, sel - 1))} disabled=${sel === 1} className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2.5 font-bold disabled:cursor-default disabled:opacity-40">이전 단계</button>
          <button onClick=${() => setSel(Math.min(ROADMAP.length, sel + 1))} disabled=${sel === ROADMAP.length} className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 font-bold text-white disabled:cursor-default disabled:opacity-40">다음 단계</button>
        </div>
      </div>
    </section>`;
}
