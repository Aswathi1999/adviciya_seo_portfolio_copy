"use client";
import { useCompact } from "@/hooks/useCompact";
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Geist } from "next/font/google";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Mic, Plus } from "lucide-react";
import { tokenize, wordsOf, type Tok } from "@/data/replays";
import type { GBlock, GItem, GrokParams, GrokShot, GTableBlock } from "@/data/replay-grok";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { HlBox } from "./shared";

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

/** Backward-compatible extensions (used by the Vilvex captures); the Tora shots use none of them. */
export type GBlockX = Exclude<GBlock, { k: "p" }> | { k: "p"; t: string; nw?: boolean } | { k: "ol"; items: GItem[] };
export type GrokParamsX = GrokParams & {
  /** text of the previous prompt peeking in the sliver at the top: [text, y of its centre in capture px]; the sliver is then anchored to the top */
  sliverText?: [string, number];
  /** no scroll-to-bottom button in the finished capture */
  noBtn?: boolean;
  /** font size of the thought line (capture 100%-px), default 15 */
  thinkFs?: number;
  /** extra shift of the bullet / number marker against its text (100%-Grok px, negative = further left) */
  dotDx?: number;
  /** extra top offset of the bullet dot (100%-Grok px) */
  dotDy?: number;
};
export type GrokShotX = Omit<GrokShot, "blocks" | "p"> & {
  blocks: GBlockX[];
  p: GrokParamsX;
  /** blue "New" divider between the prompt and the thought line */
  newDiv?: boolean;
  /** thought line without the chevron ("Working for 19s") */
  plainThink?: boolean;
  /** "Searched the web <favicons> 22 sources" row under the thought line */
  sources?: { label: string; count: string; globe: string; img: string; imgW: number; imgH: number };
  /** inline icons: a word `@@name` in the text renders this image (w/h in 100%-Grok px) */
  icons?: Record<string, { src: string; w: number; h: number }>;
  /** row under the finished answer: source favicons + count + the little action icons (images cropped from the capture); gap = px above it */
  actions?: { favs: string; favsW: number; favsH: number; count: string; icons: string; iconsW: number; iconsH: number; gap?: number; fs?: number };
  /** suggested follow-up pills, right-aligned above the prompt box once the answer is complete */
  chips?: string[];
};

const LINK = "#1d8bfe";

type Phase = "typing" | "sent" | "thinking" | "streaming" | "done";

const BG = "#f9f8f7";
const SURFACE = "#fefefc";
const INK = "#383735";
const INK_BOLD = "#2a2a29";
const LINE = "#eae9e8";
const MUTED = "#5e5d5d";
const HOLD = "#a1a1a0";
const DOT = "#7b7a79";
/** Geist runs a touch wider than Grok's face: type is trimmed by this much so line breaks stay put. */
const TRIM = 0.962;

const tcache = new Map<string, Tok[]>();
const toks = (src: string) => {
  let t = tcache.get(src);
  if (!t) tcache.set(src, (t = tokenize(src)));
  return t;
};

/** Marked-up text, revealed word by word. `==x==` (a Tora mention) gets the red border, nothing else changes. */
function Txt({ src, budget, icons }: { src: string; budget: number; icons?: GrokShotX["icons"] }) {
  if (budget <= 0) return null;
  let seen = 0;
  const out: React.ReactNode[] = [];
  let run: React.ReactNode[] = [];
  const flush = (k: number) => {
    if (run.length) out.push(<span key={`h${k}`} className="grok-mark">{run}</span>);
    run = [];
  };
  const tk = toks(src);
  for (let i = 0; i < tk.length; i++) {
    const x = tk[i];
    if (!x.ws) {
      if (seen >= budget) break;
      seen++;
    }
    let el: React.ReactNode;
    if (x.ws) el = x.t.includes("\n") ? <br key={i} /> : <Fragment key={i}>{x.t}</Fragment>;
    else if (x.t.startsWith("@@") && icons?.[x.t.slice(2)]) {
      const ic = icons[x.t.slice(2)];
      // eslint-disable-next-line @next/next/no-img-element
      el = <img key={i} src={ic.src} alt="" style={{ display: "inline-block", width: `${ic.w / 16}em`, height: `${ic.h / 16}em`, verticalAlign: "-0.17em" }} />;
    } else {
      el = x.b ? <strong key={i} style={{ fontWeight: 600, color: INK_BOLD }}>{x.t}</strong> : <Fragment key={i}>{x.t}</Fragment>;
      if (x.u) el = <span key={i} style={{ color: LINK }}>{el}</span>;
    }
    if (x.h) run.push(el);
    else (flush(i), out.push(el));
  }
  flush(tk.length);
  return <>{out}</>;
}

