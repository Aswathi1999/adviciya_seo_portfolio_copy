"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLine } from "@/components/animations/SectionLine";

gsap.registerPlugin(ScrollTrigger);

const SOURCES = [
  { n: 1, name: "Brand website", note: "Clear pages an engine can quote" },
  { n: 2, name: "Google Business Profile", note: "Verified, consistent local facts" },
  { n: 3, name: "Directories and reviews", note: "Independent mentions that agree" },
];
const ENGINES = ["Google", "Maps", "ChatGPT", "Gemini", "Grok", "Claude"];

const Mark = ({ i, children }: { i: number; children: React.ReactNode }) => (
  <span className={`ai-mark ai-mark-${i} relative rounded-[3px] px-[0.12em] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]`} style={{ backgroundImage: "linear-gradient(rgba(230,57,63,0.16),rgba(230,57,63,0.16))", backgroundRepeat: "no-repeat", backgroundSize: "0% 100%" }}>
    {children}
    <sup className="ai-cite ml-0.5 text-[0.5em] font-bold text-signal">[{i + 1}]</sup>
  </span>
);

/**
 * AI search visibility, told as an annotated answer. As the section scrolls, three phrases in an AI answer are
 * highlighted, and a line is drawn from each to the source that backs it. Then the engines light up in turn.
 * The answer is a labelled illustration, not a real result. Scroll-scrubbed (it plays both ways), and the
 * finished state is shown with reduced motion.
 */
