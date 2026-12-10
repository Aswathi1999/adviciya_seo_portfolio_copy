"use client";
import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/SiteButton";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { RevealText } from "@/components/animations/RevealText";
import SearchVisual from "@/components/hero/seo-showcase/SearchVisual";
import { EASE } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);
// mobile browsers resize the viewport as their toolbar shows and hides; do not re-measure the pinned hero for that
ScrollTrigger.config({ ignoreMobileResize: true });

const TICKER = ["Technical SEO", "On-Page SEO", "Off-Page SEO", "Keyword Research", "Content Optimization", "Local SEO", "SEO Strategy"];

/**
 * Hero. On large screens it is pinned for a screen and a half of scrolling while the search window flies toward the
 * viewer: the copy lifts away, the display swings flat and grows until its screen fills the window.
 * That screen is the exact colour of Section 2 (`bg-deep`), which follows directly beneath,
 * so the pinned layer simply lifts off and the next section is already there: a zoom-through, with
 * no seam. It runs in both directions. On small screens and with reduced motion the hero is an
 * ordinary stacked block with a gentle exit.
 */
export function HeroSection() {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(el);
        {
          const screen = q(".hp-screen")[0] as HTMLElement;
          const zoom = q(".hp-zoom")[0] as HTMLElement;
          // where the screen's centre is now, and how far it must travel and grow to cover the window
          // Measured with every pose transform neutralised, so the numbers describe the flat layout.
          // Scaling happens about the zoom layer's centre, so the translation must account for that
          // (the screen is not at the centre of the composition).
          const posed = [".hp-rest", ".hp-pointer", ".hp-float"].map((n) => q(n)[0] as HTMLElement);
          const measure = () => {
            const keep = [zoom, ...posed].map((n) => n.style.transform);
            [zoom, ...posed].forEach((n) => (n.style.transform = "none"));
            const r = screen.getBoundingClientRect(), z = zoom.getBoundingClientRect();
            [zoom, ...posed].forEach((n, i) => (n.style.transform = keep[i]));
            const w = screen.offsetWidth || r.width, h = screen.offsetHeight || r.height;
            const s = Math.max(window.innerWidth / w, window.innerHeight / h) * 1.14;
            const ox = z.left + z.width / 2, oy = z.top + z.height / 2;
            const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            return { dx: window.innerWidth / 2 - ox - s * (cx - ox), dy: window.innerHeight / 2 - oy - s * (cy - oy), s };
          };
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.35, invalidateOnRefresh: true },
          });
          tl.to(".hero-copy", { y: -70, opacity: 0, ease: "power2.in", duration: 0.28 }, 0)
            .to(".hero-ticker", { opacity: 0, duration: 0.2 }, 0)
            .to(".hp-extra", { opacity: 0, ease: "power1.in", duration: 0.3 }, 0.04)
            .to(".hero-wash", { opacity: 0, duration: 0.5 }, 0.3)
            .to(zoom, { x: () => measure().dx, y: () => measure().dy, scale: () => measure().s, ease: "power2.inOut", duration: 0.72 }, 0.05)
            .to(".hp-rest", { rotationY: 0, rotationX: 0, rotationZ: 0, ease: "power2.out", duration: 0.45 }, 0.08)
            .to(".hp-pointer", { rotationY: 0, rotationX: 0, duration: 0.3 }, 0.1)
            .to(".hp-content", { opacity: 0, ease: "power1.in", duration: 0.16 }, 0.6)
            .to(".hp-glow", { opacity: 0, duration: 0.3 }, 0.3)
            .to(".hp-screen", { borderRadius: 0, duration: 0.16 }, 0.62)
            .to(".hero-stage", { backgroundColor: "#101010", duration: 0.2 }, 0.58);
          // once the screen has filled the window, the stage leaves at double speed: Section 2 is already
          // waiting beneath it (pulled up by the hero's negative bottom margin), so no empty screen is scrolled through
          gsap.to(".hero-stage", {
            y: () => -window.innerHeight,
            ease: "none",
            scrollTrigger: { trigger: el, start: "bottom bottom", end: "bottom top", scrub: 0.35, invalidateOnRefresh: true },
          });
        }
      },
    );
    // phones and tablets: no pinned zoom-through (it would show a magnified fragment of the mock). The hero scrolls away normally
    // while the copy lifts and fades, the search window drifts slower than the page and settles back, and the ticker dims.
    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.5 },
        });
        tl.to(".hero-copy", { y: -56, opacity: 0, ease: "power2.in", duration: 0.8 }, 0.05)
          .to(".hp-zoom", { y: 70, scale: 0.9, opacity: 0.15, transformOrigin: "50% 60%", ease: "power1.in", duration: 1 }, 0)
          .to(".hero-ticker", { opacity: 0, duration: 0.5 }, 0)
          .to(".hero-wash", { opacity: 0, duration: 0.8 }, 0.1);
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="home" className="relative z-10 h-auto lg:mb-[-20rem] lg:h-[235svh] motion-reduce:mb-0 motion-reduce:h-auto">
      <div className="hero-stage relative isolate flex min-h-svh flex-col overflow-hidden lg:sticky lg:top-0 lg:h-svh motion-reduce:static motion-reduce:h-auto motion-reduce:min-h-svh">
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

            <div className="mt-8 flex flex-wrap lg:mt-12 items-center gap-4">
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 1.2 }}>
                <Button href="#work">Explore Our Projects</Button>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 1.35 }}>
                <Button href="#insights" variant="ghost">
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
