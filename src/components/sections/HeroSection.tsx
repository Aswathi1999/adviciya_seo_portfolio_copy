"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/animations/RevealText";
import { DustField } from "@/components/animations/DustField";
import { useParallax } from "@/hooks/useParallax";
import { EASE } from "@/lib/animations";

const TICKER = ["Technical SEO", "On-Page SEO", "Off-Page SEO", "Keyword Research", "Content Optimization", "Local SEO", "SEO Strategy"];

export function HeroSection() {
  const section = useRef<HTMLElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const dust = useRef<HTMLDivElement>(null);
  useParallax(lens, 220, section);
  useParallax(dust, 120, section);

  return (
    <section ref={section} id="home" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-void">
      {/* depth layers */}
      <div ref={dust} className="absolute inset-[-10%] -z-10">
        <DustField className="size-full" />
      </div>
      <div
        aria-hidden
        className="absolute -z-10 inset-0 bg-[radial-gradient(60%_50%_at_82%_38%,rgba(230,57,63,0.16),transparent_70%)]"
      />

      {/* search lens: the one oversized SEO object, bleeding off the right edge */}
      <div
        ref={lens}
        aria-hidden
        className="pointer-events-none absolute -right-[18vw] top-[10vh] -z-10 w-[min(78vw,52rem)] sm:-right-[8vw]"
      >
        <motion.svg
          viewBox="0 0 400 400"
          fill="none"
          className="w-full"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: EASE, delay: 0.4 }}
        >
          <circle cx="168" cy="168" r="132" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <circle cx="168" cy="168" r="104" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
          <motion.circle
            cx="168"
            cy="168"
            r="132"
            stroke="#E6393F"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="0.22 1"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -1 }}
            transition={{ duration: 14, ease: "linear", repeat: Infinity }}
            style={{ transformOrigin: "168px 168px" }}
          />
          <path d="M262 262 L372 372" stroke="rgba(255,255,255,0.22)" strokeWidth="26" strokeLinecap="round" />
          <path d="M262 262 L372 372" stroke="#050505" strokeWidth="22" strokeLinecap="round" />
          <path d="M120 168 h96" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
          <rect className="caret" x="222" y="146" width="3" height="44" fill="#E6393F" />
        </motion.svg>
      </div>

      <div className="wrap relative flex flex-1 flex-col justify-end pb-14 pt-28 md:pt-32">
        <div className="mt-16 max-w-[62rem] sm:mt-0">
          <h1 className="display display-xl">
            <RevealText
              immediate
              delay={0.5}
              lines={[
                "SEO THAT GETS",
                <>
                  YOU <span className="text-signal">DISCOVERED.</span>
                </>,
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.35 }}
            className="mt-8 max-w-[34rem] text-lg leading-relaxed text-mute md:text-xl"
          >
            Explore the search visibility and digital growth we&rsquo;ve helped build for brands across industries.
          </motion.p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.55 }}
            >
              <Button href="#work">Explore Our Work</Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.7 }}
            >
              <Button href="#contact" variant="ghost">
                Let&rsquo;s Talk
              </Button>
            </motion.div>
          </div>
        </div>

        <motion.a
          href="#work"
          aria-label="Scroll to our work"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.1 }}
          className="absolute bottom-24 right-[clamp(1.25rem,4vw,4rem)] hidden flex-col items-center gap-3 text-mute md:flex"
        >
          <span className="label [writing-mode:vertical-rl]">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-white/15">
            <span className="scrollcue absolute inset-0 bg-signal" />
          </span>
        </motion.a>
      </div>

      {/* baseline ticker runs past both edges */}
      <div aria-hidden className="relative border-t border-white/10 py-4">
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
    </section>
  );
}
