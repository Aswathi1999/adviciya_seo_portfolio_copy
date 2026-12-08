"use client";
import { useCompact } from "@/hooks/useCompact";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp, ChevronDown, Mic, Plus } from "lucide-react";
import { blockWords, gcount, wordsOf, type ChatShot, type GeminiLayout, type GItem } from "@/data/replays";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { HlBox, Rich, Tile, useFrameScroll } from "./shared";

type Phase = "typing" | "sent" | "thinking" | "streaming" | "done";

/**
 * Gemini, laid out to the supplied captures. Sizes below are pixel measurements taken from the 707px-wide first capture;
 * each shot carries its own `layout` (capture width, zoom, column, prompt box...) so that every capture keeps its proportions.
 * Everything is converted to container-width units so the page scales as one piece.
 */
const BASE: GeminiLayout = { W: 707, H: 897, z: 1, left: 126, right: 563, top: 41, photo: 88, promptX: 141, promptY: 837, scroll: [347, 806] };
function metrics(L: GeminiLayout) {
  const k = (L.z / L.W) * 100;
  /** size in capture-1 pixels, scaled by this capture's zoom */
  const u = (px: number) => `${(px * k).toFixed(3)}cqw`;
  /** raw pixel position in this capture */
  const X = (px: number) => `${((px / L.W) * 100).toFixed(3)}cqw`;
  /** Google Sans renders ~9% wider than the capture's face, so type sizes are trimmed to keep the same line breaks. */
  const fs = (px: number) => u(px * (L.trim ?? 0.92));
  return { u, X, fs };
}
type M = ReturnType<typeof metrics>;
/** text that needs the Gemini extras (source chip, italic, "?" mark) */
const GX = /\{\{|\/\/|\^\?|`/;
const INK = "#444746";
const HEAD = "#1f1f1f";

/** Rich text plus Gemini's inline extras: {{source chip}}, //italic//, ^? marks. Same word budget logic as Rich. */
function GRich({ src, budget, m: { u, fs } }: { src: string; budget: number; m: M }) {
  if (budget <= 0) return null;
  const out: React.ReactNode[] = [];
  let left = budget;
  const parts = src.split(/(\{\{.*?\}\}|\/\/.*?\/\/|`[^`]*`|\^\?\S*)/g).filter((x) => x !== "");
  for (let i = 0; i < parts.length; i++) {
    const x = parts[i];
    if (x.startsWith("^?")) {
      out.push(<span key={i}><sup style={{ fontSize: "0.62em", color: "#9aa0a6", verticalAlign: "0.55em", lineHeight: 0, marginLeft: 0 }}>?</sup>{x.slice(2)}</span>);
      continue;
    }
    const chip = x.startsWith("{{");
    const ital = x.startsWith("//");
    const code = x.length > 1 && x.startsWith("`") && x.endsWith("`");
    const text = chip || ital ? x.slice(2, -2) : code ? x.slice(1, -1) : x;
    const n = gcount(text);
    const w = Math.min(left, n);
    if (w <= 0) {
      if (n === 0) {
        out.push(<span key={i}>{text}</span>);
        continue;
      }
      break;
    }
    left -= w;
    if (chip) out.push(<span key={i} style={{ display: "inline-block", background: "#efeeee", color: "#5f6368", borderRadius: 999, fontSize: fs(8.8), lineHeight: u(11), padding: `${u(1.5)} ${u(5)}`, margin: `0 ${u(1)} 0 ${u(3)}`, verticalAlign: u(0.5) }}><Rich src={text} budget={w} /></span>);
    else if (code) out.push(<code key={i} style={{ fontFamily: "'Roboto Mono', ui-monospace, Consolas, 'Courier New', monospace", fontSize: "0.95em", background: "#efeeee", color: "#444746", borderRadius: u(8), padding: `${u(1)} ${u(6)}`, margin: `0 ${u(1)}` }}><Rich src={text} budget={w} /></code>);
    else if (ital) out.push(<i key={i}><Rich src={text} budget={w} /></i>);
    else out.push(<Rich key={i} src={text} budget={w} />);
  }
  return <>{out}</>;
}

