"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, MapPin, MoreVertical, Mic, Search, Star, X } from "lucide-react";
import type { MapPlace, MapsShot, SerpItem, SerpShot } from "@/data/replays";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { HlBox, Rich, Tile } from "./shared";

const TABS = ["AI Mode", "All", "Shopping", "Images", "News", "Videos", "Forums", "More"];

function GoogleBar({ query, typed, typing, searching }: { query: string; typed: string; typing: boolean; searching: boolean }) {
  return (
    <div role="search" aria-label={`Search: ${query}`} className="relative flex max-w-[44rem] items-center gap-3 overflow-hidden rounded-full border border-[#dfe1e5] bg-white px-5 py-3 shadow-[0_1px_6px_rgba(32,33,36,0.18)]">
      <Search aria-hidden className="size-5 shrink-0 text-[#9aa0a6]" />
      <div className="min-h-[1.5em] flex-1 text-[1.05rem]">
        {typed}
        {typing && <span aria-hidden className="caret ml-px inline-block h-[1.15em] w-[2px] translate-y-[0.2em] bg-[#202124]" />}
      </div>
      {typed && <X aria-hidden className="size-5 shrink-0 text-[#70757a]" />}
      <Mic aria-hidden className="size-5 shrink-0 text-[#4285f4]" />
      <Camera aria-hidden className="hidden size-5 shrink-0 text-[#4285f4] sm:block" />
      {searching && (
        <motion.span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-signal" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE }} />
      )}
    </div>
  );
}

function GoogleWord() {
  const c = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853", "#ea4335"];
  return (
    <span aria-hidden className="hidden select-none text-[1.7rem] font-medium tracking-tight sm:block">
      {"Google".split("").map((l, i) => <span key={i} style={{ color: c[i] }}>{l}</span>)}
    </span>
  );
}

/** Shared flow for a Google page: type the query, search, then bring the results in. */
function useGoogleFlow(query: string, blocks: number, onDone: () => void) {
  const reduced = useReducedMotion();
  const { typed, done } = useTypingAnimation(query, { instant: !!reduced, startDelay: 700 });
  const [shown, setShown] = useState(!!reduced);
  const cb = useRef(onDone);
  cb.current = onDone;
  useEffect(() => {
    if (!done || shown) return;
    const t = window.setTimeout(() => setShown(true), 850);
    return () => window.clearTimeout(t);
  }, [done, shown]);
  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => cb.current(), reduced ? 100 : 700 + blocks * 280 + 1500);
    return () => window.clearTimeout(t);
  }, [shown, reduced, blocks]);
  return { typed, done, shown };
}

const rise = (i: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay: 0.1 + i * 0.28 },
});

const WINDOW = "font-search relative mx-auto w-full max-w-[64rem] overflow-hidden rounded-2xl bg-white text-[#202124] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]";

function Header({ query, flow }: { query: string; flow: ReturnType<typeof useGoogleFlow> }) {
  return (
    <div className="border-b border-[#ebebeb] px-4 pb-0 pt-5 sm:px-8">
      <div className="flex items-center gap-6">
        <GoogleWord />
        <div className="min-w-0 flex-1"><GoogleBar query={query} typed={flow.typed} typing={!flow.shown} searching={flow.done && !flow.shown} /></div>
      </div>
      {flow.shown ? (
        <motion.nav {...rise(0)} aria-label="Search categories" className="mt-5 flex gap-6 overflow-x-auto text-[0.9rem] text-[#5f6368] [scrollbar-width:none] sm:pl-[7.5rem]">
          {TABS.map((t) => (
            <span key={t} className={cn("shrink-0 border-b-[3px] pb-3", t === "All" ? "border-[#1a73e8] font-medium text-[#1a73e8]" : "border-transparent")}>{t}</span>
          ))}
        </motion.nav>
      ) : (
        <div className="h-10" />
      )}
    </div>
  );
}

function SerpBlock({ it, i }: { it: SerpItem; i: number }) {
  if (it.k === "paa") {
    return (
      <motion.div {...rise(i)} className="mt-9">
        <h3 className="text-[1.3rem]">People also ask</h3>
        <ul className="mt-3">
          {it.items.map((q) => (
            <li key={q} className="flex items-center justify-between gap-4 border-b border-[#ebebeb] py-4 text-[1rem]">
              {q}
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f1f3f4] text-[#5f6368]">⌄</span>
            </li>
          ))}
        </ul>
      </motion.div>
    );
  }
  if (it.k === "related") {
    return (
      <motion.div {...rise(i)} className="mt-9">
        <h3 className="flex items-center gap-3 text-[1.3rem]">Related searches <MoreVertical aria-hidden className="size-4 text-[#70757a]" /></h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {it.items.map((q) => (
            <li key={q} className="flex items-center justify-between gap-3 rounded-lg bg-[#f1f3f4] px-4 py-3.5 text-[0.95rem]">
              <Rich src={q} budget={99} />
              <Search aria-hidden className="size-4 shrink-0 text-[#5f6368]" />
            </li>
          ))}
        </ul>
      </motion.div>
    );
  }
  return (
    <motion.article {...rise(i)} className={cn("relative mt-7 flex gap-6 first:mt-0", it.hl && "-mx-3 px-3 py-3")}>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3">
          <Tile name={it.site} radius="rounded-full" className="size-7 text-[0.6rem]" />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[0.88rem]">{it.site}</p>
            <p className="truncate text-[0.78rem] text-[#4d5156]">{it.url}</p>
          </div>
          <MoreVertical aria-hidden className="size-4 shrink-0 text-[#70757a]" />
        </div>
        <h3 className="mt-2 text-[1.25rem] leading-snug text-[#1a0dab] sm:text-[1.4rem]">{it.title}</h3>
        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#4d5156]"><Rich src={it.snippet} budget={999} /></p>
        {it.extra && <p className="mt-1 text-[0.82rem] text-[#4d5156]"><MapPin aria-hidden className="mr-1 inline size-3.5 text-[#1a73e8]" />{it.extra}</p>}
      </div>
      {it.thumb && <Tile name={it.site} radius="rounded-lg" className="hidden size-[5.25rem] sm:grid" />}
      {it.hl && <HlBox on delay={0.9 + i * 0.28} radius={10} />}
    </motion.article>
  );
}

