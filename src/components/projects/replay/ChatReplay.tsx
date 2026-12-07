"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ChevronDown, ChevronRight, Mic, MapPin, Plus, Sparkles } from "lucide-react";
import { blockWords, wordsOf, type ChatShot } from "@/data/replays";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { HlBox, Rich, Tile, useFollow } from "./shared";

export type ChatEngine = "chatgpt" | "gemini" | "grok";
type Phase = "typing" | "sent" | "thinking" | "streaming" | "done";

/** Each assistant's own look: surface, text, user bubble, prompt box, send button. */
const THEME = {
  chatgpt: { name: "ChatGPT", bg: "#ffffff", fg: "#0d0d0d", sub: "#6b6b6b", bubble: "#e8f1fd", bubbleR: "1.4rem", ph: "Ask ChatGPT", send: "#2f6bd0", extra: "Think", thinking: "Thinking", font: "font-sans", foot: "" },
  gemini: { name: "Gemini", bg: "#fafafa", fg: "#444746", sub: "#7a7d80", bubble: "#efeeee", bubbleR: "1.6rem", ph: "Ask Gemini", send: "#1a73e8", extra: "Auto", thinking: "Gemini is thinking", font: "font-search", foot: "Gemini is AI and can make mistakes." },
  grok: { name: "Grok", bg: "#faf9f7", fg: "#1f1f1d", sub: "#77756f", bubble: "#ebeae6", bubbleR: "1.7rem", ph: "Ask, create images, or build anything…", send: "#18181b", extra: "Fast", thinking: "Thinking", font: "font-sans", foot: "" },
} as const;

function StatusText({ s, open }: { s: string; open?: boolean }) {
  const [a, ...rest] = s.split(" · ");
  return (
    <p className="text-[0.82rem]">
      <span className={open ? "text-[#188038]" : "text-[#c5221f]"}>{a}</span>
      {rest.length > 0 && <span> · {rest.join(" · ")}</span>}
    </p>
  );
}

