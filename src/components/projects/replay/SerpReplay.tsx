"use client";
import { useEffect, useRef, useState } from "react";
import { Arimo, Google_Sans } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { type Rect, type SerpPageShot, type SerpPaaBlock, type SerpRelBlock, type SerpResultBlock } from "@/data/replay-serp";

/** Optional extras used by the dark-theme captures (Vilvex). Every field is optional so the Tora shots are unaffected. */
export type SerpResultBlockX = SerpResultBlock & {
  /** extra lines under the snippet (price, delivery, "Missing: ..."): markup text, baseline offset from `top` */
  lines?: { t: string; dy: number }[];
  /** extra height the highlight must cover under the snippet */
  hlExtra?: number;
  /** override of the favicon rect (when the capture cuts it off) */
  favRect?: Rect;
  /** shift the site / url lines (when the capture lays them out a little differently from the title) */
  siteDy?: number;
  urlDy?: number;
  /** per-block kebab offset from `top` (overrides the shot-wide `t.dotsDy`) */
  dotsDy?: number;
};
export type SerpPaaBlockX = SerpPaaBlock & { headFs?: number; qFs?: number; /** per-question chevron picture (hover state of one row) */ chevAlt?: Record<number, string> };
/** Free-form items for page parts the standard blocks cannot express (AI Overview, tabs, image cards, ...). Coordinates are capture pixels. */
export type SerpFreeItem =
  | { t: "text"; x: number; base: number; fs: number; text: string; color?: string; w?: 400 | 500 | 700; fam?: "gs" | "gsm"; op?: number }
  | { t: "img"; src: string; rect: Rect; op?: number }
  | { t: "box"; rect: Rect; bg?: string; border?: string; radius?: number }
  /** gradient painted over content that Google fades out (AI Overview): transparent at the top, page colour at the bottom */
  | { t: "fade"; rect: Rect }
  /** brand highlight */
  | { t: "hl"; rect: Rect; radius?: number };
export type SerpFreeBlock = { k: "free"; items: SerpFreeItem[] };
export type SerpBlockX = SerpResultBlockX | SerpPaaBlockX | SerpRelBlock | SerpFreeBlock;
export type SerpPageShotX = Omit<SerpPageShot, "blocks" | "icons" | "hline" | "t"> & {
  t: SerpPageShot["t"] & { /** site name set in Google Sans instead of Arial */ siteSans?: boolean };
  blocks: SerpBlockX[];
  icons: { x: { src: string; rect: Rect }; mic?: { src: string; rect: Rect }; lens?: { src: string; rect: Rect }; search?: { src: string; rect: Rect } };
  hline: number;
  /** dark page (Google dark mode capture) */
  dark?: boolean;
  /** rectangles painted over the page top (browser strip seen at the top of some captures) */
  strips?: { y: number; h: number; color: string }[];
  /** kebab glyph size (default 6x17 / 5x16) */
  dots?: [number, number];
  /** header rule: start x */
  hlineX?: number;
  /** highlight padding multiplier (capture zoom) */
  hlK?: number;
  /** page parts on screen from the first frame (rules, pieces of chips cut by the capture): same items as a `free` block */
  statics?: SerpFreeItem[];
  /** shift the whole page horizontally (capture px) so the content column sits centred in the frame */
  dx?: number;
};
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { HlBox } from "./shared";

/** Google Search draws in Arial; Arimo is the same face, metric for metric. */
const arimo = Arimo({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });

/** Result titles are set in Google Sans on every page except the first capture. */
const gsans = Google_Sans({ subsets: ["latin"], weight: ["400"], display: "swap" });
const gsansMed = Google_Sans({ subsets: ["latin"], weight: ["500"], display: "swap" });

const INK = "#16171a";
const BODY = "#6c6c6c";
const BOLD = "#767676";
const LINK = "#4e5059";
const META = "#656773";
const BLUE = "#1a0dab";
const VISITED = "#681da8";

/** Baseline sits at 0.8465em below the top of a line box whose line-height equals its font-size (Arial metrics). */
const BASE = 0.8465;

