# STG-06: Animation & Scroll Smoothness

| Field | Value |
|-------|-------|
| **Status** | ✅ Done |
| **Branch** | perf/stage-loading-optimization |
| **Created** | 2026-10-05 |

## Goal
Remove the jerky / laggy feel of animations and scrolling. No visual, text, functional or animation changes — same animations, same timing, just cheaper to run.

## How it was measured
Production build, headless Chrome on the real GPU (Intel Iris Xe, D3D11), 1440×900.
- Per section: 3 s idle → rAF frame stats + CDP main-thread metrics + Chrome trace (paint / layout / style / layerize / raster / JS).
- Wheel-scroll test: 80 wheel ticks over ~9 s from top to bottom → FPS, janky frames (>25 ms), trace attribution.
- Isolation experiments injected at runtime (no code change): block PostHog, pause off-screen CSS animations, disable `cv-auto`.

## Baseline (stage + loading optimizations)
| Test | Result |
|---|---|
| Wheel scroll | **27–46 fps, 20–48 % janky frames, worst frame 100–300 ms** |
| Idle at hero | main thread busy ~3,000 ms per 3 s (saturated) |
| Idle anywhere | "Layerize" every frame: 300–530 ms per 3 s |

## Root causes (from traces)
1. **Hidden case-study text.** Every `CaseStudiesShowcase` card renders its *entire* case study in an `opacity-0` hover overlay; the marquee duplicates the list → **54,400 characters** laid out and text-shaped while invisible. When the (`cv-auto`) section scrolls into view, Chrome lays out and shapes all of it in one go → **160–300 ms main-thread freeze** mid-scroll. Same pattern on `/case-studies-showcase`.
2. **Whole-page re-render on scroll-spy.** `PortfolioPage` holds `activeFilter`; each section change during scroll re-renders every section (none memoized) → 7 × **36–58 ms** React work while scrolling.
3. **~60 ambient CSS loops always running**, almost all off-screen (blurred float blobs, sparkles, fly-up brackets, drift icons, marquee, icon micro-animations). They keep the frame pipeline busy: style + prepaint + **layerize of the whole page every frame**. Experiment (pause off-screen only): idle layerize 310 → 0 ms, idle main-thread time roughly halved.
4. **PostHog session recorder** (not changed in code): ~50 % of idle main-thread time — DOM-mutation capture of the JS-driven animations plus a canvas-capture worker (364 ms / 3 s at the hero while particles run). Recommendation: disable *canvas capture* in PostHog → Session replay settings (no code change; analytics data otherwise unchanged).
5. Font-swap full relayout seen in local tests is a Windows-build artefact (fonts not preloaded locally); production (Linux build) preloads fonts → not fixed here.

## Fixes
| # | Fix | Why it is visually identical |
|---|---|---|
| 1 | Hover-preview **contents mount on first hover** (overlay box + auto-scroll wrapper always present), then stay mounted | Overlay is `opacity-0` until hover; contents mount in the same render the fade starts; stay mounted so fading out is unchanged |
| 2 | Memoize header/hero and section elements in `PortfolioPage` (deps: `portfolioData`) | Same elements, same props; only `FilterBar` re-renders when the active filter changes |
| 3 | Pause CSS animations inside sections that are off-screen (IntersectionObserver, 200 px margin) and resume on return | Only affects what you cannot see; loops are seamless so resuming looks identical. Framer-motion / JS timers untouched |

## Checklist
- [x] Fix 1 (home + /case-studies-showcase)
- [x] Fix 2
- [x] Fix 3
- [x] CSS bundle diff reviewed (only the new pause rule)
- [x] Re-profile: idle + wheel scroll (same method)
- [x] Screenshot diff vs before, functional QA (hover overlay fade + auto-scroll, marquee hover pause, scroll-spy, filters, nav)

