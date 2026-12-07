"use client";
import { SectionLine } from "@/components/animations/SectionLine";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProcessExplorer } from "@/components/seo-science/ProcessExplorer";
import { ProcessStack } from "@/components/seo-science/ProcessStack";

gsap.registerPlugin(ScrollTrigger);

/** Heading that reveals word by word, each word rising out of its own mask. */
function Words({ lines }: { lines: { words: React.ReactNode[]; className?: string }[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className={"block " + (l.className ?? "")}>
          {l.words.map((w, j) => (
            <span key={j} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
              <span className="sh-word inline-block">{w}</span>
              {j < l.words.length - 1 && <span className="inline-block w-[0.25em]" />}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

/**
 * Section 4: the science behind search visibility. Four connected processes (crawling, indexing,
 * keyword strategy, organic growth) as an interactive diagram on large screens and a vertical
 * process line on small ones.
 */
export function InsightsSection() {
  const head = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"both" | "wide" | "narrow">("both");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setMode(mq.matches ? "wide" : "narrow");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // entrance: a red line wipes across the top, the eyebrow and words rise, the supporting copy slides in
  useLayoutEffect(() => {
    const el = head.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.set(".sh-word", { yPercent: 115 });
      gsap.set(".sh-line", { scaleX: 0 });
      gsap.set(".sh-eyebrow", { opacity: 0, x: -20 });
      gsap.set(".sh-support", { opacity: 0, y: 28 });
      gsap.set(".sh-rule", { scaleX: 0 });
      gsap.timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: el, start: "top 78%", once: true } })
        .to(".sh-rule", { scaleX: 1, duration: 1.6 }, 0)
        .to(".sh-line", { scaleX: 1, duration: 1.1 }, 0.2)
        .to(".sh-eyebrow", { opacity: 1, x: 0, duration: 0.9 }, 0.3)
        .to(".sh-word", { yPercent: 0, duration: 1.2, stagger: 0.09 }, 0.4)
        .to(".sh-support", { opacity: 1, y: 0, duration: 1.0 }, 1.0);
      gsap.fromTo(".sh-glow", { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="insights" aria-labelledby="insights-title" className="relative isolate overflow-hidden bg-void py-28 md:py-40">
      <AmbientBackdrop seed={3} grid />
      <SectionLine />
      {/* hand-over from the project gallery: a red rule wipes across the section's top edge */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/10"><span className="sh-rule absolute inset-0 origin-left bg-signal" /></div>
      <div aria-hidden className="sh-glow pointer-events-none absolute -left-40 top-24 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(230,57,63,0.1),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(60%_50%_at_50%_30%,#000,transparent)]" />

      <div className="wrap relative">
        <div ref={head} className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="sh-eyebrow label flex items-center gap-4 text-mute">
              <span aria-hidden className="sh-line h-px w-14 origin-left bg-signal" />
              <span>Behind every search result</span>
            </p>
            <h2 id="insights-title" className="display mt-8 text-[clamp(2.8rem,7.6vw,7.2rem)] leading-[0.9]">
              <Words
                lines={[
                  { words: ["VISIBILITY", "IS"] },
                  { words: ["NEVER", "AN", <span key="a" className="text-signal">ACCIDENT.</span>] },
                ]}
              />
            </h2>
          </div>
          <p className="sh-support max-w-md text-lg leading-relaxed text-mute lg:col-span-4 lg:pb-3">
            Every search result is backed by a process. We combine technical expertise, strategic thinking, and continuous optimization to help brands become more discoverable.
          </p>
        </div>

        <div className="mt-20 md:mt-28">
          {mode !== "narrow" && <div className={mode === "both" ? "hidden lg:block" : undefined}><ProcessExplorer /></div>}
          {mode !== "wide" && <div className={mode === "both" ? "lg:hidden" : undefined}><ProcessStack /></div>}
        </div>
      </div>
    </section>
  );
}
