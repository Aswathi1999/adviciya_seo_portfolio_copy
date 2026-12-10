"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Search } from "lucide-react";
import type { EngineGallery } from "@/data/replays";
import { GeminiReplay } from "./replay/GeminiReplay";
import { GrokReplay } from "./replay/GrokReplay";
import { SerpPageReplay } from "./replay/SerpReplay";
import { MapsPageReplay } from "./replay/MapsPageReplay";
import { ChatGptReplay } from "./replay/ChatGptReplay";
import { useCompact } from "@/hooks/useCompact";
import { GoogleMobileResults } from "./mobile/GoogleMobileResults";
import { GoogleMapsMobileResults } from "./mobile/GoogleMapsMobileResults";
import { GeminiMobileResults, GrokMobileResults, ChatGptMobileResults, ClaudeMobileResults } from "./mobile/AiMobileViews";
import type { ChatShot } from "@/data/replays";
import { ClaudeReplay } from "./replay/ClaudeReplay";
import type { ClaudeShot } from "@/data/adviciya-claude";
import { chatgptShots } from "@/data/replay-chatgpt";
import { grokShots } from "@/data/replay-grok";
import { serpShots } from "@/data/replay-serp";
import { mapsShots } from "@/data/replay-maps";

/** Search and Maps pages are shown at the same frame height as the chat pages; anything taller scrolls inside. */
function SameHeight({ children }: { children: React.ReactNode }) {
  const compact = useCompact();
  const ref = useRef<HTMLDivElement>(null);
  const [bg, setBg] = useState("#fff");
  useEffect(() => {
    const page = ref.current?.firstElementChild as HTMLElement | null;
    if (page) setBg(getComputedStyle(page).backgroundColor);
  }, []);
  return (
    <div ref={ref} className="mx-auto w-full max-w-[64rem] overflow-y-auto overflow-x-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)] [scrollbar-width:none] [&>*]:!rounded-none [&>*]:!shadow-none [&>*]:!max-w-none" style={{ height: compact ? undefined : "max(20rem, calc(100vh - 215px))", background: bg }}>
      {children}
    </div>
  );
}

const HOLD_MS = 3500;

const OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Side panel (large screens): the engine's searches as a vertical timeline. The line fills red as the replay moves down it,
 * the active search is a glowing card that shimmers while its page plays and counts down to the next one when finished,
 * searches already shown are ticked, and any of them can be clicked to play it.
 */
