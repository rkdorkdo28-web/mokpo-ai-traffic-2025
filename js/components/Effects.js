function Effects() {
  return html`
    <section id="effects" className="anchor py-20">
      <div className="mx-auto max-w-7xl px-4">
        <${SectionHead} page="PAGE 5 · 기대효과" title="실증 결과와 목포의 목표는 다릅니다"
          desc="파란 실선 카드는 다른 지역에서 보고된 결과, 점선 카드는 목포 도입을 위한 예측·정책 제안 목표입니다." />

        <h3 className="mb-4 flex items-center gap-2 text-2xl font-extrabold text-navy-900"><${Icon} name="BadgeCheck" size=${28} className="text-blue-600" />국내외 실제 사례 · 연구 결과</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          ${EVIDENCE.map((e) => html`
            <article key=${e.label} className="flex flex-col rounded-3xl border-2 border-blue-600 bg-white p-5">
              <p className="text-sm font-bold text-blue-700">${e.who}</p>
              <p className="mt-2 text-5xl font-extrabold text-navy-900"><${CountUp} value=${e.value} decimals=${Number.isInteger(e.value) && e.value !== 8 ? 0 : 1} /><span className="text-2xl">${e.unit}</span></p>
              <p className="mt-1 text-lg font-bold">${e.label} ${e.dir}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">${e.cond}</p>
              <${SourceLink} href=${SOURCES[e.source].url} className="mt-3 text-sm font-semibold text-blue-700">${SOURCES[e.source].label}</${SourceLink}>
            </article>`)}
        </div>

        <h3 className="mb-4 mt-12 flex items-center gap-2 text-2xl font-extrabold text-navy-900"><${Icon} name="Target" size=${28} className="text-amber-600" />목포 도입 시 제안 목표</h3>
        <p className="mb-4 rounded-2xl bg-amber-100 p-4 font-semibold text-amber-900">아래 수치는 달성된 결과가 아닌 <u>예측 및 정책 제안 목표</u>입니다. 도입 전 기준값을 측정하고 시범사업으로 검증해야 합니다.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          ${TARGETS.map((t) => html`
            <article key=${t.label} className="rounded-3xl border-2 border-dashed border-amber-500 bg-amber-50 p-5">
              <p className="flex items-center gap-2 text-sm font-bold text-amber-800"><${Icon} name=${t.icon} />제안 목표</p>
              <p className="mt-2 whitespace-nowrap text-4xl font-extrabold text-navy-900"><${CountUp} value=${t.min} />~<${CountUp} value=${t.max} /><span className="text-2xl">%</span></p>
              <p className="mt-1 text-lg font-bold">${t.label} ${t.dir}</p>
            </article>`)}
        </div>


        <div className="mt-10 grid gap-4 md:grid-cols-2">
          ${[["Users", "시민이 느끼는 변화", ["신호에 쫓기지 않고 횡단", "횡단보도 앞 시야 확보", "위험 상황을 소리와 빛으로 안내"]],
             ["Car", "운전자가 느끼는 변화", ["대기 신호와 정체 감소", "가까운 주차장 안내"]]].map(([icon, title, items]) => html`
            <div key=${title} className="rounded-3xl bg-navy-900 p-6 text-white">
              <h4 className="flex items-center gap-2 text-xl font-extrabold"><${Icon} name=${icon} />${title}</h4>
              <ul className="mt-3 space-y-2">${items.map((i) => html`<li key=${i} className="flex gap-2"><${Icon} name="Check" className="text-sky-300" />${i}</li>`)}</ul>
              <p className="mt-3 text-sm text-slate-300">도입 시 기대되는 효과입니다.</p>
            </div>`)}
        </div>
      </div>
    </section>`;
}
