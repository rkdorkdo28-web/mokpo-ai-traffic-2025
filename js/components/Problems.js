/* 문제 상황 개념 일러스트 (직접 제작) */
function ProblemArt({ kind }) {
  const person = (x, y, color) => html`<g stroke=${color} strokeWidth="6" strokeLinecap="round" fill="none">
    <circle cx=${x} cy=${y} r="9" fill=${color} stroke="none" />
    <path d=${`M${x} ${y + 12}l-4 26l-9 20M${x - 4} ${y + 38}l12 20M${x - 2} ${y + 20}l16 10v30`} />
  </g>`;
  const car = (x, y, color) => html`<g><rect x=${x} y=${y} width="88" height="34" rx="12" fill=${color} /><rect x=${x + 22} y=${y + 6} width="38" height="22" rx="6" fill="#0a1b3d" opacity=".5" /></g>`;
  const stripes = (x) => [0, 1, 2, 3, 4, 5, 6].map((i) => html`<rect key=${i} x=${x} y=${44 + i * 22} width="80" height="11" fill="#cbd5e1" />`);
  const label = { walk: "보행 신호 3초를 남기고 차도 중간에 있는 고령 보행자", parking: "횡단보도 앞 불법주차 차량이 보행자를 가리는 모습", jam: "차량이 길게 늘어선 정체 도로" }[kind];
  return html`
    <svg viewBox="0 0 360 220" className="w-full bg-navy-800" role="img" aria-label=${label}>
      <rect y="38" width="360" height="160" fill="#334155" />
      ${kind === "walk" && html`<g>
        ${stripes(140)} ${person(176, 92, "#fbbf24")}
        <rect x="262" y="6" width="84" height="54" rx="10" fill="#0f172a" />
        <text x="304" y="45" textAnchor="middle" fontSize="34" fontWeight="800" fill="#f87171">3초</text>
      </g>`}
      ${kind === "parking" && html`<g>
        ${stripes(200)} ${car(98, 46, "#f87171")} ${car(6, 46, "#94a3b8")}
        ${person(218, 40, "#fbbf24")} ${car(50, 140, "#60a5fa")}
        <path d="M140 156L212 70" stroke="#f87171" strokeWidth="3" strokeDasharray="7 6" />
        <circle cx="176" cy="113" r="15" fill="#ef4444" /><path d="M170 107l12 12m0-12l-12 12" stroke="#fff" strokeWidth="3" />
      </g>`}
      ${kind === "jam" && html`<g>
        <path d="M0 118H360" stroke="#facc15" strokeWidth="3" />
        ${[0, 1, 2].map((i) => html`<g key=${i}>${car(10 + i * 96, 52, ["#f87171", "#fca5a5", "#ef4444"][i])}${car(30 + i * 96, 140, ["#94a3b8", "#60a5fa", "#e2e8f0"][i])}</g>`)}
        ${car(298, 96 - 44, "#f87171")}
      </g>`}
    </svg>`;
}

