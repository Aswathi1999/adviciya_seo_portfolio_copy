"use client";
import { Fragment } from "react";
import { motion } from "framer-motion";
import { Camera, ChevronDown, Mic, Search, X } from "lucide-react";
import type { SerpPageShot, SerpBlock } from "@/data/replay-serp";
import { EASE } from "@/lib/animations";
import { BRAND_HL, MobileFrame, Rich, useChatSequence, useFollowTail, type Skin } from "./shared";

/**
 * Google Search as it looks on a phone: logo and search pill on top, then one column of results (favicon + site, link title,
 * snippet, optional thumbnail on the right), "People also ask" and "Related searches". Everything comes from the same
 * transcribed result data as the desktop page; only the layout differs.
 */
const SKIN: Skin = {
  font: "var(--font-search), Arial, sans-serif",
  bg: "#ffffff", ink: "#202124", muted: "#4d5156", rule: "#ebebeb", chip: "#f1f3f4", card: "#ffffff", bubble: "#f1f3f4", link: "#1a0dab", ...BRAND_HL,
};

const rise = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, ease: EASE } };

/** the capture's "￼" marks a small inline picture (emoji) in the snippet */
function Snippet({ lines, inline }: { lines: string[]; inline?: { src: string } }) {
  const parts = lines.join(" ").split("￼");
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          <Rich src={p} skin={SKIN} />
          {i < parts.length - 1 && inline && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={inline.src} alt="" draggable={false} className="mx-0.5 inline-block h-[1.05em] w-auto align-[-0.15em]" />
          )}
        </Fragment>
      ))}
    </>
  );
}

function Result({ b }: { b: Extract<SerpBlock, { k: "res" }> }) {
  return (
    <motion.article {...rise} className="px-4 py-3.5" style={{ background: b.hl ? SKIN.hlBg : undefined, boxShadow: b.hl ? `inset 0 0 0 1.5px ${SKIN.hlRing}` : undefined, borderRadius: b.hl ? 14 : 0, margin: b.hl ? "0 0.5rem" : 0 }}>
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b.fav} alt="" draggable={false} className="size-7 shrink-0 rounded-full border border-[#ebebeb] bg-white object-contain" />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[0.88rem]" style={{ color: SKIN.ink }}>{b.site}</p>
          <p className="truncate text-[0.74rem]" style={{ color: SKIN.muted }}>{b.url}</p>
        </div>
      </div>
      <h3 className="mt-2 text-[1.2rem] leading-[1.3]" style={{ color: b.visited ? "#681da8" : SKIN.link }}>{b.title.join(" ")}</h3>
      <div className="mt-1.5 flex items-start gap-3">
        <p className="min-w-0 flex-1 text-[0.88rem] leading-[1.55]" style={{ color: SKIN.muted }}>
          <Snippet lines={b.snip} inline={b.inline} />
        </p>
        {b.thumb && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={b.thumb.src} alt="" draggable={false} className="size-[5.25rem] shrink-0 rounded-xl object-cover" />
        )}
      </div>
      {b.meta && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[0.82rem]" style={{ color: SKIN.muted }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.meta.pin} alt="" draggable={false} className="h-[1.1em] w-auto" />
          {b.meta.text}
        </p>
      )}
    </motion.article>
  );
}

function Paa({ b }: { b: Extract<SerpBlock, { k: "paa" }> }) {
  return (
    <motion.section {...rise} className="px-4 py-3.5">
      <h2 className="text-[1.15rem]" style={{ color: SKIN.ink }}>{b.head}</h2>
      <ul className="mt-1.5">
        {b.qs.map((q) => (
          <li key={q} className="flex min-h-12 items-center justify-between gap-3 border-b py-2 text-[0.95rem]" style={{ borderColor: SKIN.rule, color: SKIN.ink }}>
            <span>{q}</span>
            <ChevronDown aria-hidden className="size-5 shrink-0" style={{ color: SKIN.muted }} />
          </li>
        ))}
      </ul>
    </motion.section>
  );
}

function Related({ b }: { b: Extract<SerpBlock, { k: "rel" }> }) {
  return (
    <motion.section {...rise} className="px-4 py-3.5">
      <h2 className="text-[1.15rem]" style={{ color: SKIN.ink }}>{b.head}</h2>
      <ul className="mt-2.5 space-y-2">
        {b.tiles.map((t, i) => (
          <li key={i} className="flex min-h-12 items-center gap-3 rounded-xl px-3.5 py-2 text-[0.95rem]" style={{ background: SKIN.chip, color: SKIN.ink }}>
            <Search aria-hidden className="size-4 shrink-0" style={{ color: SKIN.muted }} />
            <span><Rich src={t.lines.map((l) => l.t).join(" ")} skin={SKIN} /></span>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}

export function GoogleMobileResults({ shot, onDone }: { shot: SerpPageShot; onDone: () => void }) {
  const seq = useChatSequence({ query: shot.query, count: shot.blocks.length, onDone });
  const tail = useFollowTail(seq.phase === "streaming", seq.shown);
  const loading = seq.phase === "sent" || seq.phase === "thinking";
  return (
    <MobileFrame label={`Google Search results for ${shot.query}, on a phone`} skin={SKIN}>
      <header className="sticky top-0 z-10 bg-white px-3.5 pb-3 pt-3.5" style={{ borderBottom: `1px solid ${SKIN.rule}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.logo.src} alt="Google" draggable={false} className="mb-3 h-7 w-auto" />
        <div role="search" aria-label={`Search: ${shot.query}`} className="flex h-12 items-center gap-2.5 rounded-full bg-white px-4" style={{ border: "1px solid #dfe1e5", boxShadow: "0 1px 6px rgba(32,33,36,.18)" }}>
          <Search aria-hidden className="size-[1.1rem] shrink-0" style={{ color: "#9aa0a6" }} />
          <span className="min-w-0 flex-1 truncate text-[1rem]">
            {seq.typed}
            {!seq.sent && <span aria-hidden className="caret ml-px inline-block h-[1.15em] w-[2px] align-middle bg-[#202124]" />}
          </span>
          {seq.typed && <X aria-hidden className="size-5 shrink-0" style={{ color: SKIN.muted }} />}
          <Mic aria-hidden className="size-5 shrink-0 text-[#4285f4]" />
          <Camera aria-hidden className="size-5 shrink-0 text-[#ea4335]" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
          {loading && <motion.span className="block h-full w-1/3 bg-[#1a73e8]" initial={{ x: "-100%" }} animate={{ x: "300%" }} transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity }} />}
        </div>
      </header>
      <div className="min-h-[min(26rem,55dvh)] py-1">
        {seq.answering && shot.blocks.slice(0, seq.shown).map((b, i) => (
          <Fragment key={i}>
            {b.k === "res" ? <Result b={b} /> : b.k === "paa" ? <Paa b={b} /> : <Related b={b} />}
          </Fragment>
        ))}
        <div ref={tail} aria-hidden className="h-px" />
      </div>
    </MobileFrame>
  );
}
