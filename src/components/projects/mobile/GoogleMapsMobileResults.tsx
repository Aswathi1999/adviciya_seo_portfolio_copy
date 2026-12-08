"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronLeft, MapPin, Search } from "lucide-react";
import type { MapsItem, MapsPageShot, Part } from "@/data/replay-maps";
import { EASE } from "@/lib/animations";
import { BRAND_HL, MobileFrame, useChatSequence, useFollowTail, type Skin } from "./shared";

/**
 * Google Maps on a phone: the map on top with the search box floating over it, the "Places" list in a sheet below.
 * Rows are rebuilt from the positioned text of the capture (text lines that sit under a place name belong to it), so
 * names, ratings, addresses, opening times, review quotes and photos are exactly the captured ones.
 */
type Row = { name: string; photo?: string; hl: boolean; lines: Part[][]; quote?: string };

type Txt = Extract<MapsItem, { k: "txt" }>;
type Img = Extract<MapsItem, { k: "img" }>;

const partText = (p: Part) => (typeof p === "string" ? p : "t" in p ? p.t : "");

function buildRows(shot: MapsPageShot): { rows: Row[]; map?: Img; more?: string; heading?: string } {
  const items = shot.items;
  const names = items.filter((i): i is Txt => i.k === "txt" && i.color === "name" && i.s >= 2).sort((a, b) => a.y - b.y);
  const hls = items.filter((i) => i.k === "hl") as Extract<MapsItem, { k: "hl" }>[];
  const map = items.find((i): i is Img => i.k === "img" && !!i.zoom);
  const more = items.find((i): i is Txt => i.k === "txt" && i.s >= 2 && i.color === "bold" && /more/i.test(i.parts.map(partText).join("")));
  const heading = items.find((i): i is Txt => i.k === "txt" && i.color === "name" && i.s < 2 && i.parts.length === 1 && typeof i.parts[0] === "string");
  const own = (y: number) => {
    let k = -1;
    names.forEach((n, i) => { if (n.y <= y + 12) k = i; });
    return k;
  };
  const rows: Row[] = names.map((n) => ({ name: partText(n.parts[0]), hl: hls.some((h) => n.y >= h.y && n.y <= h.y + h.h), lines: [] }));
  const rest = items.filter((i) => i !== more && ((i.k === "txt" && i.color !== "name" && i.s >= 2) || (i.k === "img" && !i.zoom && i.s >= 2)));
  rest.sort((a, b) => a.y - b.y || a.x - b.x);
  const quoteOn = new Set<number>();
  const lineY: number[][] = [];
  for (const it of rest) {
    const k = own(it.y);
    if (k < 0) continue;
    if (it.k === "img") {
      if (it.w >= 70) rows[k].photo = it.src;
      else quoteOn.add(k); // the small round avatar that leads a review quote
    } else if (it.k === "txt") {
      if (quoteOn.has(k)) rows[k].quote = [rows[k].quote, it.parts.map(partText).join("")].filter(Boolean).join(" ");
      else {
        const ys = (lineY[k] ??= []);
        const last = rows[k].lines.length - 1;
        if (last >= 0 && Math.abs(ys[last] - it.y) < 7) rows[k].lines[last] = [...rows[k].lines[last], "  ", ...it.parts];
        else { rows[k].lines.push(it.parts); ys.push(it.y); }
      }
    }
  }
  return { rows, map, more: more ? more.parts.map(partText).join("") : undefined, heading: heading ? partText(heading.parts[0]) : undefined };
}

function Stars({ n, on, off }: { n: number; on: string; off: string }) {
  return (
    <span aria-label={`${n} stars`} className="inline-flex align-[-0.1em]">
      {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ color: n >= i + 1 ? on : n >= i + 0.5 ? on : off, opacity: n >= i + 1 ? 1 : n >= i + 0.5 ? 0.6 : 1 }}>★</span>)}
    </span>
  );
}

function Line({ parts, skin, th }: { parts: Part[]; skin: Skin; th: MapsPageShot["theme"] }) {
  return (
    <p className="mt-1 text-[0.85rem] leading-snug" style={{ color: th.sub }}>
      {parts.map((p, i) => {
        if (typeof p === "string") return <span key={i}>{p}</span>;
        if ("stars" in p) return <span key={i} className="mx-1"><Stars n={p.stars} on={th.star} off={th.starOff} /></span>;
        if ("tri" in p || "chev" in p) return null;
        const color = p.c === "closed" ? th.closed : p.c === "open" ? th.open : p.c === "link" ? th.link : p.c === "name" ? th.name : undefined;
        return <span key={i} style={{ color, fontWeight: p.b ? 600 : undefined }}>{p.t}</span>;
      })}
      {void skin}
    </p>
  );
}

