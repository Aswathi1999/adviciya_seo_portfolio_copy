"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Copy, RefreshCw, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react";
import type { AnswerBlock, Project, Seg } from "@/data/projects";
import { typedText } from "@/data/projects";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/cn";

type Phase = "typing" | "sent" | "thinking" | "streaming" | "done";
type Token = { t: string; b: boolean; ws: boolean };

const tokenize = (segs: Seg[]): Token[] =>
  segs.flatMap((s) =>
    s.t
      .split(/(\s+)/)
      .filter((x) => x !== "")
      .map((t) => ({ t, b: !!s.b, ws: /^\s+$/.test(t) })),
  );
const wordCount = (tokens: Token[]) => tokens.filter((t) => !t.ws).length;

/** Renders tokens until `budget` words have been shown. */
function Run({ tokens, budget }: { tokens: Token[]; budget: number }) {
  let seen = 0;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const tk = tokens[i];
    if (!tk.ws) {
      if (seen >= budget) break;
      seen++;
    }
    out.push(tk.b ? <strong key={i} className="font-semibold">{tk.t}</strong> : <span key={i}>{tk.t}</span>);
  }
  return <>{out}</>;
}

/**
 * A chat-style search: the keyword is typed into a composer, sent, and the assistant's answer streams in.
 * The answer text is data supplied for the project (transcribed from a real screenshot); nothing is generated here.
 */
export function AiChatAnimation({ project, onDone }: { project: Project; onDone: () => void }) {
  const answer = project.aiAnswer!;
  const reduced = useReducedMotion();
  const query = typedText(project);
  const { typed, done: typedDone } = useTypingAnimation(query, { instant: !!reduced, startDelay: 900 });
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [shown, setShown] = useState(0);
  const cb = useRef(onDone);
  cb.current = onDone;

  const blocks = useMemo(
    () =>
      answer.blocks.map((b: AnswerBlock) =>
        b.type === "p" ? { type: "p" as const, tokens: tokenize(b.segs) } : { type: "ul" as const, items: b.items.map(tokenize) },
      ),
    [answer],
  );
  const total = useMemo(
    () => blocks.reduce((n, b) => n + (b.type === "p" ? wordCount(b.tokens) : b.items.reduce((m, it) => m + wordCount(it), 0)), 0),
    [blocks],
  );

  useEffect(() => {
    if (reduced) {
      setShown(total);
      setPhase("done");
      cb.current();
    }
  }, [reduced, total]);

  useEffect(() => {
    if (phase === "typing" && typedDone && !reduced) {
      const t = window.setTimeout(() => setPhase("sent"), 650);
      return () => window.clearTimeout(t);
    }
    if (phase === "sent") {
      const t = window.setTimeout(() => setPhase("thinking"), 700);
      return () => window.clearTimeout(t);
    }
    if (phase === "thinking") {
      const t = window.setTimeout(() => setPhase("streaming"), 1700);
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
          cb.current();
          return;
        }
        t = window.setTimeout(step, 22 + Math.random() * 38);
      };
      t = window.setTimeout(step, 80);
      return () => window.clearTimeout(t);
    }
  }, [phase, typedDone, reduced, total]);

  const sent = phase !== "typing";
  const answering = phase === "streaming" || phase === "done";
  let used = 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      className="relative mx-auto flex min-h-[34rem] w-full max-w-[52rem] flex-col overflow-hidden rounded-2xl bg-white text-[#1f1e1d] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.9)]"
    >
      {/* conversation */}
      <div className="flex-1 px-5 pb-6 pt-8 sm:px-12">
        {!sent && (
          <p className="font-chat pt-16 text-center text-[1.7rem] text-[#6b6a66]">How can I help you today?</p>
        )}

        <AnimatePresence>
          {sent && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex justify-end"
            >
              <span className="rounded-2xl bg-[#f0efec] px-4 py-2.5 text-[1.05rem]">{query}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {(phase === "thinking" || answering) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={cn("mt-10 text-[1.02rem] text-[#6b6a66]", phase === "thinking" && "animate-pulse")}
          >
            {answer.thinking}
          </motion.p>
        )}

        {answering && (
          <div className="font-chat mt-6 space-y-4 text-[1.18rem] leading-[1.55] sm:text-[1.3rem]" aria-live="polite">
            {blocks.map((b, i) => {
              if (b.type === "p") {
                const budget = shown - used;
                used += wordCount(b.tokens);
                if (budget <= 0) return null;
                return (
                  <p key={i}>
                    <Run tokens={b.tokens} budget={budget} />
                  </p>
                );
              }
              const startUsed = used;
              const lis = b.items.map((it) => {
                const start = used;
                used += wordCount(it);
                return { it, budget: shown - start };
              });
              if (shown - startUsed <= 0) return null;
              return (
                <ul key={i} className="list-disc space-y-1.5 pl-7 marker:text-[#1f1e1d]">
                  {lis.map(({ it, budget }, j) => budget > 0 && (
                    <li key={j}>
                      <Run tokens={it} budget={budget} />
                    </li>
                  ))}
                </ul>
              );
            })}
            {phase === "streaming" && <span aria-hidden className="caret -mt-1 inline-block h-[1.1em] w-[2px] bg-[#1f1e1d] align-middle" />}
          </div>
        )}

        {phase === "done" && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-5 flex gap-4 text-[#6b6a66]"
            aria-hidden
          >
            {[Copy, Volume2, ThumbsUp, ThumbsDown, RefreshCw].map((Icon, i) => (
              <Icon key={i} className="size-[1.05rem]" strokeWidth={1.6} />
            ))}
          </motion.div>
        )}
      </div>

      {/* composer */}
      <div className="px-4 pb-4 sm:px-8 sm:pb-6">
        <div className="flex items-center gap-3 rounded-2xl border border-[#e2e0da] bg-white px-4 py-3.5 shadow-[0_4px_18px_-6px_rgba(0,0,0,0.12)]">
          <div className="min-h-[1.6em] flex-1 text-[1.05rem]" role="search" aria-label={`Search: ${query}`}>
            {!sent ? (
              <>
                {typed || <span className="text-[#9a9892]">Ask anything</span>}
                <span aria-hidden className="caret ml-px inline-block h-[1.15em] w-[2px] translate-y-[0.2em] bg-[#1f1e1d]" />
              </>
            ) : (
              <span className="text-[#9a9892]">Reply...</span>
            )}
          </div>
          <span
            aria-hidden
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-lg text-white transition-colors duration-300",
              !sent && typedDone ? "bg-signal" : !sent && typed ? "bg-signal/70" : "bg-[#e9e7e1]",
            )}
          >
            <ArrowUp className="size-5" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
