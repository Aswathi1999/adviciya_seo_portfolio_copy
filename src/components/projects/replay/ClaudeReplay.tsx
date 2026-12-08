"use client";
import { useCompact } from "@/hooks/useCompact";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Inconsolata, Inter, Source_Serif_4 } from "next/font/google";
import { ArrowDown, ArrowUp } from "lucide-react";
import { wordsOf } from "@/data/replays";
import type { ClaudeShot } from "@/data/adviciya-claude";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { HlBox, Rich, useFrameScroll } from "./shared";

/** claude.ai: UI in a neutral grotesque (Inter is the closest free one), answers in a book serif (Tiempos-like -> Source Serif 4), source chips in a mono. */
const sans = Inter({ subsets: ["latin"], display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], display: "swap" });
const mono = Inconsolata({ subsets: ["latin"], display: "swap", weight: ["500", "600"] });

const INK = "#0b2833";
const MUTED = "#475d65";
const STATUS = "#6d7f86";
const BG = "#fbfbfb";
const BUBBLE = "#f3f3f3";
const CHIP = "#ececec";

type Phase = "typing" | "sent" | "thinking" | "streaming" | "done";

/** words as the streamer counts them; a source chip counts as one word */
const itemParts = (it: { t: string; chip?: string }) => [it.t, ...(it.chip ? ["x"] : [])];
const wc = (s: string) => wordsOf(s);

