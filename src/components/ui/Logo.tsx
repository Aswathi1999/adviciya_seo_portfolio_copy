"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Official Adviciya logo from public/brand (see src/data/site.ts).
 * Until that file exists, a plain text wordmark is shown. The logo itself is never redrawn or altered.
 */
export function Logo({ className, height = 28 }: { className?: string; height?: number }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // the image may already have failed before hydration attached onError
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) {
    return (
      <span
        className={cn("font-display text-[1.35rem] font-extrabold uppercase tracking-[0.04em] text-white", className)}
        style={{ fontStretch: "88%" }}
      >
        ADVICIYA<span className="text-signal">.</span>
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={site.logo}
      alt="Adviciya"
      height={height}
      style={{ height, width: "auto" }}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
