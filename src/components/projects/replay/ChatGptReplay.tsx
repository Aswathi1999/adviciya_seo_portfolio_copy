"use client";
import { useCompact } from "@/hooks/useCompact";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Open_Sans } from "next/font/google";
import { ArrowUp, ArrowUpRight, Copy, Mic, Pencil, Plus, Star, ChevronRight, Upload, ArrowDown } from "lucide-react";
import { wordsOf } from "@/data/replays";
import type { ChatGptShot, GptBlock, GptCard } from "@/data/replay-chatgpt";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { HlBox, Rich, useFrameScroll } from "./shared";

/** ChatGPT on Windows renders in Segoe UI; Open Sans is its closest Google Fonts relative (shapes and proportions). */
const sans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
/** Open Sans runs ~5% wider than Segoe UI at the same size; trimming keeps the capture's line breaks. */
const FS = 0.93;

/**
 * Optional extensions used by captures that need more than the original Tora transcription format. Every field is
 * optional, so shots that do not set them render exactly as before.
 */
export type GptCardX = Omit<GptCard, "badge"> & {
  badge?: { t: string; tone: "green" | "blue" | "grey" };
  /** full-size, un-bulleted lines directly under the badge / meta (flush with the title) */
  lead?: string[];
  /** extra margin above the second and later lead lines (zoom units) */
  leadGap?: number;
  /** margin above the first lead line (zoom units) */
  leadMt?: number;
  /** full-size, un-bulleted lines under the list (flush with the title) */
  lines?: string[];
  /** extra margin above the first of those lines (zoom units) */
  linesMt?: number;
  /** fine spacing overrides (zoom units): above the badge / meta / foot / after rows */
  badgeMt?: number;
  metaMt?: number;
  footMt?: number;
  afterMt?: number;
  /** margin above the bullet list, overriding the shot default (zoom units) */
  ulMt?: number;
  /** punctuation that follows the underlined name and is not underlined */
  nameTail?: string;
  /** small grey underlined link row below the source row ("Official website ↗") */
  after?: string;
  /** source row sits flush with the title (not indented like a bullet); `sourceMt` is its top margin (zoom units) */
  sourceFlush?: boolean;
  sourceMt?: number;
  /** listing without a "1." number in front of the name */
  nonum?: boolean;
  /** left offset of the bullet dots (zoom units), default 8.25 */
  bulletL?: number;
};
/** extra block kinds: plain bullet / numbered lists, tables, full-width pictures, paragraphs with their own size / margin / chip icon */
export type GptBlockX =
  | { k: "ul"; items: string[]; mt?: number; lh?: number; bulletL?: number; textL?: number }
  | { k: "ol"; items: string[]; mt?: number; lh?: number; numL?: number; textL?: number; gap?: number }
  | { k: "table"; head: string[]; rows: string[][]; mt?: number; x: number[]; right?: boolean; headH: number; rowH: number; size?: number }
  | { k: "img"; src: string; w: number; mt?: number; radius?: number }
  | { k: "px"; t: string; chip?: { t: string; extra?: string; iconSrc?: string }; mt?: number; size?: number; lh?: number; color?: string };
export type GptShotX = {
  /** font-size multiplier on top of the zoom (Open Sans vs the capture's Segoe UI line lengths) */
  fz?: number;
  /** the capture has no prompt box in view: no cover strip behind it, the thread runs to the frame's edge */
  fullBleed?: boolean;
  /** line height of lead / flush lines (zoom units), default = list line height */
  leadLh?: number;
  /** margin above the first line of `lines` (zoom units) */
  linesMt?: number;
};

type Phase = "typing" | "sent" | "thinking" | "streaming" | "done";

const INK = "#0d0d0d";
const SOFT = "#5d5d5d";
const META = "#6e6e6e";
const BORDER = "#efefef";

/** words as the streamer counts them (the trailing link arrow is an icon, not a word) */
const wc = (s?: string) => (s ? wordsOf(s.replace(/ ↗/g, "")) : 0);

const title = (c: GptCardX) => (c.nonum ? c.name : `${c.no}. ${c.name}`);

