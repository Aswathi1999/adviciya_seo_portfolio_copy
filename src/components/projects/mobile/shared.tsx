"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

/**
 * Building blocks of the phone presentations. Each platform (Google, Maps, Gemini, Grok, ChatGPT, Claude) has its own
 * component with its own look; they share only the plumbing here: the inline-markup renderer, the typing / streaming
 * sequence, and the card frame. Result data is never changed, only laid out for a phone.
 */

export type MItem = { t: string; hl?: boolean; chip?: string; extra?: string; sub?: MItem[] };
export type MBlock =
  | { k: "p"; t: string; chip?: string }
  | { k: "h"; t: string }
  | { k: "ul"; items: MItem[]; ordered?: boolean }
  | { k: "table"; head: string[]; rows: { cells: string[]; hl?: boolean }[] }
  | { k: "place"; name: string; photo?: string; badge?: string; meta?: string; lines?: string[]; rating?: string; kind?: string; status?: string; open?: boolean; hl?: boolean }
  | { k: "card"; no: number; name: string; thumb: string; badge?: { t: string; tone: "green" | "blue" | "grey" }; rating?: { v: string; n: string }; meta?: string; lead?: string[]; lines?: string[]; nonum?: boolean; bullets: string[]; plain?: string[]; foot?: string; link?: string; source?: { t: string; chip?: string; extra?: string }; hl?: boolean }
  | { k: "img"; src: string; w: number; h?: number };

export type Skin = {
  font: string;
  bg: string;
  ink: string;
  muted: string;
  rule: string;
  chip: string;
  card: string;
  bubble: string;
  link: string;
  /** brand highlight */
  hlBg: string;
  hlRing: string;
};

export const BRAND_HL = { hlBg: "rgba(230,57,63,0.10)", hlRing: "rgba(230,57,63,0.55)" };

/** **bold**, ==highlight==, __underline__, //italic//, `code`, {{source chip}}; ^?x marks and @@icons are dropped, "\n" is a space */
export function Rich({ src, skin, icons }: { src: string; skin: Skin; icons?: Record<string, { src: string }> }) {
  const clean = src.replace(/\^\?\S*/g, "").replace(/\n/g, " ");
  const parts = clean.split(/(\*\*|==|__|\/\/|`|\{\{[^}]*\}\}|@@\w+)/);
  let b = false;
  let h = false;
  let u = false;
  let it = false;
  let code = false;
  const out: ReactNode[] = [];
  parts.forEach((p, i) => {
    if (p === "**") { b = !b; return; }
    if (p === "==") { h = !h; return; }
    if (p === "__") { u = !u; return; }
    if (p === "//") { it = !it; return; }
    if (p === "`") { code = !code; return; }
    if (!p) return;
    if (p.startsWith("{{")) {
      out.push(<span key={i} className="mx-0.5 inline-block rounded-md px-1.5 py-px align-middle text-[0.72em] leading-snug" style={{ background: skin.chip, color: skin.muted }}>{p.slice(2, -2).replace(/==/g, "")}</span>);
      return;
    }
    if (p.startsWith("@@")) {
      const ic = icons?.[p.slice(2)];
      if (ic) {
        // eslint-disable-next-line @next/next/no-img-element
        out.push(<img key={i} src={ic.src} alt="" draggable={false} className="mx-0.5 inline-block h-[1.1em] w-auto align-[-0.2em]" />);
      }
      return;
    }
    const style: CSSProperties = {};
    if (b) style.fontWeight = 700;
    if (it) style.fontStyle = "italic";
    if (u) { style.textDecoration = "underline"; style.textDecorationStyle = "dotted"; style.textUnderlineOffset = "3px"; }
    if (code) { style.fontFamily = "ui-monospace, Consolas, monospace"; style.fontSize = "0.9em"; style.background = skin.chip; style.borderRadius = "5px"; style.padding = "0 0.3em"; }
    if (h) { style.background = skin.hlBg; style.boxShadow = `0 0 0 1.5px ${skin.hlRing}`; style.borderRadius = "5px"; style.padding = "0 0.1em"; }
    out.push(<span key={i} style={style}>{p}</span>);
  });
  return <>{out}</>;
}

export type ChatPhase = "typing" | "sent" | "thinking" | "streaming" | "done";

/** the same beats as the desktop replays: the question is typed, sent, the assistant thinks, then the answer arrives block by block */
export function useChatSequence({ query, count, onDone }: { query: string; count: number; onDone: () => void }) {
  const reduced = useReducedMotion();
  const { typed, done: typedDone } = useTypingAnimation(query, { instant: !!reduced, startDelay: 700 });
  const [phase, setPhase] = useState<ChatPhase>(reduced ? "done" : "typing");
  const [shown, setShown] = useState(reduced ? count : 0);
  const cb = useRef(onDone);
  cb.current = onDone;

  useEffect(() => {
    if (!reduced) return;
    setPhase("done");
    setShown(count);
    const t = window.setTimeout(() => cb.current(), 200);
    return () => window.clearTimeout(t);
  }, [reduced, count]);

  useEffect(() => {
    if (reduced) return;
    let t: number | undefined;
    if (phase === "typing" && typedDone) t = window.setTimeout(() => setPhase("sent"), 600);
    else if (phase === "sent") t = window.setTimeout(() => setPhase("thinking"), 650);
    else if (phase === "thinking") t = window.setTimeout(() => setPhase("streaming"), 1300);
    else if (phase === "streaming") {
      if (shown < count) t = window.setTimeout(() => setShown((v) => v + 1), shown === 0 ? 150 : 700);
      else t = window.setTimeout(() => setPhase("done"), 500);
    } else if (phase === "done") t = window.setTimeout(() => cb.current(), 3200);
    return () => { if (t) window.clearTimeout(t); };
  }, [phase, typedDone, shown, count, reduced]);

  return { typed, phase, shown, sent: phase !== "typing", answering: phase === "streaming" || phase === "done", done: phase === "done" };
}

/** keeps the newest block in view while the answer streams in (the viewer's own scroller does the scrolling) */
export function useFollowTail(active: boolean, dep: number) {
  const tail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (active) tail.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [active, dep]);
  return tail;
}

/** the phone "device" card every platform sits in: full width of the viewer, natural height */
export function MobileFrame({ label, skin, children }: { label: string; skin: Pick<Skin, "bg" | "ink" | "font">; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="mx-auto w-full overflow-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]" style={{ background: skin.bg, color: skin.ink, fontFamily: skin.font }}>
      {children}
    </div>
  );
}