## Findings / Log
### Files
- `src/components/portfolio/CaseStudiesShowcase.jsx`, `src/app/case-studies-showcase/page.js` — fix 1
- `src/views/PortfolioPage.jsx` — fix 2 (`useMemo` for header/hero + sections) and fix 3 hook call
- `src/hooks/usePauseOffscreenAnimations.js` (new) + one rule in `src/app/globals.css` — fix 3
- CSS vs live: **exactly one added rule** `[data-offscreen],[data-offscreen] *{animation-play-state:paused!important}`; the other bundle is byte-identical.

### Results — targeted traces, before (e8fe80f) vs after, 3 alternating runs, PostHog blocked
| Metric | Before | After |
|---|---|---|
| (a) Case-studies reveal — longest freeze | 87–121 ms | **63–69 ms** |
| (a) reveal — layout | 96–132 ms | 51–54 ms |
| (a) reveal — text shaping | 38–55 ms | 18–19 ms |
| (b) 6 scroll-spy changes — longest task | 49–65 ms | **23–30 ms** |
| (b) 6 scroll-spy changes — main-thread busy | 1,210–1,328 ms | 905–1,112 ms |
| (c) Idle 3 s — main-thread busy | 482–650 ms | **83–119 ms (≈ −82 %)** |
| (c) Idle 3 s — layerize | 207–338 ms | **0 ms** |
Wheel-scroll FPS runs were discarded as evidence: the laptop throttled during the session (both builds fell to ~10 fps in later runs), so only the alternating targeted traces are used.

### QA
- Hover preview: 12/12 PASS — empty + invisible before hover; on hover fades (0 → 0.92 → 1) with full text and `case-study-scroll` running; marquee pauses on hover; text stays while fading out; off-screen sections paused, hero/visible running; scroll-spy + filter click OK; 0 page errors.
- Full functional suite: all PASS except the known `innerText`/`cv-auto` test artefact (same on stage baseline); 0 own-origin console errors.
- Screenshots vs stage baseline (9 routes): identical heights/image counts; 0.00–0.47 % except /websites 3.43 % = sticky "Back to Home" bar captured at a different offset (cards identical, reviewed side by side).
- DOM text vs **live**: identical in every home section; case studies 54,400 → 1,066 chars (hidden previews now mount on hover). Nav landing positions identical to live.
- Note: hidden preview text is no longer in the DOM until hover (not findable with Ctrl+F / not read as part of the card link by screen readers). The full case study remains on its own page.

### Follow-up: 8 hydration errors (fixed)
- **Symptom (next dev):** 8 × "A tree hydrated but some attributes of the server rendered HTML didn’t match" — one per lazy section (featured, apps, seo, odoo, case studies, automation, process, CTA), showing `data-offscreen=""` as the extra attribute.
- **Cause:** `usePauseOffscreenAnimations` added `data-offscreen` to `<section>`s inside `next/dynamic` chunks before React had hydrated them (their chunks load later than the hook runs). Reproduced deterministically by delaying those chunks 3 s: 8 errors, writes logged with `hydrated=false`.
- **Fix:** observe PortfolioPage’s own `.cv-auto` wrapper divs (hydrated with the page) instead of the sections inside them; hero + websites sections are statically imported and already hydrated. Same pausing behaviour (the CSS rule also covers descendants).
- **Also:** fetch `preload()` hints are only emitted when `NEXT_PUBLIC_BACKEND_URL` is set, so a missing env var no longer adds a `<link>` to `/undefined/api/projects` (same guard the preconnect already had).
- **Verified:** dev sweep of all 9 routes with lazy chunks delayed → **0 hydration errors**, 0 own-origin errors (only remaining message is the third-party `torabullion.com` iframe refusing to be framed — existing hover-preview behaviour). Prod: hover/scroll-spy QA 12/12 PASS; idle busy 70 ms/3 s, layerize 0, case-study reveal 46 ms, spy longest 22 ms.
- Not changed (needs a decision): add `www.torabullion.com` to `src/lib/previewBlocklist.js` so its card shows the screenshot instead of a blocked iframe on hover; set `NEXT_PUBLIC_BACKEND_URL` in `.env` for local dev (currently only `REACT_APP_BACKEND_URL`).
