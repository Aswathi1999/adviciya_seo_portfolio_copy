"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: "01", title: "Select a project", body: "Choose an SEO project from Adviciya's portfolio." },
  { n: "02", title: "Choose a search platform", body: "Explore the search platforms available for that project." },
  { n: "03", title: "Discover the results", body: "View actual search-result screenshots with animated transitions." },
];

/** The three-step journey. The connecting lines are drawn by scroll; each numbered node lights as the line reaches it. */
export function Journey() {
  const root = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".jr-step");
      const lit = (i: number, on: boolean) => items[i]?.setAttribute("data-on", String(on));
      if (reduced) {
        gsap.set(".jr-line-h", { scaleX: 1 });
        gsap.set(".jr-line-v", { scaleY: 1 });
        items.forEach((_, i) => lit(i, true));
        return;
      }
      gsap.set(".jr-line-h", { scaleX: 0 });
      gsap.set(".jr-line-v", { scaleY: 0 });
      items.forEach((it, i) => {
        ScrollTrigger.create({ trigger: it, start: "top 78%", onEnter: () => lit(i, true), onLeaveBack: () => lit(i, false) });
      });
      // lines are scrubbed: they grow as the visitor scrolls the journey into view
      gsap.to(".jr-line-h", { scaleX: 1, ease: "none", stagger: 0.5, scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 55%", scrub: 0.6 } });
      gsap.to(".jr-line-v", { scaleY: 1, ease: "none", stagger: 0.5, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 60%", scrub: 0.6 } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="grid gap-12 md:grid-cols-3 md:gap-8" aria-label="How to explore a project">
      {STEPS.map((s, i) => (
        <li key={s.n} data-on="false" className="jr-step group relative grid grid-cols-[3.25rem_1fr] gap-x-5 md:block">
          {/* node */}
          <div className="relative flex md:items-center md:justify-center">
            <span className="relative z-10 grid size-[3.25rem] place-items-center rounded-full border border-white/20 bg-void font-display text-lg font-extrabold text-mute transition-[background-color,border-color,color,box-shadow] duration-500 group-data-[on=true]:border-signal group-data-[on=true]:bg-signal group-data-[on=true]:text-white group-data-[on=true]:shadow-[0_14px_28px_-10px_rgba(230,57,63,0.8)]">
              {s.n}
            </span>
            {/* horizontal connector to the next node (desktop) */}
            {i < STEPS.length - 1 && (
              <span aria-hidden className="absolute left-[calc(50%+1.625rem)] right-[calc(-50%-0.375rem)] top-1/2 hidden h-px bg-white/15 md:block">
                <span className="jr-line-h absolute inset-0 origin-left bg-signal" />
              </span>
            )}
            {/* vertical connector to the next node (mobile) */}
            {i < STEPS.length - 1 && (
              <span aria-hidden className="absolute left-[1.625rem] top-[3.25rem] -bottom-12 w-px -translate-x-1/2 bg-white/15 md:hidden">
                <span className="jr-line-v absolute inset-0 origin-top bg-signal" />
              </span>
            )}
          </div>
          <div className="md:mt-6 md:text-center">
            <h3 className="display text-[1.5rem] transition-colors duration-500 group-data-[on=false]:text-white/60">{s.title}</h3>
            <p className="mt-2 max-w-[30ch] text-mute md:mx-auto">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
