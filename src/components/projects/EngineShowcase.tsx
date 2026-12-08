"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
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
      </div>
    );
  }

  return (
    <div id="engine-stage" className="mx-auto w-full max-w-[64rem]">
      <p className="sr-only">{gallery.label}</p>
      <div>
        <div>
          {shot.kind === "chat" && gallery.id === "gemini" && <GeminiReplay key={key} shot={shot} onDone={finish} instant={idx > 0} />}
          {gallery.id === "grok" && <GrokReplay key={key} shot={shots[idx] as (typeof grokShots)[number]} onDone={finish} instant={idx > 0} />}
          {gallery.id === "serp" && <SameHeight key={key}><SerpPageReplay shot={shots[idx] as (typeof serpShots)[number]} onDone={finish} /></SameHeight>}
          {gallery.id === "gmb" && <SameHeight key={key}><MapsPageReplay shot={shots[idx] as (typeof mapsShots)[number]} onDone={finish} /></SameHeight>}
          {gallery.id === "claude" && <ClaudeReplay key={key} shot={shots[idx] as unknown as ClaudeShot} onDone={finish} instant={idx > 0} />}
          {gallery.id === "chatgpt" && <ChatGptReplay key={key} shot={shots[idx] as (typeof chatgptShots)[number]} onDone={finish} instant={idx > 0} />}
        </div>
      </div>
    </div>
  );
}