const itemWords = (it: GItem): number => wordsOf(it.t) + (it.sub ?? []).reduce((n, s) => n + itemWords(s), 0);
const tableWords = (b: GTableBlock) => b.head.reduce((n, c) => n + wordsOf(c), 0) + b.rows.reduce((n, r) => n + r.cells.reduce((m, c) => m + wordsOf(c), 0), 0);
function blockWords(b: GBlockX): number {
  switch (b.k) {
    case "p":
    case "h":
      return wordsOf(b.t);
    case "ul":
    case "ol":
      return b.items.reduce((n, i) => n + itemWords(i), 0);
    case "table":
      return tableWords(b);
  }
}
const totalWords = (shot: GrokShotX) => shot.blocks.reduce((n, b) => n + blockWords(b), 0);

export function GrokReplay({ shot, onDone, instant = false }: { shot: GrokShotX; onDone: () => void; instant?: boolean }) {
  const reduced = useReducedMotion();
  const { W, H, z, L, bubbleTop, boxTop, sliver, strip, caret, sliverText, noBtn, thinkFs = 15, dotDx = 0, dotDy = 0 } = shot.p;
  /** capture pixels -> container-width units */
  const compact = useCompact();
  const FH = compact ? `min(max(18rem, calc(100dvh - 215px)), ${((H / W) * 100).toFixed(3)}cqw)` : `max(20rem, calc(100vh - 215px))`;
  const A = (px: number) => `calc(var(--fh) - ${((H - px) / W * 100).toFixed(3)}cqw)`;
  const c = (px: number) => `${((px / W) * 100).toFixed(3)}cqw`;
  /** a 100%-Grok pixel at this capture's zoom */
  const s = (px: number) => c(px * z);
  const fs = (px: number) => c(px * z * TRIM);

  const { typed, done: typedDone } = useTypingAnimation(shot.query, { instant: !!reduced, startDelay: 700 });
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [shown, setShown] = useState(0);
  const [off, setOff] = useState(0);
  const total = useMemo(() => totalWords(shot), [shot]);
  const cb = useRef(onDone);
  cb.current = onDone;
  const tail = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const flow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) {
      setShown(total);
      setPhase("done");
      const t = window.setTimeout(() => cb.current(), 200);
      return () => window.clearTimeout(t);
    }
  }, [reduced, total]);

  useEffect(() => {
    if (reduced) return;
    if (phase === "typing" && typedDone) {
      const t = window.setTimeout(() => setPhase("sent"), 600);
      return () => window.clearTimeout(t);
    }
    if (phase === "sent") {
      const t = window.setTimeout(() => setPhase("thinking"), 650);
      return () => window.clearTimeout(t);
    }
    if (phase === "thinking") {
      const t = window.setTimeout(() => setPhase("streaming"), 1400);
      return () => window.clearTimeout(t);
    }
    if (phase === "streaming") {
      let n = 0;
      let t: number;
      const step = () => {
        n += 1;
        setShown(n);
        if (n >= total) {
          setPhase("done");
          window.setTimeout(() => cb.current(), 900);
          return;
        }
        t = window.setTimeout(step, 10 + Math.random() * 26);
      };
      t = window.setTimeout(step, 60);
      return () => window.clearTimeout(t);
    }
  }, [phase, typedDone, reduced, total]);


  /* like the real chat: while the answer streams the page scrolls so its newest line stays above the prompt box;
     once it is complete it rests exactly where the capture was taken. */
  useLayoutEffect(() => {
    const el = flow.current;
    const r = root.current;
    if (!el || !r) return;
    if (phase === "done") return setOff(0);
    if (phase !== "streaming") return;
    const k = W / r.clientWidth;
    const bottom = bubbleTop + el.offsetHeight * k;
    const viewH = r.clientHeight * k; // the frame is never taller than the screen: the prompt box is pinned to its bottom
    setOff(Math.min(0, boxTop - (H - viewH) - 4 * z - bottom));
  }, [shown, phase, W, bubbleTop, boxTop, z]);

  const sent = phase !== "typing";
  const answering = phase === "streaming" || phase === "done";
  let used = 0;
  const txt = (src: string, budget: number) => <Txt src={src} budget={budget} icons={shot.icons} />;
  const take = (src?: string) => {
    if (!src) return 0;
    const b = shown - used;
    used += wordsOf(src);
    return b;
  };

  const renderItems = (items: GItem[], gap: number, ordered = false) => {
    const done = (it: GItem, start: number) => shown - start >= itemWords(it);
    return items.map((it, j) => {
      const start = used;
      const w = take(it.t);
      if (!(w > 0)) {
        (it.sub ?? []).forEach((x) => take(x.t));
        return null;
      }
      return (
        <li key={j} style={{ position: "relative", listStyle: "none", marginTop: j ? s(gap) : 0, whiteSpace: it.nw ? "nowrap" : undefined }}>
          {ordered ? (
            <span aria-hidden style={{ position: "absolute", right: "100%", marginRight: s(9 - dotDx), top: 0, color: MUTED, whiteSpace: "nowrap" }}>{j + 1}.</span>
          ) : (
            <span aria-hidden style={{ position: "absolute", left: s(-19.5 + dotDx), top: s(9.5 + dotDy), width: s(5), height: s(5), borderRadius: "50%", background: DOT }} />
          )}
          {txt(it.t, w)}
          {it.sub && it.sub.length > 0 && <ul style={{ paddingLeft: s(28), margin: `${s(8)} 0 0` }}>{renderItems(it.sub, 8)}</ul>}
          {it.hl && done(it, start) && <span aria-hidden className="pointer-events-none absolute" style={{ inset: `${s(-4)} ${s(-3)} ${s(-4)} ${s(-24)}` }}><HlBox on={done(it, start)} radius={8} delay={0.1} /></span>}
        </li>
      );
    });
  };

  const renderTable = (b: GTableBlock) => {
    const hw = b.head.map(take);
    if (!(hw[0] > 0)) {
      b.rows.forEach((r) => r.cells.forEach(take));
      return null;
    }
    const pad = b.colX[0];
    const edges = [0, b.colX[1] - pad, b.colX[2] - pad];
    const widths = b.colX.length > 2 ? [edges[1], edges[2] - edges[1], 1400] : [edges[1], 1400];
    const line = 24;
    const cell = (i: number): React.CSSProperties => ({ flex: `0 0 ${c(widths[i])}`, paddingLeft: c(pad), color: i ? "#4b4a48" : undefined, lineHeight: s(line), whiteSpace: "nowrap" });
    return (
      <div style={{ position: "relative", borderRadius: s(16), border: `1px solid #e7e6e4`, background: SURFACE, overflow: "hidden", fontSize: fs(16) }}>
        <div style={{ display: "flex", alignItems: "center", height: s(43), fontWeight: 600, color: INK_BOLD }}>
          {b.head.map((h, i) => <div key={i} style={cell(i)}>{txt(h, hw[i])}</div>)}
        </div>
        {b.rows.map((r, ri) => {
          const ws = r.cells.map(take);
          if (!ws.some((x) => x > 0)) return null;
          const open = b.openRow && ri === b.rows.length - 1;
          const full = r.cells.every((x, i) => ws[i] >= wordsOf(x));
          return (
            <div key={ri} style={{ position: "relative", display: "flex", alignItems: open ? "flex-start" : "center", borderTop: `${c(1)} solid ${LINE}`, padding: `${s(10.3)} 0`, minHeight: open ? s(24 * 5 + 22) : undefined }}>
              {r.cells.map((x, i) => <div key={i} style={cell(i)}>{txt(x, ws[i])}</div>)}
              {r.hl && full && <span aria-hidden className="pointer-events-none absolute" style={{ inset: s(1) }}><HlBox on={full} radius={10} delay={0.1} /></span>}
            </div>
          );
        })}
        {b.scrollbar && (
          <div style={{ position: "relative", height: s(17) }}>
            <span aria-hidden style={{ position: "absolute", left: s(b.scrollbar[0]) , top: s(4), height: s(9.5), width: c(b.scrollbar[1] - b.scrollbar[0]), borderRadius: 99, background: "#d1d0ce" }} />
            <span aria-hidden style={{ position: "absolute", left: c(4), top: s(3), borderStyle: "solid", borderWidth: `${s(6.5)} ${s(9)} ${s(6.5)} 0`, borderColor: "transparent #d6d5d3 transparent transparent" }} />
            <span aria-hidden style={{ position: "absolute", right: c(4), top: s(3), borderStyle: "solid", borderWidth: `${s(6.5)} 0 ${s(6.5)} ${s(9)}`, borderColor: "transparent transparent transparent #e6e5e3" }} />
          </div>
        )}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0" style={{ width: s(34), background: `linear-gradient(90deg, rgba(254,254,252,0), ${SURFACE})` }} />
      </div>
    );
  };

  let prev = "";
  const blocks = answering
    ? shot.blocks.map((b, i) => {
        let el: React.ReactNode = null;
        const mt = i === 0 ? 0 : prev === "h" ? s(5) : b.k === "h" ? s(28.5) : s(16);
        switch (b.k) {
          case "p": {
            const w = take(b.t);
            if (w > 0) el = <p key={i} style={{ marginTop: mt, lineHeight: s(24), whiteSpace: b.nw ? "nowrap" : undefined }}>{txt(b.t, w)}</p>;
            break;
          }
          case "h": {
            const w = take(b.t);
            if (w > 0) el = <h3 key={i} style={{ marginTop: mt, fontSize: fs(18), lineHeight: s(28), fontWeight: 600, color: INK_BOLD }}>{txt(b.t, w)}</h3>;
            break;
          }
          case "ul": {
            const items = renderItems(b.items, 8);
            if (items.some(Boolean)) el = <ul key={i} style={{ marginTop: mt, paddingLeft: s(28), lineHeight: s(24) }}>{items}</ul>;
            break;
          }
          case "ol": {
            const items = renderItems(b.items, 8, true);
            if (items.some(Boolean)) el = <ol key={i} style={{ marginTop: mt, paddingLeft: s(28), lineHeight: s(24) }}>{items}</ol>;
            break;
          }
          case "table": {
            const t = renderTable(b);
            if (t) el = <div key={i} style={{ marginTop: mt }}>{t}</div>;
            break;
          }
        }
        if (el) prev = b.k;
        return el;
      })
    : null;

  const bw = 762 * z;
  const bh = 57 * z;
  const bl = L - 16 * z;
  const showBtn = answering && !noBtn && (phase === "done" || off < 0);

  return (
    <motion.div
      ref={root}
      initial={instant ? false : { opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className="relative mx-auto w-full max-w-[56rem] overflow-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]"
      style={{ background: BG, color: INK, containerType: "inline-size", ...(compact ? { aspectRatio: `${W} / ${H}`, maxHeight: "max(18rem, calc(100dvh - 215px))" } : { height: FH }), ["--fh" as string]: FH, fontFamily: `${geist.style.fontFamily}, system-ui, sans-serif` }}
    >
      <div className="absolute inset-0" style={{ fontSize: fs(16), lineHeight: s(24) }}>
      <style>{`.grok-mark{background:linear-gradient(rgba(230,57,63,.17),rgba(230,57,63,.17)) no-repeat left center/100% 100%;animation:mark-in .8s cubic-bezier(.16,1,.3,1) both;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:0 1px;margin:0 -1px}`}</style>

      {strip ? <span aria-hidden className="absolute inset-x-0 bottom-0" style={{ height: c(strip), background: "linear-gradient(90deg,#d9dde6,#e9e6e1 55%,#efe5d6)" }} /> : null}
      {sliver && answering && (
        <span aria-hidden className="absolute" style={{ left: c(sliver[0]), width: c(sliver[1]), top: sliverText ? c(sliver[2] - 60) : A(sliver[2] - 60), height: c(60), borderRadius: `0 0 ${s(18)} ${s(18)}`, background: SURFACE, boxShadow: "0 1px 4px rgba(0,0,0,.07)" }}>
          {sliverText && <span className="absolute inset-x-0 text-center whitespace-nowrap" style={{ top: c(60 - (sliver[2] - sliverText[1])), transform: "translateY(-50%)", color: "#4a4948", fontSize: fs(15.1), lineHeight: 1 }}>{sliverText[0]}</span>}
        </span>
      )}

      {/* chat column, clipped where the prompt box sits */}
      <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: A(boxTop + 22 * z) }}>
        <div ref={flow} style={{ position: "absolute", left: c(L), width: s(730), top: c(bubbleTop), transform: `translateY(${c(off)})`, transition: "transform .18s linear" }}>
          {sent && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }} className="flex justify-end">
              <span style={{ background: "#edebe8", color: INK_BOLD, height: s(48), lineHeight: s(48), padding: `0 ${s(16)}`, borderRadius: s(24), fontSize: fs(16), whiteSpace: "nowrap" }}>{shot.query}</span>
            </motion.div>
          )}

          {sent && shot.newDiv && (
            <div style={{ marginTop: s(18), height: s(24), display: "flex", alignItems: "center", gap: s(14), color: LINK, fontSize: fs(15) }}>
              <span style={{ flex: 1, height: 1, background: LINE }} />
              New
              <span style={{ flex: 1, height: 1, background: LINE }} />
            </div>
          )}

          {sent && (
            <div style={{ marginTop: shot.newDiv ? s(17.5) : s(16), paddingBottom: answering ? s(13) : 0, borderBottom: answering ? `1px solid ${LINE}` : "none", color: MUTED, fontSize: fs(thinkFs), lineHeight: s(24), display: "flex", alignItems: "center", gap: s(4) }}>
              {answering ? (
                <>
                  <span>{shot.think}</span>
                  {!shot.plainThink && <ChevronRight aria-hidden style={{ width: s(14), height: s(14), marginTop: s(1) }} strokeWidth={1.8} />}
                </>
              ) : (
                <span role="status" className="animate-pulse">Thinking</span>
              )}
            </div>
          )}

          {answering && shot.sources && (
            <div style={{ marginTop: s(11), display: "flex", alignItems: "center", color: MUTED, fontSize: fs(thinkFs), lineHeight: s(24), height: s(24) }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.sources.globe} alt="" style={{ width: s(15), height: s(15), marginRight: s(10) }} />
              {shot.sources.label}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.sources.img} alt="" style={{ width: s(shot.sources.imgW), height: s(shot.sources.imgH), margin: `0 ${s(3)} 0 ${s(5)}` }} />
              {shot.sources.count}
            </div>
          )}

          {answering && (
            <div aria-live="polite" style={{ marginTop: s(11), color: INK }}>
              {blocks}
              {phase === "done" && shot.actions && (
                <div style={{ marginTop: s(shot.actions.gap ?? 10), display: "flex", alignItems: "center", height: s(24), color: "#8a8988", fontSize: fs(shot.actions.fs ?? 15) }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.actions.favs} alt="" style={{ width: s(shot.actions.favsW), height: s(shot.actions.favsH), marginRight: s(5) }} />
                  {shot.actions.count}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.actions.icons} alt="" style={{ width: s(shot.actions.iconsW), height: s(shot.actions.iconsH), marginLeft: s(6) }} />
                </div>
              )}
              <span ref={tail} aria-hidden className="block h-0" />
            </div>
          )}
        </div>
      </div>

      {phase === "done" && shot.chips && (
        <div aria-hidden className="absolute flex flex-col items-end" style={{ right: c(W - (L + 746 * z)), top: A(boxTop - 40.5), gap: s(12) }}>
          {shot.chips.map((t) => (
            <span key={t} style={{ height: s(34), lineHeight: s(32), padding: `0 ${s(16)}`, borderRadius: 999, border: "1px solid #e1e0de", color: "#6b6a69", fontSize: fs(16), whiteSpace: "nowrap" }}>{t}</span>
          ))}
        </div>
      )}

      {/* scroll-to-bottom button, as in the capture */}
      {showBtn && (
        <span aria-hidden className="absolute grid place-items-center" style={{ left: c(L + 365 * z - 15.5 * z), top: A(boxTop - 28 * z - 15.5 * z), width: s(31), height: s(31), borderRadius: "50%", background: SURFACE, border: "1px solid #ecebe9", color: "#6b6a69", boxShadow: "0 1px 3px rgba(0,0,0,.05)" }}>
          <ArrowDown style={{ width: s(15), height: s(15) }} strokeWidth={1.7} />
        </span>
      )}

      {/* prompt box, as in the capture */}
      <div
        role="search"
        aria-label={`Prompt: ${shot.query}`}
        className="absolute flex items-center"
        style={{ left: c(bl), width: c(bw), top: A(boxTop), height: c(bh), borderRadius: 999, background: SURFACE, border: "1px solid #e6e5e3", boxShadow: "0 2px 10px -2px rgba(0,0,0,.07)", fontSize: fs(16) }}
      >
        <span className="grid place-items-center" style={{ marginLeft: s(12), width: s(32), height: s(32), borderRadius: "50%", background: "#edece8", color: INK_BOLD, flex: "none" }}>
          <Plus aria-hidden style={{ width: s(17), height: s(17) }} strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1 whitespace-nowrap" style={{ marginLeft: s(9), color: sent ? HOLD : INK_BOLD }}>
          {!sent ? (
            <>
              {typed ? typed : null}
              <span aria-hidden className="caret inline-block w-[1.5px] align-middle" style={{ height: s(19), background: INK_BOLD, marginRight: typed ? 0 : s(1) }} />
              {!typed && <span style={{ color: HOLD }}>Ask, create images, or build anything…</span>}
            </>
          ) : (
            <>
              {phase === "done" && caret && <span aria-hidden className="inline-block w-[1.5px] align-middle" style={{ height: s(19), background: INK_BOLD, marginRight: s(1) }} />}
              Ask, create images, or build anything…
            </>
          )}
        </div>
        <span className="flex items-center" style={{ color: INK_BOLD, fontSize: fs(15.5), gap: s(2), marginRight: s(14) }}>
          Fast <ChevronDown aria-hidden style={{ width: s(14), height: s(14), color: "#6b6a69" }} strokeWidth={1.8} />
        </span>
        <Mic aria-hidden style={{ width: s(17), height: s(17), color: "#6b6a69", marginRight: s(17) }} strokeWidth={1.8} />
        {!sent && typed ? (
          <span className="grid place-items-center" style={{ marginRight: s(12), width: s(32), height: s(32), borderRadius: "50%", background: "#1c1c1b", color: "#fff", flex: "none" }}>
            <ArrowUp aria-hidden style={{ width: s(16), height: s(16) }} strokeWidth={2.2} />
          </span>
        ) : (
          <span className="grid place-items-center" style={{ marginRight: s(12), width: s(32), height: s(32), borderRadius: "50%", background: "#edece8", flex: "none" }}>
            <svg aria-hidden viewBox="0 0 20 20" style={{ width: s(17), height: s(17) }} fill="none" stroke="#1084fe" strokeWidth="1.9" strokeLinecap="round">
              <path d="M3 8v4M6.5 5v10M10 2.5v15M13.5 6v8M17 8.5v3" />
            </svg>
          </span>
        )}
      </div>
      </div>
    </motion.div>
  );
}
