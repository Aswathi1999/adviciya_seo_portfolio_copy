"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { tokenize, type Tok } from "@/data/replays";
import { EASE } from "@/lib/animations";

const cache = new Map<string, Tok[]>();
const toks = (src: string) => {
  let t = cache.get(src);
  if (!t) cache.set(src, (t = tokenize(src)));
  return t;
};

/** Renders marked-up text until `budget` words have appeared. Tora mentions get the highlighter. */
export function Rich({ src, budget }: { src: string; budget: number }) {
  if (budget <= 0) return null;
  let seen = 0;
  const out: React.ReactNode[] = [];
  let run: React.ReactNode[] = [];
  const flush = (k: number) => {
    if (run.length) out.push(<span key={`h${k}`} className="tora-mark">{run}</span>);
    run = [];
  };
  const tk = toks(src);
  const total = tk.filter((x) => !x.ws).length;
  const streaming = budget < total;
  for (let i = 0; i < tk.length; i++) {
    const x = tk[i];
    if (!x.ws) {
      if (seen >= budget) break;
      seen++;
    }
    const k = budget - seen; // 0 = newest word: while streaming, the last few words fade in like the real apps
    const fade = streaming && !x.ws && k < 4 ? [0.3, 0.55, 0.78, 0.92][k] : undefined;
    let el: React.ReactNode = x.b ? <strong key={i} className="font-semibold">{x.t}</strong> : <span key={i}>{x.t}</span>;
    if (x.u) el = <span key={i} className="underline decoration-dotted underline-offset-[3px]">{el}</span>;
    if (fade !== undefined) el = <span key={i} style={{ opacity: fade }}>{el}</span>;
    if (x.h) run.push(el);
    else (flush(i), out.push(el));
  }
  flush(tk.length);
  return <>{out}</>;
}

/** Light red tint that sweeps in behind a listing that is Tora's. */
export function HlBox({ on, delay = 0.2, radius = 12, tint = false }: { on: boolean; delay?: number; radius?: number; tint?: boolean }) {
  return (
    <>
      {tint && (
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 -z-0 bg-[#ffd400]/[0.16]" style={{ borderRadius: radius }} initial={{ opacity: 0 }} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.8, delay }} />
      )}
      <motion.span
        aria-hidden
        data-hl=""
        className="pointer-events-none absolute inset-0"
        style={{ borderRadius: radius, background: "rgba(230,57,63,0.13)" }}
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
        animate={on ? { clipPath: "inset(0 0% 0 0)", opacity: 1 } : { clipPath: "inset(0 100% 0 0)", opacity: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      />
    </>
  );
}

/** Listing photo slot: Tora shows its real logo (same file as the Brand search tab); others a neutral tile, never an invented photo. */
export function Tile({ name, className, radius = "rounded-xl" }: { name: string; className?: string; radius?: string }) {
  const clean = name.replace(/==/g, "").replace(/^\d+\.\s*/, "");
  if (/tora/i.test(clean)) {
    return (
      <span aria-hidden className={`grid shrink-0 place-items-center overflow-hidden border border-black/10 bg-white ${radius} ${className ?? ""}`}>
        <Image src="/images/projects/tora-bullion-favicon.png" alt="" width={40} height={40} className="size-[62%] object-contain" />
      </span>
    );
  }
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center overflow-hidden font-semibold ${radius} ${className ?? ""}`} style={{ background: "linear-gradient(145deg,#eceff1,#cfd4d8)", color: "#6b7378", fontSize: "1.25em" }}>
      {clean.charAt(0).toUpperCase()}
    </span>
  );
}

/** Keeps the growing page in view: nudges the stage's scroller so `ref` stays above the bottom edge. */
export function useFollow(ref: React.RefObject<HTMLElement | null>, dep: unknown, active: boolean) {
  const last = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const now = performance.now();
    if (now - last.current < 120) return;
    last.current = now;
    const sc = el.closest<HTMLElement>(".overflow-y-auto");
    if (!sc) return;
    const lim = sc.getBoundingClientRect().bottom - 130;
    const y = el.getBoundingClientRect().bottom;
    if (y > lim) sc.scrollTop += y - lim;
  }, [ref, dep, active]);
}

/**
 * Scrolls a page inside its fixed-height frame the way a chat app does: while the answer streams the page follows
 * the newest line (the prompt box stays pinned), and once it is finished the page eases back to the top so the
 * highlighted result is in view. `reserveFrac` is the strip kept clear above the prompt box, as a fraction of frame width.
 */
export function useFrameScroll(
  frame: React.RefObject<HTMLElement | null>,
  content: React.RefObject<HTMLElement | null>,
  tail: React.RefObject<HTMLElement | null>,
  dep: unknown,
  mode: "follow" | "top" | "none",
  reserveFrac: number,
) {
  useEffect(() => {
    const f = frame.current;
    const c = content.current;
    if (!f || !c || mode === "none") return;
    if (mode === "top") {
      const t = window.setTimeout(() => {
        // settle on the highlighted result: back to the top of the page if it is already in view, otherwise
        // just far enough down that the whole highlighted block clears the frame (and the prompt box under it)
        const fr = f.getBoundingClientRect();
        const cur = new DOMMatrixReadOnly(getComputedStyle(c).transform).m42;
        const visible = f.clientHeight - fr.width * reserveFrac;
        const pad = fr.width * 0.02 + 8;
        let hl: HTMLElement | null = null;
        let best = 0;
        c.querySelectorAll<HTMLElement>("[data-hl]").forEach((m) => {
          const par = m.parentElement;
          const h = par ? par.getBoundingClientRect().height : 0;
          if (par && h > best) { best = h; hl = par; }
        });
        let off = 0;
        if (hl) {
          const r = (hl as HTMLElement).getBoundingClientRect();
          const top = r.top - fr.top - cur;
          const bottom = top + r.height;
          if (bottom > visible - pad) off = Math.max(0, Math.min(bottom - visible + pad, top - pad));
        }
        c.style.transition = "transform 1100ms cubic-bezier(.22,1,.36,1)";
        c.style.transform = `translateY(${-off}px)`;
      }, 1300);
      return () => window.clearTimeout(t);
    }
    const t = tail.current;
    if (!t) return;
    const cur = new DOMMatrixReadOnly(getComputedStyle(c).transform).m42;
    const fr = f.getBoundingClientRect();
    const bottom = t.getBoundingClientRect().bottom - fr.top - cur;
    const off = Math.max(0, bottom - (f.clientHeight - fr.width * reserveFrac));
    c.style.transition = "transform 220ms linear";
    c.style.transform = `translateY(${-off}px)`;
  }, [frame, content, tail, dep, mode, reserveFrac]);
}
