"use client";
import { motion } from "framer-motion";
import { EASE } from "@/lib/animations";
import { Rich, type MBlock, type MItem, type Skin } from "./shared";

const rise = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: EASE } };

type Icons = Record<string, { src: string }>;

function Items({ items, skin, hl, icons, depth = 0, ordered = false }: { items: MItem[]; skin: Skin; hl: boolean; icons?: Icons; depth?: number; ordered?: boolean }) {
  return (
    <ul className={depth ? "mt-1.5 space-y-1.5 pl-0.5" : "mt-2 space-y-2.5"}>
      {items.map((it, i) => (
        <li
          key={i}
          className="relative pl-5 leading-[1.55]"
          style={it.hl ? { background: hl ? skin.hlBg : undefined, boxShadow: hl ? `inset 0 0 0 1.5px ${skin.hlRing}` : undefined, borderRadius: 10, padding: "0.4rem 0.6rem 0.4rem 1.6rem", margin: "0 -0.4rem", transition: "all .6s ease" } : undefined}
        >
          {ordered
            ? <span aria-hidden className="absolute font-medium" style={{ color: skin.muted, left: it.hl ? "0.6rem" : "0.1rem" }}>{i + 1}.</span>
            : <span aria-hidden className="absolute top-[0.62em] size-[5px] rounded-full" style={{ background: skin.muted, left: it.hl ? "0.7rem" : "0.375rem" }} />}
          <Rich src={it.t} skin={skin} icons={icons} />
          {it.chip && <span className="ml-1 inline-block rounded-md px-1.5 py-px align-middle text-[0.72em]" style={{ background: skin.chip, color: skin.muted }}>{it.chip}</span>}
          {it.extra && <span className="ml-1 text-[0.8em]" style={{ color: skin.muted }}>{it.extra}</span>}
          {it.sub && <Items items={it.sub} skin={skin} hl={hl} icons={icons} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

function Block({ b, skin, hl, icons }: { b: MBlock; skin: Skin; hl: boolean; icons?: Icons }) {
  switch (b.k) {
    case "p":
      return (
        <motion.p {...rise} className="mt-3 text-[0.95rem] leading-[1.6]">
          <Rich src={b.t} skin={skin} icons={icons} />
          {b.chip && <span className="ml-1 inline-block rounded-md px-1.5 py-px align-middle text-[0.72em]" style={{ background: skin.chip, color: skin.muted }}>{b.chip}</span>}
        </motion.p>
      );
    case "h":
      return <motion.h3 {...rise} className="mt-5 text-[1.05rem] font-semibold leading-snug"><Rich src={b.t} skin={skin} icons={icons} /></motion.h3>;
    case "ul":
      return <motion.div {...rise} className="text-[0.95rem]"><Items items={b.items} skin={skin} hl={hl} icons={icons} ordered={b.ordered} /></motion.div>;
    case "table":
      // a table never scrolls sideways on a phone: each row becomes a labelled card, labels come from the table's own header row
      return (
        <motion.div {...rise} className="mt-3 space-y-2.5">
          {b.rows.map((r, i) => (
            <div key={i} className="rounded-xl border px-3.5 py-3 text-[0.88rem] leading-snug transition-colors duration-700" style={{ borderColor: r.hl && hl ? skin.hlRing : skin.rule, background: r.hl && hl ? skin.hlBg : skin.card }}>
              <p className="font-semibold"><Rich src={r.cells[0] ?? ""} skin={skin} icons={icons} /></p>
              {r.cells.slice(1).map((c, j) => (
                <p key={j} className="mt-1.5">
                  <span className="block text-[0.7rem] uppercase tracking-wide" style={{ color: skin.muted }}>{b.head[j + 1]}</span>
                  <Rich src={c} skin={skin} icons={icons} />
                </p>
              ))}
            </div>
          ))}
        </motion.div>
      );
    case "place":
      return (
        <motion.div {...rise} className="mt-3 flex gap-3 rounded-2xl border p-3 text-[0.88rem] leading-snug transition-colors duration-700" style={{ borderColor: b.hl && hl ? skin.hlRing : skin.rule, background: b.hl && hl ? skin.hlBg : skin.card }}>
          {b.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={b.photo} alt="" draggable={false} className="size-16 shrink-0 rounded-xl object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          )}
          <div className="min-w-0 flex-1">
            <p className="font-semibold"><Rich src={b.name} skin={skin} icons={icons} /></p>
            {b.badge && <p className="mt-0.5 text-[0.78rem]" style={{ color: skin.muted }}>{b.badge}</p>}
            {b.meta && <p className="mt-0.5 text-[0.78rem]" style={{ color: skin.muted }}>{b.meta}</p>}
            {(b.rating || b.kind) && <p className="mt-0.5" style={{ color: skin.muted }}>{[b.rating && `${b.rating} ★`, b.kind].filter(Boolean).join(" · ")}</p>}
            {b.status && <p className="mt-0.5" style={{ color: b.open ? "#146c2e" : "#b3261e" }}>{b.status}</p>}
            {b.lines?.map((l, i) => <p key={i} className="mt-0.5"><Rich src={l} skin={skin} icons={icons} /></p>)}
          </div>
        </motion.div>
      );
    case "card":
      return (
        <motion.div {...rise} className="mt-4 flex gap-3 border-t pt-4 text-[0.88rem] leading-snug" style={{ borderColor: skin.rule }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.thumb} alt="" draggable={false} className="size-[4.5rem] shrink-0 rounded-xl object-cover" />
          <div className="min-w-0 flex-1 rounded-xl p-2 -m-2 transition-colors duration-700" style={{ background: b.hl && hl ? skin.hlBg : undefined, boxShadow: b.hl && hl ? `inset 0 0 0 1.5px ${skin.hlRing}` : undefined }}>
            <p className="font-semibold">{b.nonum ? "" : `${b.no}. `}<Rich src={b.name} skin={skin} icons={icons} /></p>
            {b.badge && <p className="mt-0.5 text-[0.78rem] font-medium" style={{ color: b.badge.tone === "green" ? "#146c2e" : b.badge.tone === "grey" ? skin.muted : "#1a56c4" }}>{b.badge.t}</p>}
            {b.rating && <p className="mt-0.5" style={{ color: skin.muted }}>{b.rating.v} ★ ({b.rating.n})</p>}
            {b.meta && <p className="mt-0.5 text-[0.78rem]" style={{ color: skin.muted }}>{b.meta}</p>}
            {b.lead?.map((x, i) => <p key={i} className="mt-1"><Rich src={x} skin={skin} icons={icons} /></p>)}
            {b.bullets.length > 0 && (
              <ul className="mt-1.5 space-y-1">
                {b.bullets.map((x, i) => (
                  <li key={i} className="relative pl-3.5"><span aria-hidden className="absolute left-0 top-[0.6em] size-[4px] rounded-full" style={{ background: skin.muted }} /><Rich src={x} skin={skin} icons={icons} /></li>
                ))}
              </ul>
            )}
            {b.plain?.map((x, i) => <p key={i} className="mt-1"><Rich src={x} skin={skin} icons={icons} /></p>)}
            {b.lines?.map((x, i) => <p key={i} className="mt-1"><Rich src={x} skin={skin} icons={icons} /></p>)}
            {b.foot && <p className="mt-1 text-[0.78rem]" style={{ color: skin.muted }}>{b.foot}</p>}
            {b.link && <p className="mt-1 underline"><Rich src={b.link} skin={skin} icons={icons} /></p>}
            {b.source && (
              <p className="mt-1.5 text-[0.78rem]" style={{ color: skin.muted }}>
                <Rich src={b.source.t} skin={skin} icons={icons} />
                {b.source.chip && <span className="ml-1 rounded-md px-1.5 py-px" style={{ background: skin.chip }}>{b.source.chip}</span>}
                {b.source.extra && <span className="ml-1">{b.source.extra}</span>}
              </p>
            )}
          </div>
        </motion.div>
      );
    case "img":
      // eslint-disable-next-line @next/next/no-img-element
      return <motion.img {...rise} src={b.src} alt="" draggable={false} className="mt-3 h-auto w-full rounded-xl" style={b.h ? { aspectRatio: `${b.w} / ${b.h}` } : undefined} />;
  }
}

/** the answer: blocks revealed one after another, laid out in one column */
export function AiBlocks({ blocks, shown, skin, hl, icons }: { blocks: MBlock[]; shown: number; skin: Skin; hl: boolean; icons?: Icons }) {
  return (
    <div style={{ color: skin.ink }}>
      {blocks.filter(Boolean).slice(0, shown).map((b, i) => <Block key={i} b={b} skin={skin} hl={hl} icons={icons} />)}
    </div>
  );
}

export function UserBubble({ text, skin, className = "" }: { text: string; skin: Skin; className?: string }) {
  return (
    <motion.div {...rise} className={`ml-auto w-fit max-w-[85%] px-4 py-2.5 text-[0.95rem] leading-snug ${className}`} style={{ background: skin.bubble, color: skin.ink }}>
      {text}
    </motion.div>
  );
}
