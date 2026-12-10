"use client";
import { RankGraphic } from "@/components/projects/RankGraphic";
import { SectionLine } from "@/components/animations/SectionLine";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projects as allProjects, type Project } from "@/data/projects";
import { ShowcaseCard } from "@/components/projects/showcase/ShowcaseCard";
import { Magnetic } from "@/components/animations/Magnetic";
import { ProjectDetail } from "@/components/projects/ProjectDetail";

gsap.registerPlugin(ScrollTrigger);

const HASH = "#project=";
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Heading that reveals word by word, each word rising out of its own mask. */
function Words({ lines }: { lines: { words: React.ReactNode[] }[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="block">
          {l.words.map((w, j) => (
            <span key={j} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
              <span className="hd-word inline-block">{w}</span>
              {j < l.words.length - 1 && <span className="inline-block w-[0.25em]" />}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

/**
 * Section 3: every SEO project as a large, browser-framed preview on a light surface.
 * Motion follows the reference showcase: each card arrives from its own side, tilted and masked,
 * and settles flat as the mask opens; category lines roll up out of a slot; the preview drifts
 * inside its frame as the page scrolls; hover slides an arrow in ahead of the name.
 */
export function ProjectsSection() {
  // featured projects lead; the rest keep their configured order
  const projects = useMemo(() => [...allProjects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)), []);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // the dialog renders on <body> so the section's stacking context can't put the nav above it
  const [portalReady, setPortalReady] = useState(false);
  useEffect(() => setPortalReady(true), []);
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    const wide = window.matchMedia("(min-width: 640px)").matches;
    const ctx = gsap.context(() => {
      // header
      gsap.set(".hd-word", { yPercent: 115 });
      gsap.set(".hd-line", { scaleX: 0 });
      gsap.set(".hd-support", { y: 24, opacity: 0 });
      gsap.timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: ".hd-wrap", start: "top 82%", once: true } })
        .to(".hd-line", { scaleX: 1, duration: 1.1 }, 0)
        .to(".hd-word", { yPercent: 0, duration: 1.15, stagger: 0.09 }, 0.1)
        .to(".hd-support", { y: 0, opacity: 1, duration: 1 }, 0.6);

      // case studies: the preview opens from a mask while the page scrolls, its image settles from a zoom,
      // the oversized name's letters rise in, and name and number drift against the scroll
      gsap.utils.toArray<HTMLElement>(".cs-case").forEach((c, ci) => {
        const frame = c.querySelector(".cs-frame");
        const img = c.querySelector(".cs-img");
        const num = c.querySelector(".cs-num");
        const roll = c.querySelector(".cs-roll");
        const left = c.dataset.side === "l";
        gsap.set(frame, { clipPath: left ? "inset(12% 34% 12% 0%)" : "inset(12% 0% 12% 34%)" });
        gsap.set(img, { scale: 1.35 });
        gsap.set(roll, { yPercent: 110 });
        gsap.set(num, { opacity: 0, y: 40 });
        gsap.timeline({ scrollTrigger: { trigger: c, start: "top 85%", end: "top 25%", scrub: 0.8 } })
          .to(frame, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
          .to(img, { scale: 1, ease: "none" }, 0);
        gsap.timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: c, start: "top 70%", once: true } })
          .to(roll, { yPercent: 0, duration: 0.9 }, 0.3)
          .to(num, { opacity: 1, y: 0, duration: 1.1 }, 0.25);
        gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        void ci;
      });

      gsap.set(".hd-end", { y: 28, opacity: 0 });
      gsap.to(".hd-end", { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".hd-end", start: "top 92%", once: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  const open = useCallback(
    (i: number) => {
      setOpenIndex(i);
      history.replaceState(null, "", `${HASH}${projects[i].slug}`);
    },
    [projects],
  );
  const close = useCallback(() => {
    setOpenIndex(null);
    history.replaceState(null, "", "#work");
  }, []);

  // deep link: /#project=slug, also followed when another section links to a project
  useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.startsWith(HASH) ? window.location.hash.slice(HASH.length) : null;
      const i = slug ? projects.findIndex((p) => p.slug === slug) : -1;
      if (i >= 0) setOpenIndex(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [projects]);

  const openP = (p: Project) => open(projects.indexOf(p));

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative isolate overflow-hidden bg-white pb-16 pt-14 text-void md:pb-24 md:pt-16">
      <AmbientBackdrop tone="light" seed={0} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#fdf4f4_45%,#fff_100%)]">
        <span className="wk-glow wk-glow-a -left-[10%] top-[8%] h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(230,57,63,0.22),transparent_68%)]" />
        <span className="wk-glow wk-glow-b -right-[12%] top-[42%] h-[40rem] w-[40rem] bg-[radial-gradient(circle,rgba(230,57,63,0.16),transparent_68%)]" />
        <span className="wk-glow wk-glow-a bottom-[2%] left-[28%] h-[28rem] w-[28rem] bg-[radial-gradient(circle,rgba(160,160,160,0.22),transparent_68%)]" />
        <span className="wk-sweep" />
        <span className="wk-dot" style={{ left: "6%", top: "88%", animationDelay: "0s" }} />
        <span className="wk-dot sq" style={{ left: "14%", top: "95%", animationDelay: "3s" }} />
        <span className="wk-dot" style={{ left: "24%", top: "92%", animationDelay: "6s" }} />
        <span className="wk-dot sq" style={{ left: "38%", top: "98%", animationDelay: "1.5s" }} />
        <span className="wk-dot" style={{ left: "52%", top: "90%", animationDelay: "8s" }} />
        <span className="wk-dot" style={{ left: "63%", top: "96%", animationDelay: "4.5s" }} />
        <span className="wk-dot sq" style={{ left: "74%", top: "93%", animationDelay: "2s" }} />
        <span className="wk-dot" style={{ left: "84%", top: "99%", animationDelay: "7s" }} />
        <span className="wk-dot sq" style={{ left: "93%", top: "91%", animationDelay: "5s" }} />
        <span className="wk-dot" style={{ left: "46%", top: "94%", animationDelay: "10s" }} />
      </div>
      <SectionLine tone="light" />
      <div className="wrap">
        <div className="hd-wrap lg:flex lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-[60rem]">
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-black/55">
            <span aria-hidden className="hd-line h-px w-12 origin-left bg-signal" />
            <span>Our work</span>
          </p>
          <h2 id="work-title" className="display mt-5 text-[clamp(2.6rem,5.6vw,5.5rem)] leading-[0.92] text-void">
            <Words lines={[{ words: ["SEO", "THAT", "GETS"] }, { words: ["BRANDS", <span key="n" className="text-signal">NOTICED.</span>] }]} />
          </h2>
          <p className="hd-support mt-5 max-w-[34rem] text-lg leading-relaxed text-black/60">
            Explore the projects where strategy, search visibility, and meaningful digital growth come together.
          </p>
        </div>

        {/* right of the heading: a ranking climb, drawn as the section enters */}
        <RankGraphic className="mt-12 hidden w-full max-w-[21rem] shrink-0 lg:mt-0 lg:block" />
        </div>

        <div className="relative isolate">
        <ul className="mt-10 flex flex-col gap-y-24 sm:mt-12 md:gap-y-28" aria-label={`All ${projects.length} projects`}>
          {projects.map((p, i) => (
            <ShowcaseCard key={p.id} project={p} index={i} onOpen={openP} />
          ))}
        </ul>
        </div>

        <div className="hd-end mt-20 flex flex-col items-start gap-6 border-t border-black/10 pt-10 sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <p className="max-w-md text-lg leading-relaxed text-black/65">
            <span className="font-semibold text-void">{projects.length} projects in this selection.</span> Open any of them to see the work behind it.
          </p>
          <Magnetic><a
            href="#contact"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-signal px-7 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-500 hover:bg-void focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal"
          >
            Start your project
            <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1" />
          </a></Magnetic>
        </div>
      </div>

      {portalReady &&
        createPortal(
          <AnimatePresence>
            {openIndex !== null && <ProjectDetail projects={projects} index={openIndex} onClose={close} onNavigate={(i) => open(i)} />}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
