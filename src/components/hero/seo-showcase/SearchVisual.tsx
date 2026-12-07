"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Search, Star, Trophy, TrendingUp, MapPin } from "lucide-react";

/**
 * Hero visual: a cinematic SEO composition built from separate HTML/SVG pieces, in black, graphite and red.
 * A search-results window is the focal point; a magnifying glass holding a growth chart overlaps it;
 * three floating panels (organic traffic, top rankings, search visibility) sit around it on a lit podium.
 *
 * Layer order, outermost first (each has one job so tweens never fight):
 *   .hp-zoom    the Hero's scroll zoom drives this (HeroSection)
 *   .hp-rest    the resting pose, relaxed to flat by the scroll zoom
 *   .hp-pointer gentle cursor-responsive tilt on desktop
 *   .hp-float   slow levitation
 *   .hp-enter   entrance
 * `.hp-screen` is the search window the zoom flies into; `.hp-content` fades as it fills the viewport
 * and `.hp-extra` (panels, glass, podium) fades early, leaving the flat colour of the next section.
 * No figures are shown: the chart and ranking elements are illustrations of direction, not results.
 */

const panel =
  "hp-extra hp-panel absolute rounded-[calc(var(--w)*0.022)] border border-white/12 bg-[linear-gradient(155deg,rgba(44,44,47,0.92),rgba(12,12,13,0.96))] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-sm";