function Status({ s, open, m: { u, fs } }: { s: string; open?: boolean; m: M }) {
  const [a, ...rest] = s.split(" · ");
  return (
    <p style={{ fontSize: fs(9), lineHeight: u(12), marginTop: u(-0.8) }}>
      <span style={{ color: open ? "#188038" : "#c5221f" }}>{a}</span>
      {rest.length > 0 && <span style={{ color: INK }}> · {rest.join(" · ")}</span>}
    </p>
  );
}

function Pin({ size, gem }: { size: string; gem?: boolean }) {
  if (gem)
    return (
      <svg aria-hidden viewBox="0 0 24 24" style={{ width: size, height: size, flexShrink: 0 }}>
        <path fill="#4fb3f2" d="M6 3h12l4 6-10 13L2 9z" />
        <path fill="#bfe4fb" d="M6 3l-4 6h20l-4-6zM8.6 9L12 22 15.4 9z" opacity=".55" />
      </svg>
    );
  return (
    <svg aria-hidden viewBox="0 0 24 24" style={{ width: size, height: size, flexShrink: 0 }}>
      <path fill="#e8457c" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    </svg>
  );
}

function Photo({ src, name, size }: { src: string; name: string; size: string }) {
  const [bad, setBad] = useState(false);
  if (bad) return <span className="shrink-0" style={{ width: size, height: size, display: "flex" }}><Tile name={name} radius="rounded-[27%]" className="size-full" /></span>;
  // above the fade that sits behind the prompt box: the capture shows these photos fading through it, so the crop carries that fade itself
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" onError={() => setBad(true)} style={{ width: size, height: "auto", flexShrink: 0, position: "relative", zIndex: 3 }} />;
}

