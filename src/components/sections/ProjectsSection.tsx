"use client";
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

      // cards: arrive from their own side, tilted, behind a mask that opens as they settle
      gsap.utils.toArray<HTMLElement>(".pj-card").forEach((card) => {
        const left = card.dataset.side === "l";
        const dx = wide ? 72 : 36;
        const move = card.querySelector(".pj-move");
        const frame = card.querySelector(".pj-frame");
        const roll = card.querySelector(".pj-roll");
        const img = card.querySelector(".pj-img");
        gsap.set(move, { x: left ? dx : -dx, rotation: left ? -2.86 : 2.86, transformOrigin: "50% 60%" });
        gsap.set(frame, { clipPath: "inset(15% round 22px)" });
        gsap.set(roll, { yPercent: 110 });
        gsap
          .timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: card, start: "top 88%", once: true } })
          .to(move, { x: 0, rotation: 0, duration: 1.5 }, 0)
          .to(frame, { clipPath: "inset(0% round 22px)", duration: 1.5 }, 0)
          .to(roll, { yPercent: 0, duration: 0.8 }, 0.3);
        // the preview drifts inside its frame while the card crosses the viewport
        if (img) gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 } });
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
    <section ref={root} id="work" aria-labelledby="work-title" className="relative isolate overflow-hidden bg-white pb-28 pt-28 text-void md:pb-40 md:pt-40">
      <AmbientBackdrop tone="light" seed={0} />
      <SectionLine tone="light" />
      <div className="wrap">
        <div className="hd-wrap max-w-[60rem]">
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-black/55">
            <span aria-hidden className="hd-line h-px w-12 origin-left bg-signal" />
            <span>Our work</span>
          </p>
          <h2 id="work-title" className="display mt-7 text-[clamp(2.8rem,7.4vw,7rem)] leading-[0.92] text-void">
            <Words lines={[{ words: ["SEO", "THAT", "GETS"] }, { words: ["BRANDS", <span key="n" className="text-signal">NOTICED.</span>] }]} />
          </h2>
          <p className="hd-support mt-8 max-w-[34rem] text-lg leading-relaxed text-black/60">
            Explore the projects where strategy, search visibility, and meaningful digital growth come together.
          </p>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-16 sm:mt-20 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-20 lg:pb-24" aria-label={`All ${projects.length} projects`}>
          {projects.map((p, i) => (
            <ShowcaseCard key={p.id} project={p} index={i} onOpen={openP} />
          ))}
        </ul>

        <div className="hd-end mt-20 flex flex-col items-start gap-6 border-t border-black/10 pt-10 sm:flex-row sm:items-center sm:justify-between md:mt-28">
          <p className="max-w-md text-lg leading-relaxed text-black/65">
            <span className="font-semibold text-void">{projects.length} projects in this selection.</span> Open any of them to see the work behind it.
          </p>
          <a
            href="#contact"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-signal px-7 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-500 hover:bg-void focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal"
          >
            Start your project
            <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1" />
          </a>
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