export default function SearchVisual({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const ctx = gsap.context(() => {
      gsap.set(".hp-rest", { transformPerspective: 1600, rotationY: -9, rotationX: 3, rotationZ: -0.6 });
      gsap.set(".hp-pointer", { transformPerspective: 1600 });
      if (reduced) return;

      // one entrance timeline, in reading order: window, traffic line, bars, panels, glass
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hp-enter", { opacity: 0, y: 50, scale: 0.95, duration: 1.7 }, 0.15);
      tl.from(".hp-glow", { opacity: 0, scale: 0.8, duration: 2.2, ease: "power2.out" }, 0.1);
      tl.from(".hp-podium", { opacity: 0, scaleX: 0.7, transformOrigin: "50% 50%", duration: 1.6 }, 0.3);
      tl.from(".hp-row", { opacity: 0, y: 12, stagger: 0.12, duration: 0.9 }, 1.0);
      tl.from(".hp-panel", { opacity: 0, y: 24, scale: 0.92, stagger: 0.22, duration: 1.1 }, 1.0);
      tl.fromTo(".hp-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", immediateRender: false }, 1.5);
      tl.from(".hp-glass", { opacity: 0, y: 40, scale: 0.9, duration: 1.4 }, 1.6);
      tl.from(".hp-bar", { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.14, duration: 0.9, ease: "power3.out" }, 2.0);
      tl.fromTo(".hp-arrow", { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 1.2, ease: "power2.inOut", immediateRender: false }, 2.5);
      tl.from(".hp-head", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.7 }, 3.4);
      tl.from(".hp-star", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", stagger: 0.1, duration: 0.6 }, 2.2);

      // ambient motion: one slow, coordinated set; skipped on small screens to keep them calm and cheap
      const amb = gsap.timeline({ paused: true });
      amb.to(".hp-float", { y: -7, duration: 5.6, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      amb.to(".hp-glass", { y: -10, rotation: 1.5, duration: 6.4, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      amb.to(".hp-glow", { opacity: 0.6, xPercent: 6, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      amb.fromTo(".hp-orbit-light", { strokeDashoffset: 0 }, { strokeDashoffset: -100, duration: 9, ease: "none", repeat: -1 }, 0);
      amb.fromTo(".hp-podium-light", { xPercent: -60 }, { xPercent: 60, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      tl.add(() => void amb.play(), 3.4);

      let onMove: ((e: PointerEvent) => void) | undefined;
      if (fine && wide) {
        const ry = gsap.quickTo(".hp-pointer", "rotationY", { duration: 1.1, ease: "power3.out" });
        const rx = gsap.quickTo(".hp-pointer", "rotationX", { duration: 1.1, ease: "power3.out" });
        onMove = (e) => {
          ry((e.clientX / window.innerWidth - 0.5) * 6);
          rx(-(e.clientY / window.innerHeight - 0.5) * 4);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
      }
      // touch screens have no cursor to lean toward: the whole window sways slowly instead
      if (!(fine && wide)) {
        amb.to(".hp-pointer", { rotationY: 5, rotationX: -2.5, duration: 6.5, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
      }
      const io = new IntersectionObserver(([e]) => {
        if (tl.progress() < 1) return;
        if (e.isIntersecting && !document.hidden) amb.play();
        else amb.pause();
      });
      io.observe(el);
      return () => {
        io.disconnect();
        if (onMove) window.removeEventListener("pointermove", onMove);
      };
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} aria-hidden className={className}>
      <div className="hp-zoom relative">
        <div className="hp-rest">
          <div className="hp-pointer">
            <div className="hp-float">
              <div className="hp-enter">
                {/* the composition box: everything is placed in percentages of --w */}
                <div className="relative [--r:calc(var(--w)*0.02)]" style={{ width: "var(--w)", height: "calc(var(--w) * 0.96)" }}>
                  {/* lighting */}
                  <div className="hp-glow hp-extra pointer-events-none absolute left-[4%] top-[28%] h-[62%] w-[96%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(230,57,63,0.24),transparent)] blur-2xl" />

                  {/* podium */}
                  <div className="hp-podium hp-extra absolute inset-x-[2%] bottom-[3%] h-[17%]">
                    <div className="absolute inset-x-0 bottom-0 h-[70%] rounded-[50%] bg-[linear-gradient(180deg,#2a2a2d,#0a0a0b)] shadow-[0_0_60px_rgba(230,57,63,0.28)]" />
                    <div className="absolute inset-x-[2%] bottom-[22%] h-[60%] rounded-[50%] border border-white/15 bg-[linear-gradient(180deg,#1b1b1d,#08080a)]" />
                    <div className="absolute inset-x-[2%] bottom-[18%] h-[14%] overflow-hidden rounded-[50%]">
                      <div className="hp-podium-light mx-auto h-full w-[40%] bg-[radial-gradient(closest-side,rgba(230,57,63,0.9),transparent)]" />
                    </div>
                  </div>

                  {/* orbit ring with a slow travelling light */}
                  <svg aria-hidden className="hp-extra pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 96" fill="none">
                    <path id="orb" d="M6 58C-4 40 26 24 56 22C90 20 104 38 92 54C80 70 34 80 14 70" pathLength={100} stroke="rgba(230,57,63,0.3)" strokeWidth="0.35" />
                    <path d="M6 58C-4 40 26 24 56 22C90 20 104 38 92 54C80 70 34 80 14 70" pathLength={100} className="hp-orbit-light" stroke="#FF6666" strokeWidth="0.7" strokeLinecap="round" strokeDasharray="7 93" style={{ filter: "drop-shadow(0 0 2px #E6393F)" }} />
                  </svg>

                  {/* the search window: the focal point, and the surface the scroll zoom flies into */}
                  <div className="absolute left-[3%] top-[17%] w-[76%]">
                    <div className="rounded-[var(--r)] bg-[linear-gradient(160deg,#4a4a4d_0%,#18181a_30%,#0a0a0b_65%,#3a3a3d_100%)] p-[1.5px] shadow-[0_50px_90px_-30px_rgba(0,0,0,0.95),0_0_80px_-20px_rgba(230,57,63,0.35)]">
                      <div className="hp-screen relative aspect-[16/10.4] overflow-hidden rounded-[calc(var(--r)-1px)] bg-deep">
                        <div className="hp-content absolute inset-0 p-[3.2%]">
                          {/* window chrome */}
                          <div className="flex items-center gap-[calc(var(--w)*0.012)]">
                            <i className="size-[calc(var(--w)*0.01)] rounded-full bg-signal" />
                            <i className="size-[calc(var(--w)*0.01)] rounded-full bg-white/30" />
                            <i className="size-[calc(var(--w)*0.01)] rounded-full bg-white/30" />
                            <div className="ml-[calc(var(--w)*0.01)] flex h-[calc(var(--w)*0.04)] flex-1 items-center justify-between rounded-full border border-white/12 bg-white/[0.06] px-[calc(var(--w)*0.018)] text-[calc(var(--w)*0.0175)] text-white/80">
                              <span>your brand</span>
                              <Search aria-hidden className="size-[calc(var(--w)*0.02)] text-signal" strokeWidth={2.4} />
                            </div>
                          </div>
                          {/* categories */}
                          <div className="hp-row mt-[calc(var(--w)*0.018)] flex gap-[calc(var(--w)*0.022)] border-b border-white/10 pb-[calc(var(--w)*0.008)] text-[calc(var(--w)*0.0145)] text-white/45">
                            <span className="border-b-2 border-signal pb-[calc(var(--w)*0.006)] font-semibold text-white">All</span>
                            <span>Images</span>
                            <span>Maps</span>
                            <span>News</span>
                          </div>
                          {/* result + local preview */}
                          <div className="mt-[calc(var(--w)*0.022)] grid grid-cols-[1.5fr_1fr] gap-[calc(var(--w)*0.025)]">
                            <div className="hp-row rounded-[calc(var(--w)*0.012)] bg-[linear-gradient(160deg,#fafafa,#d9d9dc)] p-[calc(var(--w)*0.016)] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)]">
                              <p className="text-[calc(var(--w)*0.0125)] text-black/50">yourbrand.com</p>
                              <p className="mt-[calc(var(--w)*0.004)] text-[calc(var(--w)*0.0215)] font-semibold leading-tight text-void">Your Brand: Found First, Chosen Often</p>
                              <span className="mt-[calc(var(--w)*0.01)] block h-[calc(var(--w)*0.007)] w-[88%] rounded-full bg-black/25" />
                              <span className="mt-[calc(var(--w)*0.007)] block h-[calc(var(--w)*0.007)] w-[72%] rounded-full bg-black/15" />
                              <span className="mt-[calc(var(--w)*0.007)] block h-[calc(var(--w)*0.007)] w-[80%] rounded-full bg-black/15" />
                              <span className="mt-[calc(var(--w)*0.014)] inline-flex items-center gap-[calc(var(--w)*0.008)] rounded-full bg-signal px-[calc(var(--w)*0.015)] py-[calc(var(--w)*0.005)] text-[calc(var(--w)*0.0125)] font-bold uppercase tracking-[0.1em] text-white">
                                <TrendingUp aria-hidden className="size-[calc(var(--w)*0.016)]" strokeWidth={2.6} /> Position 1
                              </span>
                              <div className="mt-[calc(var(--w)*0.02)] border-t border-black/10 pt-[calc(var(--w)*0.012)]">
                                <span className="block h-[calc(var(--w)*0.0065)] w-[55%] rounded-full bg-black/20" />
                                <span className="mt-[calc(var(--w)*0.007)] block h-[calc(var(--w)*0.0065)] w-[85%] rounded-full bg-black/12" />
                              </div>
                            </div>
                            <div className="hp-row rounded-[calc(var(--w)*0.012)] border border-white/10 bg-white/[0.05] p-[calc(var(--w)*0.014)]">
                              <div className="aspect-[16/9] rounded-[calc(var(--w)*0.008)] bg-[radial-gradient(circle_at_70%_30%,rgba(230,57,63,0.5),transparent_55%),linear-gradient(135deg,#2a2a2d,#111)]">
                                <MapPin aria-hidden className="ml-[58%] mt-[14%] size-[calc(var(--w)*0.03)] text-white" fill="#E6393F" strokeWidth={1.6} />
                              </div>
                              <p className="mt-[calc(var(--w)*0.01)] text-[calc(var(--w)*0.014)] font-semibold text-white">Local results</p>
                              <p className="mt-[calc(var(--w)*0.003)] flex items-center gap-[calc(var(--w)*0.003)] text-signal">
                                {[0, 1, 2, 3, 4].map((i) => (
                                  <Star key={i} aria-hidden className="size-[calc(var(--w)*0.014)]" fill="currentColor" strokeWidth={0} />
                                ))}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div aria-hidden className="hp-content pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07),transparent_30%)]" />
                      </div>
                    </div>
                  </div>

                  {/* panel: organic traffic */}
                  <div className={`${panel} left-0 top-[2%] w-[31%] p-[calc(var(--w)*0.016)]`}>
                    <p className="flex items-center gap-[calc(var(--w)*0.008)] text-[calc(var(--w)*0.0165)] font-semibold text-white">
                      <TrendingUp aria-hidden className="size-[calc(var(--w)*0.022)] text-signal" strokeWidth={2.6} /> Organic Traffic
                    </p>
                    <svg viewBox="0 0 100 36" className="mt-[calc(var(--w)*0.008)] block w-full overflow-visible" fill="none">
                      <path d="M2 31C12 30 16 24 26 25S40 19 50 20S66 11 76 11S90 6 98 3" className="hp-line" pathLength={1} strokeDasharray={1} stroke="#E6393F" strokeWidth="2" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 3px rgba(230,57,63,0.8))" }} />
                    </svg>
                  </div>

                  {/* panel: top rankings */}
                  <div className={`${panel} right-0 top-[5%] w-[29%] p-[calc(var(--w)*0.016)]`}>
                    <p className="flex items-center gap-[calc(var(--w)*0.008)] text-[calc(var(--w)*0.0165)] font-semibold text-white">
                      <Trophy aria-hidden className="size-[calc(var(--w)*0.024)] text-signal" strokeWidth={2.2} /> Top Rankings
                    </p>
                    <p className="mt-[calc(var(--w)*0.008)] flex gap-[calc(var(--w)*0.005)] text-signal">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} aria-hidden className="hp-star size-[calc(var(--w)*0.02)]" fill="currentColor" strokeWidth={0} />
                      ))}
                    </p>
                  </div>

                  {/* panel: search visibility */}
                  <div className={`${panel} left-[-1%] top-[67%] w-[30%] p-[calc(var(--w)*0.016)]`}>
                    <p className="flex items-center gap-[calc(var(--w)*0.008)] text-[calc(var(--w)*0.0165)] font-semibold text-white">
                      <Search aria-hidden className="size-[calc(var(--w)*0.022)] text-signal" strokeWidth={2.6} /> Search Visibility
                    </p>
                    <svg viewBox="0 0 100 20" className="mt-[calc(var(--w)*0.006)] block w-full overflow-visible" fill="none">
                      <path d="M2 14C12 4 22 4 32 11S52 17 62 9S84 3 98 8" stroke="#FF6666" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
                    </svg>
                  </div>

                  {/* magnifying glass with a growth chart inside */}
                  <svg aria-hidden className="hp-glass hp-extra absolute right-[-2%] top-[47%] w-[45%] overflow-visible" viewBox="0 0 200 200" fill="none">
                    <defs>
                      <linearGradient id="hg-rim" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#FF6666" />
                        <stop offset="1" stopColor="#B3242A" />
                      </linearGradient>
                      <linearGradient id="hg-handle" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#4a4a4d" />
                        <stop offset="1" stopColor="#0c0c0d" />
                      </linearGradient>
                      <linearGradient id="hg-bar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#5a5a5e" />
                        <stop offset="1" stopColor="#1c1c1e" />
                      </linearGradient>
                      <linearGradient id="hg-bar-red" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#FF6666" />
                        <stop offset="1" stopColor="#B3242A" />
                      </linearGradient>
                      <radialGradient id="hg-lens" cx="0.35" cy="0.3" r="0.9">
                        <stop offset="0" stopColor="#242426" />
                        <stop offset="1" stopColor="#070708" />
                      </radialGradient>
                    </defs>
                    <line x1="128" y1="128" x2="186" y2="186" stroke="url(#hg-handle)" strokeWidth="19" strokeLinecap="round" />
                    <line x1="128" y1="128" x2="186" y2="186" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" strokeLinecap="round" transform="translate(-4 -4)" />
                    <circle cx="80" cy="80" r="68" fill="url(#hg-lens)" fillOpacity="0.94" />
                    <circle cx="80" cy="80" r="68" stroke="url(#hg-rim)" strokeWidth="6" style={{ filter: "drop-shadow(0 0 7px rgba(230,57,63,0.7))" }} />
                    <path d="M30 56A56 56 0 0 1 62 28" stroke="rgba(255,255,255,0.45)" strokeWidth="3" strokeLinecap="round" />
                    {[
                      { x: 34, h: 20, red: false },
                      { x: 54, h: 32, red: false },
                      { x: 74, h: 44, red: false },
                      { x: 94, h: 58, red: false },
                      { x: 114, h: 74, red: true },
                    ].map((b) => (
                      <rect key={b.x} className="hp-bar" x={b.x} y={122 - b.h} width="15" height={b.h} rx="2" fill={b.red ? "url(#hg-bar-red)" : "url(#hg-bar)"} />
                    ))}
                    <path className="hp-arrow" d="M34 92C62 84 86 66 118 38" pathLength={1} strokeDasharray={1} stroke="#E6393F" strokeWidth="5" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 5px rgba(230,57,63,0.9))" }} />
                    <path className="hp-head" d="M104 34L130 26L124 52Z" fill="#FF6666" style={{ filter: "drop-shadow(0 0 5px rgba(230,57,63,0.9))" }} />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