function KeywordRail({ queries, idx, finished, seen, onPick, reduced }: { queries: string[]; idx: number; finished: boolean; seen: number[]; onPick: (i: number) => void; reduced: boolean }) {
  const n = queries.length;
  const box = useRef<HTMLElement>(null);
  const [h, setH] = useState(0);
  const [maxH, setMaxH] = useState<number | undefined>(undefined);
  // the panel is vertically centred in the visible area: a sticky `top` of 50% of the scroll area minus half its own height.
  // On a short window the list is taller than that area: it is then capped to the area and scrolls inside itself.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const scroller = el.parentElement?.closest<HTMLElement>(".overflow-y-auto") ?? null;
    const measure = () => {
      setH(el.offsetHeight);
      if (scroller) setMaxH(Math.max(160, scroller.clientHeight - 32));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (scroller) ro.observe(scroller);
    return () => ro.disconnect();
  }, [n]);
  // keep the search that is playing in the middle of the list, so it is never cut off when the list scrolls
  useEffect(() => {
    const el = box.current;
    const on = el?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!el || !on || el.scrollHeight <= el.clientHeight + 1) return;
    const d = on.getBoundingClientRect().top - el.getBoundingClientRect().top - (el.clientHeight / 2 - on.offsetHeight / 2);
    el.scrollBy({ top: d, behavior: reduced ? "auto" : "smooth" });
  }, [idx, reduced]);
  if (n < 2) return null;
  return (
    <aside ref={box} aria-label="Searches shown" className="sticky hidden self-start overflow-y-auto overscroll-contain [scrollbar-width:none] lg:block [&::-webkit-scrollbar]:hidden" style={{ top: `max(1rem, calc(50% - ${h / 2}px))`, maxHeight: maxH }}>
      <div className="relative pl-7">
        {/* the timeline: a faint track, filled in red up to the search on screen */}
        <span aria-hidden className="absolute bottom-6 left-[0.55rem] top-6 w-px bg-white/10" />
        <motion.span
          aria-hidden
          className="absolute left-[0.55rem] top-6 w-px origin-top bg-gradient-to-b from-signal to-signal/40 shadow-[0_0_10px_rgba(230,57,63,0.8)]"
          style={{ bottom: "1.5rem" }}
          initial={false}
          animate={{ scaleY: idx / (n - 1) }}
          transition={{ duration: reduced ? 0 : 0.7, ease: OUT }}
        />

        <ol className="space-y-1.5">
          {queries.map((q, i) => {
            const on = i === idx;
            const done = seen.includes(i) && !on;
            return (
              <motion.li
                key={q}
                initial={reduced ? false : { opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: OUT, delay: reduced ? 0 : 0.1 + i * 0.07 }}
                className="relative"
              >
                {/* node on the timeline */}
                <span aria-hidden className={`absolute -left-7 top-1/2 grid size-[1.15rem] -translate-y-1/2 place-items-center rounded-full border transition-colors duration-500 ${on ? "border-signal bg-signal" : done ? "border-signal/50 bg-signal/15" : "border-white/20 bg-void"}`}>
                  {on && !reduced && <motion.span className="absolute inset-0 rounded-full border border-signal" animate={{ scale: [1, 2.3], opacity: [0.7, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} />}
                  {done && <Check className="size-2.5 text-signal" strokeWidth={3.5} />}
                  {on && <span className="size-1.5 rounded-full bg-white" />}
                </span>

                <button
                  type="button"
                  onClick={() => onPick(i)}
                  aria-current={on ? "true" : undefined}
                  className={`group relative block w-full overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-[background-color,border-color,box-shadow] duration-500 ${on ? "border-signal/60 bg-gradient-to-r from-signal/25 via-signal/10 to-transparent shadow-[0_0_28px_-8px_rgba(230,57,63,0.7)]" : "border-transparent hover:border-white/15 hover:bg-white/[0.04]"}`}
                >
                  {/* a light sweeps the active card while its page is still playing */}
                  {on && !finished && !reduced && (
                    <motion.span aria-hidden className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent" initial={{ x: "-120%" }} animate={{ x: "420%" }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }} />
                  )}
                  <span className="relative flex items-start gap-2.5">
                    <Search aria-hidden className={`mt-[0.2rem] size-3.5 shrink-0 transition-colors duration-500 ${on ? "text-signal" : "text-white/30 group-hover:text-white/70"}`} strokeWidth={2.4} />
                    <motion.span animate={{ x: on ? 2 : 0 }} transition={{ duration: reduced ? 0 : 0.45, ease: OUT }} className={`min-w-0 flex-1 text-[0.85rem] leading-snug transition-colors duration-500 ${on ? "font-semibold text-white" : done ? "text-white/70" : "text-mute group-hover:text-white"}`}>
                      {q}
                    </motion.span>
                    {!on && <ArrowUpRight aria-hidden className="mt-0.5 size-3.5 shrink-0 -translate-x-1 text-white/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-white/60" />}
                  </span>
                  {/* active card: the loop's countdown while the finished page holds, a running bar while it plays */}
                  {on && (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
                      {finished ? (
                        <motion.span key="hold" className="block h-full origin-left bg-signal" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduced ? 0 : HOLD_MS / 1000, ease: "linear" }} />
                      ) : (
                        !reduced && <motion.span key="run" className="block h-full w-1/3 bg-signal" initial={{ x: "-100%" }} animate={{ x: "300%" }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} />
                      )}
                    </span>
                  )}
                </button>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}

/** Small screens: the same keywords as a sideways strip under the animation (there is no room beside it). */
function KeywordStrip({ queries, idx, onPick }: { queries: string[]; idx: number; onPick: (i: number) => void }) {
  const cur = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // keep the active keyword in view inside the strip only; never scroll the page
    const el = cur.current;
    const box = el?.parentElement;
    if (el && box) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
  }, [idx]);
  if (queries.length < 2) return null;
  return (
    <nav aria-label="Searches shown" className="mt-4 lg:hidden">
      <div className="-mx-1 flex gap-2 overflow-x-auto overscroll-x-contain px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {queries.map((q, i) => {
          const on = i === idx;
          return (
            <button
              key={q}
              ref={on ? cur : undefined}
              type="button"
              onClick={() => onPick(i)}
              aria-current={on ? "true" : undefined}
              className={`min-h-9 shrink-0 rounded-full border px-3.5 py-1.5 text-left text-[0.8rem] leading-tight transition-colors duration-300 ${on ? "border-signal bg-signal/15 text-white" : "border-white/15 text-mute hover:border-white/40 hover:text-white"}`}
            >
              {q}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/** Engines whose pages were rebuilt to their own captures carry their own shot data (each has a `query`). */
const OWN_SHOTS: Record<string, { query: string }[]> = { grok: grokShots, serp: serpShots, gmb: mapsShots, chatgpt: chatgptShots };

/**
 * One engine's searches, replayed live: the query is typed into that engine's own box, the page responds,
 * and Tora is highlighted as it appears. It then moves to the next query on its own; chips let anyone jump,
 * and the button pauses. Every page is rebuilt from the transcribed capture, never shown as an image.
 */
export function EngineShowcase({ gallery, onDone }: { gallery: EngineGallery; onDone: () => void }) {
  const compact = useCompact();
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [finished, setFinished] = useState(false);
  const shots = (gallery as { own?: { query: string }[] }).own ?? OWN_SHOTS[gallery.id] ?? gallery.shots;
  const shot = shots[idx] as typeof gallery.shots[number];
  const doneCb = useRef(onDone);
  doneCb.current = onDone;
  const told = useRef(false);

  const finish = useCallback(() => {
    setFinished(true);
    if (!told.current) {
      told.current = true;
      doneCb.current();
    }
  }, []);

  // hold the finished page, then move on to the next query
  useEffect(() => {
    if (!finished || reduced) return;
    const t = window.setTimeout(() => {
      setIdx((i) => (i + 1) % shots.length);
      setFinished(false);
    }, HOLD_MS);
    return () => window.clearTimeout(t);
  }, [finished, reduced, idx, shots.length]);

  // a new query starts at the top of the page
  useEffect(() => {
    if (idx === 0) return;
    document.getElementById("engine-stage")?.closest<HTMLElement>(".overflow-y-auto")?.scrollTo({ top: 0, behavior: "smooth" });
  }, [idx]);

  const key = `${gallery.id}-${idx}`;
  const [seen, setSeen] = useState<number[]>([]);
  useEffect(() => {
    if (finished) setSeen((a) => (a.includes(idx) ? a : [...a, idx]));
  }, [finished, idx]);
  const queries = shots.map((x) => (x as { query: string }).query);
  const pick = (i: number) => {
    if (i === idx) return;
    setIdx(i);
    setFinished(false);
  };

  /** Phones get a native phone presentation of each platform, built from the same result data; desktop keeps the replays below. */
  if (compact) {
    const own = shots[idx] as unknown;
    return (
      <div id="engine-stage" className="mx-auto w-full max-w-[34rem]">
        <p className="sr-only">{gallery.label}</p>
        {gallery.id === "serp" && <GoogleMobileResults key={key} shot={own as (typeof serpShots)[number]} onDone={finish} />}
        {gallery.id === "gmb" && <GoogleMapsMobileResults key={key} shot={own as (typeof mapsShots)[number]} onDone={finish} />}
        {gallery.id === "gemini" && <GeminiMobileResults key={key} shot={own as ChatShot} onDone={finish} />}
        {gallery.id === "grok" && <GrokMobileResults key={key} shot={own as (typeof grokShots)[number]} onDone={finish} />}
        {gallery.id === "chatgpt" && <ChatGptMobileResults key={key} shot={own as (typeof chatgptShots)[number]} onDone={finish} />}
        {gallery.id === "claude" && <ClaudeMobileResults key={key} shot={own as ClaudeShot} onDone={finish} />}
        <KeywordStrip queries={queries} idx={idx} onPick={pick} />
      </div>
    );
  }

  return (
    <div id="engine-stage" className={`mx-auto w-full max-w-[64rem] ${queries.length > 1 ? "lg:grid lg:max-w-[84rem] lg:grid-cols-[14rem_minmax(0,64rem)] lg:justify-center lg:gap-10" : ""}`}>
      <p className="sr-only">{gallery.label}</p>
      <KeywordRail queries={queries} idx={idx} finished={finished} seen={seen} onPick={pick} reduced={!!reduced} />
      <div className="min-w-0">
        <div>
          {shot.kind === "chat" && gallery.id === "gemini" && <GeminiReplay key={key} shot={shot} onDone={finish} instant={idx > 0} />}
          {gallery.id === "grok" && <GrokReplay key={key} shot={shots[idx] as (typeof grokShots)[number]} onDone={finish} instant={idx > 0} />}
          {gallery.id === "serp" && <SameHeight key={key}><SerpPageReplay shot={shots[idx] as (typeof serpShots)[number]} onDone={finish} /></SameHeight>}
          {gallery.id === "gmb" && <SameHeight key={key}><MapsPageReplay shot={shots[idx] as (typeof mapsShots)[number]} onDone={finish} /></SameHeight>}
          {gallery.id === "claude" && <ClaudeReplay key={key} shot={shots[idx] as unknown as ClaudeShot} onDone={finish} instant={idx > 0} />}
          {gallery.id === "chatgpt" && <ChatGptReplay key={key} shot={shots[idx] as (typeof chatgptShots)[number]} onDone={finish} instant={idx > 0} />}
        </div>
      </div>
      <div className="min-w-0 lg:col-start-2"><KeywordStrip queries={queries} idx={idx} onPick={pick} /></div>
    </div>
  );
}