type Theme = { bg: string; boxBg: string; boxBorder: string; shadow: boolean; ink: string; site: string; url: string; body: string; bold: string; link: string; title: string; visited: string; meta: string; divider: string; hline: string; paaDiv: string };
const LIGHT: Theme = { bg: "#fff", boxBg: "#fff", boxBorder: "#dadce0", shadow: true, ink: INK, site: INK, url: "#4d5156", body: BODY, bold: BOLD, link: LINK, title: BLUE, visited: VISITED, meta: META, divider: "#dadce0", hline: "#d1d1d1", paaDiv: "#d2d2d2" };
const DARK: Theme = { bg: "#22242a", boxBg: "#363840", boxBorder: "#4d5156", shadow: false, ink: "#e8eaf2", site: "#f1f3f4", url: "#cccccc", body: "#9e9e9e", bold: "#9e9e9e", link: "#ced0d9", title: "#99c3ff", visited: "#99c3ff", meta: "#a7a9b2", divider: "#4d5156", hline: "#444746", paaDiv: "#444746" };

type Ctx = { u: (px: number) => string; th: Theme };

function Txt({ c, x, base, fs, color, bold, family, children }: { c: Ctx; x: number; base: number; fs: number; color: string; bold?: boolean; family?: string; children: React.ReactNode }) {
  return (
    <div style={{ position: "absolute", left: c.u(x), top: c.u(base - BASE * fs), fontSize: c.u(fs), lineHeight: 1, whiteSpace: "pre", color, fontWeight: bold ? 700 : 400, fontFamily: family }}>
      {children}
    </div>
  );
}

