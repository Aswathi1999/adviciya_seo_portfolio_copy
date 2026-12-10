# STG-02: Skills

| Field | Value |
|-------|-------|
| **Status** | ✅ Done |
| **Branch** | perf/stage-loading-optimization (from origin/stage @ 87fa75a) |
| **Created** | 2026-10-05 |

## Goal
Reuse the installed skills (react-best-practices, web-performance, core-web-vitals) and check which rules stage already applies.

## Hard rules
- Base is **stage** (what runs on portfolio.adviciya.com). Keep every stage behaviour: preview blocklist, scroll-spy, scrollToSection, skeletons, cv-auto, scroll-layer, text-rendering.
- No visual, text, functional or animation changes.
- Data still comes from the API at runtime.
- Work from perf/loading-optimization (main-based) is a reference only — re-apply each change against stage code, never copy whole files.

## Checklist
- [x] Skills present in .claude/skills (git-ignored)
- [x] Map stage's existing optimizations against the rules

## Findings / Log
Reused from `.claude/skills/` (git-ignored, not committed): react-best-practices (Vercel), web-performance + core-web-vitals (Addy Osmani).

Stage already applies: `rendering-content-visibility` (`.cv-auto` sections), compositor layer for fixed header (`.scroll-layer`), lighter skeletons, passive scroll-spy.
Still missing on stage: responsive/modern images, `rendering-resource-hints` (fetch preload/preconnect), `bundle-defer-third-party` (PostHog), `rerender-transitions`.
