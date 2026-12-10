"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { getResultTabs, typedText, type Project, type ResultTab } from "@/data/projects";
import { GoogleSearchAnimation } from "./GoogleSearchAnimation";
import { SearchResultViewer } from "./SearchResultViewer";
import { AiChatAnimation } from "./AiChatAnimation";
import { GoogleSerpAnimation } from "./GoogleSerpAnimation";
import { EngineShowcase } from "./EngineShowcase";
import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";

type Props = {
  projects: Project[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

function ControlButton({ children, onClick, disabled, label, primary }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; label?: string; primary?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-35",
        primary
          ? "bg-signal text-white hover:bg-white hover:text-void"
          : "border border-white/20 text-white hover:border-white hover:bg-white hover:text-void disabled:hover:border-white/20 disabled:hover:bg-transparent disabled:hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

function Lightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const [zoomed, setZoomed] = useState(false);
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Full screenshot"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="fixed inset-0 z-[120] flex flex-col bg-black"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <p className="truncate text-sm text-mute">{project.name} &middot; {typedText(project)}</p>
        <div className="flex shrink-0 gap-2">
          <ControlButton onClick={() => setZoomed((z) => !z)} label={zoomed ? "Fit to screen" : "Zoom to full size"}>
            {zoomed ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
            <span className="hidden sm:inline">{zoomed ? "Fit" : "Zoom"}</span>
          </ControlButton>
          <ControlButton onClick={onClose} label="Close full screenshot">
            <X className="size-4" />
            <span className="hidden sm:inline">Close</span>
          </ControlButton>
        </div>
      </div>
      {/* native scroll + pinch-zoom: nothing is cropped at any size */}
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain px-4 pb-6 [touch-action:pan-x_pan-y_pinch-zoom] sm:px-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {project.screenshot && (
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt ?? `Search result screenshot for ${project.name}`}
            width={0}
            height={0}
            sizes="100vw"
            unoptimized={zoomed}
            className={cn("mx-auto h-auto rounded-md bg-white", zoomed ? "w-[200%] max-w-none sm:w-auto sm:max-w-none sm:min-w-[120%]" : "w-full max-w-[90rem]")}
          />
        )}
      </div>
    </motion.div>
  );
}

function ProjectInfo({ project }: { project: Project }) {
  return (
    <div className="mx-auto mt-8 flex max-w-[64rem] flex-wrap items-end justify-between gap-x-10 gap-y-5">
                  <p className="max-w-[46ch] text-[0.95rem] leading-relaxed text-mute">{project.description}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.tags?.map((tag) => (
                      <span key={tag} className="label rounded-full border border-white/15 px-3 py-1 text-[0.68rem] text-white/80">{tag}</span>
                    ))}
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="label ml-2 inline-flex items-center gap-1.5 text-white underline decoration-signal decoration-2 underline-offset-4 hover:text-signal">
                        Visit site <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
  );
}

/**
 * Used only when a project has two or more results (e.g. Google and Bing screenshots are both supplied).
 * Each result plays the same animation a single result always did: type, search, reveal the real capture.
 */
function ResultStage({ project, tab, onZoom }: { project: Project; tab: ResultTab; onZoom: () => void }) {
  const [revealed, setRevealed] = useState(false);
  const info = revealed && <div className="mt-10"><ProjectInfo project={project} /></div>;
  if (tab.kind === "gallery" && tab.gallery) {
    return (<><section aria-label={tab.source}><EngineShowcase gallery={tab.gallery} onDone={() => setRevealed(true)} /></section></>);
  }
  if (tab.kind === "ai") {
    return (<><section aria-label={tab.source}><AiChatAnimation project={project} onDone={() => setRevealed(true)} /></section>{info}</>);
  }
  if (tab.id === "google" && project.serp) {
    return (<><section aria-label="Google search"><GoogleSerpAnimation project={project} onDone={() => setRevealed(true)} /></section>{info}</>);
  }
  return (
    <>
      <motion.div layout="position" transition={{ duration: 0.9, ease: EASE }} className="w-full">
        <GoogleSearchAnimation query={tab.keyword} label={tab.id === "search-console" ? "Typing property" : "Typing keyword"} completed={revealed} onComplete={() => setRevealed(true)} />
      </motion.div>
      {revealed && (
        <div className="mt-10">
          <SearchResultViewer project={asCapture(project, tab)} onZoom={onZoom} />
          <ProjectInfo project={project} />
        </div>
      )}
    </>
  );
}

