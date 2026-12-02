"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, ChevronRight, Globe, Mic, MoreVertical, Navigation, Phone, Search, Share2, Bookmark, Star, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { typedText } from "@/data/projects";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";

const actionIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  Website: Globe,
  Directions: Navigation,
  Save: Bookmark,
  Share: Share2,
  Call: Phone,
};

/**
 * A Google results page that types its query, "searches", then brings in each block of the result.
 * All content is data transcribed from the screenshot Adviciya supplied (project.serp); nothing is generated here.
 */
export function GoogleSerpAnimation({ project, onDone }: { project: Project; onDone: () => void }) {
  const serp = project.serp!;
  const reduced = useReducedMotion();
  const query = typedText(project);
  const { typed, done } = useTypingAnimation(query, { instant: !!reduced, startDelay: 900 });
  const [shown, setShown] = useState(!!reduced);
  const cb = useRef(onDone);
  cb.current = onDone;

  useEffect(() => {
    if (!done || shown) return;
    const t = window.setTimeout(() => setShown(true), 900);
    return () => window.clearTimeout(t);
  }, [done, shown]);

  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => cb.current(), reduced ? 0 : 3200);
    return () => window.clearTimeout(t);
  }, [shown, reduced]);

  // staggered entrance for each block of the page
  const block = (i: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: 0.15 + i * 0.28 },
  });
  const { result, sitelinks, panel } = serp;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      className="font-search relative mx-auto w-full max-w-[64rem] overflow-hidden rounded-2xl bg-white text-[#202124] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]"
    >
      {/* search box */}
      <div className="relative border-b border-[#ebebeb] px-4 pb-0 pt-5 sm:px-8">
        <div role="search" aria-label={`Search: ${query}`} className="relative flex max-w-[44rem] items-center gap-3 overflow-hidden rounded-full border border-[#dfe1e5] px-5 py-3 shadow-[0_1px_6px_rgba(32,33,36,0.18)]">
          <Search aria-hidden className="size-5 shrink-0 text-[#9aa0a6]" />
          <div className="min-h-[1.5em] flex-1 text-[1.05rem]">
            {typed}
            {!shown && <span aria-hidden className="caret ml-px inline-block h-[1.15em] w-[2px] translate-y-[0.2em] bg-[#202124]" />}
          </div>
          {typed && <X aria-hidden className="size-5 shrink-0 text-[#70757a]" />}
          <Mic aria-hidden className="size-5 shrink-0 text-[#4285f4]" />
          <Camera aria-hidden className="hidden size-5 shrink-0 text-[#4285f4] sm:block" />
          {done && !shown && (
            <motion.span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-signal"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          )}
        </div>

        {/* tabs */}
        {shown && (
          <motion.nav {...block(0)} aria-label="Search categories" className="mt-5 flex gap-6 overflow-x-auto text-[0.9rem] text-[#5f6368] [scrollbar-width:none]">
            {serp.tabs.map((t) => (
              <span key={t} className={cn("shrink-0 border-b-[3px] pb-3", t === serp.activeTab ? "border-[#1a73e8] font-medium text-[#1a73e8]" : "border-transparent")}>
                {t}
              </span>
            ))}
          </motion.nav>
        )}
        {!shown && <div className="h-10" />}
      </div>

      {/* results */}
      <div className="min-h-[30rem] px-4 py-6 sm:px-8">
        {shown && (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div>
              {/* the ranked listing: gets the red outline */}
              <motion.div {...block(1)} className="relative -m-3 p-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-[#f1f3f4]">
                    {result.favicon && <Image src={result.favicon} alt="" width={28} height={28} className="size-7" />}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[0.88rem]">{result.site}</p>
                    <p className="truncate text-[0.78rem] text-[#4d5156]">{result.url}</p>
                  </div>
                  <MoreVertical aria-hidden className="size-4 shrink-0 text-[#70757a]" />
                </div>
                <h3 className="mt-2 text-[1.3rem] leading-snug text-[#1a0dab] sm:text-[1.45rem]">{result.title}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#4d5156]">{result.snippet}</p>
                <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
                  <motion.rect x="0" y="0" width="100%" height="100%" rx="10" fill="none" stroke="#E6393F" strokeWidth="2" pathLength={1} style={{ strokeDasharray: 1 }}
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: EASE, delay: 0.9 }} />
                </svg>
              </motion.div>

              <ul className="mt-8">
                {sitelinks.map((l, i) => (
                  <motion.li key={l.title} {...block(2 + i * 0.6)} className="flex items-center justify-between gap-4 border-t border-[#ebebeb] py-4">
                    <div className="min-w-0">
                      <p className="text-[1.1rem] text-[#202124]">{l.title}</p>
                      <p className="mt-0.5 text-[0.85rem] text-[#4d5156]">{l.snippet}</p>
                    </div>
                    <ChevronRight aria-hidden className="size-5 shrink-0 text-[#70757a]" />
                  </motion.li>
                ))}
              </ul>
              {serp.moreFrom && (
                <motion.p {...block(2 + sitelinks.length * 0.6)} className="mt-4 border-t border-[#ebebeb] pt-4 text-[0.9rem]">
                  {serp.moreFrom}
                </motion.p>
              )}
            </div>

            {panel && (
              <motion.aside {...block(2.2)} aria-label="Business profile" className="lg:border-l lg:border-[#ebebeb] lg:pl-8">
                {panel.photos && (
                  <Image src={panel.photos} alt={`Photos of ${panel.title}`} width={512} height={220} className="h-auto w-full rounded-xl" />
                )}
                <h4 className="mt-4 text-[1.35rem]">{panel.title}</h4>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[0.9rem] text-[#4d5156]">
                  <span>{panel.rating}</span>
                  <span className="flex text-[#fbbc04]" aria-hidden>
                    {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-3.5 fill-current" strokeWidth={0} />)}
                  </span>
                  <span className="text-[#1a0dab]">{panel.reviews}</span>
                </p>
                <p className="mt-1 text-[0.9rem] text-[#4d5156]">{panel.kind}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {panel.actions.map((a) => {
                    const Icon = actionIcon[a];
                    return (
                      <span key={a} className="inline-flex items-center gap-2 rounded-full border border-[#dadce0] px-4 py-2 text-[0.88rem] text-[#1a0dab]">
                        {Icon && <Icon className="size-4" />}
                        {a}
                      </span>
                    );
                  })}
                </div>
                <div className="mt-6 space-y-2 border-t border-[#ebebeb] pt-5 text-[0.9rem] leading-relaxed">
                  <p><strong className="font-bold">Address:</strong> {panel.address}</p>
                  <p><strong className="font-bold">Phone:</strong> <span className="text-[#1a0dab]">{panel.phone}</span></p>
                  <p>
                    <strong className="font-bold">Hours:</strong> <span className="text-[#188038]">{panel.hours.status}</span>
                    <span className="text-[#4d5156]"> &middot; {panel.hours.detail}</span>
                  </p>
                </div>
              </motion.aside>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
