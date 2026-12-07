"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getResultTabs, type Project } from "@/data/projects";

type Props = { project: Project; index: number; onOpen: (project: Project) => void };

/**
 * One project, presented the way the work deserves: a large browser-framed preview of the site,
 * then its category, name, domain, a line about the work, the search platforms that really have
 * results, and an always-visible View Search Results button. Motion hooks are `pj-*` classes,
 * driven by ProjectsSection (entrance, image drift) and plain CSS (hover).
 */
export function ShowcaseCard({ project, index, onOpen }: Props) {
  const tabs = getResultTabs(project);
  const has = tabs.length > 0;
  const label = has ? "View Search Results" : "View Project";
  const frame = useRef<HTMLDivElement>(null);

  // pointer devices: the preview leans toward the cursor and a red light follows it
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(y - 0.5) * 5).toFixed(2)}deg`);
  };
  const onLeave = () => {
    const el = frame.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  // touch devices have no hover: one red sheen sweeps across the preview as the card scrolls into view
  useEffect(() => {
    const el = frame.current;
    if (!el || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add("pj-sheen-on");
      io.disconnect();
    }, { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li className="pj-card group relative list-none lg:odd:translate-y-0 lg:even:translate-y-24" data-side={index % 2 === 0 ? "l" : "r"}>
      <div className="pj-move will-change-transform">
        {/* the site, in a browser frame */}
        <div
          ref={frame}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="pj-frame pj-tilt relative cursor-pointer overflow-hidden rounded-[22px] border border-black/10 bg-[#f2f2f3]"
          onClick={() => onOpen(project)}
          aria-hidden
        >
          <div className="flex h-10 items-center px-4 md:h-11">
            <span aria-hidden className="flex gap-1.5">
              <i className="size-2.5 rounded-full bg-signal" />
              <i className="size-2.5 rounded-full bg-black/15" />
              <i className="size-2.5 rounded-full bg-black/15" />
            </span>
            <span className="mx-auto flex h-6 w-[58%] items-center justify-center truncate rounded-full border border-black/10 bg-white px-3 text-[11px] text-black/60">
              {project.domain}
            </span>
            <span className="w-10" />
          </div>
          <div className="relative aspect-[3/2] overflow-hidden bg-[#e7e7e8]">
            {project.cover ? (
              <div className="pj-img absolute -inset-y-[7%] inset-x-0">
                <Image
                  src={project.cover}
                  alt=""
                  fill
                  quality={90}
                  sizes="(min-width: 1280px) 620px, (min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.045]"
                />
              </div>
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-[#101010]">
                <span className="display text-[clamp(1.6rem,4vw,3rem)] text-white/90">{project.domain.split(".")[0]}</span>
              </div>
            )}
            <span aria-hidden className="pj-glow pointer-events-none absolute inset-0" />
            <span aria-hidden className="pj-sheen pointer-events-none absolute inset-0" />
            <span aria-hidden className="pj-tag pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_30px_-8px_rgba(230,57,63,0.7)]">
              {has ? "View results" : "View project"}
              <ArrowRight className="size-3.5" />
            </span>
            <span aria-hidden className="tnum absolute bottom-4 left-4 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white backdrop-blur-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* the words */}
        <div className="mt-5">
          <p className="h-[1.2em] overflow-hidden text-xs font-semibold uppercase tracking-[0.14em] text-black/55">
            <span className="pj-roll block">{project.category}</span>
          </p>
          <h3 className="mt-2.5 flex items-center text-[1.65rem] font-semibold leading-tight tracking-[-0.01em] text-void md:text-[1.9rem]">
            <span aria-hidden className="inline-flex w-0 -translate-x-2 items-center overflow-hidden text-signal opacity-0 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-9 group-hover:translate-x-0 group-hover:opacity-100">
              <ArrowRight className="size-6" />
            </span>
            <span>{project.name}</span>
          </h3>
          <p className="mt-1 text-sm text-black/50">{project.domain}</p>
          <p className="mt-3 line-clamp-2 max-w-[34rem] text-[0.98rem] leading-relaxed text-black/65">{project.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`${label}: ${project.name}`}
              className="group/btn inline-flex min-h-11 items-center gap-3 rounded-full bg-void px-6 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-500 hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal"
            >
              {label}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/btn:translate-x-1" />
            </button>
            {has && (
              <ul className="flex flex-wrap gap-1.5" aria-label="Search results available">
                {tabs.map((t) => (
                  <li key={t.id} className="rounded-full border border-black/15 px-3 py-1 text-[11px] font-medium text-black/60">
                    {t.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