export function GeminiReplay({ shot, onDone, instant = false }: { shot: ChatShot; onDone: () => void; instant?: boolean }) {
  const reduced = useReducedMotion();
  const L = shot.layout ?? BASE;
  const m = useMemo(() => metrics(L), [L]);
  const { u, X, fs } = m;
  const footer = L.promptY === undefined;
  /** the frame is the capture's height, but never taller than what fits on screen; the page scrolls inside it */
  const compact = useCompact();
  const FH = (h: number) => (compact ? (footer ? X(h) : `min(max(18rem, calc(100dvh - 215px)), ${X(h)})`) : `max(20rem, calc(100vh - 215px))`);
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
  const contentRef = useRef<HTMLDivElement>(null);
  useFrameScroll(frameRef, contentRef, tail, shown, phase === "streaming" ? "follow" : phase === "done" ? "top" : "none", L.promptY === undefined ? 0.02 : (L.H - L.promptY + 24) / L.W);

  const sent = phase !== "typing";
  const answering = phase === "streaming" || phase === "done";
  let used = 0;
  const take = (src?: string) => {
    if (!src) return 0;
    const b = shown - used;
    used += wordsOf(src);
    return b;
  };
  const takeG = (src?: string) => {
    if (!src) return 0;
    const b = shown - used;
    used += gcount(src);
    return b;
  };
  const tree = (items: GItem[]): React.ReactNode[] =>
    items.map((it, j) => {
      const w = takeG(it.t);
      const kids = it.sub ? tree(it.sub) : [];
      const cw = takeG(it.chip);
      if (!(w > 0)) return null;
      return (
        <li key={j} style={{ position: "relative", listStyle: "none" }}>
          <span aria-hidden style={{ position: "absolute", left: u(-23), top: u(5), width: u(5), height: u(5), borderRadius: "50%", border: `${u(1)} solid ${INK}` }} />
          <GRich src={it.t} budget={w} m={m} />
          {kids.some(Boolean) && <ul style={{ paddingLeft: u(27), marginTop: u(L.treeGap ?? 7.5), display: "flex", flexDirection: "column", gap: u(7.5) }}>{kids}</ul>}
          {cw > 0 && <div style={{ marginTop: u(L.chipGap ?? 6) }}><GRich src={`{{${it.chip}}}`} budget={cw} m={m} /></div>}
        </li>
      );
    });
  let cardNo = 0;

  const blocks = answering
    ? shot.blocks.map((b, i) => {
        switch (b.k) {
          case "p": {
            const w = GX.test(b.t) ? takeG(b.t) : take(b.t);
            return w > 0 ? <p key={i}>{GX.test(b.t) ? <GRich src={b.t} budget={w} m={m} /> : <Rich src={b.t} budget={w} />}</p> : null;
          }
          case "h": {
            const w = take(b.t);
            return w > 0 ? <h3 key={i} style={{ fontSize: fs(13.4), lineHeight: u(18), color: HEAD, marginTop: u(16), marginBottom: u(-4), fontWeight: 400 }}><Rich src={b.t} budget={w} /></h3> : null;
          }
          case "ul": {
            const ws = b.items.map(take);
            if (!(ws[0] > 0)) return null;
            return (
              <ul key={i} style={{ paddingLeft: u(27), marginTop: u(2), display: "flex", flexDirection: "column", gap: u(7.5) }}>
                {b.items.map((it, j) => (ws[j] > 0 ? (
                  <li key={j} style={{ position: "relative", listStyle: "none" }}>
                    <span aria-hidden style={{ position: "absolute", left: u(-23), top: u(5), width: u(5), height: u(5), borderRadius: "50%", border: `${u(1)} solid ${INK}` }} />
                    <Rich src={it} budget={ws[j]} />
                  </li>
                ) : null))}
              </ul>
            );
          }
          case "tree": {
            const nodes = tree(b.items);
            if (!nodes.some(Boolean)) return null;
            return <ul key={i} style={{ paddingLeft: u(27), marginTop: u(L.treeTop ?? -1), display: "flex", flexDirection: "column", gap: u(7.5) }}>{nodes}</ul>;
          }
          case "table": {
            const cols = b.cols ?? b.head.map(() => 1);
            const grid = cols.map((c) => `${c}fr`).join(" ");
            const cell = (src: string, key: string, head: boolean) => {
              const lines = src.split("\n").map((ln) => ({ ln, w: takeG(ln) }));
              if (!lines.some((l) => l.w > 0)) return <div key={key} />;
              return (
                <div key={key} style={{ padding: `${u(L.cellPad ?? 12)} 0`, borderBottom: head ? undefined : `${u(0.9)} solid #dcdcdc`, color: head ? INK : HEAD }}>
                  {lines.map((l, k) => (l.ln === "" ? <div key={k} style={{ height: u(L.lh ?? 15.4) }} /> : l.w > 0 ? <div key={k}><GRich src={l.ln} budget={l.w} m={m} /></div> : null))}
                </div>
              );
            };
            const cellsAll = [b.head, ...b.rows].flatMap((r, ri) => r.map((c, ci) => cell(c, `${ri}-${ci}`, ri === 0)));
            return <div key={i} style={{ display: "grid", gridTemplateColumns: grid, columnGap: u(L.colGap ?? 14), marginTop: u(L.tableTop ?? 4) }}>{cellsAll}</div>;
          }
          case "place": {
            const wn = take(b.name), wb = take(b.badge), wm = take(b.meta), wr = take(b.rating), wk = take(b.kind), ws = take(b.status);
            (b.lines ?? []).forEach(take);
            void wb; void wm;
            if (!(wn > 0)) return null;
            const complete = shown >= used; // the highlight lands once the whole card has been written
            cardNo += 1;
            return (
              <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: u(10), marginTop: shot.blocks[i - 1]?.k === "h" ? u(6.5) : u(16), marginBottom: u(4) }}>
                <Photo src={`/images/projects/${shot.imgBase}-${cardNo}.png`} name={b.name} size={X(L.photo)} />
                <div className="min-w-0">
                  <p style={{ fontSize: fs(11), lineHeight: u(15), color: HEAD, visibility: b.ghost ? "hidden" : undefined }}><Rich src={b.hl ? b.name.replace(/==/g, "") : b.name} budget={wn} /></p>
                  {wr > 0 && <p style={{ fontSize: fs(9), lineHeight: u(12), marginTop: u(0.5), color: INK }}><Rich src={b.rating!} budget={wr} /> ☆</p>}
                  {wk > 0 && (
                    <p className="flex items-center" style={{ fontSize: fs(9), lineHeight: u(12), marginTop: u(0), gap: u(3), color: INK }}>
                      <Pin size={u(8)} gem={/^jewel/i.test(b.kind ?? "")} />
                      <span><Rich src={b.kind!} budget={wk} /></span>
                    </p>
                  )}
                  {ws > 0 && <Status s={b.status!} open={b.open} m={m} />}
                </div>
                {b.hl && <div aria-hidden className="pointer-events-none absolute" style={{ inset: u(-4) }}><HlBox on={complete} radius={28} /></div>}
              </div>
            );
          }
          default:
            return null;
        }
      })
    : null;

  const promptBox = (
    <>
      <div role="search" aria-label={`Prompt: ${shot.query}`} className="flex items-center bg-white" style={{ width: u(412), height: u(40), borderRadius: 999, padding: `0 ${u(14)}`, gap: u(7), boxShadow: "0 1px 6px rgba(32,33,36,.2), 0 4px 18px -6px rgba(0,0,0,.14)" }}>
        <Plus aria-hidden style={{ width: u(16), height: u(16), color: "#444746", marginLeft: u(-1.5) }} />
        <div className="min-w-0 flex-1" style={{ fontSize: fs(11.3), color: HEAD }}>
          {!sent ? (
            <>
              {typed || <span style={{ color: "#5f6368" }}>Ask Gemini</span>}
              <span aria-hidden className="caret ml-px inline-block w-[2px] align-middle" style={{ height: u(12), background: HEAD }} />
            </>
          ) : (
            <span style={{ color: "#5f6368" }}>Ask Gemini</span>
          )}
        </div>
        <span className="flex items-center" style={{ fontSize: fs(10.8), color: HEAD, gap: u(6), marginRight: u(9) }}>Auto <ChevronDown aria-hidden strokeWidth={1.6} style={{ width: u(12), height: u(12), color: "#444746" }} /></span>
        {!sent && typed ? (
          <ArrowUp aria-hidden style={{ width: u(13), height: u(13), color: "#1a73e8" }} strokeWidth={2.4} />
        ) : L.stop && sent ? (
          <span aria-hidden className="grid place-items-center" style={{ width: u(21), height: u(21), borderRadius: "50%", background: "#f0f0f0", margin: `0 ${u(-4)}` }}>
            <span style={{ width: u(7), height: u(7), borderRadius: u(1), background: "#1f1f1f" }} />
          </span>
        ) : (
          <Mic aria-hidden style={{ width: u(13), height: u(13), color: "#444746" }} />
        )}
      </div>
      <p className="text-center" style={{ fontSize: fs(9), color: "#444746", marginTop: u(8.3), width: u(412) }}>{L.foot ? <>{L.foot[0]}<span className="underline decoration-dotted underline-offset-[2px]">{L.foot[1]}</span></> : "Gemini is AI and can make mistakes."}</p>
    </>
  );

  return (
    <motion.div
      initial={instant ? false : { opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className={"gem-replay relative mx-auto w-full max-w-[56rem] overflow-hidden rounded-2xl shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]" + (footer ? " flex flex-col" : "")}
      style={{ height: footer && !compact ? FH(L.H) : undefined, ["--bls" as string]: L.boldLs ? L.boldLs + "em" : undefined, background: "#fafafa", color: INK, containerType: "inline-size", fontFamily: "var(--font-google-sans), 'Google Sans', Roboto, Arial, sans-serif" }}
    >
      {/* the red border around a Tora mention must not move the words: the capture's line breaks stay as they are */}
      <style>{".gem-replay strong{letter-spacing:var(--bls,0)}.gem-replay .tora-mark{padding:0 .04em;margin:0 calc(-.04em - 2px);border-radius:5px}"}</style>
      {/* the page, cropped to the capture's frame */}
      <div ref={frameRef} className={"relative overflow-hidden" + (footer && !compact ? " min-h-0 flex-1" : "")} style={{ height: footer && !compact ? undefined : FH(L.H), ["--fh" as string]: FH(L.H) }}>
        <div ref={contentRef} style={{ padding: `${X(L.top + 1.5 * L.z)} ${X(L.W - L.right)} 0 ${X(L.left)}`, fontSize: fs(11.2), lineHeight: u(L.lh ?? 15.4) }}>
          {!sent && (
            <p className="text-center" style={{ paddingTop: u(150), fontSize: fs(26), color: "#5f6368", marginLeft: u(-60), marginRight: u(-60) }}>
              Hello, how can I help?
            </p>
          )}

          {sent && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }} className="flex justify-end" style={{ marginRight: X((L.bubbleGap ?? 0)) }}>
              <span style={{ background: "#f1eff0", color: "#3c3c3c", borderRadius: 999, padding: `${u(12)} ${u(18)}`, fontSize: fs(11), lineHeight: u(15) }}>{shot.query}</span>
            </motion.div>
          )}

          {phase === "thinking" && (
            <p role="status" className="animate-pulse" style={{ marginTop: u(40), color: "#7a7d80" }}>Gemini is thinking…</p>
          )}

          {answering && (
            <div aria-live="polite" style={{ marginTop: `calc(${u(43.5)} + ${X(L.dy ?? 0)})`, display: "flex", flexDirection: "column", gap: u(8) }}>
              {blocks}
              <span ref={tail} aria-hidden className="block h-0" />
              {phase === "streaming" && <span aria-hidden className="caret inline-block w-[2px] align-middle" style={{ height: u(13), background: INK }} />}
            </div>
          )}
        </div>

        {!footer && (
          <>
            {/* the page fades out behind the prompt box */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0" style={{ top: `calc(var(--fh) - ${X(L.H - L.promptY!)})`, zIndex: 2, background: "linear-gradient(to bottom, rgba(250,249,249,0), rgba(250,249,249,.72) 50%, rgba(250,249,249,.96))" }} />
            {answering && L.scroll && (
              <span aria-hidden className="absolute grid place-items-center bg-white" style={{ zIndex: 4, left: X(L.scroll[0]), top: `calc(var(--fh) - ${X(L.H - L.scroll[1])})`, width: u(26), height: u(26), marginLeft: u(-13), marginTop: u(-13), borderRadius: "50%", boxShadow: "0 1px 5px rgba(0,0,0,.2)" }}>
                <ArrowDown style={{ width: u(11), height: u(11), color: "#1f1f1f" }} />
              </span>
            )}
            <div className="absolute" style={{ zIndex: 5, left: X(L.promptX), top: `calc(var(--fh) - ${X(L.H - L.promptY!)})` }}>{promptBox}</div>
          </>
        )}
      </div>

      {/* a capture that shows no prompt box: it sits just below the frame */}
      {footer && <div className="shrink-0" style={{ padding: `${u(14)} 0 ${u(8)} ${X(L.promptX)}` }}>{promptBox}</div>}
    </motion.div>
  );
}
