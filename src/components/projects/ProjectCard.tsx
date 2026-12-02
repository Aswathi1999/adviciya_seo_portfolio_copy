"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { fadeUp, viewportOnce, EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";

type Props = {
  project: Project;
  /** Position in the full list, shown as a catalogue index. */
  index: number;
  variant: "featured" | "standard" | "row";
  onOpen: (project: Project) => void;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

function Meta({ project }: { project: Project }) {
  return (
    <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-mute">
      <span className="text-signal">{project.category}</span>
      <span aria-hidden className="size-1 rounded-full bg-white/25" />
      <span className="normal-case tracking-normal">{project.domain}</span>
      {project.placeholder && (
        <span className="rounded-full border border-white/20 px-2 py-0.5 text-[0.65rem] tracking-[0.1em]">Sample</span>
      )}
    </p>
  );
}

/** Image reveal: clipped open on scroll, scales on hover. */
function Plate({ project, ratio }: { project: Project; ratio: string }) {
  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={viewportOnce}
      transition={{ duration: 1.2, ease: EASE }}
      className={cn("chamfer relative w-full overflow-hidden bg-deep [container-type:inline-size]", ratio)}
    >
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-expo group-hover:scale-[1.045]">
        <ProjectVisual project={project} />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-signal/0 mix-blend-multiply transition-colors duration-500 group-hover:bg-signal/10"
      />
    </motion.div>
  );
}

export function ProjectCard({ project, index, variant, onOpen, className }: Props) {
  const open = () => onOpen(project);

  if (variant === "row") {
    return (
      <motion.li variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className={className}>
        <button
          type="button"
          onClick={open}
          aria-label={`View search results for ${project.name}`}
          className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 border-t border-white/10 py-8 text-left transition-colors duration-500 hover:bg-white/[0.025] md:grid-cols-[4rem_minmax(0,1fr)_14rem_auto] md:gap-x-8 md:py-10"
        >
          <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-700 ease-expo group-hover:scale-x-100" />
          <span className="label tnum text-mute">{pad(index + 1)}</span>
          <span className="display text-[clamp(1.9rem,5vw,3.5rem)] transition-transform duration-500 ease-expo group-hover:translate-x-3">
            {project.name}
          </span>
          <span className="col-span-3 col-start-1 row-start-2 md:col-span-1 md:col-start-3 md:row-start-1">
            <Meta project={project} />
          </span>
          <span className="col-start-3 row-start-1 grid size-12 place-items-center rounded-full border border-white/20 transition-colors duration-500 group-hover:border-signal group-hover:bg-signal md:col-start-4">
            <ArrowUpRight aria-hidden className="size-5 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </button>
      </motion.li>
    );
  }

  const featured = variant === "featured";
  return (
    <motion.li variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className={className}>
      <button
        type="button"
        onClick={open}
        aria-label={`View search results for ${project.name}`}
        className={cn("group relative block w-full text-left", featured && "md:grid md:grid-cols-12 md:items-end md:gap-10")}
      >
        <div className={cn(featured && "md:col-span-8")}>
          <Plate project={project} ratio={featured ? "aspect-[16/10]" : "aspect-[4/3]"} />
          <span aria-hidden className="mt-0 block h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-700 ease-expo group-hover:scale-x-100" />
        </div>

        <div className={cn("pt-6", featured && "md:col-span-4 md:pb-2 md:pt-0")}>
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="label tnum text-mute">{pad(index + 1)}</span>
            {featured && <span className="label text-signal">Featured</span>}
          </div>
          <h3 className={cn("display mb-4", featured ? "text-[clamp(2.2rem,4.2vw,3.5rem)]" : "text-[clamp(1.8rem,3vw,2.5rem)]")}>
            {project.name}
          </h3>
          <Meta project={project} />
          <p className="mt-5 max-w-[34ch] text-[0.95rem] leading-relaxed text-mute">{project.description}</p>
          <span className="mt-7 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.1em]">
            <span className="relative">
              View Search Results
              <span aria-hidden className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-white/40 transition-transform duration-500 ease-expo group-hover:origin-left group-hover:bg-signal" />
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-signal transition-transform duration-500 ease-expo group-hover:rotate-45">
              <ArrowUpRight aria-hidden className="size-4 -rotate-0 transition-transform duration-500 group-hover:-rotate-45" />
            </span>
          </span>
        </div>
      </button>
    </motion.li>
  );
}
