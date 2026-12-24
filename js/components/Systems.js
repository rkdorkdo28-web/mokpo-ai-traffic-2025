function SystemModal({ index, onClose, onMove }) {
  const s = SYSTEMS[index];
  const closeRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current.focus();
    return () => { document.body.style.overflow = ""; prev && prev.focus({ preventScroll: true }); };
  }, []);
  useEffect(() => { boxRef.current.scrollTop = 0; }, [index]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onMove]);

  const block = (n, title, body) => html`
    <section className="rounded-2xl border border-slate-200 p-5">
      <h4 className="mb-2 flex items-center gap-2 font-extrabold text-navy-900">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-600 text-sm text-white">${n}</span>${title}
      </h4>${body}
    </section>`;

  return html`
    <div className="fixed inset-0 z-[1200] flex items-end justify-center bg-navy-950/75 sm:items-center sm:p-4" onClick=${onClose}>
      <div ref=${boxRef} role="dialog" aria-modal="true" aria-label=${s.title} onClick=${(e) => e.stopPropagation()}
        className="pop max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl">
        <div className="sticky top-0 flex items-start justify-between gap-3 bg-navy-900 p-5 text-white">
          <div>
            <p className="text-sm font-bold text-sky-300">시스템 ${index + 1} / ${SYSTEMS.length} · 도입 제안</p>
            <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">${s.title}</h3>
          </div>
          <button ref=${closeRef} onClick=${onClose} aria-label="닫기" className="cursor-pointer rounded-lg p-2 hover:bg-white/15"><${Icon} name="X" size=${26} /></button>
        </div>
        <div className="space-y-4 p-5 leading-relaxed">
          <ul className="flex flex-wrap gap-2">
            ${s.features.map((f) => html`<li key=${f} className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-800">${f}</li>`)}
          </ul>
          ${block(1, "기존 문제점", html`<p>${s.problem}</p>`)}
          ${block(2, "AI 도입 기술", html`<ul className="list-disc pl-5">${s.tech.map((t) => html`<li key=${t}>${t}</li>`)}</ul>`)}
          ${block(3, "작동 원리", html`<ol className="space-y-2">${s.how.map((t, i) => html`
            <li key=${t} className="flex gap-3 rounded-xl bg-slate-50 px-3 py-2"><b className="shrink-0 whitespace-nowrap text-blue-600">${i + 1}단계</b>${t}</li>`)}</ol>`)}
          ${block(4, "시민이 체감하는 효과", html`<p>${s.effect}</p>`)}
          ${block(5, "해외 및 국내 참고 사례", html`<ul className="space-y-3">${s.cases.map((c) => html`
            <li key=${c.name}><p className="font-semibold">${c.name}</p>
              <${SourceLink} href=${SOURCES[c.source].url} className="text-sm text-blue-700">${SOURCES[c.source].label}</${SourceLink}></li>`)}</ul>`)}
          ${s.note && html`<p className="rounded-xl bg-amber-50 p-4 text-amber-900"><b>유의사항 · </b>${s.note}</p>`}
          <div className="flex justify-between gap-3 pt-2">
            <button onClick=${() => onMove(-1)} className="flex cursor-pointer items-center gap-1 rounded-xl border border-slate-300 px-4 py-3 font-bold hover:bg-slate-100"><${Icon} name="ChevronLeft" />이전</button>
            <button onClick=${() => onMove(1)} className="flex cursor-pointer items-center gap-1 rounded-xl bg-blue-600 px-4 py-3 font-bold text-white hover:bg-blue-500">다음 시스템<${Icon} name="ChevronRight" /></button>
          </div>
        </div>
      </div>
    </div>`;
}

function Systems() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d) => setOpen((i) => (i + d + SYSTEMS.length) % SYSTEMS.length), []);
  return html`
    <section id="systems" className="anchor bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <${SectionHead} page="PAGE 3 · AI 시스템" title="AI 스마트 교통 시스템 4가지"
          desc="카드를 누르면 기존 문제, 기술, 작동 원리, 체감 효과, 참고 사례를 볼 수 있습니다. 모두 도입을 제안하는 기능입니다." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          ${SYSTEMS.map((s, i) => html`
            <${Reveal} key=${s.id} className="h-full">
              <button onClick=${() => setOpen(i)} className="group flex h-full w-full cursor-pointer flex-col rounded-3xl border border-slate-200 bg-slate-50 p-6 text-left transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-sky-300"><${Icon} name=${s.icon} size=${30} /></span>
                <span className="mt-4 text-sm font-bold text-blue-600">시스템 ${i + 1}</span>
                <span className="mt-1 text-xl font-extrabold text-navy-900">${s.title}</span>
                <span className="mt-2 flex-1 leading-relaxed text-slate-600">${s.summary}</span>
                <span className="mt-5 flex items-center gap-1 font-bold text-blue-700">상세 설명 보기<${Icon} name="ArrowRight" className="transition group-hover:translate-x-1" /></span>
              </button>
            </${Reveal}>`)}
          <${Reveal} className="h-full sm:col-span-2 lg:col-span-4">
            <div className="flex h-full flex-col justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-navy-900 p-6 text-white">
              <p className="text-xl font-extrabold">4가지 시스템을 하나의 화면에서</p>
              <p className="mt-2 text-blue-100">통합 관제 대시보드 시뮬레이션을 직접 조작해 보세요.</p>
              <button onClick=${() => scrollToId("dashboard")} className="mt-5 cursor-pointer rounded-xl bg-white px-4 py-3 font-bold text-navy-900 hover:bg-blue-50">관제 화면으로 이동</button>
            </div>
          </${Reveal}>
        </div>
      </div>
      ${open !== null && html`<${SystemModal} index=${open} onClose=${close} onMove=${move} />`}
    </section>`;
}
