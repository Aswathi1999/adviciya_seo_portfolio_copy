"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import type { StageId } from "./stages";

const RED = "#e6393f";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Each visual builds one GSAP timeline when it mounts (the explorer remounts it on every stage change, and the
 * mobile stack mounts it when it scrolls into view). Initial states are applied before paint; under reduced
 * motion the timeline jumps to its end so the finished diagram is shown.
 */
function useTimeline(build: (q: gsap.utils.SelectorFunc) => gsap.core.Timeline) {
  const ref = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const tl = build(gsap.utils.selector(el));
      if (reduced()) tl.progress(1);
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

/** Keyword chips lean toward the pointer, each by its own amount, and the hovered one lifts. */
function usePointerDepth(ref: React.RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia("(pointer: fine)").matches) return;
    const chips = Array.from(el.querySelectorAll<SVGGElement>(".kw-chip"));
    const set = chips.map((c) => ({ x: gsap.quickTo(c, "x", { duration: 0.9, ease: "power3.out" }), y: gsap.quickTo(c, "y", { duration: 0.9, ease: "power3.out" }) }));
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      set.forEach((s, i) => { s.x(nx * (10 + (i % 3) * 7)); s.y(ny * (8 + (i % 2) * 8)); });
    };
    const leave = () => set.forEach((s) => { s.x(0); s.y(0); });
    const over = (c: SVGGElement, on: boolean) => gsap.to(c, { scale: on ? 1.08 : 1, duration: 0.35, ease: "power3.out", overwrite: "auto", transformOrigin: "50% 50%" });
    const hs = chips.map((c) => { const i = () => over(c, true), o = () => over(c, false); c.addEventListener("pointerenter", i); c.addEventListener("pointerleave", o); return [c, i, o] as const; });
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); hs.forEach(([c, i, o]) => { c.removeEventListener("pointerenter", i); c.removeEventListener("pointerleave", o); }); };
  }, [ref]);
}

const Svg = ({ r, label, children }: { r: React.RefObject<SVGSVGElement | null>; label: string; children: React.ReactNode }) => (
  <svg ref={r} viewBox="0 0 800 450" role="img" aria-label={label} className="h-full w-full" fill="none" fontFamily="inherit">
    {children}
  </svg>
);

/* ───────────────────────── 01 CRAWLING: a scan sweeps a page network ───────────────────────── */

// x, y, parent
const PAGES: [number, number, number][] = [
  [110, 225, -1], [250, 130, 0], [250, 320, 0], [400, 70, 1], [400, 190, 1], [400, 290, 2], [400, 390, 2],
  [560, 120, 4], [560, 240, 5], [560, 350, 6], [700, 70, 7], [700, 180, 8], [700, 290, 8], [700, 390, 9],
];
const SWEEP_FROM = 50, SWEEP_TO = 770, SWEEP_S = 5.4;