function Img({ c, src, rect, style }: { c: Ctx; src: string; rect: Rect; style?: React.CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" draggable={false} style={{ position: "absolute", left: c.u(rect[0]), top: c.u(rect[1]), width: c.u(rect[2]), height: c.u(rect[3]), maxWidth: "none", ...style }} />;
}

/** **bold** and __link__ markup, plus the inline picture marker. */
function Fmt({ c, src, bold, boldColor = c.th.bold, inline, weight = 400 }: { c: Ctx; src: string; bold?: boolean; boldColor?: string; inline?: SerpResultBlock["inline"]; weight?: number }) {
  const parts = src.split(/(\*\*|__|\^\^|~~)/);
  let b = !!bold;
  let l = false;
  let blue = false;
  let strike = false;
  const out: React.ReactNode[] = [];
  parts.forEach((p, i) => {
    if (p === "**") { b = !b; return; }
    if (p === "__") { l = !l; return; }
    if (p === "^^") { blue = !blue; return; }
    if (p === "~~") { strike = !strike; return; }
    if (!p) return;
    const style: React.CSSProperties = { fontWeight: b ? 700 : weight, color: blue ? c.th.title : l ? c.th.link : b ? boldColor : undefined, textDecoration: l ? "underline" : strike ? "line-through" : undefined };
    const bits = p.split("￼");
    bits.forEach((bit, j) => {
      if (j > 0 && inline) {
        // eslint-disable-next-line @next/next/no-img-element
        out.push(<img key={`${i}i${j}`} src={inline.src} alt="" draggable={false} style={{ display: "inline-block", width: c.u(inline.rect[2]), height: c.u(inline.rect[3]), verticalAlign: c.u(-3.5), margin: `0 ${c.u(2.5)}`, maxWidth: "none" }} />);
      }
      if (bit) out.push(<span key={`${i}t${j}`} style={style}>{bit}</span>);
    });
  });
  return <>{out}</>;
}

function Result({ c, s, b }: { c: Ctx; s: SerpPageShotX; b: SerpResultBlockX }) {
  const t = s.t;
  const small = s.favSize < 34;
  const tx = s.left + t.textDx;
  const dy = b.belowDy ?? 0;
  const snipBase = (i: number) => b.top + t.snip + dy + i * t.pitch;
  return (
    <>
      <Img c={c} src={b.fav} rect={b.favRect ?? [s.left - 1, b.top - 1, s.favSize + 2, s.favSize + 2]} />
      <Txt c={c} x={tx} base={b.top + t.site + (b.siteDy ?? 0)} fs={t.siteFs} color={c.th.site} family={t.siteSans ? `${gsans.style.fontFamily}, Arial, sans-serif` : undefined}>{b.site}</Txt>
      <Txt c={c} x={tx} base={b.top + t.url + (b.urlDy ?? 0)} fs={t.urlFs} color={c.th.url}>{b.url}</Txt>
      <Img c={c} src={`${s.logo.src.replace("logo", "dots")}`} rect={[b.dotsX, b.top + (b.dotsDy ?? t.dotsDy), ...(s.dots ?? (small ? [5, 16] : [6, 17]))] as Rect} />
      {b.title.map((ln, i) => (
        <Txt key={i} c={c} x={s.left + 0.2} base={b.top + t.title + i * (b.titlePitch ?? 0)} fs={t.titleFs} color={b.visited ? c.th.visited : c.th.title} family={t.titleSans ? `${gsans.style.fontFamily}, Arial, sans-serif` : undefined}>{t.titleSans ? arabicRuns(ln) : ln}</Txt>
      ))}
      {b.snip.map((ln, i) => (
        <Txt key={i} c={c} x={s.left} base={snipBase(i)} fs={t.snipFs} color={c.th.body}><Fmt c={c} src={ln} inline={b.inline} /></Txt>
      ))}
      {b.meta && (
        <>
          <Img c={c} src={b.meta.pin} rect={[s.left + 1, snipBase(2) - 14.4, 18, 20]} />
          <Txt c={c} x={s.left + 26.5} base={snipBase(2)} fs={t.metaFs ?? t.snipFs} color={c.th.meta}>{b.meta.text}</Txt>
        </>
      )}
      {b.lines?.map((ln, i) => (
        <Txt key={`l${i}`} c={c} x={s.left} base={b.top + ln.dy} fs={t.snipFs} color={c.th.meta}><Fmt c={c} src={ln.t} boldColor={c.th.ink} /></Txt>
      ))}
      {b.thumb && <Img c={c} src={b.thumb.src} rect={b.thumb.rect} />}
    </>
  );
}

function Free({ c, b }: { c: Ctx; b: SerpFreeBlock }) {
  return (
    <>
      {b.items.map((it, i) => {
        if (it.t === "text") {
          const fam = it.fam === "gs" ? gsans.style.fontFamily : it.fam === "gsm" ? gsansMed.style.fontFamily : undefined;
          const col = it.color ?? c.th.ink;
          return (
            <div key={i} style={{ position: "absolute", left: c.u(it.x), top: c.u(it.base - BASE * it.fs), fontSize: c.u(it.fs), lineHeight: 1, whiteSpace: "pre", color: col, fontWeight: it.w ?? 400, opacity: it.op, fontFamily: fam ? `${fam}, Arial, sans-serif` : undefined }}>
              <Fmt c={c} src={it.text} boldColor={col} weight={it.w ?? 400} />
            </div>
          );
        }
        if (it.t === "img") return <Img key={i} c={c} src={it.src} rect={it.rect} style={{ opacity: it.op }} />;
        if (it.t === "box") return <div key={i} style={{ position: "absolute", left: c.u(it.rect[0]), top: c.u(it.rect[1]), width: c.u(it.rect[2]), height: c.u(it.rect[3]), boxSizing: "border-box", background: it.bg, border: it.border ? `${c.u(1)} solid ${it.border}` : undefined, borderRadius: it.radius ? c.u(it.radius) : undefined }} />;
        if (it.t === "fade") return <div key={i} style={{ position: "absolute", left: c.u(it.rect[0]), top: c.u(it.rect[1]), width: c.u(it.rect[2]), height: c.u(it.rect[3]), background: `linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 38%, rgba(255,255,255,0.87) 62%, ${c.th.bg} 100%)` }} />;
        return null;
      })}
    </>
  );
}

function Paa({ c, s, b }: { c: Ctx; s: SerpPageShotX; b: SerpPaaBlockX }) {
  return (
    <>
      <Txt c={c} x={s.left - 0.3} base={b.headBase} fs={b.headFs ?? 25.1} color={c.th.ink}>{b.head}</Txt>
      {b.qs.map((q, i) => (
        <div key={q}>
          <Txt c={c} x={s.left - 0.3} base={b.qBase + i * b.pitch} fs={b.qFs ?? 20.1} color={c.th.ink}>{q}</Txt>
          <Img c={c} src={b.chevAlt?.[i] ?? b.chev} rect={[b.chevRect[0], b.chevRect[1] + i * b.pitch, b.chevRect[2], b.chevRect[3]]} />
        </div>
      ))}
      {b.divs.map((y) => (
        <div key={y} style={{ position: "absolute", left: c.u(s.left), width: c.u(s.colRight - s.left + 1), top: c.u(y), height: c.u(1), background: c.th.paaDiv }} />
      ))}
    </>
  );
}

function Related({ c, s, b }: { c: Ctx; s: SerpPageShotX; b: SerpRelBlock }) {
  return (
    <>
      <Txt c={c} x={s.left - 0.3} base={b.headBase} fs={25.1} color={c.th.ink}>{b.head}</Txt>
      <Img c={c} src={b.dots} rect={b.dotsRect} />
      {b.tiles.map((t, i) => (
        <div key={i}>
          <div style={{ position: "absolute", left: c.u(t.rect[0]), top: c.u(t.rect[1]), width: c.u(t.rect[2]), height: c.u(t.rect[3]), background: "#f7f8f9", borderRadius: c.u(12) }} />
          {t.lines.map((ln, j) => (
            <Txt key={j} c={c} x={t.rect[0] + b.tileX + 0.2} base={ln.base} fs={20} color={c.th.ink}><Fmt c={c} src={ln.t} boldColor={c.th.ink} /></Txt>
          ))}
          <Img c={c} src={b.search} rect={[t.rect[0] + 347 + b.searchDx, t.rect[1] + t.rect[3] / 2 - 10.5 + b.searchDy, 20, 20]} />
        </div>
      ))}
    </>
  );
}

type Phase = "typing" | "searching" | "results";

export function SerpPageReplay({ shot, onDone }: { shot: SerpPageShotX; onDone: () => void }) {
  const reduced = useReducedMotion();
  const { typed, done: typedDone } = useTypingAnimation(shot.query, { instant: !!reduced, startDelay: 700 });
  const [phase, setPhase] = useState<Phase>("typing");
  const [shown, setShown] = useState(0);
  const [hl, setHl] = useState(false);
  const cb = useRef(onDone);
  cb.current = onDone;
  const n = shot.blocks.length;
  const th = shot.dark ? DARK : LIGHT;
  const c: Ctx = { u: (px) => `${((px / shot.W) * 100).toFixed(4)}cqw`, th };

  useEffect(() => {
    if (reduced) {
      setPhase("results");
      setShown(shot.blocks.length);
      setHl(true);
      const t = window.setTimeout(() => cb.current(), 200);
      return () => window.clearTimeout(t);
    }
  }, [reduced, shot.blocks.length]);

  useEffect(() => {
    if (reduced) return;
    if (phase === "typing" && typedDone) {
      const t = window.setTimeout(() => setPhase("searching"), 450);
      return () => window.clearTimeout(t);
    }
    if (phase === "searching") {
      const t = window.setTimeout(() => setPhase("results"), 950);
      return () => window.clearTimeout(t);
    }
    if (phase === "results") {
      if (shown < n) {
        const t = window.setTimeout(() => setShown((v) => v + 1), shown === 0 ? 120 : 330);
        return () => window.clearTimeout(t);
      }
      const t1 = window.setTimeout(() => setHl(true), 450);
      const t2 = window.setTimeout(() => cb.current(), 450 + 1600 + 1500);
      return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
    }
  }, [phase, typedDone, shown, n, reduced]);

  const [bx, by, bw, bh] = shot.box;
  const hlRects: Rect[] = shot.blocks
    .filter((b): b is SerpResultBlockX => b.k === "res" && !!b.hl)
    .map((tora) => {
      const t = shot.t;
      const k = shot.hlK ?? 1;
      const lines = tora.snip.length;
      const bottom = tora.top + t.snip + (tora.belowDy ?? 0) + (lines - 1) * t.pitch + 22 * k + (tora.hlExtra ?? 0);
      return [shot.left - 18 * k, tora.top - 15 * k, shot.colRight - shot.left + 36 * k, bottom - tora.top + 15 * k] as Rect;
    });
  const freeHl = shot.blocks.flatMap((b) => (b.k === "free" ? b.items.filter((it): it is Extract<SerpFreeItem, { t: "hl" }> => it.t === "hl") : []));
  const caretOn = phase === "typing";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      role="img"
      aria-label={`Google search results for ${shot.query}`}
      className={`relative mx-auto w-full max-w-[64rem] overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)] ${arimo.className}`}
      style={{ background: th.bg, containerType: "inline-size", aspectRatio: `${shot.W} / ${shot.H}`, fontFamily: `${arimo.style.fontFamily}, Arial, sans-serif` }}
    >
      {shot.hline > 0 && <div style={{ position: "absolute", left: c.u(shot.hlineX ?? 0), right: 0, top: c.u(shot.hline), height: c.u(1), background: th.hline }} />}
      <div className="absolute inset-0" style={{ transform: shot.dx ? `translateX(${c.u(shot.dx)})` : undefined }}>
      {/* header */}
      <Img c={c} src={shot.logo.src} rect={shot.logo.rect} />
      <div style={{ position: "absolute", left: c.u(bx), top: c.u(by), width: c.u(bw), height: c.u(bh), boxSizing: "border-box", border: `${c.u(1)} solid ${th.boxBorder}`, borderRadius: 999, background: th.boxBg, boxShadow: th.shadow ? `0 ${c.u(3)} ${c.u(12)} rgba(32,33,36,.095)` : undefined, overflow: "hidden" }}>
        {phase === "searching" && (
          <motion.span aria-hidden className="absolute inset-x-0 bottom-0 origin-left" style={{ height: c.u(3), background: "#E6393F" }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE }} />
        )}
      </div>
      <Txt c={c} x={shot.q.x} base={shot.q.base} fs={shot.q.fs} color={th.ink}>
        {typed}
        {caretOn && <span aria-hidden className="caret inline-block align-middle" style={{ width: c.u(1.5), height: c.u(shot.q.fs * 1.05), background: th.ink, marginLeft: c.u(1), verticalAlign: "-0.15em" }} />}
      </Txt>
      {typed && <Img c={c} src={shot.icons.x.src} rect={shot.icons.x.rect} />}
      <div style={{ position: "absolute", left: c.u(shot.divider.x), top: c.u(shot.divider.y1), width: c.u(1), height: c.u(shot.divider.y2 - shot.divider.y1 + 1), background: th.divider }} />
      {shot.icons.mic && <Img c={c} src={shot.icons.mic.src} rect={shot.icons.mic.rect} />}
      {shot.icons.lens && <Img c={c} src={shot.icons.lens.src} rect={shot.icons.lens.rect} />}
      {shot.icons.search && <Img c={c} src={shot.icons.search.src} rect={shot.icons.search.rect} />}
      {shot.edge && <Img c={c} src={shot.edge.src} rect={shot.edge.rect} />}
      {shot.statics && <Free c={c} b={{ k: "free", items: shot.statics }} />}
      {shot.strips?.map((r, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: c.u(r.y), height: c.u(r.h), background: r.color }} />)}

      {/* results */}
      {shot.blocks.map((b, i) => (
        i < shown && (
          <motion.div key={i} className="absolute inset-0" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            {b.k === "res" ? <Result c={c} s={shot} b={b} /> : b.k === "paa" ? <Paa c={c} s={shot} b={b} /> : b.k === "free" ? <Free c={c} b={b} /> : <Related c={c} s={shot} b={b} />}
          </motion.div>
        )
      ))}

      {hl && freeHl.map((h, i) => (
        <div key={"f" + i} aria-hidden className="pointer-events-none absolute" style={{ left: c.u(h.rect[0]), top: c.u(h.rect[1]), width: c.u(h.rect[2]), height: c.u(h.rect[3]) }}>
          <HlBox on radius={h.radius ?? 10} delay={0} />
        </div>
      ))}
      {hl && hlRects.map((hlRect, i) => (
        <div key={i} aria-hidden className="pointer-events-none absolute" style={{ left: c.u(hlRect[0]), top: c.u(hlRect[1]), width: c.u(hlRect[2]), height: c.u(hlRect[3]) }}>
          <HlBox on radius={10} delay={0} />
        </div>
      ))}
      </div>
    </motion.div>
  );
}

/** Arabic runs inside a Google Sans title are drawn in Arial, as Google's page does (Google Sans has no Arabic on the live page). */
function arabicRuns(s: string): React.ReactNode {
  if (!/[\u0600-\u06FF]/.test(s)) return s;
  return s.split(/([\u0600-\u06FF][\u0600-\u06FF\s]*[\u0600-\u06FF]|[\u0600-\u06FF])/).map((p, i) => (i % 2 ? <span key={i} style={{ fontFamily: "Arial, sans-serif" }}>{p}</span> : p));
}
