# STG-01: Stage Analysis & Baseline

| Field | Value |
|-------|-------|
| **Status** | ✅ Done |
| **Branch** | perf/stage-loading-optimization (from origin/stage @ 87fa75a) |
| **Created** | 2026-10-05 |

## Goal
Confirm local stage build matches the live site, then measure the stage baseline.

## Hard rules
- Base is **stage** (what runs on portfolio.adviciya.com). Keep every stage behaviour: preview blocklist, scroll-spy, scrollToSection, skeletons, cv-auto, scroll-layer, text-rendering.
- No visual, text, functional or animation changes.
- Data still comes from the API at runtime.
- Work from perf/loading-optimization (main-based) is a reference only — re-apply each change against stage code, never copy whole files.

## Checklist
- [x] Local stage build visually matches https://portfolio.adviciya.com
- [x] Lighthouse baseline (stage)
- [x] Network: API timing, image bytes
- [x] Before screenshots of every route

## Findings / Log
### Live = stage (verified)
- Live CSS bundles `42144998f3e54ea8.css` + `95f97751f8c43edc.css` are **byte-identical** to a local stage build.
- Server HTML of local stage vs live: identical (85,153 B) once two Windows-build artefacts are ignored: font `<link rel=preload>` tags and `<meta name="next-size-adjust">` (Next.js leaves `next-font-manifest.json` empty on Windows; live is built on Linux). Not a code difference.
- Live JS contains stage-only code (preview blocklist) and not pagepeed-optimization code.

### Stage baseline (Lighthouse 12 mobile, prod build, real API warmed ~2.4 s)
| Run | Score | FCP | LCP | TBT | TTI | CLS | Bytes | Longest task |
|---|---|---|---|---|---|---|---|---|
| 1 | 51 | 1.4 s | 8.1 s | 1,070 ms | 11.0 s | 0.002 | 17.0 MB | 786 ms |
| 2 | 46 | 1.4 s | 9.1 s | 1,930 ms | 9.3 s | 0.002 | 4.8 MB | 1,282 ms |

Baseline full-page screenshots captured for 9 routes (same heights as live layout).