function CrawlViz() {
  const r = useTimeline((q) => {
    const tl = gsap.timeline();
    gsap.set(q(".cr-edge"), { strokeDashoffset: 1 });
    gsap.set(q(".cr-node"), { opacity: 0.4 });
    gsap.set(q(".cr-sweep"), { x: SWEEP_FROM, opacity: 0 });
    tl.to(q(".cr-sweep"), { opacity: 1, duration: 0.4 }, 0.2)
      .to(q(".cr-sweep"), { x: SWEEP_TO, duration: SWEEP_S, ease: "none" }, 0.2);
    PAGES.forEach(([x], i) => {
      const t = 0.2 + ((x - SWEEP_FROM) / (SWEEP_TO - SWEEP_FROM)) * SWEEP_S;
      tl.to(q(`.cr-node-${i}`), { opacity: 1, duration: 0.3 }, t)
        .to(q(`.cr-box-${i}`), { stroke: RED, fill: "rgba(230,57,63,0.12)", duration: 0.35 }, t)
        .fromTo(q(`.cr-ring-${i}`), { opacity: 0.95, scale: 0.55, transformOrigin: "50% 50%" }, { opacity: 0, scale: 1.7, duration: 0.9, ease: "power2.out" }, t);
      if (i > 0) tl.to(q(`.cr-edge-${i}`), { strokeDashoffset: 0, duration: 0.7, ease: "power2.out" }, t - 0.15);
    });
    tl.to(q(".cr-sweep"), { opacity: 0, duration: 0.6 }, 0.2 + SWEEP_S);
    return tl;
  });
  return (
    <Svg r={r} label="A crawler sweeps across a network of website pages, discovering and highlighting each one by following links.">
      <defs>
        <linearGradient id="cr-g" x1="0" x2="1"><stop offset="0" stopColor={RED} stopOpacity="0" /><stop offset="1" stopColor={RED} stopOpacity="0.2" /></linearGradient>
      </defs>
      {PAGES.map(([x, y, p], i) => p >= 0 && (
        <g key={i}>
          <line x1={PAGES[p][0]} y1={PAGES[p][1]} x2={x} y2={y} stroke="rgba(255,255,255,0.12)" />
          <line className={`cr-edge cr-edge-${i}`} x1={PAGES[p][0]} y1={PAGES[p][1]} x2={x} y2={y} stroke={RED} strokeWidth="1.8" pathLength={1} strokeDasharray="1" />
        </g>
      ))}
      {PAGES.map(([x, y], i) => (
        <g key={i} className={`cr-node cr-node-${i}`} transform={`translate(${x - 17} ${y - 21})`}>
          <circle className={`cr-ring-${i}`} cx="17" cy="21" r="26" stroke={RED} strokeWidth="1.5" opacity="0" />
          <rect className={`cr-box-${i}`} width="34" height="42" rx="3" fill="#101010" stroke="rgba(255,255,255,0.3)" />
          <rect x="6" y="8" width="22" height="3" fill="rgba(255,255,255,0.55)" />
          <rect x="6" y="16" width="16" height="2" fill="rgba(255,255,255,0.3)" />
          <rect x="6" y="22" width="22" height="2" fill="rgba(255,255,255,0.3)" />
          <rect x="6" y="28" width="12" height="2" fill="rgba(255,255,255,0.3)" />
        </g>
      ))}
      <text x="110" y="268" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="15" letterSpacing="2">HOME</text>
      <g className="cr-sweep">
        <rect x="-90" y="22" width="90" height="410" fill="url(#cr-g)" />
        <line x1="0" y1="22" x2="0" y2="432" stroke={RED} strokeWidth="1.6" />
        <circle cx="0" cy="22" r="7" fill={RED} />
        <circle cx="0" cy="22" r="15" stroke={RED} opacity="0.5" />
        <text x="14" y="18" fill={RED} fontSize="14" letterSpacing="3">CRAWLER</text>
      </g>
    </Svg>
  );
}

/* ───────────────────────── 02 INDEXING: pages are analysed in layers, then filed ───────────────────────── */

const SLOT_X = 604, SLOT_Y = (k: number) => 92 + k * 76;
const LAYERS = ["Title", "Meta", "Headings", "Content"];

