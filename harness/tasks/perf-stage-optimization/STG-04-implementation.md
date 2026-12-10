# STG-04: Implementation on Stage

| Field | Value |
|-------|-------|
| **Status** | ✅ Done |
| **Branch** | perf/stage-loading-optimization (from origin/stage @ 87fa75a) |
| **Created** | 2026-10-05 |

## Goal
Apply the approved changes onto stage code, one phase at a time, building after each.

## Hard rules
- Base is **stage** (what runs on portfolio.adviciya.com). Keep every stage behaviour: preview blocklist, scroll-spy, scrollToSection, skeletons, cv-auto, scroll-layer, text-rendering.
- No visual, text, functional or animation changes.
- Data still comes from the API at runtime.
- Work from perf/loading-optimization (main-based) is a reference only — re-apply each change against stage code, never copy whole files.

## Checklist
- [x] Images via optimizer
- [x] API preload + preconnect
- [x] PostHog lazyOnload
- [x] startTransition for home data
- [x] .gitignore .claude/skills
- [x] Build passes

## Findings / Log
All edits applied by exact-match replacement on stage files (script aborts if any match count differs) — 16 files edited + 1 new file, line endings preserved (CRLF).

| Phase | Change | Files |
|---|---|---|
| Images | `src/lib/optimizeImage.js` (same content as perf/loading-optimization) on 14 `<img>` sites: resized AVIF/WebP via Next image optimizer, `decoding="async"`; S3 + Unsplash only, ScreenshotOne/local/`#` untouched | SitePreviewScroll, WebsiteShowcase, AppsShowcase, CaseStudiesShowcase, FeaturedCaseStudiesNew, OdooShowcase, SEOShowcase, app/{websites,apps,case-studies,case-studies-showcase,odoo,seo-showcase}/page.js |
| Data | `preload(…, {as:"fetch"})` in usePortfolioData / useApiProjects | hooks |
| Connection | API `preconnect` | app/layout.js |
| Third-party | PostHog `lazyOnload` | app/layout.js |
| Render | `startTransition` for home data | hooks/usePortfolioData.js |
| Repo | `.claude/skills/` in .gitignore | .gitignore |

### No-mix-up checks
- Added/removed lines vs stage are **identical (76/76)** to the change set of perf/loading-optimization vs main.
- None of the stage-only changes were touched: previewBlocklist, globals.css (cv-auto, scroll-layer, text-rendering), PortfolioPage (scroll-spy), HeaderNew (scrollToSection), HeroNew, FilterBar, ProcessSnapshot, AutomationShowcase.
- **CSS bundles unchanged: `42144998f3e54ea8.css` + `95f97751f8c43edc.css` — same hashes as live**, so no style or font change is possible.
- Build passes; First Load JS +1–6 kB per route.
