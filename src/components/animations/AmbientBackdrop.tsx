import { cn } from "@/lib/cn";

type Props = {
  /** dark sections get red glow on black, the white Projects section gets the same shapes in soft ink and red */
  tone?: "dark" | "light";
  /** shifts where things sit so no two sections look identical */
  seed?: 0 | 1 | 2 | 3;
  /** the turning radar ring: use on one or two sections only, it is the loudest element */
  ring?: boolean;
  /** the faint grid with its scan line: also for one section only */
  grid?: boolean;
  className?: string;
};

const SPARKS = [
  { l: 6, s: 3, d: 0, t: 16 }, { l: 14, s: 2, d: 5, t: 22 }, { l: 23, s: 4, d: 9, t: 19 }, { l: 31, s: 2, d: 2, t: 25 },
  { l: 39, s: 3, d: 12, t: 18 }, { l: 47, s: 2, d: 7, t: 23 }, { l: 55, s: 4, d: 3, t: 20 }, { l: 63, s: 2, d: 14, t: 26 },
  { l: 71, s: 3, d: 6, t: 17 }, { l: 79, s: 2, d: 10, t: 24 }, { l: 87, s: 4, d: 1, t: 21 }, { l: 94, s: 3, d: 8, t: 19 },
];

/**
 * Slow ambient motion behind a section: two drifting glows, a radar ring with an orbiting dot, rising sparks,
 * a faint scan line and a few search glyphs. Pure CSS (transform and opacity only), no JS, no layout cost.
 * The parent must be `relative isolate overflow-hidden`; this sits behind its content.
 */
export function AmbientBackdrop({ tone = "dark", seed = 0, ring = false, grid = false, className }: Props) {
  const dark = tone === "dark";
  const flip = seed % 2 === 1;
  const red = dark ? "230,57,63" : "230,57,63";
  return (
    <div aria-hidden className={cn("amb pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)} style={{ color: dark ? "rgba(255,255,255,0.16)" : "rgba(5,5,5,0.12)" }}>
      {/* glows */}
      <span className="amb-glow amb-drift-a absolute rounded-full" style={{ width: "42rem", height: "42rem", left: flip ? "auto" : "-12rem", right: flip ? "-12rem" : "auto", top: seed < 2 ? "-8rem" : "30%", background: `radial-gradient(closest-side, rgba(${red},${dark ? 0.16 : 0.1}), transparent)` }} />
      <span className="amb-glow amb-drift-b absolute rounded-full" style={{ width: "34rem", height: "34rem", right: flip ? "auto" : "-8rem", left: flip ? "-8rem" : "auto", bottom: "-10rem", background: `radial-gradient(closest-side, rgba(${red},${dark ? 0.12 : 0.08}), transparent)` }} />

      {/* grid, faded at the edges, with a scan line passing over it */}
      {grid && <div className="absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_45%,#000,transparent)]" style={{ backgroundImage: `linear-gradient(to right, ${dark ? "rgba(255,255,255,0.045)" : "rgba(5,5,5,0.05)"} 1px, transparent 1px), linear-gradient(to bottom, ${dark ? "rgba(255,255,255,0.045)" : "rgba(5,5,5,0.05)"} 1px, transparent 1px)`, backgroundSize: "72px 72px" }} />}
      {grid && <span className="amb-scan absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, rgba(${red},0.55), transparent)` }} />}

      {/* radar ring with an orbiting dot */}
      {ring && <div className="absolute hidden md:block" style={{ width: "30rem", height: "30rem", [flip ? "left" : "right"]: "4%", top: seed % 2 ? "58%" : "12%" }}>
        <span className="amb-spin absolute inset-0 rounded-full border border-current" />
        <span className="amb-spin-rev absolute inset-[18%] rounded-full border border-dashed border-current opacity-70" />
        <span className="amb-spin absolute inset-0"><i className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_18px_4px_rgba(230,57,63,0.55)]" /></span>
      </div>}

      {/* rising sparks */}
      {SPARKS.map((p, i) => (
        <i key={i} className={cn("amb-rise absolute bottom-0 rounded-full bg-signal", i % 3 === 0 && "max-sm:hidden")} style={{ left: `${(p.l + seed * 7) % 100}%`, width: p.s, height: p.s, animationDuration: `${p.t}s`, animationDelay: `-${p.d}s` }} />
      ))}

    </div>
  );
}
