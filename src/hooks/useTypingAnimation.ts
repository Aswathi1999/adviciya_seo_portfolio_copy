"use client";
import { useEffect, useState } from "react";

type Options = {
  /** Change to restart the animation. */
  runId?: number;
  /** Skip the animation and show the full text (reduced motion). */
  instant?: boolean;
  startDelay?: number;
};

/** Types `text` character by character with natural, slightly irregular timing. */
export function useTypingAnimation(text: string, { runId = 0, instant = false, startDelay = 650 }: Options = {}) {
  const [count, setCount] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let i = 0;
    let timer: number;
    const step = () => {
      i += 1;
      setCount(i);
      if (i >= text.length) return;
      const prev = text[i - 1];
      let delay = 52 + Math.random() * 78; // base 52-130ms
      if (prev === " ") delay += 45; // breath between words
      if (Math.random() < 0.07) delay += 170; // the occasional hesitation
      timer = window.setTimeout(step, delay);
    };
    timer = window.setTimeout(step, startDelay);
    return () => window.clearTimeout(timer);
  }, [text, runId, instant, startDelay]);

  return { typed: text.slice(0, count), done: text.length > 0 && count >= text.length };
}