/** strings of a block in the order they stream */
function parts(b0: GptBlock): string[] {
  const bx = b0 as unknown as GptBlockX;
  if (bx.k === "ul" || bx.k === "ol") return bx.items;
  if (bx.k === "table") return [...bx.head, ...bx.rows.flat()];
  if (bx.k === "px") return bx.chip ? [bx.t, "x"] : [bx.t];
  if (bx.k === "img") return [];
  const b = b0;
  switch (b.k) {
    case "p":
      return b.chip ? [b.t, "x"] : [b.t];
    case "h":
      return [b.t];
    case "card": {
      const c = b.c;
      return [
        title(c as GptCardX),
        c.badge?.t ?? "",
        c.rating ? `${c.rating.v} ${c.rating.n}` : "",
        c.meta ?? "",
        ...((c as GptCardX).lead ?? []),
        ...c.bullets,
        ...(c.plain ?? []),
        ...((c as GptCardX).lines ?? []),
        c.foot ?? "",
        c.link ?? "",
        c.source?.t ?? "",
        c.source?.chip ?? "",
        (c as GptCardX).after ?? "",
      ];
    }
    default:
      return [];
  }
}

function LinkRich({ src, budget, arrow }: { src: string; budget: number; arrow: string }) {
  const main = src.replace(/ ↗/g, "");
  const has = src !== main;
  return (
    <>
      <Rich src={main} budget={budget} />
      {has && budget >= wordsOf(main) && (
        <ArrowUpRight aria-hidden style={{ display: "inline", width: arrow, height: arrow, marginLeft: "0.28em", verticalAlign: "-0.12em", color: INK }} strokeWidth={1.9} />
      )}
    </>
  );
}