/** The project, with this result's own screenshot in place, so the viewer and lightbox show the right capture. */
const asCapture = (project: Project, tab: ResultTab): Project => ({
  ...project,
  screenshot: tab.screenshot,
  screenshotAlt: tab.alt,
  capturedOn: tab.capturedOn,
  evidence: tab.id === "search-console" ? "search-console" : "serp",
});

export function ProjectDetail({ projects, index, onClose, onNavigate }: Props) {
  const project = projects[index];
  const tabs = useMemo(() => getResultTabs(project), [project]);
  // with two or more results (Google, Claude, Bing...) each gets its own tab; with one, the bar just names it
  const multi = tabs.length >= 2;
  const [tabId, setTabId] = useState<string | null>(null);
  const tab = multi ? (tabs.find((t) => t.id === tabId) ?? tabs[0]) : undefined;
  const [runId, setRunId] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [serpDone, setSerpDone] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState(false);
  const dir = useRef(1);
  const dialog = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const has = projects.length > 1;
  const go = useCallback(
    (d: 1 | -1) => {
      if (!has) return;
      dir.current = d;
      onNavigate((index + d + projects.length) % projects.length);
    },
    [has, index, onNavigate, projects.length],
  );
  const replay = useCallback(() => {
    setRevealed(false);
    setSerpDone(false);
    setRunId((r) => r + 1);
    scroller.current?.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    setRevealed(false);
    setSerpDone(false);
    setLightbox(false);
    setTabId(null);
  }, [project.id]);

  // when the Google search finishes, the AI answer follows below it: bring it into view
  useEffect(() => {
    if (serpDone) {
      const t = window.setTimeout(() => chatRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
      return () => window.clearTimeout(t);
    }
  }, [serpDone]);

  // body scroll lock + focus management
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.current?.focus();
    return () => {
      document.documentElement.style.overflow = prev;
      opener?.focus?.();
    };
  }, []);

  // keep the active tab in view when the tab strip scrolls (phones)
  const activeTabId = tab?.id;
  useEffect(() => {
    if (!activeTabId) return;
    document.getElementById(`result-tab-${activeTabId}`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [activeTabId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return lightbox ? setLightbox(false) : onClose();
      if (lightbox) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key.toLowerCase() === "r") replay();
      if (e.key === "Tab" && dialog.current) {
        const f = Array.from(
          dialog.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])"),
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus());
        else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, lightbox, onClose, replay]);

  const compact = tab?.kind === "gallery";
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  return (
    <motion.div
      ref={dialog}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name}: search results`}
      initial={{ clipPath: "circle(0% at 50% 100%)" }}
      animate={{ clipPath: "circle(150% at 50% 100%)" }}
      exit={{ opacity: 0, transition: { duration: 0.4, ease: EASE } }}
      transition={{ duration: 0.9, ease: EASE }}
      className="fixed inset-0 z-[100] isolate flex flex-col overflow-hidden bg-void text-white outline-none"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_0%,rgba(230,57,63,0.13),transparent_70%)]" />
      {/* drifting glows, a faint grid with a scan line, a turning radar ring and rising sparks, all behind the content */}
      <AmbientBackdrop seed={3} ring />

      {/* header */}
      <header className={cn("relative z-10 flex justify-between gap-4 border-b border-white/10 px-4 sm:px-8", compact ? "items-center py-2 pt-[max(0.5rem,env(safe-area-inset-top))]" : "items-start py-4 pt-[max(1rem,env(safe-area-inset-top))] sm:py-5 sm:pt-5")}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 24 * dir.current }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 * dir.current }}
            transition={{ duration: 0.45, ease: EASE }}
            className="min-w-0"
          >
            <p className={cn("label tnum text-mute", compact && "hidden")}>
              Project <span className="text-signal">{pad(index + 1)}</span> / {pad(projects.length)}
              <span className="mx-2 text-white/20">|</span>
              <span className="normal-case tracking-normal">{project.category}</span>
            </p>
            <h2 className={cn("display truncate", compact ? "text-[1.15rem]" : "mt-1 text-[clamp(1.6rem,4vw,2.6rem)]")}>{project.name}{compact && <span className="ml-3 text-sm font-normal normal-case tracking-normal text-mute">{project.domain}</span>}</h2>
            {!compact && <p className="mt-0.5 text-sm text-mute">{project.domain}</p>}
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className={cn("group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/20 px-4 text-[0.78rem] text-white", compact ? "min-h-9" : "min-h-11", "font-semibold uppercase tracking-[0.1em] transition-colors hover:border-signal hover:bg-signal hover:text-white")}
        >
          <span className="hidden sm:inline">Close</span>
          <X className="size-4 transition-transform duration-500 ease-expo group-hover:rotate-90" />
        </button>
      </header>

      {/* result selection: only when this project has more than one result */}
      {tabs.length > 0 && (
        <div className="relative z-10 border-b border-white/10 px-4 sm:px-8">
          <div role="tablist" aria-label="Search results" className="-mb-px flex gap-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((t, i) => {
              const on = t.id === (tab?.id ?? tabs[0].id);
              return (
                <button
                  key={t.id}
                  id={`result-tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  onClick={() => { if (multi && !on) { setTabId(t.id); setRevealed(false); setSerpDone(false); setRunId((r) => r + 1); scroller.current?.scrollTo({ top: 0 }); } }}
                  className={cn("relative inline-flex min-h-12 shrink-0 items-center gap-3 px-4 text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition-colors", on ? "text-white" : "text-white/55 hover:text-white")}
                >
                  <span className="tnum text-[0.7rem] text-signal">{String(i + 1).padStart(2, "0")}</span>
                  {t.label}
                  {on && <motion.span layoutId="result-tab" aria-hidden className="absolute inset-x-3 bottom-0 h-[2px] bg-signal" transition={{ duration: 0.5, ease: EASE }} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* stage */}
      <div ref={scroller} className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <AnimatePresence mode="wait" initial>
          <motion.div
            key={`${project.id}-${tab?.id ?? "single"}-${runId}`}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className={cn(compact ? "flex min-h-full flex-col px-4 py-3 sm:px-8" : "flex min-h-full flex-col px-4 py-8 sm:px-8 sm:py-12", multi || project.serp || project.aiAnswer || revealed ? "justify-start" : "justify-center")}
          >
            {multi && tab ? (
              <ResultStage project={project} tab={tab} onZoom={() => setLightbox(true)} />
            ) : project.serp || project.aiAnswer ? (
              <>
                {project.serp && (
                  <section aria-label="Google search">
                    {project.aiAnswer && <p className="label mx-auto mb-4 max-w-[64rem] text-mute">Searched on Google</p>}
                    <GoogleSerpAnimation
                      key={project.id}
                      project={project}
                      onDone={() => (project.aiAnswer ? setSerpDone(true) : setRevealed(true))}
                    />
                  </section>
                )}
                {project.aiAnswer && (!project.serp || serpDone) && (
                  <section ref={chatRef} aria-label="AI answer" className={project.serp ? "mt-16 scroll-mt-6" : ""}>
                    {project.serp && <p className="label mx-auto mb-4 max-w-[52rem] text-mute">Then asked in an AI assistant</p>}
                    <AiChatAnimation key={project.id} project={project} onDone={() => setRevealed(true)} />
                  </section>
                )}
                {revealed && <div className="mt-10"><ProjectInfo project={project} /></div>}
              </>
            ) : (
              <>
                <motion.div layout="position" transition={{ duration: 0.9, ease: EASE }} className="w-full">
              <GoogleSearchAnimation query={typedText(project)} label={project.evidence === "search-console" ? "Typing property" : "Typing keyword"} completed={revealed} onComplete={() => setRevealed(true)} />
            </motion.div>
            {revealed && (
              <div className="mt-10">
                <SearchResultViewer project={project} onZoom={() => setLightbox(true)} />
                <ProjectInfo project={project} />
              </div>
            )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* controls */}
      <footer className={cn("relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-void/80 px-4 backdrop-blur-md sm:px-8", compact ? "py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] [&_button]:!min-h-9" : "py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]")}>
        <div className="flex gap-2">
          <ControlButton onClick={() => go(-1)} disabled={!has} label={`Previous project: ${prev.name}`}>
            <ArrowLeft className="size-4" />
            <span className="hidden sm:inline">Previous</span>
          </ControlButton>
          <ControlButton onClick={() => go(1)} disabled={!has} label={`Next project: ${next.name}`}>
            <span className="hidden sm:inline">Next</span>
            <ArrowRight className="size-4" />
          </ControlButton>
        </div>
        <div className="flex flex-wrap gap-2">
          <ControlButton primary onClick={replay} label="Replay animation">
            <RotateCcw className="size-4" />
            <span className="hidden sm:inline">Replay</span>
            <span className="sm:hidden">Replay</span>
          </ControlButton>
        </div>
      </footer>

      <AnimatePresence>{lightbox && <Lightbox project={tab && tab.kind === "screenshot" ? asCapture(project, tab) : project} onClose={() => setLightbox(false)} />}</AnimatePresence>
    </motion.div>
  );
}
