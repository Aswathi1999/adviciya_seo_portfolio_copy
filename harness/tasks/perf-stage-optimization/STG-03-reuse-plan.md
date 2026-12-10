# STG-03: Reuse Plan

| Field | Value |
|-------|-------|
| **Status** | ✅ Done |
| **Branch** | perf/stage-loading-optimization (from origin/stage @ 87fa75a) |
| **Created** | 2026-10-05 |

## Goal
Decide, change by change, what from perf/loading-optimization applies to stage and how.

## Hard rules
- Base is **stage** (what runs on portfolio.adviciya.com). Keep every stage behaviour: preview blocklist, scroll-spy, scrollToSection, skeletons, cv-auto, scroll-layer, text-rendering.
- No visual, text, functional or animation changes.
- Data still comes from the API at runtime.
- Work from perf/loading-optimization (main-based) is a reference only — re-apply each change against stage code, never copy whole files.

## Checklist
- [x] Diff each target file main vs stage
- [x] Mark each change: apply as-is / adapt / skip (already done or conflicts)

## Findings / Log
| Change from perf/loading-optimization | Stage file state | Decision |
|---|---|---|
| `src/lib/optimizeImage.js` | not present | apply as-is (new file) |
| optimizeImage on 14 `<img>` sites | same `src=` expressions, only line numbers moved (stage edited nearby iframe/blocklist lines) | re-apply by exact-match replacement, leave stage edits untouched |
| fetch preload in usePortfolioData / useApiProjects | files identical to main | apply as-is |
| preconnect + PostHog lazyOnload in layout.js | identical to main | apply as-is |
| startTransition for home data | usePortfolioData identical | apply as-is |
| .gitignore .claude/skills | — | apply |

Nothing from stage is reverted. No whole-file copies.
