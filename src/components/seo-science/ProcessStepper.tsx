"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { GROWTH_NOTE, STAGES } from "./stages";
import { VISUALS } from "./Visuals";

gsap.registerPlugin(ScrollTrigger);

/**
 * Mobile and tablet: the process pins to the screen and every scroll step moves on one stage
 * (1 to 2, 2 to 3, ...). A numbered rail shows where you are and can be tapped.
 */
export function ProcessStepper() {
  const root = useRef<HTMLDivElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const cur = useRef(0);
  const dir = useRef(1);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const n = STAGES.length;
    const ctx = gsap.context(() => {
      pin.current = ScrollTrigger.create({
        trigger: el,
        start: "top 72px",
        end: () => "+=" + Math.round(window.innerHeight * 0.55 * n),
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
  };

  const s = STAGES[active];
  const Viz = VISUALS[s.id];

  return (
    <div ref={root} className="flex h-[calc(100svh-5rem)] min-h-[34rem] flex-col overflow-hidden">
      <div role="group" aria-label="SEO process stages" className="relative grid shrink-0 grid-cols-4">
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[1.1rem] h-px bg-white/15">
          <motion.span className="absolute inset-0 origin-left bg-signal" animate={{ scaleX: active / (STAGES.length - 1) }} transition={{ duration: 0.8, ease: EASE }} />
        </div>
        {STAGES.map((st, i) => (
          <button key={st.id} type="button" onClick={() => go(i)} aria-label={`${st.n} ${st.name}`} aria-current={i === active} className="relative flex flex-col items-center outline-none">
            <span className={cn("relative z-10 grid size-9 place-items-center rounded-full border font-display text-xs font-extrabold transition-colors duration-500",
              i === active ? "border-signal bg-signal text-white" : i < active ? "border-signal bg-void text-signal" : "border-white/25 bg-void text-mute")}>{st.n}</span>
            <span className={cn("label mt-2 text-[0.6rem] transition-colors duration-500", i === active ? "text-white" : "text-white/45")}>{st.verb}</span>
          </button>
        ))}
      </div>

      <div aria-hidden className="relative mt-5 min-h-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 24 * dir.current }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }}
            exit={{ opacity: 0, y: -16 * dir.current, transition: { duration: 0.2 } }}
            className="flex h-full flex-col"
          >
            <p className="label flex items-center gap-3 text-mute"><span className="tnum text-signal">{s.n}</span><span className="h-px w-8 bg-signal" />{s.verb}</p>
            <h3 className="display mt-2 text-[clamp(1.9rem,7vw,2.8rem)] leading-[0.95]">{s.name.toUpperCase()}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{s.body}</p>
            <div className="relative mt-4 min-h-0 w-full flex-1 overflow-hidden bg-deep ring-1 ring-white/10 sm:mx-auto sm:max-w-xl">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div className="absolute inset-0 p-2"><Viz /></div>
            </div>
            <ul className="mt-4 space-y-1.5 [@media(max-height:760px)]:hidden">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-[0.85rem] leading-snug text-white/85"><span className="mt-[0.5rem] h-px w-4 shrink-0 bg-signal" />{p}</li>
              ))}
            </ul>
            {s.id === "growth" && <p className="mt-3 text-xs leading-relaxed text-mute">{GROWTH_NOTE}</p>}
          </motion.div>
        </AnimatePresence>
      </div>

      <ol className="sr-only">
        {STAGES.map((st) => (
          <li key={st.id}><h4>{st.n} {st.name}: {st.verb}</h4><p>{st.body}</p><ul>{st.points.map((p) => <li key={p}>{p}</li>)}</ul>{st.id === "growth" && <p>{GROWTH_NOTE}</p>}</li>
        ))}
      </ol>
    </div>
  );
}
