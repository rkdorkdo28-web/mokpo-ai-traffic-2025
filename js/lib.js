/* 공통 도구: React 훅, htm 템플릿, 아이콘, 재사용 UI */
const { useState, useEffect, useRef, useMemo, useCallback } = React;
const html = htm.bind(React.createElement);

const toCamel = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const camelProps = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [toCamel(k), v]));

/* Lucide 아이콘 (이름 예: "Bot", "MapPin") */
function Icon({ name, size = 20, className = "" }) {
  let node = (lucide.icons && lucide.icons[name]) || lucide[name];
  if (!node) return null;
  if (node[0] === "svg") node = node[2];
  return React.createElement(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2,
      strokeLinecap: "round", strokeLinejoin: "round", className: "shrink-0 " + className, "aria-hidden": true },
    node.map(([tag, attrs], i) => React.createElement(tag, { key: i, ...camelProps(attrs) }))
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}

/* 화면에 보이면 true */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, className = "" }) {
  const [ref, inView] = useInView(0.05);
  return html`<div ref=${ref} className=${`reveal ${inView ? "is-in" : ""} ${className}`}>${children}</div>`;
}

/* 숫자 카운팅 애니메이션 */
function CountUp({ value, decimals = 0, duration = 1400 }) {
  const [ref, inView] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reducedMotion()) { setN(value); return; }
    let raf, start;
    const step = (t) => {
      start = start || t;
      const p = Math.min(1, (t - start) / duration);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return html`<span ref=${ref} className="tabular-nums">${n.toFixed(decimals)}</span>`;
}

function SectionHead({ page, title, desc, dark }) {
  return html`
    <${Reveal} className="mb-10 max-w-3xl">
      <p className=${`text-sm font-bold tracking-[0.18em] ${dark ? "text-sky-300" : "text-blue-600"}`}>${page}</p>
      <h2 className=${`mt-2 text-3xl sm:text-4xl font-extrabold leading-tight ${dark ? "text-white" : "text-navy-900"}`}>${title}</h2>
      ${desc && html`<p className=${`mt-4 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>${desc}</p>`}
    </${Reveal}>`;
}

function SimBadge({ className = "" }) {
  return html`<span className=${`inline-flex items-center gap-1.5 rounded-full border border-amber-400 bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900 ${className}`}>
    <${Icon} name="FlaskConical" size=${15} />시뮬레이션 데이터
  </span>`;
}

function SourceLink({ href, children, className = "" }) {
  return html`<a href=${href} target="_blank" rel="noreferrer noopener"
    className=${`inline-flex items-start gap-1 underline underline-offset-4 hover:opacity-75 ${className}`}>
    <span>${children}</span><${Icon} name="ExternalLink" size=${14} className="mt-1" />
  </a>`;
}
