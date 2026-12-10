"use client";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getResultTabs, type Project } from "@/data/projects";

type Props = { project: Project; index: number; onOpen: (project: Project) => void };

/**
 * One project as a case study: a large preview, then the words and the
 * View Search Results button. Odd cases sit left, even cases right. Motion hooks are `cs-*` classes, driven by
 * ProjectsSection (scrubbed mask, image scale and drift, kinetic name); hover is plain CSS plus the pointer lean.
 */
export function ShowcaseCard({ project, index, onOpen }: Props) {
  const tabs = getResultTabs(project);
  const has = tabs.length > 0;
  const label = has ? "View Search Results" : "View Project";
  const frame = useRef<HTMLDivElement>(null);
  const left = index % 2 === 0;
  const fx = project.slug.includes("tora") ? "gold" : project.slug.includes("sara") ? "ripple" : project.slug.includes("vilvex") ? "cable" : project.slug.includes("adviciya") ? "scan" : null;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(y - 0.5) * 3.5).toFixed(2)}deg`);
  };
  const onLeave = () => {
    frame.current?.style.setProperty("--ry", "0deg");
    frame.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <li className="cs-case group relative list-none" data-side={left ? "l" : "r"}>
      <div className="grid items-end gap-y-8 lg:grid-cols-12 lg:gap-x-10">
        {/* preview and the oversized name */}
        <div className={`relative ${left ? "lg:col-span-8 lg:col-start-1" : "lg:col-span-8 lg:col-start-5"}`}>
          <div
            ref={frame}
            data-fx={fx ?? undefined}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            onClick={() => onOpen(project)}
            aria-hidden
            className="cs-frame pj-tilt relative aspect-[16/11] cursor-pointer overflow-hidden bg-[#101010]"
          >
            {project.cover ? (
              <div className="cs-img absolute inset-0">
                <Image src={project.cover} alt="" fill quality={90} sizes="(min-width: 1280px) 860px, (min-width: 1024px) 62vw, 100vw" className="object-cover object-top" />
              </div>
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <span className="display text-[clamp(1.6rem,4vw,3rem)] text-white/90">{project.domain.split(".")[0]}</span>
              </div>
            )}
            <span aria-hidden className="pj-glow pointer-events-none absolute inset-0" />
            <span aria-hidden className="pj-tag pointer-events-none absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_30px_-8px_rgba(230,57,63,0.7)]">
              {has ? "View results" : "View project"}
              <ArrowRight className="size-3.5" />
            </span>
          </div>
        </div>

        {/* the words */}
        <div className={`relative lg:pb-6 ${left ? "lg:col-span-4 lg:col-start-9" : "lg:col-span-4 lg:col-start-1 lg:row-start-1"}`}>
          <span aria-hidden className="cs-num hs-stroke-text display block text-[4.5rem] leading-none text-black/25 transition-colors duration-700 group-hover:text-signal md:text-[6.5rem]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="mt-5 h-[1.2em] overflow-hidden text-xs font-semibold uppercase tracking-[0.14em] text-black/55">
            <span className="cs-roll block">{project.category}</span>
          </p>
          <h3 className="mt-3 text-[1.65rem] font-semibold leading-tight tracking-[-0.01em] text-void md:text-[1.9rem]">{project.name}</h3>
          <p className="mt-2 text-sm text-black/50">{project.domain}</p>
          <p className="mt-4 max-w-[30rem] text-[1.02rem] leading-relaxed text-black/65">{project.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`${label}: ${project.name}`}
              className="group/btn inline-flex min-h-11 items-center gap-3 rounded-full bg-void px-6 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-500 hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal"
            >
              {label}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/btn:translate-x-1" />
            </button>
          </div>
          {has && (
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Search results available">
              {tabs.map((t) => (
                <li key={t.id} className="rounded-full border border-black/15 px-3 py-1 text-[11px] font-medium text-black/60">
                  {t.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}