export function GoogleMapsMobileResults({ shot, onDone }: { shot: MapsPageShot; onDone: () => void }) {
  const { rows, map, more, heading } = useMemo(() => buildRows(shot), [shot]);
  const seq = useChatSequence({ query: shot.query, count: rows.length, onDone });
  const tail = useFollowTail(seq.phase === "streaming", seq.shown);
  const th = shot.theme;
  const skin: Skin = { font: "var(--font-search), Arial, sans-serif", bg: th.bg, ink: th.name, muted: th.sub, rule: "#e8eaed", chip: "#f1f3f4", card: th.bg, bubble: "#f1f3f4", link: th.link, ...BRAND_HL };
  return (
    <MobileFrame label={`Google Maps results for ${shot.query}, on a phone`} skin={skin}>
      <div className="relative h-44 overflow-hidden bg-[#e5e3df]">
        {map && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={map.src} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
        )}
        <div role="search" aria-label={`Search: ${shot.query}`} className="absolute inset-x-3 top-3 flex h-12 items-center gap-2 rounded-full bg-white px-3.5" style={{ boxShadow: "0 2px 8px rgba(0,0,0,.3)", color: "#202124" }}>
          <ChevronLeft aria-hidden className="size-5 shrink-0 text-[#5f6368]" />
          <span className="min-w-0 flex-1 truncate text-[1rem]">
            {seq.typed}
            {!seq.sent && <span aria-hidden className="caret ml-px inline-block h-[1.15em] w-[2px] align-middle bg-[#202124]" />}
          </span>
          <Search aria-hidden className="size-5 shrink-0 text-[#5f6368]" />
        </div>
      </div>
      <div className="relative -mt-4 rounded-t-3xl pb-3 pt-2" style={{ background: th.bg, boxShadow: "0 -4px 14px -6px rgba(0,0,0,.25)" }}>
        <span aria-hidden className="mx-auto mb-1 block h-1 w-9 rounded-full bg-[#dadce0]" />
        <div className="flex items-center gap-1.5 px-4 py-2 text-[0.85rem]" style={{ color: th.sub }}>
          <MapPin aria-hidden className="size-4" />
          <span>{shot.query}</span>
        </div>
        <div className="min-h-[min(20rem,45dvh)]">
          {seq.answering && (
            <>
              {heading && <h2 className="px-4 pb-1 pt-1 text-[1.4rem]" style={{ color: th.name }}>{heading}</h2>}
              {rows.slice(0, seq.shown).map((r, i) => (
                <motion.article key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}
                  className="mx-2 my-1 flex gap-3 rounded-2xl px-2.5 py-3 transition-colors duration-700"
                  style={{ background: r.hl ? skin.hlBg : undefined, boxShadow: r.hl ? `inset 0 0 0 1.5px ${skin.hlRing}` : undefined, borderBottom: r.hl ? undefined : `1px solid ${skin.rule}` }}>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[1.02rem] font-medium leading-snug" style={{ color: th.name }}>{r.name}</h3>
                    {r.lines.map((l, j) => <Line key={j} parts={l} skin={skin} th={th} />)}
                    {r.quote && <p className="mt-1.5 text-[0.82rem] leading-snug" style={{ color: th.sub }}>{r.quote.replace(/^"(?=")/, "")}</p>}
                  </div>
                  {r.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={r.photo} alt="" draggable={false} className="size-[5.5rem] shrink-0 self-start rounded-xl object-cover" />
                  )}
                </motion.article>
              ))}
              {more && seq.shown >= rows.length && (
                <p className="mx-4 mt-2 flex h-11 items-center justify-center gap-1 rounded-full bg-[#f1f3f4] text-[0.9rem] font-medium" style={{ color: th.name }}>{more}<ChevronDown aria-hidden className="size-4" /></p>
              )}
            </>
          )}
          <div ref={tail} aria-hidden className="h-px" />
        </div>
      </div>
    </MobileFrame>
  );
}
