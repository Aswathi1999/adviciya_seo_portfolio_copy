# STG-05: Final QA vs Live

| Field | Value |
|-------|-------|
| **Status** | ✅ Done |
| **Branch** | perf/stage-loading-optimization (from origin/stage @ 87fa75a) |
| **Created** | 2026-10-05 |

## Goal
Prove the optimized stage branch looks and works exactly like the live site, and is faster.

## Hard rules
- Base is **stage** (what runs on portfolio.adviciya.com). Keep every stage behaviour: preview blocklist, scroll-spy, scrollToSection, skeletons, cv-auto, scroll-layer, text-rendering.
- No visual, text, functional or animation changes.
- Data still comes from the API at runtime.
- Work from perf/loading-optimization (main-based) is a reference only — re-apply each change against stage code, never copy whole files.

## Checklist
- [x] Screenshot diff: stage baseline vs optimized (every route)
- [x] Screenshot spot-check vs live site
- [x] Functional checks (nav, filters, scroll-spy, hover previews, blocklist, routes, admin login)
- [x] Lighthouse before/after
- [x] No own-origin console errors

## Findings / Log
### Lighthouse (mobile preset, prod build, API warmed ~2.4 s)
| | Score | LCP | TBT | TTI | CLS | Bytes | Longest task |
|---|---|---|---|---|---|---|---|
| stage base 1 | 51 | 8.1 s | 1,070 ms | 11.0 s | 0.002 | 17.0 MB | 786 ms |
| stage base 2 | 46 | 9.1 s | 1,930 ms | 9.3 s | 0.002 | 4.8 MB | 1,282 ms |
| optimized 1 | 54 | 8.6 s | 850 ms | 9.2 s | 0.002 | **1.46 MB** | 573 ms |
| optimized 2 | 52 | 8.4 s | 970 ms | 9.1 s | 0.002 | **1.46 MB** | 640 ms |
| optimized 3 | 53 | 8.6 s | 910 ms | 9.2 s | 0.002 | **1.46 MB** | 593 ms |

LCP element = header logo inside the framer-motion slide-in header (animation-bound, intentionally untouched).

Real browser: single `/api/projects` request starting ~90 ms (preload reused, no warnings); hero strip + sections ~0.3 s after data; 0 direct S3 downloads; home 1.34 MB.

### Visual (full-page, 9 routes, pixelmatch vs stage baseline)
Identical heights and image counts. admin/login 0.00 %, odoo 0.00 %, digital-marketing 0.00 %, home 0.02 %, apps 0.02 %, case-studies 0.20 %, websites 0.28 %, seo-showcase 0.39 %, case-studies-showcase 0.47 % (sub-pixel resampling inside thumbnails, reviewed side by side).

### Functional — optimized local vs the live site
- Section text length identical to live in all 8 home sections; nav landing positions identical to live (featured 150, process 334 — existing stage behaviour, cta 150).
- PASS: hero strip, 3 nav anchors, 4 filter buttons, scroll-spy (Apps / SEO + AEO / Websites), hover iframe preview, no broken images, 7 sub-routes 200, admin login form; 0 own-origin console errors. Blocklisted host was not among the first cards; blocklist code untouched.
- Note: `innerText` reads 0 for off-screen `cv-auto` sections (content-visibility) — test artefact; `textContent` matches live.

### Remaining (backend, outside this repo)
- API cold start 5–7 s TTFB (warm ~0.9–2.5 s) decides when the strip/sections appear.
- API responses uncompressed (119 KB) with no Cache-Control.
- First request per image after a deploy pays a one-time optimizer encode; cached 30 days after.