/* 2025년 목포의 실제 사고·불법주정차 자료 */
function Mokpo2025() {
  const box = "rounded-2xl border border-slate-200 bg-white p-5";
  return html`
    <div id="mokpo2025" className="mb-10">
      <h3 className="text-2xl font-extrabold text-navy-900">2025년 목포의 실제 피해</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        ${FACTS_2025.map((f) => html`
          <div key=${f.label} className=${box}>
            <p className="flex items-center gap-2 font-bold text-slate-600"><${Icon} name=${f.icon} className="text-red-600" />${f.label}</p>
            <p className="mt-1 text-4xl font-extrabold tabular-nums text-navy-900">${f.value}</p>
            <p className="mt-2 leading-relaxed">${f.text}</p>
          </div>`)}
      </div>

      <div className=${`${box} mt-4 overflow-x-auto`}>
        <table className="w-full text-right tabular-nums">
          <caption className="mb-2 text-left font-bold text-navy-900">목포시 연도별 교통사고</caption>
          <thead><tr className="border-b border-slate-300 text-sm text-slate-600"><th scope="col" className="py-2 text-left">구분</th>
            ${ACCIDENT_YEARS.map((y, i) => html`<th key=${y} scope="col" className=${`px-2 py-2 ${i < 2 ? "max-sm:hidden" : ""} ${y === "2025" ? "bg-red-50 text-red-700" : ""}`}>${y}</th>`)}</tr></thead>
          <tbody>${ACCIDENTS.map((r) => html`
            <tr key=${r.label} className="border-b border-slate-100"><th scope="row" className=${`py-2 text-left ${r.strong ? "font-bold text-red-700" : "font-semibold"}`}>${r.label} (${r.unit})</th>
              ${r.v.map((n, i) => html`<td key=${i} className=${`px-2 py-2 ${i < 2 ? "max-sm:hidden" : ""} ${i === 4 ? "bg-red-50 font-extrabold" : ""}`}>${n.toLocaleString()}</td>`)}</tr>`)}</tbody>
        </table>
        <p className="mt-3 text-sm text-slate-600">경찰이 처리한 인명 피해 사고 기준이며, 보행자·노인 사고는 서로 겹칠 수 있습니다. <${SourceLink} href=${SOURCES.taas.url}>${SOURCES.taas.label}</${SourceLink}> (2026.12.24 조회)</p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className=${box}>
          <p className="flex items-center gap-2 font-bold text-slate-600"><${Icon} name="TriangleAlert" className="text-red-600" />횡단보도 사고 · 2025년 11월 26일 죽교동</p>
          <p className="mt-2 text-lg font-bold leading-relaxed text-navy-900">보행 신호에 맞춰 건너던 70대 보행자가 우회전하던 시내버스에 치여 숨졌습니다.</p>
          <p className="mt-2 leading-relaxed">저녁 6시 34분쯤 일어난 사고로, 경찰은 운전자가 보행자를 미처 보지 못한 것으로 파악했습니다. 횡단보도에서 난 사고만 따로 센 목포 통계는 찾지 못했습니다.</p>
          <${SourceLink} href=${SOURCES.crossing2025.url} className="mt-2 text-sm text-slate-600">${SOURCES.crossing2025.label}</${SourceLink}>
        </div>
        <div className=${box}>
          <p className="flex items-center gap-2 font-bold text-slate-600"><${Icon} name="CircleParking" className="text-red-600" />불법 주정차</p>
          <p className="mt-2 text-lg font-bold leading-relaxed text-navy-900">시민 신고로 과태료가 부과된 것만 2024년 한 해 32,330건입니다.</p>
          <p className="mt-2 leading-relaxed">2025년 12월에는 학교·병원·주거지 주변까지 화물차 등이 오래 세워져 시민 안전이 우려된다는 보도가 있었습니다. 2025년 단속 건수와 불법 주정차로 난 사고 건수는 공개된 자료를 찾지 못했습니다.</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600"><${SourceLink} href=${SOURCES.parkingFine.url}>${SOURCES.parkingFine.label}</${SourceLink}><${SourceLink} href=${SOURCES.parking2025.url}>${SOURCES.parking2025.label}</${SourceLink}></p>
        </div>
      </div>
    </div>`;
}

function Problems() {
  return html`
    <section id="problems" className="anchor py-20">
      <div className="mx-auto max-w-7xl px-4">
        <${SectionHead} page="PAGE 2 · 교통 문제" title="목포의 도로에서 해결해야 할 세 가지"
          desc="보행 안전, 불법주차, 시간대별 정체는 서로 연결된 문제입니다." />
        <${Mokpo2025} />
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          ${MOKPO_FACTS.map((f) => html`
            <div key=${f.label} className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <p className="text-sm font-bold text-emerald-800">${f.label}</p>
              <p className="mt-1 text-3xl font-extrabold tabular-nums text-navy-900">${f.value}</p>
              <p className="mt-1 leading-relaxed">${f.text}</p>
              <${SourceLink} href=${SOURCES[f.source].url} className="mt-2 text-sm text-slate-600">${SOURCES[f.source].label}</${SourceLink}>
            </div>`)}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          ${PROBLEMS.map((p) => html`
            <${Reveal} key=${p.key} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <${ProblemArt} kind=${p.key} />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="flex items-start gap-3 text-xl font-extrabold text-navy-900">
                    <${Icon} name=${p.icon} size=${26} className="text-blue-600" />${p.no} ${p.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    ${p.points.map((t) => html`<li key=${t} className="flex gap-2"><${Icon} name="Dot" className="text-blue-600" />${t}</li>`)}
                  </ul>
                  <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 leading-relaxed">
                    <div><dt className="text-sm font-bold text-slate-500">원인</dt><dd>${p.cause}</dd></div>
                    <div><dt className="text-sm font-bold text-blue-600">개선 필요성</dt><dd className="font-semibold">${p.need}</dd></div>
                  </dl>
                </div>
              </article>
            </${Reveal}>`)}
        </div>
        <p className="mt-6 text-sm text-slate-500">그림은 이해를 돕기 위한 개념도입니다. 위의 사고 자료와 초록색 숫자는 실제 자료이고, 그림이 있는 세 가지 문제 설명은 정책 제안의 가정입니다. 목포의 불법주차 실태는 도입 전 조사로 확인해야 합니다.</p>
      </div>
    </section>`;
}
