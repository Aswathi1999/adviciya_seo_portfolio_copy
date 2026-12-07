"use client";
import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Roboto } from "next/font/google";
import type { MapsItem, MapsPageShot, MapsTheme, Part } from "@/data/replay-maps";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { HlBox } from "./shared";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });
const AR = "var(--font-arimo), Arial, sans-serif";
const GS = "var(--font-google-sans), 'Google Sans', Arial, sans-serif";
const I = "/images/projects/maps/";
/** distance from the top of a 1em line box to the top of ascenders (calibrated on the capture) */
const K = 0.065;
const KG = 0.11;

type U = (px: number) => string;

function Parts({ parts, size, theme, u }: { parts: Part[]; size: number; theme: MapsTheme; u: U }) {
  return (
    <>
      {parts.map((p, i) => {
        if (typeof p === "string") return <span key={i}>{p}</span>;
        if ("stars" in p) return <span key={i} style={{ display: "inline-block" }}><StarsPx n={p.stars} size={size * 0.975} theme={theme} u={u} /></span>;
        if ("tri" in p) return <span key={i} aria-hidden style={{ display: "inline-block", marginLeft: "0.5em", borderLeft: `${u(size * 0.25)} solid transparent`, borderRight: `${u(size * 0.25)} solid transparent`, borderTop: `${u(size * 0.25)} solid ${theme.sub}`, verticalAlign: "0.2em" }} />;
        if ("chev" in p)
          return (
            <svg key={i} aria-hidden viewBox="0 0 24 24" style={{ display: "inline-block", width: u(size * 1.4), height: u(size * 1.4), marginLeft: "0.2em", verticalAlign: "-0.32em" }}>
              <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          );
        const col = p.c === "closed" ? theme.closed : p.c === "open" ? theme.open : p.c === "link" ? theme.link : p.c === "name" ? theme.name : p.c === "dot" ? theme.sub : undefined;
        return <span key={i} style={{ color: col, fontWeight: p.b ? (p.w ?? 700) : undefined, letterSpacing: p.ls ? `${p.ls}em` : undefined }}>{p.t}</span>;
      })}
    </>
  );
}

/** Stars sized in container units (so they scale with the page). */
function StarsPx({ n, size, theme, u }: { n: number; size: number; theme: MapsTheme; u: U }) {
  const id = useId().replace(/:/g, "");
  const d = "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z";
  return (
    <svg aria-hidden viewBox="0 0 120 24" style={{ display: "inline-block", width: u(size * 5), height: u(size), verticalAlign: "-0.17em", margin: "0 0.3em" }}>
      <defs><clipPath id={id}><rect x="0" y="0" width={n * 24} height="24" /></clipPath></defs>
      {[0, 1, 2, 3, 4].map((i) => <path key={`o${i}`} d={d} transform={`translate(${i * 24} 0)`} fill={theme.starOff} />)}
      <g clipPath={`url(#${id})`}>{[0, 1, 2, 3, 4].map((i) => <path key={`n${i}`} d={d} transform={`translate(${i * 24} 0)`} fill={theme.star} />)}</g>
    </svg>
  );
}

const BTNS: { w: number; x: number; label: string; icon: string; iw: number }[] = [
  { x: 0, w: 68, label: "Basic", icon: "ic-rocket", iw: 14 },
  { x: 71, w: 82, label: "Website", icon: "ic-globe", iw: 13 },
  { x: 155, w: 44, label: "AI", icon: "ic-ai", iw: 15 },
  { x: 201, w: 68, label: "Rank", icon: "ic-rank", iw: 11 },
  { x: 273, w: 75, label: "Review", icon: "ic-review", iw: 15 },
  { x: 350, w: 63, label: "Post", icon: "ic-post", iw: 14 },
];