function IndexViz() {
  const r = useTimeline((q) => {
    const tl = gsap.timeline();
    gsap.set(q(".ix-card"), (i: number) => ({ x: 46, y: 60 + i * 92, opacity: 0, transformOrigin: "0 0" }));
    gsap.set(q(".ix-bar"), { scaleX: 0, transformOrigin: "0 50%" });
    gsap.set(q(".ix-label"), { opacity: 0, x: -8 });
    tl.to(q(".ix-card"), { opacity: 1, duration: 0.6, stagger: 0.12 }, 0.1);
    let s = 0.9;
    for (let k = 0; k < 4; k++) {
      const slow = k === 0;
      const card = q(`.ix-card-${k}`);
      tl.to(card, { x: 250, y: 150, scale: 1.5, duration: 0.7, ease: "power3.inOut" }, s);
      LAYERS.forEach((_, j) => {
        const at = s + 0.8 + j * (slow ? 0.5 : 0.16);
        tl.to(q(`.ix-card-${k} .ix-p${j}`), { fill: RED, duration: 0.25 }, at);
        if (slow) tl.to(q(`.ix-label-${j}`), { opacity: 1, x: 0, duration: 0.4 }, at);
      });
      const fly = s + 0.8 + 4 * (slow ? 0.5 : 0.16) + (slow ? 0.7 : 0.2);
      if (slow) tl.to(q(".ix-label"), { opacity: 0, duration: 0.3 }, fly - 0.35);
      tl.to(card, { x: SLOT_X, y: SLOT_Y(k), scale: 0.55, duration: 0.75, ease: "power3.inOut" }, fly)
        .to(q(`.ix-slot-${k}`), { stroke: RED, duration: 0.3 }, fly + 0.6)
        .to(q(`.ix-bar-${k}`), { scaleX: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }, fly + 0.6);
      s = fly + 0.55;
    }
    return tl;
  });
  return (
    <Svg r={r} label="Pages are analysed layer by layer (title, meta, headings, content) and then filed into an organised index.">
      <rect x="590" y="46" width="180" height="350" stroke="rgba(255,255,255,0.22)" />
      <text x="602" y="68" fill="rgba(255,255,255,0.6)" fontSize="14" letterSpacing="3">INDEX</text>
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect className={`ix-slot-${k}`} x="598" y={SLOT_Y(k) - 6} width="164" height="58" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" />
          {[0, 1, 2].map((b) => (
            <rect key={b} className={`ix-bar ix-bar-${k}`} x="684" y={SLOT_Y(k) + 6 + b * 14} width={[70, 56, 64][b]} height="3" fill={b === 0 ? RED : "rgba(255,255,255,0.4)"} />
          ))}
        </g>
      ))}
      {LAYERS.map((l, j) => (
        <g key={l} className={`ix-label ix-label-${j}`}>
          <line x1="452" y1={170 + j * 22} x2="466" y2={170 + j * 22} stroke={RED} />
          <text x="474" y={175 + j * 22} fill="rgba(255,255,255,0.85)" fontSize="16">{l}</text>
        </g>
      ))}
      {[0, 1, 2, 3].map((k) => (
        <g key={k} className={`ix-card ix-card-${k}`}>
          <rect width="130" height="78" rx="4" fill="#101010" stroke="rgba(255,255,255,0.32)" />
          <rect className="ix-p0" x="10" y="10" width="70" height="7" fill="rgba(255,255,255,0.7)" />
          <rect className="ix-p1" x="10" y="24" width="100" height="4" fill="rgba(255,255,255,0.4)" />
          <rect className="ix-p2" x="10" y="35" width="52" height="6" fill="rgba(255,255,255,0.55)" />
          <g className="ix-p3" fill="rgba(255,255,255,0.3)">
            <rect x="10" y="48" width="110" height="3" /><rect x="10" y="56" width="96" height="3" /><rect x="10" y="64" width="104" height="3" />
          </g>
        </g>
      ))}
    </Svg>
  );
}

/* ───────────────────────── 03 KEYWORD STRATEGY: intent → keywords → pages ───────────────────────── */

const INTENTS = ["Learn", "Compare", "Buy"];
const KEYWORDS: { t: string; intent: number; page: number }[] = [
  { t: "how to…", intent: 0, page: 0 },
  { t: "best … for", intent: 1, page: 1 },
  { t: "… near me", intent: 2, page: 2 },
  { t: "… vs …", intent: 1, page: 1 },
  { t: "pricing", intent: 2, page: 1 },
  { t: "reviews", intent: 0, page: 0 },
  { t: "unrelated term", intent: -1, page: -1 },
];
const PAGE_NAMES = ["Guide", "Service page", "Location page"];
const IY = [90, 225, 360], KY = (i: number) => 52 + i * 57, PY = [100, 225, 350];
const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;