export function ChatGptReplay({ shot, onDone, instant = false }: { shot: ChatGptShot; onDone: () => void; instant?: boolean }) {
  const reduced = useReducedMotion();
  const { typed, done: typedDone } = useTypingAnimation(shot.query, { instant: !!reduced, startDelay: 700 });
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [shown, setShown] = useState(0);
  const total = useMemo(() => shot.blocks.reduce((n, b) => n + parts(b).reduce((m, s) => m + wc(s), 0), 0), [shot]);
  const cb = useRef(onDone);
  cb.current = onDone;
  const tail = useRef<HTMLSpanElement>(null);

  const { W, H, z: zoom } = shot;
  /** px of the capture -> container width */
  const u = (px: number) => `${((px / W) * 100).toFixed(3)}cqw`;
  /** zoom units (px at 100% browser zoom) -> container width */
  const z = (n: number) => u(n * zoom);
  const fs = (n: number) => z(n * FS * ((shot as ChatGptShot & GptShotX).fz ?? 1));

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

  const frameRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  useFrameScroll(frameRef, threadRef, tail, shown, phase === "streaming" ? "follow" : phase === "done" ? "top" : "none", (H - shot.composer.top + 30) / W);

  const sent = phase !== "typing";
  const answering = phase === "streaming" || phase === "done";
  const streaming = phase === "streaming";
  const cp = shot.composer;

  let used = 0;
  const take = (src?: string) => {
    if (!src) return 0;
    const b = shown - used;
    used += wc(src);
    return b;
  };

  const sx = shot as ChatGptShot & GptShotX;
  const renderCard = (c0: GptCard, key: number, first: boolean, last: boolean) => {
    const c = c0 as unknown as GptCardX;
    const wName = take(title(c));
    const wBadge = take(c.badge?.t);
    const wRating = take(c.rating ? `${c.rating.v} ${c.rating.n}` : undefined);
    const wMeta = take(c.meta);
    const wLead = (c.lead ?? []).map(take);
    const wB = c.bullets.map(take);
    const wPlain = (c.plain ?? []).map(take);
    const wLines = (c.lines ?? []).map(take);
    const wFoot = take(c.foot);
    const wLink = take(c.link);
    const wSrc = take(c.source?.t);
    const wChip = take(c.source?.chip);
    const wAfter = take(c.after);
    if (!(wName > 0)) return null;
    const complete = shown >= used; // the highlight lands once the whole card has been written
    const textLeft = z(32);
    return (
      <div
        key={key}
        style={{
          marginTop: first ? undefined : 0,
          borderTop: first ? undefined : `1px solid ${BORDER}`,
          paddingTop: first ? undefined : z(shot.padT),
          paddingBottom: last ? undefined : z(shot.padB),
        }}
      >
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="relative flex items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.thumb} alt="" draggable={false} style={{ width: u(shot.thumbW), height: "auto", flexShrink: 0, marginRight: u(shot.thumbGap), display: "block" }} />
          <div className="min-w-0 flex-1">
            <div style={{ fontSize: fs(16), lineHeight: z(28), fontWeight: 600, color: INK }}>
              <Rich src={`${c.nonum ? "" : `${c.no}. `}__${c.name}__${c.nameTail ?? ""}`} budget={c.nameTail && wName >= wc(title(c)) ? wName + 1 : wName} />
            </div>
            {wBadge > 0 && (
              <div style={{ marginTop: z(c.badgeMt ?? 2.7), marginBottom: 0, display: "flex" }}>
                <span
                  style={{
                    display: "inline-block",
                    height: z(20), lineHeight: z(20),
                    padding: `0 ${z(7)}`,
                    borderRadius: 999,
                    fontSize: fs(13),
                    fontWeight: 600,
                    background: c.badge!.tone === "green" ? "#d7f2e1" : c.badge!.tone === "grey" ? "#ececec" : "#dbecfc",
                    color: c.badge!.tone === "green" ? "#088a39" : c.badge!.tone === "grey" ? "#222" : "#0b7ff0",
                  }}
                >
                  <Rich src={c.badge!.t} budget={wBadge} />
                </span>
              </div>
            )}
            {wRating > 0 && c.rating && (
              <div className="flex items-center" style={{ marginTop: z(6), fontSize: fs(16), lineHeight: z(shot.lhL), color: INK }}>
                <Star aria-hidden fill={INK} stroke={INK} style={{ width: z(14), height: z(14), marginRight: z(4) }} />
                <span>{c.rating.v}</span>
                {wRating > 1 && <span style={{ color: SOFT, marginLeft: z(4) }}>{c.rating.n}</span>}
              </div>
            )}
            {wMeta > 0 && (
              <div style={{ marginTop: z(c.metaMt ?? 2.5), fontSize: fs(12), lineHeight: z(20), color: META }}>
                <Rich src={c.meta!} budget={wMeta} />
              </div>
            )}
            {(c.lead ?? []).map((it, j) =>
              wLead[j] > 0 ? (
                <div key={j} style={{ marginTop: j === 0 ? z(c.leadMt ?? 2.5) : z(c.leadGap ?? 0), fontSize: fs(16), lineHeight: z(sx.leadLh ?? shot.lhL), color: INK }}>
                  <LinkRich src={it} budget={wLead[j]} arrow={z(13)} />
                </div>
              ) : null,
            )}
            {wB[0] > 0 && (
              <ul style={{ marginTop: c.ulMt !== undefined ? z(c.ulMt) : wMeta > 0 && !c.lead ? 0 : z(shot.ulMt), fontSize: fs(16), lineHeight: z(shot.lhL), color: INK }}>
                {c.bullets.map((it, j) =>
                  wB[j] > 0 ? (
                    <li key={j} style={{ position: "relative", listStyle: "none", paddingLeft: textLeft }}>
                      <span aria-hidden style={{ position: "absolute", left: z(c.bulletL ?? 8.25), top: "50%", width: z(6), height: z(6), marginTop: z(-3), borderRadius: "50%", background: INK }} />
                      <LinkRich src={it} budget={wB[j]} arrow={z(13)} />
                    </li>
                  ) : null,
                )}
              </ul>
            )}
            {(c.plain ?? []).map((it, j) =>
              wPlain[j] > 0 ? (
                <div key={j} style={{ marginTop: j === 0 ? z(9) : 0, paddingLeft: textLeft, fontSize: fs(16), lineHeight: z(shot.lhL), color: INK }}>
                  <Rich src={it} budget={wPlain[j]} />
                </div>
              ) : null,
            )}
            {(c.lines ?? []).map((it, j) =>
              wLines[j] > 0 ? (
                <div key={j} style={{ marginTop: j === 0 ? z(c.linesMt ?? sx.linesMt ?? 0) : 0, fontSize: fs(16), lineHeight: z(sx.leadLh ?? shot.lhL), color: INK }}>
                  <LinkRich src={it} budget={wLines[j]} arrow={z(13)} />
                </div>
              ) : null,
            )}
            {wFoot > 0 && (
              <div style={{ marginTop: z(c.footMt ?? 1.5), fontSize: fs(12), lineHeight: z(20), color: META }}>
                <LinkRich src={c.foot!} budget={wFoot} arrow={z(11)} />
              </div>
            )}
            {wLink > 0 && (
              <div style={{ fontSize: fs(12), lineHeight: z(20), color: INK }}>
                <LinkRich src={`__${c.link!.replace(/ ↗/g, "")}__${c.link!.includes("↗") ? " ↗" : ""}`} budget={wLink} arrow={z(11)} />
              </div>
            )}
            {wSrc > 0 && c.source && (
              <div className="flex items-center" style={{ marginTop: z(c.sourceMt ?? 14), paddingLeft: c.sourceFlush ? 0 : textLeft, fontSize: fs(12), lineHeight: z(20), color: SOFT }}>
                <span><Rich src={c.source.t} budget={wSrc} /></span>
                {wChip > 0 && c.source.chip && (
                  <span className="inline-flex items-center" style={{ marginLeft: z(4), height: z(16), padding: `0 ${z(7)}`, borderRadius: 999, background: "#f3f3f3", fontSize: fs(9.4), color: "#808080", gap: z(9) }}>
                    <span>{c.source.chip}</span>
                    {c.source.extra && <span>{c.source.extra}</span>}
                  </span>
                )}
              </div>
            )}
            {wAfter > 0 && c.after && (
              <div style={{ marginTop: z(c.afterMt ?? 0), fontSize: fs(12), lineHeight: z(20), color: META }}>
                <LinkRich src={c.after} budget={wAfter} arrow={z(11)} />
              </div>
            )}
          </div>
          {c.hl && (
            <div aria-hidden className="pointer-events-none absolute" style={{ inset: `${z(-6)} ${z(-8)}` }}>
              <HlBox on={complete} radius={14} />
            </div>
          )}
        </motion.div>
      </div>
    );
  };

  const blocks = answering
    ? shot.blocks.map((b, i) => {
        const prev = i > 0 ? shot.blocks[i - 1] : undefined;
        const next = shot.blocks[i + 1];
        const bx = b as unknown as GptBlockX;
        const gapAfter = !prev ? 0 : prev.k === "card" ? z(14.4) : prev.k === "h" ? z(9) : z(shot.pGap);
        switch (bx.k) {
          case "ul": {
            const w = bx.items.map(take);
            if (!(w[0] > 0)) return null;
            return (
              <ul key={i} style={{ marginTop: bx.mt !== undefined ? z(bx.mt) : gapAfter, fontSize: fs(16), lineHeight: z(bx.lh ?? shot.lhL), color: INK }}>
                {bx.items.map((it, j) =>
                  w[j] > 0 ? (
                    <li key={j} style={{ position: "relative", listStyle: "none", paddingLeft: z(bx.textL ?? 32) }}>
                      <span aria-hidden style={{ position: "absolute", left: z(bx.bulletL ?? 8.25), top: "50%", width: z(6), height: z(6), marginTop: z(-3), borderRadius: "50%", background: INK }} />
                      <LinkRich src={it} budget={w[j]} arrow={z(13)} />
                    </li>
                  ) : null,
                )}
              </ul>
            );
          }
          case "ol": {
            const w = bx.items.map(take);
            if (!(w[0] > 0)) return null;
            return (
              <ol key={i} style={{ marginTop: bx.mt !== undefined ? z(bx.mt) : gapAfter, fontSize: fs(16), lineHeight: z(bx.lh ?? shot.lhL), color: INK }}>
                {bx.items.map((it, j) =>
                  w[j] > 0 ? (
                    <li key={j} style={{ position: "relative", listStyle: "none", paddingLeft: z(bx.textL ?? 32), marginTop: j ? z(bx.gap ?? 0) : 0 }}>
                      <span aria-hidden style={{ position: "absolute", left: z(bx.numL ?? 0), fontWeight: 600 }}>{j + 1}.</span>
                      <LinkRich src={it} budget={w[j]} arrow={z(13)} />
                    </li>
                  ) : null,
                )}
              </ol>
            );
          }
          case "table": {
            const wh = bx.head.map(take);
            const wr = bx.rows.map((r) => r.map(take));
            if (!(wh[0] > 0)) return null;
            const cell = (txt: string, wd: number, ci: number, bold: boolean) =>
              wd > 0 ? (
                <span key={ci} style={{ position: "absolute", top: 0, ...(bx.right && ci === bx.x.length - 1 ? { right: z(bx.x[ci]) } : { left: z(bx.x[ci]) }), fontWeight: bold ? 600 : 500, whiteSpace: "nowrap" }}>
                  <Rich src={txt} budget={wd} />
                </span>
              ) : null;
            return (
              <div key={i} style={{ marginTop: bx.mt !== undefined ? z(bx.mt) : gapAfter, fontSize: fs(bx.size ?? 14), color: INK }}>
                <div className="relative" style={{ height: z(bx.headH), lineHeight: z(bx.headH) }}>{bx.head.map((t, ci) => cell(t, wh[ci], ci, true))}</div>
                {bx.rows.map((r, ri) =>
                  wr[ri][0] > 0 ? (
                    <div key={ri} className="relative" style={{ height: z(bx.rowH), lineHeight: z(bx.rowH), borderTop: `1px solid ${BORDER}` }}>
                      {r.map((t, ci) => cell(t, wr[ri][ci], ci, false))}
                    </div>
                  ) : null,
                )}
              </div>
            );
          }
          case "img":
            return shown >= used ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={bx.src} alt="" draggable={false} style={{ display: "block", marginTop: bx.mt !== undefined ? z(bx.mt) : z(14.4), width: u(bx.w), height: "auto", borderRadius: z(bx.radius ?? 14) }} />
            ) : null;
          case "px": {
            const w = take(bx.t);
            const wChip = bx.chip ? take("x") : 0;
            if (!(w > 0)) return null;
            return (
              <p key={i} style={{ marginTop: bx.mt !== undefined ? z(bx.mt) : gapAfter, fontSize: fs(bx.size ?? 16), lineHeight: z(bx.lh ?? shot.lhP), color: bx.color ?? INK }}>
                <LinkRich src={bx.t} budget={w} arrow={z(13)} />
                {wChip > 0 && bx.chip && (
                  <span className="inline-flex items-center align-middle" style={{ marginLeft: z(8), height: z(17), padding: `0 ${z(7)} 0 ${z(3)}`, borderRadius: 999, background: "#f3f3f3", fontSize: fs(10), color: "#9a9a9a", gap: z(5) }}>
                    {bx.chip.iconSrc && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={bx.chip.iconSrc} alt="" style={{ width: z(12), height: z(12), borderRadius: "50%", objectFit: "contain" }} />
                    )}
                    <span>{bx.chip.t}</span>
                    {bx.chip.extra && <span>{bx.chip.extra}</span>}
                  </span>
                )}
              </p>
            );
          }
        }
        switch (b.k) {
          case "p": {
            const w = take(b.t);
            const wChip = b.chip ? take("x") : 0;
            if (!(w > 0)) return null;
            const mt = !prev ? 0 : (b as { mt?: number }).mt !== undefined ? z((b as { mt?: number }).mt!) : prev.k === "card" ? z(14.4) : prev.k === "h" ? z(9) : z(shot.pGap);
            return (
              <p key={i} style={{ marginTop: mt, fontSize: fs(16), lineHeight: z(shot.lhP), color: INK }}>
                <Rich src={b.t} budget={w} />
                {wChip > 0 && b.chip && (
                  <span className="inline-flex items-center align-middle" style={{ marginLeft: z(8), height: z(17), padding: `0 ${z(7)} 0 ${z(3)}`, borderRadius: 999, background: "#f3f3f3", fontSize: fs(10), color: "#9a9a9a", gap: z(5) }}>
                    {b.chip.icon && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src="/images/projects/tora-bullion-favicon.png" alt="" style={{ width: z(12), height: z(12), borderRadius: "50%", background: "#f1e3cf", objectFit: "contain" }} />
                    )}
                    <span>{b.chip.t}</span>
                    {b.chip.extra && <span>{b.chip.extra}</span>}
                  </span>
                )}
              </p>
            );
          }
          case "h": {
            const w = take(b.t);
            if (!(w > 0)) return null;
            return (
              <h3 key={i} style={{ marginTop: !prev ? 0 : z((b as { mt?: number }).mt ?? shot.hMt), fontSize: fs((b as { size?: number }).size ?? 18), lineHeight: z(28), fontWeight: 600, color: INK }}>
                <Rich src={b.t} budget={w} />
              </h3>
            );
          }
          case "card": {
            const first = !prev || prev.k !== "card";
            const last = !next || next.k !== "card";
            const node = renderCard(b.c, i, first, last);
            if (!node) return null;
            return first ? <div key={i} style={{ marginTop: prev ? z(shot.hGap) : 0 }}>{node}</div> : node;
          }
          case "map":
            return shown >= used ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={b.src} alt="" draggable={false} style={{ display: "block", marginTop: z(14.4), width: u(b.w), height: "auto" }} />
            ) : null;
        }
      })
    : null;

  /** the frame is the capture's height, but never taller than what fits on screen; the page scrolls inside it */
  const compact = useCompact();
  const FH = compact ? `min(max(18rem, calc(100dvh - 215px)), ${u(H)})` : `max(20rem, calc(100vh - 215px))`;
  const A = (px: number) => `calc(var(--fh) - ${u(H - px)})`;
  const btnD = z(36);
  const composerVisible = cp.keep || !sent;

  return (
    <motion.div
      initial={instant ? false : { opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className="cgpt relative mx-auto w-full max-w-[56rem] overflow-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]"
      style={{ background: shot.bg, color: INK, fontWeight: 500, containerType: "inline-size", fontFamily: sans.style.fontFamily + ", 'Segoe UI', system-ui, sans-serif" }}
    >
      <style>{`.cgpt .tora-mark{border-width:1.5px;padding:0 .07em;margin:0 calc(-.07em - .5px)}.cgpt strong{font-weight:600}.cgpt .underline{text-decoration-color:#7a7a7a;text-decoration-thickness:1px;text-underline-offset:3px}`}</style>
      <div ref={frameRef} className="relative" style={{ height: FH, overflow: "hidden", ["--fh" as string]: FH }}>
        {!sent && (
          <p className="absolute text-center" style={{ left: u(shot.colL), width: u(shot.colR - shot.colL), top: `calc(var(--fh) * 0.36)`, fontSize: fs(30), fontWeight: 600, lineHeight: z(40) }}>
            What can I help with?
          </p>
        )}

        {/* the thread */}
        {sent && (
          <div ref={threadRef} className="absolute" style={{ left: u(shot.colL), width: u(shot.colR - shot.colL + 2), top: u(shot.bubbleTop) }}>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }} className="flex justify-end" style={{ paddingRight: u(2) }}>
              <span style={{ background: "#e8f3fe", color: "#0c274a", borderRadius: 999, padding: `${z(10)} ${z(15)}`, fontSize: fs(16), lineHeight: z(26) }}>{shot.query}</span>
            </motion.div>

            {shot.actions && answering && (
              <div className="absolute flex items-center" style={{ top: u(48), right: u(12.5), gap: z(15.3), color: "#6b6b6b" }}>
                <Copy aria-hidden style={{ width: z(16), height: z(16) }} strokeWidth={1.6} />
                <Upload aria-hidden style={{ width: z(16), height: z(16) }} strokeWidth={1.6} />
                <Pencil aria-hidden style={{ width: z(16), height: z(16) }} strokeWidth={1.6} />
              </div>
            )}

            {shot.worked ? (
              <>
                {(phase === "thinking" || answering) && (
                  <p className={phase === "thinking" ? "animate-pulse" : undefined} style={{ marginTop: z(37), fontSize: fs(16), lineHeight: z(shot.lhL), color: "#8f8f8f" }}>
                    {phase === "thinking" ? "Thinking" : shot.worked} <ChevronRight aria-hidden style={{ display: "inline", width: z(15), height: z(15), marginLeft: z(3), verticalAlign: "-0.15em" }} strokeWidth={1.8} />
                  </p>
                )}
              </>
            ) : (
              phase === "thinking" && <span aria-hidden className="block animate-pulse rounded-full" style={{ marginTop: z(shot.gapB + 8), width: z(10), height: z(10), background: INK }} />
            )}

            {answering && (
              <div aria-live="polite" style={{ marginTop: shot.worked ? z(16) : z(shot.gapB) }}>
                {blocks}
                <span ref={tail} aria-hidden className="block h-0" />
                {streaming && <span aria-hidden className="caret inline-block w-[2px] align-middle" style={{ height: z(16), background: INK }} />}
              </div>
            )}
          </div>
        )}

        {shot.rule && answering && shown >= total && <span aria-hidden className="absolute" style={{ left: u(shot.colL), width: u(shot.colR - shot.colL), top: u(shot.rule), borderTop: `1px solid ${BORDER}` }} />}

        {/* the thread scrolls out behind the prompt box, as in the real app */}
        {sent && !sx.fullBleed && <span aria-hidden className="absolute inset-x-0 bottom-0" style={{ top: A(cp.top + 14), background: shot.bg }} />}

        {/* scroll-to-bottom control */}
        {shot.scroll && answering && shown > total * 0.55 && (
          <span
            aria-hidden
            className="absolute flex items-center justify-center"
            style={{
              left: u((shot.colL + shot.colR) / 2),
              top: A(shot.scroll.y),
              width: shot.scroll.kind === "dots" ? z(38) : z(32),
              height: shot.scroll.kind === "dots" ? z(24) : z(32),
              transform: "translate(-50%, -50%)",
              borderRadius: 999,
              background: "#fff",
              border: "1px solid #e3e3e3",
              boxShadow: "0 1px 4px rgba(0,0,0,.06)",
              color: INK,
            }}
          >
            {shot.scroll.kind === "dots" ? (
              <span className="flex" style={{ gap: z(3.5) }}>
                {[0, 1, 2].map((d) => <span key={d} style={{ width: z(4.5), height: z(4.5), borderRadius: "50%", background: "#555" }} />)}
              </span>
            ) : (
              <ArrowDown style={{ width: z(20), height: z(20) }} strokeWidth={1.6} />
            )}
          </span>
        )}

        {/* prompt box */}
        <div
          role="search"
          aria-label={`Prompt: ${shot.query}`}
          className="absolute flex items-center"
          style={{
            left: u(shot.colL),
            width: u(shot.colR - shot.colL),
            top: A(cp.top),
            height: u(cp.h),
            borderRadius: 999,
            background: "#fff",
            border: "1px solid #ececec",
            boxShadow: "0 4px 12px rgba(0,0,0,.05)",
            fontSize: fs(16),
            opacity: composerVisible ? 1 : 0,
            transition: "opacity .6s ease",
          }}
        >
          <Plus aria-hidden style={{ position: "absolute", left: z(14), width: z(20), height: z(20), color: INK }} strokeWidth={1.7} />
          <div className="min-w-0 flex-1 truncate" style={{ paddingLeft: z(49), paddingRight: z(150), whiteSpace: "nowrap" }}>
            {!sent ? (
              <>
                {typed ? <span style={{ color: INK }}>{typed}</span> : <span style={{ color: "#8f8f8f" }}>Ask ChatGPT</span>}
                <span aria-hidden className="caret ml-px inline-block w-[1.5px] align-middle" style={{ height: z(20), background: INK }} />
              </>
            ) : (
              <>
                {cp.caret && phase === "done" && <span aria-hidden className="caret inline-block w-[1.5px] align-middle" style={{ height: z(20), background: INK, marginRight: z(1) }} />}
                <span style={{ color: "#8f8f8f" }}>Ask ChatGPT</span>
              </>
            )}
          </div>
          <span className="absolute flex items-center" style={{ right: z(98), color: "#8f8f8f", gap: z(8) }}>
            <svg aria-hidden viewBox="0 0 20 20" style={{ width: z(20), height: z(20) }} fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="10" cy="10" r="7.6" />
              <path d="M10 4.6v10.8M7 6.6c-1 2.2-1 4.6 0 6.8M13 6.6c1 2.2 1 4.6 0 6.8" strokeLinecap="round" />
            </svg>
            <span>Think</span>
          </span>
          <Mic aria-hidden style={{ position: "absolute", right: z(67 - 11.5), width: z(23), height: z(23), color: INK, transform: "translateX(0)" }} strokeWidth={1.7} />
          <span
            className="absolute flex items-center justify-center"
            style={{ right: z(5), width: btnD, height: btnD, borderRadius: "50%", background: !sent && typed ? INK : "#2c67c5" }}
          >
            {!sent && typed ? (
              <ArrowUp aria-hidden style={{ width: z(20), height: z(20), color: "#fff" }} strokeWidth={2.2} />
            ) : (sent && (phase !== "done" || cp.end === "stop")) ? (
              <span aria-hidden style={{ width: z(12), height: z(12), borderRadius: z(2.5), background: "#fff" }} />
            ) : (
              <span aria-hidden className="flex items-center" style={{ gap: z(2.2) }}>
                {[5.5, 10, 14.4, 10, 5.5].map((h, k) => <span key={k} style={{ width: z(2.1), height: z(h), borderRadius: 999, background: "#fff" }} />)}
              </span>
            )}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
