# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + React + TypeScript + Tailwind CSS + Framer Motion + GSAP/ScrollTrigger + Lucide React. Chosen explicitly by the user (overrides the Vite default in harness/).

## Users

Prospective clients of Adviciya (a digital/SEO agency, Kerala-based context) evaluating whether the agency can win them search visibility. They skim a portfolio looking for proof.

## Product Purpose

A premium SEO portfolio for ADVICIYA that showcases completed SEO projects. Signature mechanism: opening a project types its real target keyword into a Google-style search bar, then reveals the actual Google result screenshot supplied by the agency as evidence.

## Positioning

Proof-first: real screenshots of real search results, shown through an interactive search-typing experience, not a generic agency template.

## Capabilities and Constraints

- Central project data file (`src/data/projects.ts`); cards never hardcoded.
- Screenshots are user-supplied and must never be altered, faked, or scraped. Placeholders are clearly labelled until supplied.
- Never imply a screenshot is a live/current ranking.
- No invented statistics; counters only for supplied, verified figures.
- Must support prefers-reduced-motion, be responsive with no horizontal overflow.
- [Inferred] Contact details are placeholders (adviciya.com, placeholder email) in one config file.

## Brand Commitments

- Official Adviciya logo, never recreated or modified. File not yet supplied: user will place it in public/brand/; text wordmark stands in meanwhile.
- Colors: Red #E6393F, Black #050505, Deep Black #101010, White #FFFFFF, Soft White #F5F5F5, Gray #A0A0A0. Red is used sparingly as accent.
- Personality: premium, confident, innovative, results-oriented.

## Evidence on Hand

None yet: no screenshots, metrics, logo or real project list supplied.