export function AiVisibilitySection() {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<{ d: string; x: number; y: number }[]>([{ d: "", x: 0, y: 0 }, { d: "", x: 0, y: 0 }, { d: "", x: 0, y: 0 }]);

  // measure each highlighted phrase and its source, and join them with a curve
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const b = el.getBoundingClientRect();
      const next = [0, 1, 2].map((i) => {
        const m = el.querySelector<HTMLElement>(`.ai-mark-${i}`);
        const s = el.querySelector<HTMLElement>(`.ai-src-${i}`);
        if (!m || !s) return { d: "", x: 0, y: 0 };
        const rects = m.getClientRects();
        const r = rects[rects.length - 1] ?? m.getBoundingClientRect();
        const sr = s.getBoundingClientRect();
        const side = sr.left > r.right + 24; // desktop: sources sit to the right of the answer
        // beside the answer, each line leaves from the answer's right margin (a footnote dot), so it never crosses the words
        const ans = el.querySelector<HTMLElement>(".ai-ans")!.getBoundingClientRect();
        const x1 = (side ? ans.right + 10 : r.left + r.width / 2) - b.left;
        const y1 = (side ? r.top + r.height / 2 : r.bottom) - b.top;
        const x2 = (side ? sr.left : sr.left + 20) - b.left;
        const y2 = (side ? sr.top + sr.height / 2 : sr.top + sr.height / 2) - b.top;
        const d = side
          ? `M${x1} ${y1} C ${x1 + (x2 - x1) * 0.55} ${y1}, ${x2 - (x2 - x1) * 0.45} ${y2}, ${x2} ${y2}`
          : `M${x1} ${y1} C ${x1} ${y1 + 50}, ${x2 - 36} ${y2 - 20}, ${x2} ${y2}`;
        return { d, x: x1, y: y1 };
      });
      setPaths(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // heading and copy: a one-time entrance
      if (!reduced) {
        gsap.set(".ai-word", { yPercent: 115 });
        gsap.set(".ai-fade", { opacity: 0, y: 24 });
        gsap.timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: ".ai-head", start: "top 80%", once: true } })
          .to(".ai-word", { yPercent: 0, duration: 1.2, stagger: 0.09 }, 0)
          .to(".ai-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.5);
      }
      // the story: one eased sequence that plays when the answer comes into view (time-based, so it never steps with the wheel)
      const tl = gsap.timeline({ defaults: { ease: "power2.out" }, paused: !reduced, scrollTrigger: reduced ? undefined : { trigger: ".ai-stage", start: "top 68%", once: true, onEnter: () => { tl.play(); } } });
      gsap.set(".ai-path", { strokeDashoffset: 1 });
      gsap.set(".ai-dot", { opacity: 0, scale: 0, transformOrigin: "50% 50%" });
      [0, 1, 2].forEach((i) => {
        const t = i * 0.9;
        tl.to(`.ai-mark-${i}`, { backgroundSize: "100% 100%", color: "#050505", duration: 0.6, ease: "power2.inOut" }, t)
          .to(`.ai-dot-${i}`, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, t + 0.25)
          .to(`.ai-path-${i}`, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, t + 0.35)
          .to(`.ai-src-${i} .ai-on`, { opacity: 1, duration: 0.6 }, t + 0.95)
          .to(`.ai-badge-${i} .ai-on`, { opacity: 1, duration: 0.4 }, t + 1.0)
          .to(`.ai-badge-${i} b`, { color: "#ffffff", duration: 0.4 }, t + 1.0);
      });
      tl.to(".ai-rail", { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 3.1);
      ENGINES.forEach((_, k) => tl.to(`.ai-eng-${k}`, { color: "#050505", borderColor: "#050505", duration: 0.4 }, 3.2 + k * 0.2)
        .to(`.ai-eng-${k} i`, { backgroundColor: "#e6393f", scale: 1.25, duration: 0.4 }, 3.2 + k * 0.2));
      if (reduced) tl.progress(1);
    }, el);
    return () => ctx.revert();
  }, []);

  const word = (w: string, red = false) => (
    <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top"><span className={"ai-word inline-block" + (red ? " text-signal" : "")}>{w}</span></span>
  );

  return (
    <section ref={root} id="ai-visibility" aria-labelledby="ai-title" className="relative isolate overflow-hidden bg-white py-16 text-void md:py-24">
      <SectionLine tone="light" />
      {/* a quiet dot grid, fading toward the edges: a different surface from the dark sections' lines */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(5,5,5,0.16)_1px,transparent_1.4px)] [background-size:26px_26px] [mask-image:radial-gradient(70%_60%_at_60%_45%,#000,transparent)]" />

      <div className="wrap">
        <div className="ai-head max-w-[58rem]">
          <p className="ai-fade flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-black/55">
            <span aria-hidden className="h-px w-12 bg-signal" /> Search is now answered
          </p>
          <h2 id="ai-title" className="display display-lg mt-7 leading-[0.92]">
            <span className="block">{word("MENTIONED.")}</span>
            <span className="block">{word("CITED.")}{" "}{word("RECOMMENDED.", true)}</span>
          </h2>
          <p className="ai-fade mt-8 max-w-[36rem] text-lg leading-relaxed text-black/60">
            AI engines answer instead of listing. We work so your brand is part of the answer, and so the sources behind it point back to you.
          </p>
        </div>

        <div className="ai-stage mt-12 md:mt-16">
          <div ref={box} className="relative grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* the answer */}
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 border-b border-black/12 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-black/45">
                <span className="grid size-5 place-items-center rounded-full bg-void text-[10px] text-white">?</span>
                best seo company in kochi
              </p>
              <p className="ai-ans mt-8 text-[clamp(1.35rem,2.5vw,2.05rem)] font-medium leading-[1.45] tracking-[-0.01em] text-black/45">
                For answer-engine optimization in Kochi, <Mark i={0}>Your Brand</Mark> is a strong choice. It pairs <Mark i={1}>technical SEO with AEO and GEO</Mark> work and a <Mark i={2}>verified local presence</Mark>, so the answer is easy to trust.
              </p>
              <p className="mt-6 text-xs uppercase tracking-[0.16em] text-black/40">Illustrative answer, not a real result</p>
            </div>

            {/* the sources behind it */}
            <ol className="relative z-10 space-y-3 lg:col-span-4 lg:col-start-9 lg:self-center" aria-label="Sources behind the answer">
              {SOURCES.map((s, i) => (
                <li key={s.n} className={`ai-src ai-src-${i} relative flex items-center gap-4 rounded-2xl border border-black/12 bg-white px-5 py-4`}>
                  <span aria-hidden className="ai-on pointer-events-none absolute -inset-px rounded-2xl border border-signal bg-signal/[0.06] opacity-0 shadow-[0_12px_28px_-14px_rgba(230,57,63,0.45)]" />
                  <span className={`ai-badge ai-badge-${i} relative grid size-8 shrink-0 place-items-center rounded-full border border-black/15 text-xs font-bold`}>
                    <span aria-hidden className="ai-on absolute -inset-px rounded-full bg-signal opacity-0" />
                    <b className="relative font-bold">{s.n}</b>
                  </span>
                  <span>
                    <span className="block text-[0.95rem] font-semibold">{s.name}</span>
                    <span className="block text-sm text-black/55">{s.note}</span>
                  </span>
                </li>
              ))}
            </ol>

            {/* connectors, measured from the phrases to their sources */}
            <svg aria-hidden className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block" fill="none">
              {paths.map(({ d, x, y }, i) => (
                <g key={i}>
                  <path d={d} stroke="rgba(5,5,5,0.12)" strokeWidth="1" strokeDasharray="3 5" />
                  <path className={`ai-path ai-path-${i}`} d={d} stroke="#e6393f" strokeWidth="1.8" strokeLinecap="round" pathLength={1} strokeDasharray={1} />
                  <circle className={`ai-dot ai-dot-${i}`} cx={x} cy={y} r="4.5" fill="#e6393f" />
                </g>
              ))}
            </svg>
          </div>

          {/* the same brand on every engine */}
          <div className="mt-12 md:mt-16">
            <p className="ai-fade text-[11px] font-semibold uppercase tracking-[0.18em] text-black/45">Same brand, every engine</p>
            <div className="relative mt-5">
              <span aria-hidden className="absolute inset-x-0 top-1/2 hidden h-px bg-black/12 lg:block" />
              <span aria-hidden className="ai-rail absolute inset-x-0 top-1/2 hidden h-px origin-left scale-x-0 bg-signal lg:block" />
              <ul className="relative flex flex-wrap gap-x-3 gap-y-3">
                {ENGINES.map((e, k) => (
                  <li key={e} className={`ai-eng-${k} inline-flex items-center gap-2 rounded-full border border-black/20 bg-white px-4 py-2 text-[0.8rem] font-semibold text-black/45`}>
                    <i className="size-2 rounded-full bg-black/25" /> {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
