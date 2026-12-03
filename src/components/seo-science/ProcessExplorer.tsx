"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { GROWTH_NOTE, STAGES } from "./stages";
import { VISUALS } from "./Visuals";

gsap.registerPlugin(ScrollTrigger);

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Where the red wash sits in the frame for each stage: the environment shifts as the process moves on. */
const GLOW = ["14% 40%", "38% 50%", "62% 50%", "86% 38%"];

/**
 * Desktop experience: a stage rail of four connected nodes, one large diagram, and the explanation
 * for the stage in focus. It pins while scrolling and moves one stage per scroll step; the rail and button jump to a stage.
 */
export function ProcessExplorer() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const dir = useRef(1);
  const pin = useRef<ScrollTrigger | null>(null);
  const cur = useRef(0);

  const [motionOk, setMotionOk] = useState(false);
  useEffect(() => { setReady(true); setMotionOk(!reduced()); }, []);

  // scroll drives the stages: the explorer pins in place and each stretch of scrolling moves on one stage (1 to 2, 2 to 3, ...)
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const n = STAGES.length;
    const ctx = gsap.context(() => {
      pin.current = ScrollTrigger.create({
        trigger: el,
        start: "top 96px",
        end: () => "+=" + Math.round(window.innerHeight * 0.65 * n),
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const i = Math.min(n - 1, Math.floor(self.progress * n));
          if (i !== cur.current) { dir.current = i > cur.current ? 1 : -1; cur.current = i; setActive(i); }
        },
      });
    }, el);
    return () => { pin.current = null; ctx.revert(); };
  }, []);

  const go = (i: number) => {
    dir.current = i >= active ? 1 : -1;
    const st = pin.current;
    if (st) window.scrollTo({ top: st.start + (st.end - st.start) * ((i + 0.5) / STAGES.length), behavior: "smooth" });
    else { cur.current = i; setActive(i); }
  };

  // entrance: the frame opens from a centre line, with a scan across it; the grid drifts with scroll and pointer
  useLayoutEffect(() => {
    const el = frame.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { clipPath: "inset(50% 0 50% 0)" });
      gsap.set(".sc-scan", { yPercent: -100, opacity: 1 });
      gsap.timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: el, start: "top 80%", once: true } })
        .to(el, { clipPath: "inset(0% 0 0% 0)", duration: 1.5 }, 0)
        .to(".sc-scan", { yPercent: 1100, duration: 1.8, ease: "power2.inOut" }, 0.5)
        .to(".sc-scan", { opacity: 0, duration: 0.3 }, 2.1);
      gsap.fromTo(".sc-grid", { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const qx = gsap.quickTo(".sc-grid", "x", { duration: 1.2, ease: "power3.out" });
        const qd = gsap.quickTo(".sc-depth", "x", { duration: 1.2, ease: "power3.out" });
        const qdy = gsap.quickTo(".sc-depth", "y", { duration: 1.2, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
          qx(-nx * 28); qd(nx * 10); qdy(ny * 8);
        };
        const leave = () => { qx(0); qd(0); qdy(0); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
      }
    }, el);
    return () => ctx.revert();
  }, []);

  const s = STAGES[active];
  const Viz = VISUALS[s.id];
  const next = STAGES[active + 1];

  return (
    <div ref={root}>
      {/* stage rail: four nodes on one line. The red line fills up to the stage in focus and a data pulse travels to the next. */}
      <div role="tablist" aria-label="SEO process stages" className="relative grid grid-cols-4 gap-4">
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[1.4rem] h-px bg-white/15">
          <motion.span className="absolute inset-y-0 left-0 w-full origin-left bg-signal" animate={{ scaleX: active / (STAGES.length - 1) }} transition={{ duration: 1.1, ease: EASE }} />
          {active < STAGES.length - 1 && motionOk && (
            <motion.span
              key={active}
              className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
              initial={{ left: `${(active / (STAGES.length - 1)) * 100}%`, opacity: 0 }}
              animate={{ left: [`${(active / (STAGES.length - 1)) * 100}%`, `${((active + 1) / (STAGES.length - 1)) * 100}%`], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.2 }}
            />
          )}
        </div>
        {STAGES.map((st, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={st.id}
              id={`stage-tab-${st.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="stage-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") { e.preventDefault(); go((i + 1) % STAGES.length); (document.getElementById(`stage-tab-${STAGES[(i + 1) % STAGES.length].id}`))?.focus(); }
                if (e.key === "ArrowLeft") { e.preventDefault(); const p = (i + STAGES.length - 1) % STAGES.length; go(p); document.getElementById(`stage-tab-${STAGES[p].id}`)?.focus(); }
              }}
              className="group relative flex flex-col items-center text-center outline-none"
            >
              <span className={cn("relative z-10 grid size-[2.9rem] place-items-center rounded-full border font-display text-sm font-extrabold transition-[background-color,border-color,color,box-shadow] duration-500 group-focus-visible:ring-2 group-focus-visible:ring-white",
                on ? "border-signal bg-signal text-white shadow-[0_14px_30px_-10px_rgba(230,57,63,0.85)]" : done ? "border-signal bg-void text-signal" : "border-white/25 bg-void text-mute group-hover:border-white/60")}>
                {st.n}
              </span>
              <span className={cn("label mt-4 transition-colors duration-500", on ? "text-white" : "text-white/55 group-hover:text-white")}>{st.name}</span>
              <span className={cn("mt-1 text-sm transition-colors duration-500", on ? "text-signal" : "text-mute")}>{st.verb}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-12 gap-x-12 gap-y-10">
        {/* explanation */}
        <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${s.id}`} className="col-span-4 flex flex-col">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: 30 * dir.current }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE, delay: 0.15 } }}
              exit={{ opacity: 0, x: -30 * dir.current, transition: { duration: 0.3 } }}
              aria-live="polite"
            >
              <p className="label flex items-center gap-3 text-mute">
                <span className="tnum text-signal">{s.n}</span>
                <span aria-hidden className="h-px w-8 bg-signal" />
                <span>{s.verb}</span>
              </p>
              <h3 className="display mt-5 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[0.95]">{s.name.toUpperCase()}</h3>
              <p className="mt-6 text-[1.02rem] leading-relaxed text-mute">{s.body}</p>
              <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.95rem] leading-snug text-white/85">
                    <span aria-hidden className="mt-[0.45rem] h-px w-4 shrink-0 bg-signal" />
                    {p}
                  </li>
                ))}
              </ul>
              {s.leadsTo && <p className="mt-7 text-sm leading-relaxed text-mute"><span className="label mr-2 text-white/70">Next</span>{s.leadsTo}</p>}
              {s.id === "growth" && <p className="mt-7 text-sm leading-relaxed text-mute">{GROWTH_NOTE}</p>}
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => go(next ? active + 1 : 0)}
            className="group mt-9 inline-flex min-h-12 w-fit items-center gap-4 border border-white/20 px-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 hover:border-signal hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            {next ? `Next: ${next.name}` : "Start again"}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
          </button>
        </div>

        {/* the diagram */}
        <div className="col-span-8">
          <div ref={frame} className="relative aspect-[16/10] overflow-hidden bg-deep shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
            <div aria-hidden className="sc-grid absolute -inset-x-10 -inset-y-6 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px]" />
            <motion.div
              aria-hidden
              className="absolute inset-0"
              animate={{ background: `radial-gradient(48% 55% at ${GLOW[active]}, rgba(230,57,63,0.2), transparent 70%)` }}
              transition={{ duration: 1.4, ease: EASE }}
            />
            <span aria-hidden className="sc-scan absolute inset-x-0 top-0 h-px bg-signal shadow-[0_0_18px_2px_rgba(230,57,63,0.7)]" />
            {/* frame furniture: stage label, and where this stage hands over to */}
            <p className="label absolute left-5 top-4 z-10 flex items-center gap-3 text-[0.7rem] text-white/70">
              <span className="tnum text-signal">{s.n}</span>{s.name}
            </p>
            {next && (
              <p className="label absolute bottom-4 right-5 z-10 flex items-center gap-2 text-[0.7rem] text-mute">
                Feeds into <span className="text-white/80">{next.name}</span><ArrowRight aria-hidden className="size-3 text-signal" />
              </p>
            )}
            <div className="sc-depth absolute inset-0 px-8 pb-10 pt-12">
              <AnimatePresence mode="wait" initial={false}>
                {ready && (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.35 } }}
                    className="h-full w-full"
                  >
                    <Viz />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* the full content stays in the document for assistive technology, whichever stage is in focus */}
      <ol className="sr-only">
        {STAGES.map((st) => (
          <li key={st.id}><h4>{st.n} {st.name}: {st.verb}</h4><p>{st.body}</p><ul>{st.points.map((p) => <li key={p}>{p}</li>)}</ul></li>
        ))}
      </ol>
    </div>
  );
}
