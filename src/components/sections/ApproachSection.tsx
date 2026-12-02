"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Compass, FileText, Link2, MapPin, PenLine, Search, Settings2, type LucideIcon } from "lucide-react";
import { capabilities, type CapabilityIcon } from "@/data/approach";
import { RevealText } from "@/components/animations/RevealText";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { EASE, fadeUp, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/cn";

const icons: Record<CapabilityIcon, LucideIcon> = {
  technical: Settings2,
  onpage: FileText,
  offpage: Link2,
  keywords: Search,
  content: PenLine,
  local: MapPin,
  strategy: Compass,
};

export function ApproachSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="approach" aria-labelledby="approach-title" className="relative bg-paper py-28 text-void md:py-40">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="approach-title" className="display display-lg md:col-span-9">
            <RevealText lines={["BEYOND RANKINGS.", <span key="b" className="text-signal">BUILT FOR GROWTH.</span>]} />
          </h2>
          <ScrollReveal className="md:col-span-3 md:col-start-10 md:self-end" delay={0.2}>
            <p className="text-[#4a4a4a]">
              Seven disciplines, one plan. Each project is built from the ones that move that business.
            </p>
          </ScrollReveal>
        </div>

        <ul className="mt-16 border-t border-void/90 md:mt-24" onMouseLeave={() => setActive(null)}>
          {capabilities.map((c, i) => {
            const Icon = icons[c.icon];
            const on = active === c.id;
            return (
              <motion.li
                key={c.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="border-b border-void/15"
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onMouseEnter={() => setActive(c.id)}
                  onFocus={() => setActive(c.id)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(on ? null : c.id)}
                  className="group relative grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 text-left md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,26rem)_4rem] md:gap-x-8 md:py-9"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 -z-0 origin-bottom bg-void transition-transform duration-700 ease-expo",
                      on ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                  <span className={cn("label tnum relative transition-colors duration-500 md:pl-4", on ? "text-signal" : "text-[#666]")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "display relative text-[clamp(1.7rem,4.4vw,3.4rem)] transition-[transform,color] duration-700 ease-expo",
                      on ? "translate-x-3 text-white md:translate-x-4" : "",
                    )}
                  >
                    {c.title}
                  </span>
                  <span
                    className={cn(
                      "relative hidden text-[0.95rem] leading-relaxed transition-[opacity,color,transform] duration-700 ease-expo md:block",
                      on ? "translate-x-0 text-white/80 opacity-100" : "translate-x-4 text-[#4a4a4a] opacity-0",
                    )}
                  >
                    {c.description}
                  </span>
                  <span className="relative grid size-11 place-items-center justify-self-end md:mr-4">
                    <Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className={cn("size-7 transition-[color,transform] duration-700 ease-expo", on ? "rotate-[-8deg] scale-110 text-signal" : "text-void")}
                    />
                  </span>
                </button>
                {/* mobile description */}
                <motion.div
                  initial={false}
                  animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden md:hidden"
                >
                  <p className="pb-6 pl-14 pr-2 text-[#4a4a4a]">{c.description}</p>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
