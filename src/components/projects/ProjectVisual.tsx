import Image from "next/image";
import { typedText, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";

/**
 * Card artwork. Uses the project's `cover` when supplied; otherwise a typographic "search plate"
 * (the project's own keyword in a search pill). It never imitates search results.
 */
export function ProjectVisual({ project, className, sizes = "(min-width: 1024px) 50vw, 100vw" }: { project: Project; className?: string; sizes?: string }) {
  if (project.cover) {
    return (
      <Image
        src={project.cover}
        alt={`${project.name} project visual`}
        fill
        sizes={sizes}
        className={cn("object-cover", className)}
      />
    );
  }
  return (
    <div aria-hidden className={cn("hatch absolute inset-0 flex flex-col justify-between overflow-hidden bg-deep p-[6%]", className)}>
      <span className="display select-none break-all text-[clamp(2rem,11cqw,6rem)] leading-[0.85] text-white/[0.06]">
        {project.domain.split(".")[0]}
      </span>
      <div className="flex items-center gap-3 rounded-full border border-white/15 bg-void/70 px-5 py-3 font-search text-[clamp(0.8rem,2.6cqw,1.05rem)] text-white/90 backdrop-blur-sm">
        <svg viewBox="0 0 24 24" className="size-[1.1em] shrink-0 text-mute" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="truncate">{typedText(project)}</span>
        <span className="caret -ml-1.5 inline-block h-[1.15em] w-[2px] shrink-0 bg-signal" />
      </div>
    </div>
  );
}
