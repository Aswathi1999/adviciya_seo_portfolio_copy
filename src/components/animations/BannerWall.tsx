import Image from "next/image";
import { projects } from "@/data/projects";

const COLUMNS = 2;

/**
 * A slanted wall of the real project banners, drifting up and down in alternate columns.
 * Decorative only (aria-hidden); the same projects are listed properly in Our Work. Static for reduced motion.
 */
export function BannerWall({ className }: { className?: string }) {
  const covers = projects.filter((p) => p.cover);
  if (!covers.length) return null;
  const cols = Array.from({ length: COLUMNS }, (_, c) => covers.filter((_, i) => i % COLUMNS === c));

  return (
    <div aria-hidden className={className}>
      <div
        className="relative h-[min(76vh,38rem)] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_84%,transparent)]"
        style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 16%, #000 84%, transparent)" }}
      >
        <div className="grid h-full -rotate-[4deg] grid-cols-2 gap-3 sm:gap-4">
          {cols.map((col, c) => (
            <div key={c} className="overflow-hidden" style={{ marginTop: c === 1 ? "-4rem" : "0" }}>
              <div className={c % 2 === 0 ? "wall-track wall-up" : "wall-track wall-down"} style={{ animationDuration: `${44 + c * 12}s` }}>
                {[0, 1].map((rep) => (
                  <ul key={rep} className="flex flex-col gap-3 pb-3 sm:gap-4 sm:pb-4">
                    {col.map((p) => (
                      <li key={`${rep}-${p.id}`} className="chamfer-sm relative aspect-[3/2] w-full overflow-hidden bg-deep">
                        <Image src={p.cover!} alt="" fill sizes="(min-width: 1024px) 20rem, 60vw" quality={90} loading="eager" className="object-cover object-center" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
