# ADR-0019: English-first Web UI and frozen Russian archive

- **Status:** Accepted
- **Date:** 2026-12-24
- **Affects:** `app/`, `components/`, `lib/`, `public/`, `docs/archive/ru/`, `eslint.config.mjs`, `tsconfig.json`, `docs/decisions/README.md`

## Context
After migrating `base_context.md`, `lib/guestPrompt.ts`, and `llms.txt` to canonical **EN + ES** (ADR-0018), the web UI chrome (`app/`, `components/`, `lib/`) and test pages (`public/share-test.html`, `public/funnel-test.html`) remained in Russian, creating a mixed-language guest experience.

## Decision
1. **Archive Russian snapshots in `docs/archive/ru/`** inside `main` as a frozen Source of Truth snapshot (`eslint.config.mjs` and `tsconfig.json` exclude `docs/archive/**`).
2. **Translate Web UI, helper labels, and test pages to English** (`html lang="en"`, `ALLERGEN_LABELS`, `DOGS_LABELS`, `DAY_LABELS`, `formatUpdatedDate`, `formatEur(null)` → `"check card"`, `LiveVenueStatus`, `MenuExplorer`, `buildFullHandoffContext`, `share-test.html`, `funnel-test.html`).
3. **Keep historical ADRs (`0001..0018`), `AGENTS.md`, `context.md`, and `prompts/` in Russian** at their original paths.
4. Keep multilingual starter prompt support (`en`, `es`, `ru`, `de`, `fr`) in `lib/handoff.ts` (`buildShortDeepLinkPrompt`), defaulting to `en`.

## Consequences
- Consistent English-first guest experience matching the EN + ES menu data and `llms.txt`.
- Original Russian UI files remain browsable and preserved in `docs/archive/ru/`.