function KeywordViz() {
  const r = useTimeline((q) => {
    const tl = gsap.timeline();
    gsap.set(q(".kw-e"), { strokeDashoffset: 1 });
    gsap.set(q(".kw-intent"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });
    gsap.set(q(".kw-chip"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });
    gsap.set(q(".kw-page"), { opacity: 0.35 });
    tl.to(q(".kw-intent"), { opacity: 1, scale: 1, duration: 0.7, stagger: 0.15, ease: "back.out(1.4)" }, 0.2)
      .to(q(".kw-chip"), { opacity: 1, scale: 1, duration: 0.55, stagger: 0.12, ease: "power3.out" }, 0.9)
      .to(q(".kw-e1"), { strokeDashoffset: 0, duration: 0.8, stagger: 0.07, ease: "power2.out" }, 1.6)
      .to(q(".kw-page"), { opacity: 1, duration: 0.5, stagger: 0.12 }, 3.0);
    KEYWORDS.forEach((k, i) => {
      if (k.page < 0) return;
      tl.to(q(`.kw-chip-${i} rect`), { stroke: RED, fill: "rgba(230,57,63,0.14)", duration: 0.35 }, 3.2 + i * 0.1)
        .to(q(`.kw-e2-${i}`), { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 3.2 + i * 0.1)
        .to(q(`.kw-page-${k.page} rect`), { stroke: RED, fill: "rgba(230,57,63,0.12)", duration: 0.4 }, 3.9 + i * 0.1);
    });
    tl.to(q(".kw-chip-6"), { opacity: 0.3, duration: 0.6 }, 4.4);
    return tl;
  });
  usePointerDepth(r);
  return (
    <Svg r={r} label="Search intents connect to relevant keywords, and relevant keywords connect to the website pages that should answer them. An unrelated term stays unconnected.">
      {KEYWORDS.map((k, i) => k.intent >= 0 && (
        <path key={`a${i}`} className="kw-e kw-e1" d={curve(170, IY[k.intent], 320, KY(i) + 18)} stroke="rgba(255,255,255,0.3)" pathLength={1} strokeDasharray="1" />
      ))}
      {KEYWORDS.map((k, i) => k.page >= 0 && (
        <path key={`b${i}`} className={`kw-e kw-e2-${i}`} d={curve(480, KY(i) + 18, 620, PY[k.page] + 25)} stroke={RED} strokeWidth="1.8" pathLength={1} strokeDasharray="1" />
      ))}
      {INTENTS.map((t, i) => (
        <g key={t} className="kw-intent">
          <rect x="50" y={IY[i] - 22} width="120" height="44" rx="22" fill="#101010" stroke="rgba(255,255,255,0.45)" />
          <text x="110" y={IY[i] + 6} textAnchor="middle" fill="white" fontSize="19" fontWeight="600">{t}</text>
        </g>
      ))}
      {KEYWORDS.map((k, i) => (
        <g key={k.t} className={`kw-chip kw-chip-${i}`}>
          <rect x="320" y={KY(i)} width="160" height="36" rx="4" fill="#101010" stroke="rgba(255,255,255,0.3)" strokeDasharray={k.page < 0 ? "4 4" : undefined} />
          <text x="400" y={KY(i) + 24} textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="17">{k.t}</text>
        </g>
      ))}
      {PAGE_NAMES.map((t, i) => (
        <g key={t} className={`kw-page kw-page-${i}`}>
          <rect x="620" y={PY[i]} width="140" height="50" rx="4" fill="#101010" stroke="rgba(255,255,255,0.35)" />
          <rect x="632" y={PY[i] + 11} width="44" height="4" fill="rgba(255,255,255,0.6)" />
          <text x="632" y={PY[i] + 36} fill="white" fontSize="16" fontWeight="600">{t}</text>
        </g>
      ))}
    </Svg>
  );
}

/* ───────────────────────── 04 ORGANIC GROWTH: discovery paths expand, a result climbs ───────────────────────── */

const BRANCHES = [
  "M90 400 C 150 330, 190 300, 260 260",
  "M90 400 C 130 300, 210 220, 300 170",
  "M260 260 C 300 250, 340 230, 390 180",
  "M300 170 C 340 140, 380 120, 440 96",
  "M300 170 C 330 190, 370 215, 430 232",
  "M260 260 C 290 300, 340 320, 410 316",
  "M390 180 C 420 160, 450 150, 500 140",
  "M430 232 C 460 230, 490 210, 520 196",
];
const ENDS: [number, number][] = [[260, 260], [300, 170], [390, 180], [440, 96], [430, 232], [410, 316], [500, 140], [520, 196]];
const ROW_Y = (i: number) => 64 + i * 72;

function GrowthViz() {
  const r = useTimeline((q) => {
    const tl = gsap.timeline();
    gsap.set(q(".gr-branch"), { strokeDashoffset: 1 });
    gsap.set(q(".gr-end"), { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(q(".gr-arc"), { strokeDashoffset: 1 });
    gsap.set(q(".gr-row"), { opacity: 0, x: 24 });
    gsap.set(q(".gr-up"), { opacity: 0, y: 14 });
    gsap.set(q(".gr-bar"), { scaleY: 0, transformOrigin: "50% 100%" });
    gsap.set(q(".gr-pt, .gr-lbl"), { opacity: 0 });
    tl.to(q(".gr-branch"), { strokeDashoffset: 0, duration: 1.1, stagger: 0.32, ease: "power2.out" }, 0.2)
      .to(q(".gr-end"), { scale: 1, duration: 0.5, stagger: 0.32, ease: "back.out(2)" }, 0.9)
      .to(q(".gr-arc"), { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }, 1.6)
      .to(q(".gr-bar"), { scaleY: 1, duration: 0.7, stagger: 0.14, ease: "power3.out" }, 2.0)
      .to(q(".gr-pt-0, .gr-lbl-0"), { opacity: 1, duration: 0.5 }, 3.2)
      .to(q(".gr-pt-1, .gr-lbl-1"), { opacity: 1, duration: 0.5 }, 3.9)
      .to(q(".gr-row"), { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }, 3.0)
      // the highlighted result rises from fourth place to first; the ones above it step down
      .to(q(".gr-row-hot"), { y: ROW_Y(0) - ROW_Y(3), duration: 1.3, ease: "power3.inOut" }, 4.4)
      .to(q(".gr-row-0, .gr-row-1, .gr-row-2"), { y: 72, duration: 1.3, ease: "power3.inOut" }, 4.4)
      .to(q(".gr-hot-box"), { stroke: RED, fill: "rgba(230,57,63,0.12)", duration: 0.5 }, 4.4)
      .to(q(".gr-up"), { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 5.1);
    return tl;
  });
  const rows = [0, 1, 2, 3, 4];
  return (
    <Svg r={r} label="Organic discovery paths branch outward and upward, and one search result climbs from lower in the list to the top.">
      {[0, 1, 2, 3].map((i) => <line key={i} x1="40" x2="520" y1={110 + i * 90} y2={110 + i * 90} stroke="rgba(255,255,255,0.05)" />)}
      {BRANCHES.map((d, i) => <path key={i} className="gr-branch" d={d} stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" pathLength={1} strokeDasharray="1" />)}
      {ENDS.map(([x, y], i) => <circle key={i} className="gr-end" cx={x} cy={y} r="6" fill="#050505" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" />)}
      <path className="gr-arc" d="M90 400 C 200 390, 330 330, 430 200 S 520 80, 540 70" stroke={RED} strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
      <circle cx="90" cy="400" r="7" fill={RED} />
      {/* organic traffic by month: bars rise in sequence, the last one highlighted */}
      <line x1="330" x2="512" y1="420" y2="420" stroke="rgba(255,255,255,0.25)" />
      {[14, 20, 27, 36, 47, 60, 74].map((h, i) => (<rect key={i} className="gr-bar" x={332 + i * 26} y={420 - h} width="16" height={h} fill={i === 6 ? RED : "rgba(255,255,255,0.28)"} />))}
      <text className="gr-lbl gr-lbl-0" x="330" y="440" fill="rgba(255,255,255,0.5)" fontSize="11" letterSpacing="3">ORGANIC TRAFFIC</text>
      <g className="gr-pt gr-pt-0"><circle cx="430" cy="200" r="11" stroke={RED} opacity="0.5" /><circle cx="430" cy="200" r="4.5" fill={RED} /></g>
      <text className="gr-lbl gr-lbl-0" x="414" y="222" textAnchor="end" fill="rgba(255,255,255,0.6)" fontSize="11" letterSpacing="2">IMPRESSIONS</text>
      <g className="gr-pt gr-pt-1"><circle cx="540" cy="70" r="11" stroke={RED} opacity="0.5" /><circle cx="540" cy="70" r="4.5" fill={RED} /></g>
      <text className="gr-lbl gr-lbl-1" x="452" y="64" fill="rgba(255,255,255,0.6)" fontSize="11" letterSpacing="2">CLICKS</text>
      <g className="gr-up">
        <path d="M600 36 l-9 12 h6 v14 h6 v-14 h6 z" fill={RED} transform="translate(-4 -8)" />
      </g>
      {/* result list: the hot result sits fourth, then climbs */}
      {rows.map((i) => {
        const hot = i === 3;
        const y = ROW_Y(i);
        return (
          <g key={i} className={`gr-row ${hot ? "gr-row-hot" : `gr-row-${i > 3 ? "x" : i}`}`}>
            <rect className={hot ? "gr-hot-box" : undefined} x="568" y={y} width="200" height="58" rx="4" fill="#101010" stroke="rgba(255,255,255,0.25)" />
            <circle cx="586" cy={y + 18} r="6" fill={hot ? RED : "rgba(255,255,255,0.4)"} />
            <rect x="600" y={y + 13} width={hot ? 120 : 96} height="6" fill="rgba(255,255,255,0.75)" />
            <rect x="584" y={y + 33} width="164" height="3" fill="rgba(255,255,255,0.28)" />
            <rect x="584" y={y + 42} width="126" height="3" fill="rgba(255,255,255,0.28)" />
          </g>
        );
      })}
    </Svg>
  );
}

export const VISUALS: Record<StageId, () => React.ReactElement> = {
  crawl: CrawlViz,
  index: IndexViz,
  keywords: KeywordViz,
  growth: GrowthViz,
};
