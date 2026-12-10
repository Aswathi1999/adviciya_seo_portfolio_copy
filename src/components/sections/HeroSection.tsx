"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { RevealText } from "@/components/animations/RevealText";
import SearchVisual from "@/components/hero/seo-showcase/SearchVisual";
import { EASE } from "@/lib/animations";

const TICKER = ["Technical SEO", "On-Page SEO", "Off-Page SEO", "Keyword Research", "Content Optimization", "Local SEO", "SEO Strategy"];

/** Hero. An ordinary block: it scrolls away with the page like any other section. */
export function HeroSection() {
  return (
    <section id="home" className="relative z-10 h-auto">
      <div className="hero-stage relative isolate flex min-h-svh flex-col overflow-hidden">
        <AmbientBackdrop seed={0} className="hero-wash" />
        <div aria-hidden className="hero-wash absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_76%_50%,rgba(230,57,63,0.1),transparent_70%)]" />

        {/* visual: on desktop it fills the right half; below that it sits above the copy */}
        <div className="relative order-1 mt-16 flex h-[18.5rem] w-full [@media(max-height:720px)]:h-[14rem] items-center justify-center sm:h-[30rem] lg:absolute lg:bottom-14 lg:top-20 lg:left-[50%] lg:right-0 lg:order-none lg:mt-0 lg:h-auto lg:[@media(max-height:720px)]:h-auto lg:w-auto">
          <SearchVisual className="[--w:min(78vw,30rem)] [@media(max-height:720px)]:[--w:min(60vw,30rem)] sm:[--w:min(80vw,42rem)] lg:[--w:clamp(30rem,min(44vw,calc((100svh-10rem)*1.15)),56rem)]" />
        </div>

        <div className="wrap relative z-10 order-2 flex w-full flex-1 items-center pb-6 pt-4 lg:pb-14 lg:pt-32">
          <div className="hero-copy w-full max-w-[58rem]">
            <h1 className="display text-[clamp(2.6rem,4.4vw,5rem)] xl:whitespace-nowrap">
              <RevealText
                immediate
                delay={0.5}
                lines={[
                  "WE MAKE BRANDS",
                  <span key="m" className="relative inline-block">
                    <span className="text-signal">IMPOSSIBLE TO MISS.</span>
                    <motion.span
                      aria-hidden
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.1, ease: EASE, delay: 1.3 }}
                      className="absolute -bottom-[0.02em] left-0 h-[0.06em] w-full origin-left bg-signal"
                    />
                  </span>,
                ]}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 1.0 }}
              className="mt-6 max-w-[30rem] lg:mt-10 text-lg leading-relaxed text-mute md:text-xl"
            >
              Real SEO projects. Real search visibility. Discover the work behind the rankings.
            </motion.p>

            <div className="mt-8 flex flex-wrap lg:mt-12 items-center gap-3 sm:gap-4">
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 1.2 }}>
                <Button href="#work" className="max-sm:gap-2 max-sm:px-4 max-sm:py-2.5 max-sm:text-[0.7rem] max-sm:tracking-[0.08em]">Explore Our Projects</Button>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 1.35 }}>
                <Button href="#insights" variant="ghost" className="max-sm:gap-2 max-sm:px-4 max-sm:py-2.5 max-sm:text-[0.7rem] max-sm:tracking-[0.08em]">
                  Discover Our Approach
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* baseline ticker runs past both edges */}
        <div aria-hidden className="hero-ticker relative z-10 order-3 max-lg:[@media(max-height:720px)]:hidden border-t border-white/10 bg-void py-4">
          <div className="flex w-max marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {TICKER.map((t) => (
                  <span key={t + k} className="label flex items-center whitespace-nowrap px-6 text-mute">
                    {t}
                    <span className="ml-12 inline-block size-1 rounded-full bg-signal" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