/** the "Category Finder" extension pill + Basic / Website / AI / Rank / Review / Post buttons, as in the capture */
function Chips({ x, y, btnY, u }: { x: number; y: number; btnY: number; u: U }) {
  const BORD = "#a6653c";
  return (
    <>
      <div style={{ position: "absolute", left: u(x), top: u(y), width: u(149), height: u(22), background: BORD, borderRadius: u(5), fontFamily: roboto.style.fontFamily, color: "#fff", fontSize: u(15.6), fontWeight: 500, lineHeight: u(22), whiteSpace: "nowrap" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${I}s3-ic-wave.png`} alt="" style={{ position: "absolute", left: u(5), top: u(1), width: u(18), height: u(18) }} />
        <span style={{ position: "absolute", left: u(32) }}>Category Finder</span>
      </div>
      {BTNS.map((b) => (
        <div key={b.label} style={{ position: "absolute", left: u(x + b.x), top: u(btnY), width: u(b.w), height: u(28), boxSizing: "border-box", border: `${u(2)} solid ${BORD}`, background: "#ead1c5", borderRadius: u(4), fontFamily: roboto.style.fontFamily, color: b.label === "Website" ? "#1a2a5e" : "#202124", fontSize: u(14.2), lineHeight: u(24), whiteSpace: "nowrap", display: "flex", alignItems: "center", justifyContent: "center", gap: u(4) }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${I}s3-${b.icon}.png`} alt="" style={{ height: u(18), width: "auto", marginTop: u(1) }} />
          <span>{b.label}</span>
          {b.label === "Website" && (
            <span style={{ position: "absolute", right: u(-2), top: u(-11), width: u(34), height: u(16), borderRadius: u(4), background: "#f0c14b", border: `${u(1.5)} solid #fff`, boxSizing: "border-box", fontSize: u(10.5), fontWeight: 700, color: "#4a3200", lineHeight: u(13), textAlign: "center" }}>New</span>
          )}
        </div>
      ))}
    </>
  );
}

