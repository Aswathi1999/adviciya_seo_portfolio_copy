"use client";
import { useRef } from "react";
import { metrics } from "@/data/results";
import { RevealText } from "@/components/animations/RevealText";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Counter } from "@/components/ui/Counter";
import { useParallax } from "@/hooks/useParallax";

const PROOF = [
  { title: "The keyword", body: "Every project opens on the exact search a customer would make." },
  { title: "The evidence", body: "Then the real Google result screenshot supplied for that project, shown unaltered." },
  { title: "The context", body: "Industry, domain and the SEO work behind the visibility sit alongside it." },
];

export function ResultsSection() {
  const section = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useParallax(ring, 160, section);
  const hasMetrics = metrics.length > 0;

  return (
    <section ref={section} id="results" aria-labelledby="results-title" className="relative isolate overflow-hidden bg-deep py-28 md:py-40">
      <div ref={ring} aria-hidden className="pointer-events-none absolute -left-[22vw] top-1/4 -z-10 w-[min(70vw,46rem)]">
        <svg viewBox="0 0 400 400" fill="none" className="w-full">
          <circle cx="200" cy="200" r="190" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="140" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <circle cx="200" cy="200" r="90" stroke="rgba(230,57,63,0.35)" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="wrap">
        <h2 id="results-title" className="display display-lg max-w-[18ch]">
          <RevealText lines={["VISIBILITY IS", <span key="j" className="text-signal">JUST THE BEGINNING.</span>]} />
        </h2>

        {hasMetrics ? (
          <dl className="mt-20 grid gap-px overflow-hidden bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((m, i) => (
              <ScrollReveal key={m.label} delay={i * 0.08} className="bg-deep p-8 md:p-10">
                <dt className="label text-mute">{m.label}</dt>
                <dd className="mt-4">
                  <span className="display block text-[clamp(3rem,7vw,5.5rem)] text-white">
                    <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
                  </span>
                  <span className="mt-3 block text-xs text-mute">Source: {m.source}</span>
                </dd>
              </ScrollReveal>
            ))}
          </dl>
        ) : (
          <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12">
            <ScrollReveal className="md:col-span-5">
              <p className="serif-it text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.2] text-white/90">
                A ranking is a moment. Search presence is the system that keeps earning it.
              </p>
              <p className="mt-6 max-w-md text-mute">
                We don&rsquo;t quote numbers we can&rsquo;t show. Each case in this portfolio is documented the same way, so you can judge the visibility for yourself.
              </p>
            </ScrollReveal>

            <ol className="md:col-span-6 md:col-start-7">
              {PROOF.map((p, i) => (
                <ScrollReveal key={p.title} as="li" delay={i * 0.1} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-8 first:border-t-0 first:pt-0">
                  <span className="display tnum text-3xl text-signal">{i + 1}</span>
                  <div>
                    <h3 className="display text-2xl">{p.title}</h3>
                    <p className="mt-2 max-w-md text-mute">{p.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
