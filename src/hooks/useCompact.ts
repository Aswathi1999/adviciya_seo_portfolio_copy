"use client";
import { useEffect, useState } from "react";

/** true on phone-width screens; the replays then render larger inside a swipeable strip and size their frames to the content */
export const COMPACT_QUERY = "(max-width: 639px)";

export function useCompact() {
  const [compact, setCompact] = useState(() => typeof window !== "undefined" && window.matchMedia(COMPACT_QUERY).matches);
  useEffect(() => {
    const m = window.matchMedia(COMPACT_QUERY);
    const on = () => setCompact(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return compact;
}