function Item({ it, W, x0, theme, u, typed, caret }: { it: MapsItem; W: number; x0: number; theme: MapsTheme; u: U; typed: string; caret: boolean }) {
  void W;
  const X = (x: number) => u(x - x0);
  switch (it.k) {
    case "img":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={it.src} alt="" draggable={false} style={{ position: "absolute", left: X(it.x), top: u(it.y), width: u(it.w), height: u(it.h), maxWidth: "none", display: "block" }} />;
    case "rect":
      return <div style={{ position: "absolute", left: X(it.x), top: u(it.y), width: u(it.w), height: u(it.h), boxSizing: "border-box", background: it.bg, border: it.border ? `${u(it.bw ?? 1)} solid ${it.border}` : undefined, borderRadius: it.radius ? u(it.radius) : undefined, boxShadow: it.shadow }} />;
    case "txt": {
      const c = it.color === "name" || it.color === "bold" ? theme.name : it.color === "link" ? theme.link : theme.sub;
      return (
        <div style={{ position: "absolute", left: X(it.x), top: u(it.y - it.size * ((it.f ?? (it.color === "name" || it.color === "bold" ? "g" : "a")) === "g" ? KG : K)), fontSize: u(it.size), lineHeight: 1, whiteSpace: "nowrap", color: c, fontWeight: it.weight, fontFamily: (it.f ?? (it.color === "name" || it.color === "bold" ? "g" : "a")) === "g" ? GS : AR }}>
          <Parts parts={it.parts} size={it.size} theme={theme} u={u} />
        </div>
      );
    }
    case "chips":
      return <Chips x={it.x - x0} y={it.y} btnY={it.btnY} u={u} />;
    case "scan":
      return (
        <div style={{ position: "absolute", left: X(it.x), top: u(it.y), width: u(it.w), height: u(it.h), boxSizing: "border-box", border: `${u(3.5)} solid #a6653c`, borderRadius: u(11), background: "#f5e8e2", boxShadow: "0 2px 4px rgba(0,0,0,.3)", fontFamily: roboto.style.fontFamily }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${I}s3-ic-bolt.png`} alt="" style={{ position: "absolute", left: u(397 - it.x - 3), top: u(192 - it.y - 3), width: u(18), height: u(24) }} />
          <span style={{ position: "absolute", left: u(420 - it.x - 3), top: u(195.5 - it.y - 3.5), fontSize: u(17.9), lineHeight: 1, fontWeight: 500, color: "#212529", whiteSpace: "nowrap" }}>Local Scan</span>
        </div>
      );
    case "hl":
      return null;
    default:
      void typed; void caret;
      return null;
  }
}

export function MapsPageReplay({ shot, onDone, fullSize = false }: { shot: MapsPageShot; onDone: () => void; fullSize?: boolean }) {
  const reduced = useReducedMotion();
  const { typed, done: typedDone } = useTypingAnimation(shot.query, { instant: !!reduced, startDelay: 700 });
  const [searching, setSearching] = useState(false);
  const [shown, setShown] = useState(!!reduced);
  const [hl, setHl] = useState(!!reduced);
  const cb = useRef(onDone);
  cb.current = onDone;
  const { W, H, x0, theme } = shot;
  const u: U = (px) => `${((px / W) * 100).toFixed(4)}cqw`;
  const maxStage = Math.max(...shot.items.map((i) => ("s" in i ? i.s : 0)));

  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(() => cb.current(), 200);
      return () => window.clearTimeout(t);
    }
  }, [reduced]);

  useEffect(() => {
    if (reduced || !typedDone) return;
    const a = window.setTimeout(() => setSearching(true), 450);
    const b = window.setTimeout(() => setShown(true), 450 + 950);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, [typedDone, reduced]);

  useEffect(() => {
    if (reduced || !shown) return;
    const a = window.setTimeout(() => setHl(true), 300 + maxStage * 280 + 500);
    const b = window.setTimeout(() => cb.current(), 300 + maxStage * 280 + 500 + 1400 + 1500);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, [shown, reduced, maxStage]);

  const typing = !typedDone && !reduced;
  const q = shot.query_;
  const bb = shot.boxBottom;

  return (
    <div
      role="img"
      aria-label={shot.label ?? `Google local results for "${shot.query}", with Tora Bullion Jewellery Co. LLC outlined`}
      className="relative mx-auto w-full overflow-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]"
      style={{ containerType: "inline-size", background: theme.bg, maxWidth: fullSize ? undefined : "64rem", fontFamily: GS }}
    >
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: `${W} / ${H}`, background: theme.bg }}>
        {shot.items.map((it, i) => {
          if (it.k === "hl") {
            return (
              <div key={i} aria-hidden className="pointer-events-none absolute" style={{ left: u(it.x - x0), top: u(it.y), width: u(it.w), height: u(it.h) }}>
                {hl && <HlBox on radius={it.r} delay={reduced ? 0 : 0.05} />}
              </div>
            );
          }
          const s = "s" in it ? it.s : 0;
          const node = <Item it={it} W={W} x0={x0} theme={theme} u={u} typed={typed} caret={typing} />;
          if (s === 0) return <div key={i} className="contents">{node}</div>;
          const zoom = it.k === "img" && it.zoom;
          return (
            <motion.div
              key={i}
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={zoom ? { transformOrigin: `${(((it.k === "img" ? it.x + it.w / 2 : 0) - x0) / W) * 100}% ${it.k === "img" ? ((it.y + it.h / 2) / H) * 100 : 50}%` } : undefined}
              initial={reduced ? false : { opacity: 0, y: zoom ? 0 : 16, scale: zoom ? 1.05 : 1 }}
              animate={shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0 }}
              transition={reduced ? { duration: 0 } : { duration: 0.8, ease: EASE, delay: 0.1 + (s - 1) * 0.28 }}
            >
              {node}
            </motion.div>
          );
        })}

        {/* the query, typed into the search box */}
        <div aria-hidden style={{ position: "absolute", left: u(q.x - x0), top: u(q.y - q.size * K), fontSize: u(q.size), lineHeight: 1, whiteSpace: "nowrap", color: theme.name }}>
          {typed}
          {typing && <span className="caret ml-px inline-block w-[2px] align-middle" style={{ height: "1.1em", background: theme.name }} />}
        </div>

        {/* thin progress line while "searching" */}
        {searching && !shown && (
          <motion.span aria-hidden className="absolute origin-left" style={{ left: u(bb.x - x0 + 28), top: u(bb.y - 3), width: u(bb.w - 56), height: u(3), background: "#E6393F", borderRadius: 3 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE }} />
        )}
      </div>
    </div>
  );
}