export function ChatReplay({ shot, engine, onDone }: { shot: ChatShot; engine: ChatEngine; onDone: () => void }) {
  const T = THEME[engine];
  const reduced = useReducedMotion();
  const { typed, done: typedDone } = useTypingAnimation(shot.query, { instant: !!reduced, startDelay: 700 });
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [shown, setShown] = useState(0);
  const total = useMemo(() => shot.blocks.reduce((n, b) => n + blockWords(b), 0), [shot]);
  const cb = useRef(onDone);
  cb.current = onDone;
  const tail = useRef<HTMLSpanElement>(null);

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

  useFollow(tail, shown, phase === "streaming");

  const sent = phase !== "typing";
  const answering = phase === "streaming" || phase === "done";
  let used = 0;
  const take = (src?: string) => {
    if (!src) return 0;
    const b = shown - used;
    used += wordsOf(src);
    return b;
  };

  const blocks = answering
    ? shot.blocks.map((b, i) => {
        switch (b.k) {
          case "p": {
            const w = take(b.t);
            return w > 0 ? <p key={i}><Rich src={b.t} budget={w} /></p> : null;
          }
          case "h": {
            const w = take(b.t);
            return w > 0 ? <h3 key={i} className={cn("pt-2 font-semibold", engine === "gemini" ? "text-[1.2rem] font-normal" : "text-[1.12rem]")}><Rich src={b.t} budget={w} /></h3> : null;
          }
          case "ul": {
            const ws = b.items.map(take);
            if (!(ws[0] > 0)) return null;
            return (
              <ul key={i} className={cn("space-y-1.5 pl-6", engine === "gemini" ? "list-[circle]" : "list-disc")}>
                {b.items.map((it, j) => (ws[j] > 0 ? <li key={j}><Rich src={it} budget={ws[j]} /></li> : null))}
              </ul>
            );
          }
          case "table": {
            const hw = b.head.map(take);
            const rw = b.rows.map((r) => r.map(take));
            if (!(hw[0] > 0)) return null;
            return (
              <div key={i} className="overflow-hidden rounded-xl border" style={{ borderColor: "#e3e1db", background: "#fff" }}>
                <table className="w-full border-collapse text-left text-[0.92rem]">
                  <thead>
                    <tr>{b.head.map((c, j) => <th key={j} className="px-4 py-3 font-semibold"><Rich src={c} budget={hw[j]} /></th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (rw[j][0] > 0 ? (
                      <tr key={j} className="border-t align-top" style={{ borderColor: "#eceae4" }}>
                        {r.map((c, k) => <td key={k} className={cn("px-4 py-3.5", k > 0 && "text-[#4b4a46]")}><Rich src={c} budget={rw[j][k]} /></td>)}
                      </tr>
                    ) : null))}
                  </tbody>
                </table>
              </div>
            );
          }
          case "place": {
            const wn = take(b.name), wb = take(b.badge), wm = take(b.meta), wr = take(b.rating), wk = take(b.kind), ws = take(b.status);
            const wl = (b.lines ?? []).map(take);
            if (!(wn > 0)) return null;
            if (engine === "gemini") {
              return (
                <div key={i} className="relative flex items-center gap-4 py-1">
                  <Tile name={b.name} radius="rounded-[1.6rem]" className="size-[5.5rem] text-[1rem] sm:size-[7.25rem]" />
                  <div className="min-w-0">
                    <p className="text-[1.05rem] text-[#1f1f1f]"><Rich src={b.hl ? b.name.replace(/==/g, "") : b.name} budget={wn} /></p>
                    {wr > 0 && <p className="text-[0.82rem]"><Rich src={b.rating!} budget={wr} /> ☆</p>}
                    {wk > 0 && <p className="flex items-center gap-1 text-[0.82rem]"><MapPin aria-hidden className="size-3.5 text-[#e8457c]" /><Rich src={b.kind!} budget={wk} /></p>}
                    {ws > 0 && <StatusText s={b.status!} open={b.open} />}
                  </div>
                  {b.hl && <div aria-hidden className="pointer-events-none absolute -inset-2"><HlBox on={wn > 0} radius={22} /></div>}
                </div>
              );
            }
            return (
              <div key={i} className="relative flex gap-4 rounded-xl py-2">
                <Tile name={b.name} className="size-14 text-[0.95rem] sm:size-[4.25rem]" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold underline decoration-dotted underline-offset-4"><Rich src={b.hl ? b.name.replace(/==/g, "") : b.name} budget={wn} /></p>
                  {wb > 0 && <span className="mt-1 inline-block rounded-md bg-[#d6f3e1] px-2 py-0.5 text-[0.7rem] font-medium text-[#0b6a3a]"><Rich src={b.badge!} budget={wb} /></span>}
                  {wr > 0 && <p className="mt-0.5 text-[0.86rem]">★ <Rich src={b.rating!} budget={wr} /></p>}
                  {wm > 0 && <p className="mt-0.5 text-[0.76rem] text-[#7a7a7a]"><Rich src={b.meta!} budget={wm} /></p>}
                  <ul className="mt-1.5 space-y-0.5 pl-5 text-[0.93rem]" style={{ listStyleType: "disc" }}>
                    {(b.lines ?? []).map((l, j) => (wl[j] > 0 ? <li key={j} className={/^Source:/.test(l) ? "list-none text-[0.72rem] text-[#8a8a8a]" : ""}><Rich src={l} budget={wl[j]} /></li> : null))}
                  </ul>
                </div>
                {b.hl && <div aria-hidden className="pointer-events-none absolute -inset-2"><HlBox on={wn > 0} /></div>}
              </div>
            );
          }
        }
      })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className={cn("relative mx-auto flex min-h-[34rem] w-full max-w-[52rem] flex-col overflow-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]", T.font)}
      style={{ background: T.bg, color: T.fg }}
    >
      <div className="flex items-center gap-1.5 px-5 pt-4 text-[1.02rem] font-medium sm:px-8" style={{ color: T.sub }}>
        {engine === "gemini" && <Sparkles aria-hidden className="size-4 text-[#1a73e8]" />}
        {T.name}
        {engine !== "gemini" && <ChevronDown aria-hidden className="size-4" />}
      </div>

      <div className="flex-1 px-5 pb-6 pt-6 sm:px-10">
        {!sent && (
          <p className="pt-20 text-center text-[1.6rem]" style={{ color: T.sub }}>
            {engine === "gemini" ? "Hello, how can I help?" : engine === "grok" ? "What do you want to know?" : "What can I help with?"}
          </p>
        )}

        {sent && (
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }} className="flex justify-end">
            <span className="max-w-[80%] px-5 py-2.5 text-[1.02rem]" style={{ background: T.bubble, borderRadius: T.bubbleR }}>{shot.query}</span>
          </motion.div>
        )}

        {phase === "thinking" && (
          <p role="status" className="mt-8 flex animate-pulse items-center gap-2 text-[0.95rem]" style={{ color: T.sub }}>
            {engine === "gemini" && <Sparkles aria-hidden className="size-4 text-[#1a73e8]" />}
            {T.thinking}…
          </p>
        )}

        {answering && (
          <div className="mt-6 space-y-4 text-[1rem] leading-[1.6] sm:text-[1.04rem]" aria-live="polite">
            {shot.think && (
              <p className="flex items-center gap-1 text-[0.9rem]" style={{ color: T.sub }}>
                {shot.think} <ChevronRight aria-hidden className="size-3.5" />
              </p>
            )}
            {blocks}
            <span ref={tail} aria-hidden className="block h-0" />
            {phase === "streaming" && <span aria-hidden className="caret inline-block h-[1.1em] w-[2px] align-middle" style={{ background: T.fg }} />}
          </div>
        )}
      </div>

      {/* the assistant's own prompt box */}
      <div className="px-4 pb-3 sm:px-8">
        <div role="search" aria-label={`Prompt: ${shot.query}`} className="flex items-center gap-3 rounded-full border bg-white px-4 py-3 shadow-[0_4px_18px_-6px_rgba(0,0,0,0.14)]" style={{ borderColor: "#e4e2dc" }}>
          <Plus aria-hidden className="size-5 shrink-0" style={{ color: T.sub }} />
          <div className="min-h-[1.5em] min-w-0 flex-1 text-[1rem]">
            {!sent ? (
              <>
                {typed || <span style={{ color: "#9a9892" }}>{T.ph}</span>}
                <span aria-hidden className="caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[0.2em]" style={{ background: T.fg }} />
              </>
            ) : (
              <span style={{ color: "#9a9892" }}>{T.ph}</span>
            )}
          </div>
          <span className="hidden shrink-0 text-[0.85rem] sm:inline" style={{ color: T.sub }}>{T.extra}</span>
          <Mic aria-hidden className="hidden size-[1.1rem] shrink-0 sm:block" style={{ color: T.sub }} />
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full text-white transition-all duration-300" style={{ background: T.send, opacity: !sent && !typed ? 0.35 : 1, transform: phase === "sent" ? "scale(0.85)" : undefined }}>
            <ArrowUp className="size-[1.1rem]" strokeWidth={2.4} />
          </span>
        </div>
        {T.foot && <p className="mt-2 text-center text-[0.72rem]" style={{ color: T.sub }}>{T.foot}</p>}
        {!T.foot && <div className="h-2" />}
      </div>
    </motion.div>
  );
}
