function Footer() {
  return html`
    <footer className="bg-navy-950 py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-xl font-extrabold text-white">MOKPO AI SMART TRAFFIC</p>
        <p className="mt-2 max-w-3xl leading-relaxed">목포의 교통 문제를 AI로 개선하기 위한 정책 제안 시제품입니다. 목포시의 공식 사이트가 아니며, 관제 화면의 모든 수치는 시뮬레이션입니다.</p>
        <p className="mt-2 text-sm">원본: <${SourceLink} href="https://wwwssh5571-ctrl.github.io/mokpo-ai-traffic/">mokpo-ai-traffic</${SourceLink}> · 이 페이지는 2페이지에 2025년 목포의 실제 사고 자료를 더한 사본입니다.</p>
        <details className="mt-5">
          <summary className="cursor-pointer font-bold text-white">참고 자료 전체 보기 (2026년 12월 확인)</summary>
          <ul className="mt-3 space-y-2">${Object.values(SOURCES).map((s) => html`<li key=${s.url}><${SourceLink} href=${s.url}>${s.label}</${SourceLink}></li>`)}</ul>
        </details>
        <button onClick=${() => scrollToId("home")} className="mt-6 flex cursor-pointer items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 font-bold text-white hover:bg-white/10"><${Icon} name="ArrowUp" />맨 위로</button>
      </div>
    </footer>`;
}

function App() {
  return html`
    <div>
      <${Nav} />
      <main>
        <${Hero} /><${Problems} /><${SmartCityIntro} /><${Systems} /><${Dashboard} />
        <${Effects} /><${Benchmark} /><${Roadmap} />
      </main>
      <${Footer} />
    </div>`;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
