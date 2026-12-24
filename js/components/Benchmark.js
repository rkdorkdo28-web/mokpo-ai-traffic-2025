function CasePhoto({ c }) {
  const [failed, setFailed] = useState(false);
  return html`
    <figure>
      ${failed
        ? html`<div className="grid h-60 place-items-center bg-slate-200 text-slate-600">사진을 불러오지 못했습니다</div>`
        : html`<img src=${c.photo} alt=${c.alt} loading="lazy" onError=${() => setFailed(true)} className="h-60 w-full object-cover" />`}
      <figcaption className="bg-slate-100 px-4 py-2 text-xs text-slate-600">
        지역 참고 사진(해당 시스템 장비 사진 아님) · <a className="underline" href=${c.file} target="_blank" rel="noreferrer noopener">${c.credit}, Wikimedia Commons</a>
      </figcaption>
    </figure>`;
}

function Benchmark() {
  const [i, setI] = useState(0);
  const c = CASES[i];
  return html`
    <section id="benchmark" className="anchor bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <${SectionHead} page="PAGE 6 · 벤치마킹" title="국내 스마트 교통 사례"
          desc="도시를 선택하면 기술, 확인된 내용, 목포 도입 가능성을 볼 수 있습니다." />
        <div className="mb-5 flex flex-wrap gap-2" role="tablist">
          ${CASES.map((x, n) => html`<button key=${x.city} role="tab" aria-selected=${i === n} onClick=${() => setI(n)}
            className=${`cursor-pointer rounded-xl px-5 py-3 font-bold transition ${i === n ? "bg-navy-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>${x.city}</button>`)}
        </div>
        <article key=${c.city} className="pop grid overflow-hidden rounded-3xl border border-slate-200 lg:grid-cols-2">
          <${CasePhoto} c=${c} />
          <div className="p-6 leading-relaxed">
            <p className="font-bold text-blue-600">${c.city}</p>
            <h3 className="text-2xl font-extrabold text-navy-900">${c.title}</h3>
            <dl className="mt-4 space-y-4">
              <div><dt className="text-sm font-bold text-slate-500">기술 설명</dt><dd>${c.tech}</dd></div>
              <div><dt className="text-sm font-bold text-slate-500">확인된 사업 내용·결과</dt><dd>${c.result}</dd></div>
              <div className="rounded-xl bg-blue-50 p-4"><dt className="text-sm font-bold text-blue-700">목포 도입 가능성 (제안)</dt><dd className="font-semibold">${c.mokpo}</dd></div>
            </dl>
            <${SourceLink} href=${SOURCES[c.source].url} className="mt-4 font-semibold text-blue-700">출처: ${SOURCES[c.source].label}</${SourceLink}>
          </div>
        </article>
      </div>
    </section>`;
}