export function SerpReplay({ shot, onDone }: { shot: SerpShot; onDone: () => void }) {
  const flow = useGoogleFlow(shot.query, shot.items.length, onDone);
  return (
    <motion.div initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }} className={WINDOW}>
      <Header query={shot.query} flow={flow} />
      <div className="min-h-[28rem] px-4 py-6 sm:px-8 sm:pl-[10.4rem]">
        {flow.shown && <div className="max-w-[44rem]">{shot.items.map((it, i) => <SerpBlock key={i} it={it} i={i + 1} />)}</div>}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ maps */

function Stars({ r }: { r: string }) {
  return (
    <span className="flex text-[#fbbc04]" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-3.5 fill-current" strokeWidth={0} />)}
    </span>
  );
}

function PlaceRow({ pl, i }: { pl: MapPlace; i: number }) {
  return (
    <motion.li {...rise(i)} className="relative flex items-start gap-4 border-t border-[#ebebeb] py-4 first:border-0">
      <div className="min-w-0 flex-1">
        <h3 className="text-[1.2rem] leading-snug">{pl.name}</h3>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[0.88rem] text-[#4d5156]">
          <span>{pl.rating}</span><Stars r={pl.rating} /><span>({pl.reviews})</span><span>· {pl.type}</span>
        </p>
        <p className="mt-0.5 text-[0.88rem] text-[#4d5156]">{pl.addr}</p>
        <p className="mt-0.5 text-[0.88rem]"><span className={pl.open ? "text-[#188038]" : "text-[#c5221f]"}>{pl.status}</span><span className="text-[#4d5156]"> · {pl.detail}</span></p>
        {pl.extra && <p className="text-[0.88rem] text-[#4d5156]">{pl.extra}</p>}
        {pl.quote && (
          <p className="mt-1.5 flex items-start gap-2 text-[0.88rem] text-[#3c4043]">
            <span aria-hidden className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#8ab4f8]" />
            <span><Rich src={pl.quote} budget={99} /></span>
          </p>
        )}
      </div>
      <Tile name={pl.name} radius="rounded-lg" className="size-[5.25rem] shrink-0" />
      {pl.hl && <div aria-hidden className="pointer-events-none absolute -inset-x-3 inset-y-1"><HlBox on delay={0.9 + i * 0.28} radius={10} /></div>}
    </motion.li>
  );
}

/** A stylised local map: sea, land, roads and a pin per listing. Tora's pin is the one that pulses. */
function MapPane({ places }: { places: MapPlace[] }) {
  const spots = [[132, 128], [96, 214], [214, 262], [250, 150], [170, 330]];
  return (
    <svg viewBox="0 0 300 380" role="img" aria-label="Map of the listings" className="h-full min-h-[22rem] w-full rounded-xl">
      <rect width="300" height="380" fill="#f2efe9" />
      <path d="M0 0H92C70 60 112 110 80 170C50 230 86 290 40 380H0Z" fill="#aadaff" />
      {[[40, 60, 300, 20], [0, 150, 300, 118], [30, 240, 300, 210], [0, 320, 300, 300]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#fff" strokeWidth="7" opacity=".9" />
      ))}
      {[[140, 0, 200, 380], [220, 0, 260, 380], [100, 120, 300, 90]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#d5dae0" strokeWidth="3" />
      ))}
      {places.map((pl, i) => {
        const [x, y] = spots[i % spots.length];
        return (
          <g key={pl.name} transform={`translate(${x} ${y})`}>
            {pl.hl && (
              <motion.circle r="12" fill="none" stroke="#E6393F" strokeWidth="2" animate={{ r: [12, 26], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 1.2 }} />
            )}
            <motion.circle r={pl.hl ? 11 : 8} fill={pl.hl ? "#E6393F" : "#c5221f"} stroke="#fff" strokeWidth="2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.5 + i * 0.2 }} />
            {pl.hl && <text x="16" y="-12" fontSize="10" fontWeight="700" fill="#202124" stroke="#fff" strokeWidth="3" paintOrder="stroke">Tora Bullion</text>}
          </g>
        );
      })}
    </svg>
  );
}

export function MapsReplay({ shot, onDone }: { shot: MapsShot; onDone: () => void }) {
  const flow = useGoogleFlow(shot.query, shot.places.length, onDone);
  return (
    <motion.div initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }} className={WINDOW}>
      <Header query={shot.query} flow={flow} />
      <div className="min-h-[28rem] px-4 py-6 sm:px-8">
        {flow.shown && (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div>
              <motion.h2 {...rise(0)} className="text-[1.6rem]">Places</motion.h2>
              <ul className="mt-3">{shot.places.map((pl, i) => <PlaceRow key={pl.name} pl={pl} i={i + 1} />)}</ul>
            </div>
            <motion.div {...rise(1)} className="hidden lg:block"><MapPane places={shot.places} /></motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
