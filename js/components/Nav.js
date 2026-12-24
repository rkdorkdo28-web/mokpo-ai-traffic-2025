function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      let current = NAV[0].id;
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= 140) current = n.id;
      }
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => { setOpen(false); scrollToId(id); };
  const item = (n, mobile) => html`
    <button key=${n.id} onClick=${() => go(n.id)} aria-current=${active === n.id ? "true" : undefined}
      className=${`cursor-pointer rounded-lg px-3 py-2 text-[15px] font-semibold transition ${mobile ? "w-full text-left" : ""} ${
        active === n.id ? "bg-blue-600 text-white" : "text-slate-200 hover:bg-white/10"}`}>${n.label}</button>`;

  return html`
    <header className="fixed inset-x-0 top-0 z-[1100] border-b border-white/10 bg-navy-950/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <button onClick=${() => go("home")} className="flex cursor-pointer items-center gap-2 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600"><${Icon} name="TrafficCone" /></span>
          <span className="text-left text-sm font-extrabold leading-tight tracking-wide">MOKPO AI<br/><span className="text-sky-300">SMART TRAFFIC</span></span>
        </button>
        <nav className="hidden gap-1 lg:flex" aria-label="주 메뉴">${NAV.map((n) => item(n))}</nav>
        <a href="present.html" className="ml-auto mr-1 flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-sky-400 px-3 py-2 text-[15px] font-extrabold text-navy-950 hover:bg-sky-300 lg:ml-2 lg:mr-0"><${Icon} name="Presentation" size=${18} />발표 모드</a>
        <button onClick=${() => setOpen(!open)} aria-label="메뉴 열기" aria-expanded=${open}
          className="cursor-pointer rounded-lg p-2 text-white hover:bg-white/10 lg:hidden">
          <${Icon} name=${open ? "X" : "Menu"} size=${26} />
        </button>
      </div>
      ${open && html`<nav className="pop grid gap-1 border-t border-white/10 px-4 py-3 lg:hidden">${NAV.map((n) => item(n, true))}</nav>`}
      <div className="h-0.5 bg-sky-400" style=${{ width: `${progress * 100}%` }}></div>
    </header>`;
}