export function ClaudeReplay({ shot, onDone, instant = false }: { shot: ClaudeShot; onDone: () => void; instant?: boolean }) {
  const reduced = useReducedMotion();
  const { typed, done: typedDone } = useTypingAnimation(shot.query, { instant: !!reduced, startDelay: 700 });
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [shown, setShown] = useState(0);
  const total = useMemo(
    () =>
      shot.blocks.reduce((n, b) => n + (b.k === "ul" ? b.items.reduce((m, it) => m + itemParts(it).reduce((q, s) => q + wc(s), 0), 0) : wc(b.t)), 0),
    [shot],
  );
  const cb = useRef(onDone);
  cb.current = onDone;
  const tail = useRef<HTMLSpanElement>(null);

  const { W, H, z: zoom } = shot;
  /** capture px -> container width */
  const u = (px: number) => `${((px / W) * 100).toFixed(3)}cqw`;
  /** css px at the capture's zoom -> container width */
  const z = (n: number) => u(n * zoom);
  const FZ = shot.fz ?? 1;
  const body = 16.1 * FZ;
  const ui = 0.975 * FZ;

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
      const t = window.setTimeout(() => setPhase("streaming"), 1500);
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

  const frameRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const cp = shot.composer;
  const reserve = shot.composer.keep ? (H - cp.top + 30) / W : shot.fade ? (H - shot.fade.from + 8) / W : 0.04;
  useFrameScroll(frameRef, threadRef, tail, shown, phase === "streaming" ? "follow" : phase === "done" ? "top" : "none", reserve);

  const sent = phase !== "typing";
  const answering = phase === "streaming" || phase === "done";
  const streaming = phase === "streaming";
  const composerVisible = cp.keep || !sent;

  let used = 0;
  const take = (src: string) => {
    const b = shown - used;
    used += wc(src);
    return b;
  };

  const chipEl = (it: { chip?: string; extra?: string }, w: number) =>
    w > 0 && it.chip ? (
      <span
        className="inline-flex items-center"
        style={{
          marginLeft: z(5),
          height: z(19.5),
          padding: `0 ${z(5.5)}`,
          borderRadius: z(6),
          background: CHIP,
          color: INK,
          fontFamily: mono.style.fontFamily + ", Consolas, monospace",
          fontSize: z(11.8),
          lineHeight: 1,
          gap: z(6),
          verticalAlign: "baseline",
          marginTop: z(-6),
          marginBottom: z(-6),
          fontWeight: 600,
          position: "relative",
          top: z(0.5),
          whiteSpace: "nowrap",
        }}
      >
        <span>{it.chip}</span>
        {it.extra && <span style={{ color: "#8d9aa0" }}>{it.extra}</span>}
      </span>
    ) : null;

  const blocks = answering
    ? shot.blocks.map((b, i) => {
        const prev = i > 0 ? shot.blocks[i - 1] : undefined;
        const mtDefault = !prev ? 0 : b.k === "h" ? shot.hMt : b.k === "ul" ? shot.ulMt : 14;
        const mt = z(b.mt ?? mtDefault);
        if (b.k === "p") {
          const w = take(b.t);
          if (!(w > 0)) return null;
          return (
            <p key={i} style={{ marginTop: mt, paddingRight: z(2.2), fontSize: z(body), lineHeight: z(26.1) }}>
              <Rich src={b.t} budget={w} />
            </p>
          );
        }
        if (b.k === "h") {
          const w = take(b.t);
          if (!(w > 0)) return null;
          return (
            <h3 key={i} style={{ marginTop: mt, fontSize: z(18.7 * FZ), lineHeight: z(28), fontWeight: 650 }}>
              <Rich src={b.t} budget={w} />
            </h3>
          );
        }
        const ws = b.items.map((it) => [take(it.t), it.chip ? take("x") : 0]);
        if (!(ws[0][0] > 0)) return null;
        return (
          <ul key={i} style={{ marginTop: mt, fontSize: z(body), lineHeight: z(26.1) }}>
            {b.items.map((it, j) =>
              ws[j][0] > 0 ? (
                <li key={j} className="relative" style={{ paddingLeft: z(38), paddingRight: z(2.2), marginTop: j ? z(shot.liGap) : 0 }}>
                  <span aria-hidden className="absolute" style={{ left: z(16), top: z(10), width: z(5.4), height: z(5.4), borderRadius: "50%", background: MUTED }} />
                  <Rich src={it.t} budget={ws[j][0]} />
                  {chipEl(it, ws[j][1])}
                  {it.hl && (
                    <div aria-hidden className="pointer-events-none absolute" style={{ inset: `${z(-6)} ${z(-6)} ${z(-6)} ${z(-8)}` }}>
                      <HlBox on={shown >= used - (b.items.slice(j + 1).reduce((n, o) => n + itemParts(o).reduce((q, s) => q + wc(s), 0), 0))} radius={10} />
                    </div>
                  )}
                </li>
              ) : null,
            )}
          </ul>
        );
      })
    : null;

  const compact = useCompact();
  const FH = compact ? `min(max(18rem, calc(100dvh - 215px)), ${u(H)})` : `max(20rem, calc(100vh - 215px))`;
  /** while typing, a prompt box the capture shows cut off at the bottom edge is lifted fully into view (it drops back once sent) */
  const overflow = cp.top + cp.h * zoom - H;
  const lift = !sent && cp.keep && overflow > -24 ? overflow + 28 : 0;
  const A = (px: number) => `calc(var(--fh) - ${u(H - px)})`;
  const statusLine = (
    <p
      className={phase === "thinking" ? "animate-pulse" : undefined}
      style={{ marginTop: z(shot.gapS), fontSize: z(14 * ui), lineHeight: z(20), color: STATUS, fontFamily: sans.style.fontFamily }}
    >
      {phase === "thinking" ? (
        "Thinking"
      ) : (
        <>
          {shot.status.label}
          {shot.status.time && <span style={{ color: "#8d9aa0" }}> {shot.status.time}</span>}
        </>
      )}
    </p>
  );

  return (
    <motion.div
      initial={instant ? false : { opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className="clde relative mx-auto w-full max-w-[56rem] overflow-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]"
      style={{ background: BG, color: INK, containerType: "inline-size", fontFamily: serif.style.fontFamily + ", Georgia, serif" }}
    >
      <style>{`.clde .tora-mark{border-width:1.5px;padding:0 .07em;margin:0 calc(-.07em - .5px)}.clde strong{font-weight:700;letter-spacing:.014em}`}</style>
      <div ref={frameRef} className="relative" style={{ height: FH, overflow: "hidden", ["--fh" as string]: FH }}>
        {shot.tab && (
          <>
            <span aria-hidden className="absolute inset-x-0" style={{ top: u(shot.tab.y + 2), height: Math.max(1, 1) + "px", background: "#eaeced" }} />
            <span aria-hidden className="absolute" style={{ left: u(shot.tab.x0), width: u(shot.tab.x1 - shot.tab.x0), top: u(shot.tab.y), height: u(3), background: "#252525" }} />
          </>
        )}

        {/* the thread */}
        {sent && (
          <div ref={threadRef} className="absolute" style={{ left: u(shot.colL), width: u(shot.colR - shot.colL), top: u(shot.bubble.top) }}>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }} className="flex justify-end" style={{ paddingRight: u(shot.colR - shot.bubble.right) }}>
              <span
                style={{
                  background: BUBBLE,
                  borderRadius: z(14),
                  padding: `${z(12)} ${z(14.5)}`,
                  fontFamily: sans.style.fontFamily,
                  fontSize: z(16 * ui),
                  lineHeight: z(24),
                  color: INK,
                }}
              >
                {shot.query}
              </span>
            </motion.div>
            {(phase === "thinking" || answering) && statusLine}
            {answering && (
              <div aria-live="polite" style={{ marginTop: z(shot.gapP) }}>
                {blocks}
                <span ref={tail} aria-hidden className="block h-0" />
              </div>
            )}
          </div>
        )}

        {/* thread outline ticks */}
        {shot.ticks && answering && shown > total * 0.3 && (
          <>
            {Array.from({ length: shot.ticks.n }, (_, k) => (
              <span
                key={k}
                aria-hidden
                className="absolute"
                style={{ left: u(shot.ticks!.x), width: u(11), top: u(shot.ticks!.y + k * shot.ticks!.pitch), height: u(2), borderRadius: 2, background: k === shot.ticks!.n - 1 ? "#7a7a7a" : "#c5c5c5" }}
              />
            ))}
          </>
        )}

        {/* the thread fades out towards the bottom edge / prompt box */}
        {sent && shot.fade && (
          <span aria-hidden className="absolute inset-x-0 bottom-0" style={{ top: A(shot.fade.from), background: `linear-gradient(to bottom, rgba(251,251,251,0) 0, ${BG} ${u(shot.fade.to - shot.fade.from)}, ${BG} 100%)` }} />
        )}

        {/* scroll-to-bottom control */}
        {shot.scroll && answering && shown > total * 0.55 && (
          <span
            aria-hidden
            className="absolute flex items-center justify-center"
            style={{
              left: u(shot.scroll.x),
              top: A(shot.scroll.y),
              width: z(32),
              height: z(32),
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background: "#fff",
              border: `${Math.max(1, 1)}px solid #e2e4e5`,
              boxShadow: "0 1px 4px rgba(0,0,0,.06)",
              color: INK,
            }}
          >
            <ArrowDown style={{ width: z(16), height: z(16) }} strokeWidth={1.7} />
          </span>
        )}

        {/* follow-up prompt box */}
        <div
          role="search"
          aria-label={`Prompt: ${shot.query}`}
          className="absolute"
          style={{
            left: u(shot.colL),
            width: u(shot.colR - shot.colL),
            top: lift ? `calc(${A(cp.top)} - ${u(lift)})` : A(cp.top),
            height: z(cp.h),
            borderRadius: z(20),
            background: "#fff",
            border: "1px solid #dfe3e4",
            boxShadow: "0 4px 20px rgba(0,0,0,.035)",
            opacity: composerVisible ? 1 : 0,
            transition: "opacity .6s ease, top .5s ease",
            fontFamily: sans.style.fontFamily,
            fontSize: z(16 * ui),
          }}
        >
          <div className="min-w-0 truncate" style={{ position: "absolute", left: z(20), right: z(60), top: z(17.5), lineHeight: z(24), whiteSpace: "nowrap" }}>
            {!sent ? (
              <>
                {typed ? <span style={{ color: INK }}>{typed}</span> : <span style={{ color: "#8d9aa0" }}>Ask a follow-up</span>}
                <span aria-hidden className="caret ml-px inline-block w-[1.5px] align-middle" style={{ height: z(20), background: INK }} />
              </>
            ) : (
              <span style={{ color: "#8d9aa0" }}>Ask a follow-up</span>
            )}
          </div>
          <span className="absolute flex items-center justify-center" style={{ right: z(12), bottom: z(12), width: z(32), height: z(32), borderRadius: z(9), background: typed && !sent ? "#c96442" : "#e9d5cc" }}>
            <ArrowUp aria-hidden style={{ width: z(17), height: z(17), color: "#fff" }} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
