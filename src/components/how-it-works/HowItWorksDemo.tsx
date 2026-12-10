"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MousePointer2, Pause, Play, Search } from "lucide-react";
import { DEMO, type DemoPlatform, type Phase } from "./demoContent";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

const HOLD_MS = 1000; // how long a finished result stays before the cursor moves on
const IDLE_MS = 7000; // after a visitor interacts, auto-cycling waits this long

/* ------------------------------------------------------------------ */
/* one platform's sequence: type -> search -> rows */
/* ------------------------------------------------------------------ */
function Panel({ p, reduced, onPhase, onDone }: { p: DemoPlatform; reduced: boolean; onPhase: (ph: Phase) => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const typed = el.querySelector(".hw-typed")!;
    const proxy = { n: 0 };
    const show = () => void (typed.textContent = p.keyword.slice(0, Math.round(proxy.n)));
    const ctx = gsap.context(() => {
      if (reduced) {
        proxy.n = p.keyword.length;
        show();
        onPhase("results");
        onDone();
        return;
      }
      show();
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      const typeDur = p.keyword.length * 0.03 + 0.15;
      const t1 = 0.35 + typeDur;

      tl.call(() => onPhase("search"), [], 0);
      tl.from(".hw-bar", { opacity: 0, y: 16, duration: 0.7 }, 0.05);
      tl.to(proxy, { n: p.keyword.length, duration: typeDur, ease: "none", onUpdate: show }, 0.35);
      // search icon animates, then a scan line sweeps the bar while the engine "searches"
      tl.fromTo(".hw-icon", { scale: 1, rotate: 0 }, { scale: 1.4, rotate: -16, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.inOut", immediateRender: false }, t1);
      tl.fromTo(".hw-scanbar", { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.75, ease: "power2.inOut", immediateRender: false }, t1 + 0.1);
      tl.to(".hw-scanbar", { opacity: 0, duration: 0.3 }, t1 + 0.9);
      // results resolve
      tl.call(() => onPhase("results"), [], t1 + 0.5);
      tl.from(q(".hw-row"), { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, t1 + 0.5);
      tl.fromTo(".hw-hot", { backgroundColor: "rgba(230,57,63,0)", borderColor: "rgba(230,57,63,0)" }, { backgroundColor: "rgba(230,57,63,0.1)", borderColor: "rgba(230,57,63,0.5)", duration: 0.5, ease: "power2.out", immediateRender: false }, t1 + 1.0);
      tl.call(onDone, [], t1 + 1.3);
    }, el);
    return () => ctx.revert();
  }, [p, reduced, onPhase, onDone]);

  return (
    <div ref={root} className="px-4 pb-5 pt-4 sm:px-6">
      <PanelMarkup p={p} />
    </div>
  );
}

/** the platform page's markup, shared by the live panel and by the invisible sizers that hold the panel at its tallest height */
function PanelMarkup({ p }: { p: DemoPlatform }) {
  return (
    <>
      {/* search bar */}
      <div className="hw-bar relative overflow-hidden rounded-full border border-white/15 bg-void px-4 py-2.5 sm:px-5 sm:py-3">
        <div className="flex items-center gap-3">
          <span className="hw-icon grid shrink-0 place-items-center text-signal">
            <Search className="size-[18px]" strokeWidth={2.4} />
          </span>
          <p className="min-h-[1.5em] min-w-0 flex-1 truncate text-[1.05rem] text-white sm:text-[1.05rem]">
            <span className="sr-only">Searching for {p.keyword}</span>
            <span aria-hidden>
              <span className="hw-typed" />
              <span className="caret ml-px inline-block h-[1.05em] w-[2px] translate-y-[0.18em] bg-signal" />
            </span>
          </p>
          <span className="hidden rounded-full bg-signal px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white sm:block">Search</span>
        </div>
        <span aria-hidden className="hw-scanbar absolute inset-x-0 bottom-0 h-[2px] origin-left bg-signal opacity-0" />
      </div>

      <div className="mt-4">
        <ul className="space-y-2">
          {p.rows.map((r) => (
            <li key={r.site} className={cn("hw-row rounded-xl border border-transparent px-4 py-2.5 sm:py-3 max-sm:[&:nth-child(3)]:hidden", r.hot && "hw-hot")}>
              <p className="flex items-center gap-2 text-[0.8rem] text-mute sm:text-[0.68rem]">
                {r.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.logo} alt="" draggable={false} className="block size-4 rounded-full object-cover sm:size-3.5" />
                ) : (
                  <i className="block size-4 rounded-full bg-white/25 sm:size-3.5" />
                )}
                <span className="truncate">{r.site}</span>
                <span className="hidden text-white/30 sm:inline">&rsaquo; {r.crumb}</span>
              </p>
              <p className="mt-1.5 text-[1.08rem] font-semibold leading-snug text-white sm:mt-1 sm:text-[0.92rem]">{r.title}</p>
              {r.snip ? (
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-mute sm:mt-1 sm:text-[0.72rem]">{r.snip}</p>
              ) : (
                <span className="mt-2 block h-1.5 w-10/12 rounded-full bg-white/10" />
              )}
            </li>
          ))}
        </ul>

      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* the browser: chrome, platform tabs, fake cursor, auto-cycle         */
/* ------------------------------------------------------------------ */
export function HowItWorksDemo({ onPhase }: { onPhase: (p: Phase) => void }) {
  const reducedFm = useReducedMotion();
  const reduced = !!reducedFm;
  const wrap = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cursor = useRef<HTMLSpanElement>(null);
  const ripple = useRef<HTMLElement>(null);
  const cursorTl = useRef<gsap.core.Timeline | null>(null);

  const inView = useInView(wrap, { margin: "-15% 0px -15% 0px" });
  const [idx, setIdx] = useState(0);
  const [run, setRun] = useState(0);
  const [settled, setSettled] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [idle, setIdle] = useState(true);
  const switched = useRef(false);
  const idxRef = useRef(0);
  idxRef.current = idx;
  const idleTimer = useRef<number>(0);

  const emit = useCallback((p: Phase) => onPhase(switched.current ? "platforms" : p), [onPhase]);
  const done = useCallback(() => setSettled(true), []);

  const go = useCallback((k: number) => {
    switched.current = true;
    setSettled(false);
    setIdx(k);
    setRun((r) => r + 1);
    onPhase("platforms");
  }, [onPhase]);

  /* a visitor touching the controls pauses auto-cycling until they have been idle a while */
  const interact = useCallback(() => {
    cursorTl.current?.kill();
    if (cursor.current) gsap.set(cursor.current, { opacity: 0 });
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), IDLE_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(idleTimer.current), []);

  /* auto-cycle: the cursor glides to the next tab, clicks it, the platform switches */
  const advance = useCallback(() => {
    const next = (idxRef.current + 1) % DEMO.length;
    const btn = tabs.current[next];
    const cur = cursor.current;
    if (reduced || !btn || !cur) return go(next);
    const tx = btn.offsetLeft + btn.offsetWidth * 0.55;
    const ty = btn.offsetTop + btn.offsetHeight * 0.55;
    const tl = gsap.timeline();
    cursorTl.current = tl;
    tl.set(cur, { x: tx + 130, y: ty + 16, opacity: 0 })
      .to(cur, { opacity: 1, duration: 0.18 })
      .to(cur, { x: tx, y: ty, duration: 0.4, ease: "power3.inOut" })
      .to(cur, { scale: 0.85, duration: 0.1 })
      .call(() => go(next))
      .fromTo(ripple.current, { scale: 0.4, opacity: 0.9 }, { scale: 2.4, opacity: 0, duration: 0.6, ease: "power2.out" }, "<")
      .to(cur, { scale: 1, duration: 0.15 }, "<")
      .to(cur, { opacity: 0, duration: 0.3 }, "+=0.1");
  }, [go, reduced]);

  useEffect(() => {
    if (!settled || !autoplay || !idle || !inView || reduced) return;
    const t = window.setTimeout(advance, HOLD_MS);
    return () => window.clearTimeout(t);
  }, [settled, autoplay, idle, inView, reduced, advance]);

  /* scroll-triggered entrance and scroll-linked depth */
  useLayoutEffect(() => {
    const el = tilt.current;
    const root = wrap.current;
    if (!el || !root) return;
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from(el, { opacity: 0, y: 48, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 80%", once: true } });
      gsap.from(".hw-glow", { opacity: 0, scale: 0.7, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: root, start: "top 80%", once: true } });
      gsap.to(".hw-plate", { y: -50, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  const p = DEMO[idx];

  return (
    <div ref={wrap} className="relative">
      {/* a soft, neutral lift under the interface: this section is a flat, upright tool, unlike the hero's lit 3D scene */}
      <div aria-hidden className="hw-plate pointer-events-none absolute -inset-x-[6%] -bottom-[10%] -top-[4%]">
        <div className="hw-glow absolute inset-x-0 bottom-0 h-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.05),transparent)]" />
      </div>

      <div ref={tilt} className="relative">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-deep shadow-[0_40px_80px_-24px_rgba(0,0,0,0.95),0_28px_60px_-20px_rgba(230,57,63,0.3)]">
          {/* chrome */}
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
            <span className="flex gap-1.5">
              {[0, 1, 2].map((d) => (
                <i key={d} className="block size-2.5 rounded-full bg-white/20" />
              ))}
            </span>
            <span className="mx-auto min-w-0 max-w-[16rem] flex-1 truncate rounded-full bg-white/[0.06] px-3 py-1 text-center text-[0.75rem] text-mute sm:text-[0.65rem]">{p.host}</span>
            <button
              type="button"
              onClick={() => setAutoplay((a) => !a)}
              aria-pressed={autoplay}
              aria-label={autoplay ? "Pause automatic demo" : "Play automatic demo"}
              className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-signal hover:text-white"
            >
              {autoplay ? <Pause className="size-3" /> : <Play className="size-3" />}
            </button>
          </div>

          {/* platform tabs */}
          <div className="relative border-b border-white/10 px-2 sm:px-4" onPointerEnter={interact} onFocusCapture={interact}>
            <div ref={bar} role="tablist" aria-label="Search platforms" className="relative flex gap-1 overflow-x-auto">
              {DEMO.map((d, k) => {
                const on = k === idx;
                return (
                  <button
                    key={d.id}
                    ref={(el) => {
                      tabs.current[k] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      interact();
                      if (k !== idx) go(k);
                    }}
                    className={cn("relative min-h-11 shrink-0 px-5 text-[0.82rem] font-semibold uppercase tracking-[0.1em] transition-colors sm:text-[0.75rem] duration-300", on ? "text-white" : "text-mute hover:text-white")}
                  >
                    {d.label}
                    {on && <motion.span layoutId="hw-tab" aria-hidden className="absolute inset-x-3 bottom-0 h-[2px] bg-signal" transition={{ duration: reduced ? 0 : 0.55, ease: EASE }} />}
                  </button>
                );
              })}
              {/* the demo's own cursor: glides to a tab and clicks it */}
              <span ref={cursor} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 opacity-0">
                <i ref={ripple} className="absolute -left-2 -top-2 block size-5 rounded-full border border-signal opacity-0" />
                <MousePointer2 className="size-5 fill-white text-void drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]" />
              </span>
            </div>
          </div>

          {/* the platform's page */}
          <div className="relative md:min-h-[22.5rem]" role="tabpanel">
            {/* every platform laid out invisibly in the same cell: the panel keeps the tallest height, so nothing below it jumps on a tab change */}
            <div aria-hidden className="pointer-events-none invisible grid">
              {DEMO.map((d) => (
                <div key={d.id} className="col-start-1 row-start-1 px-4 pb-5 pt-4 sm:px-6"><PanelMarkup p={d} /></div>
              ))}
            </div>
            <AnimatePresence mode="wait" initial>
              <motion.div
                key={`${p.id}-${run}`}
                className="absolute inset-x-0 top-0"
                initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <Panel p={p} reduced={reduced} onPhase={emit} onDone={done} />
              </motion.div>
            </AnimatePresence>
            {/* a red edge leads each platform switch */}
            {run > 0 && !reduced && (
              <motion.span
                key={`edge-${run}`}
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-signal"
                initial={{ left: "0%", opacity: 1 }}
                animate={{ left: "100%", opacity: [1, 1, 0] }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              />
            )}
          </div>
        </div>
        <p className="mt-3 text-center text-[0.72rem] uppercase tracking-[0.14em] text-white/45 sm:text-[0.65rem] sm:text-white/35">Illustrative demonstration, not a client result</p>
      </div>
    </div>
  );
}
