"use client";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Mic } from "lucide-react";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { EASE } from "@/lib/animations";

type Props = {
  query: string;
  /** Called after typing finishes and the short "searching" beat has played. */
  onComplete: () => void;
  /** True once complete: the bar settles into its compact top position. */
  completed: boolean;
  /** Status line shown while typing. */
  label?: string;
};

/**
 * Search-box presentation of the project's configured keyword.
 * It is a typing animation of the real query only: it never renders any results of its own.
 */
export function GoogleSearchAnimation({ query, onComplete, completed, label = "Typing keyword" }: Props) {
  const reduced = useReducedMotion();
  const { typed, done } = useTypingAnimation(query, { instant: !!reduced, startDelay: 900 });
  const fired = useRef(false);
  const cb = useRef(onComplete);
  cb.current = onComplete;

  useEffect(() => {
    if (!done || fired.current) return;
    fired.current = true;
    const t = window.setTimeout(() => cb.current(), reduced ? 200 : 1250);
    return () => window.clearTimeout(t);
  }, [done, reduced]);

  const searching = done && !completed;

  return (
    <motion.div
      role="search"
      aria-label={`Search: ${query}`}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
      className="relative mx-auto w-full max-w-[44rem]"
    >
      <div className="relative flex items-center gap-4 overflow-hidden rounded-[2rem] bg-white px-5 py-3.5 font-search text-[#202124] shadow-[0_18px_60px_-12px_rgba(0,0,0,0.8)] sm:px-6 sm:py-4">
        <Search aria-hidden className="size-5 shrink-0 text-[#5f6368]" />
        <div className="min-h-[1.5em] flex-1 break-words text-[1.05rem] leading-snug sm:text-[1.2rem]">
          <span aria-live="off">{typed}</span>
          {!completed && <span aria-hidden className="caret ml-px inline-block h-[1.15em] w-[2px] translate-y-[0.2em] bg-[#202124]" />}
        </div>
        <Mic aria-hidden className="size-5 shrink-0 text-[#5f6368]" />
        {/* search-in-progress sweep */}
        {searching && (
          <motion.span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-signal"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: EASE }}
          />
        )}
      </div>
      <p className="label mt-4 text-center text-mute">
        {completed ? "Search complete" : searching ? "Searching" : label}
      </p>
    </motion.div>
  );
}
