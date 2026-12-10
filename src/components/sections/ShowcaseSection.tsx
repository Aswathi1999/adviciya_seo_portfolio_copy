"use client";
import { SectionLine } from "@/components/animations/SectionLine";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { useState } from "react";
import { motion } from "framer-motion";
import { RevealText } from "@/components/animations/RevealText";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { HowItWorksDemo } from "@/components/how-it-works/HowItWorksDemo";
import { Journey } from "@/components/how-it-works/Journey";
import type { Phase } from "@/components/how-it-works/demoContent";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";

const PHASES: { id: Phase; title: string; body: string }[] = [
  { id: "search", title: "Search", body: "A keyword is typed and the engine goes looking." },
  { id: "results", title: "Results", body: "The results resolve, one clear listing per search." },
  { id: "platforms", title: "Switch platforms", body: "Each platform shows its own result for its own keyword." },
];

/** Section 2: how the portfolio's search-result showcase works. */
export function ShowcaseSection() {
  const [phase, setPhase] = useState<Phase>("search");
  const active = PHASES.findIndex((p) => p.id === phase);

  return (
    <section id="showcase" aria-labelledby="showcase-title" className="relative isolate overflow-hidden bg-deep pb-16 pt-28 md:pb-24 md:pt-40">
      <SectionLine />
      <AmbientBackdrop seed={1} ring />
      {/* a quiet working surface: a fine grid and a soft light, with none of the hero's red illumination */}

      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* left: the idea */}
          <div className="min-w-0 lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="label flex items-center gap-3 text-mute"
            >
              <span className="tnum text-signal">01</span>
              <span aria-hidden className="h-px w-8 bg-signal" />
              <span>/ How it works</span>
            </motion.p>

            <h2 id="showcase-title" className="display mt-6 text-[clamp(2.05rem,4.4vw,4.25rem)]">
              <RevealText lines={["YOUR SEARCH.", "YOUR VISIBILITY.", <span key="w" className="text-signal">OUR WORK.</span>]} />
            </h2>

            <ScrollReveal delay={0.25}>
              <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mute">
                Discover how we showcase real SEO, AEO and GEO results, from Google rankings to the answers AI engines like Claude give, making every project&rsquo;s search visibility easy to explore.
              </p>
            </ScrollReveal>

            {/* the three phases of the demo, lit in step with it */}
            <ol className="mt-10 space-y-1" aria-label="What the demonstration shows">
              {PHASES.map((p, i) => {
                const on = i === active;
                return (
                  <motion.li
                    key={p.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.35 + i * 0.12 }}
                    className="relative grid grid-cols-[2rem_1fr] gap-x-4 border-t border-white/10 py-4"
                  >
                    <span className={cn("tnum text-sm font-bold transition-colors duration-500", on ? "text-signal" : "text-white/35")}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className={cn("label transition-colors duration-500", on ? "text-white" : "text-white/55")}>{p.title}</h3>
                      <p className={cn("mt-1.5 text-base leading-relaxed sm:text-[0.95rem] transition-colors duration-500", on ? "text-mute" : "text-white/35")}>{p.body}</p>
                    </div>
                    <span aria-hidden className={cn("absolute inset-x-0 top-0 h-px origin-left bg-signal transition-transform duration-700 ease-expo", on ? "scale-x-100" : "scale-x-0")} />
                  </motion.li>
                );
              })}
            </ol>
          </div>

          {/* right: the demonstration */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 1.03, clipPath: "inset(6% 4% 6% 4% round 20px)" }}
              whileInView={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <HowItWorksDemo onPhase={setPhase} />
            </motion.div>
          </div>
        </div>

        {/* the visitor's journey */}
        <div className="mt-16 md:mt-20">
          <Journey />
        </div>
      </div>
    </section>
  );
}
