"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE } from "@/lib/animations";
import { GROWTH_NOTE, STAGES, type Stage } from "./stages";
import { VISUALS } from "./Visuals";
import { ProcessStepper } from "./ProcessStepper";

gsap.registerPlugin(ScrollTrigger);

/** The diagram is mounted only once its stage scrolls into view, so its animation starts when it can be seen. */
function InlineViz({ stage }: { stage: Stage }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const Viz = VISUALS[stage.id];
  return (
    <div ref={ref} className="relative mt-6 aspect-[16/10] overflow-hidden bg-deep ring-1 ring-white/10">
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute inset-0 p-3">{seen && <Viz />}</div>
    </div>
  );
}

/**
 * Mobile and tablet: all four stages in one vertical line. A red rule is drawn down the left edge by scroll
 * and each numbered node lights as it is reached. Nothing depends on hover.
 */
export function ProcessStack() {
  // scroll-stepped version unless the visitor prefers reduced motion (then the plain vertical list below)
  const [stepped, setStepped] = useState(false);
  useEffect(() => { setStepped(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  return stepped ? <ProcessStepper /> : <StaticStack />;
}

function StaticStack() {
  const root = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el?.querySelectorAll<HTMLElement>(".ps-node").forEach((n) => n.setAttribute("data-on", "true"));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.set(".ps-line", { scaleY: 0 });
      gsap.to(".ps-line", { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: 0.5 } });
      gsap.utils.toArray<HTMLElement>(".ps-node").forEach((n) => {
        ScrollTrigger.create({ trigger: n, start: "top 70%", onEnter: () => n.setAttribute("data-on", "true"), onLeaveBack: () => n.setAttribute("data-on", "false") });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="relative space-y-16" aria-label="The four SEO processes">
      <span aria-hidden className="absolute bottom-0 left-[1.35rem] top-6 w-px bg-white/15"><span className="ps-line absolute inset-0 origin-top bg-signal" /></span>
      {STAGES.map((st) => (
        <li key={st.id} className="relative pl-16">
          <span data-on="false" className="ps-node absolute left-0 top-0 grid size-[2.7rem] place-items-center rounded-full border border-white/25 bg-void font-display text-sm font-extrabold text-mute transition-[background-color,border-color,color] duration-500 data-[on=true]:border-signal data-[on=true]:bg-signal data-[on=true]:text-white">
            {st.n}
          </span>
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, ease: EASE }}>
            <p className="label text-signal">{st.verb}</p>
            <h3 className="display mt-2 text-[clamp(1.9rem,7vw,2.8rem)] leading-[0.95]">{st.name.toUpperCase()}</h3>
            <p className="mt-4 leading-relaxed text-mute">{st.body}</p>
            <ul className="mt-5 space-y-2.5">
              {st.points.map((p) => (
                <li key={p} className="flex gap-3 text-[0.95rem] leading-snug text-white/85">
                  <span aria-hidden className="mt-[0.5rem] h-px w-4 shrink-0 bg-signal" />{p}
                </li>
              ))}
            </ul>
            {st.id === "growth" && <p className="mt-5 text-sm leading-relaxed text-mute">{GROWTH_NOTE}</p>}
          </motion.div>
          <InlineViz stage={st} />
          {st.leadsTo && <p className="mt-4 text-sm leading-relaxed text-mute"><span className="label mr-2 text-white/70">Next</span>{st.leadsTo}</p>}
        </li>
      ))}
    </ol>
  );
}
