"use client";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useReducedMotion } from "framer-motion";
import { ImageOff } from "lucide-react";
import type { Project } from "@/data/projects";
import { EASE } from "@/lib/animations";

const maskAt = (p: number) => `linear-gradient(to bottom, #000 ${p}%, transparent ${p + 12}%)`;

/**
 * The real screenshot, loaded in like a page: a scan line sweeps down and the content resolves behind it.
 * The image itself is never cropped, filtered or altered; once the sweep ends it is shown exactly as supplied.
 */
export function SearchResultViewer({ project, onZoom }: { project: Project; onZoom: () => void }) {
  const has = !!project.screenshot;
  const console_ = project.evidence === "search-console";
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const scan = useRef<HTMLSpanElement>(null);
  const captured = project.capturedOn
    ? new Date(project.capturedOn).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : null;

  useLayoutEffect(() => {
    const el = wrap.current;
    const line = scan.current;
    if (!el || !line) return;
    const clear = () => {
      el.style.maskImage = "none";
      el.style.setProperty("-webkit-mask-image", "none");
      line.style.opacity = "0";
    };
    if (reduced) return clear();
    const set = (p: number) => {
      const m = maskAt(p);
      el.style.maskImage = m;
      el.style.setProperty("-webkit-mask-image", m);
      line.style.top = `${Math.max(p, 0)}%`;
      line.style.opacity = "1";
    };
    set(-12);
    const c = animate(-12, 100, { duration: 2.8, delay: 0.3, ease: [0.5, 0, 0.2, 1], onUpdate: set, onComplete: clear });
    return () => c.stop();
  }, [reduced, project.id]);

  return (
    <figure className="relative mx-auto w-full max-w-[64rem]">
      {has ? (
        <div className="relative">
          <motion.div
            ref={wrap}
            initial={{ scale: 1.02 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.8, ease: EASE }}
            style={{ maskImage: maskAt(-12), WebkitMaskImage: maskAt(-12) }}
            className="overflow-hidden rounded-lg bg-white shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]"
          >
            <button type="button" onClick={onZoom} aria-label="View full screenshot" className="block w-full cursor-zoom-in">
              <Image
                src={project.screenshot!}
                alt={project.screenshotAlt ?? `Search result screenshot for ${project.name}`}
                width={0}
                height={0}
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="h-auto w-full"
                priority
              />
            </button>
          </motion.div>
          <span ref={scan} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-signal" />
        </div>
      ) : (
        <div className="hatch grid aspect-[16/10] place-items-center rounded-lg border border-white/10 bg-deep px-6 text-center">
          <div className="max-w-sm">
            <ImageOff aria-hidden className="mx-auto mb-4 size-8 text-mute" strokeWidth={1.5} />
            <p className="display text-2xl text-white">Screenshot pending</p>
            <p className="mt-3 text-sm text-mute">
              The search evidence for this project hasn&rsquo;t been supplied yet. Add it in
              <code className="mx-1 rounded bg-white/10 px-1.5 py-0.5 text-xs">src/data/projects.ts</code>
              to display it here.
            </p>
          </div>
        </div>
      )}

      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs text-mute">
        <span>
          {has
            ? console_
              ? `Google Search Console performance report, a static screenshot supplied by Adviciya${captured ? `, captured ${captured}` : ""}. Not live data or a ranking.`
              : `Static screenshot supplied by Adviciya${captured ? `, captured ${captured}` : ""}. Not a live ranking.`
            : "No screenshot has been supplied for this project yet."}
        </span>
        {project.placeholder && <span className="label text-signal">Sample entry</span>}
      </figcaption>
    </figure>
  );
}
