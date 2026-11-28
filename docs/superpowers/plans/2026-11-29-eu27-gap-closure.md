# Data Act EU-27 gap-closure plan — 2026-11-29

> For agentic workers: execute this plan inline with `superpowers:executing-plans`; use TDD before each production change.

## Goal

Keep the EU-27 Data Act enforcement tracker current for connected-hardware disputes while preserving the separation between official intake routes, domestic statutory penalty ceilings, and traceable public enforcement cases. Refresh the remaining partial-country evidence without upgrading draft or legislative material into enacted law, and make the current-source and updates-feed dates truthful in the Native UI.

## Global constraints

- Use official primary sources for legal-status and authority claims.
- A bill, consultation, inquiry, explainer, or research lead remains `pending`, `draft`, `legislative`, or `not_located` as appropriate; it does not become enacted because it is recent.
- Do not create an enforcement case or a zero penalty from an absence of public evidence.
- Preserve all 27 countries and the three issue lenses: device data access, third-party sharing, and second-hand transfer/device succession.
- Keep the legal snapshot date (`DATA_AS_OF`) distinct from a later operational-source verification date.

## Task 1 — Refresh official status evidence for partial countries

**Files:** `src/data/registry.ts`, `src/data/changelog.ts`, `tests/data.test.ts`

- Add current official source records for the 2026-11-29 review where they materially clarify status: the Commission’s current Data Act explainer, Austria’s parliamentary status statement, Sweden’s current PTS operation page, and current legislative-status records for Belgium, Czechia, Poland, and Slovakia.
- Add explicit notes where a tempting source is about the Data Governance Act rather than the Data Act (especially Czechia/Croatia), so the tracker does not overstate implementation.
- Update `lastVerifiedAt` only for sources actually reviewed in this pass.
- Add a review changelog entry with official URLs and assert that authority/complaint/penalty status and the zero actual-case register remain unchanged.

**Expected:** the registry remains 27-country valid; no new enacted country or actual case is inferred; the new source records are traceable and the new changelog entry is exported.

## Task 2 — Make current-source freshness and update-feed dates truthful

**Files:** `src/lib/freshness.ts`, `src/components/SourceList.tsx`, `src/lib/export.ts`, `scripts/export-updates.ts`, `tests/data.test.ts`, `public/data/updates.json`

- Keep the default freshness function deterministic for the legal snapshot, but have the Native source list and country exports evaluate freshness against the current ISO date so a source verified after `DATA_AS_OF` is not displayed as a “future” date.
- Make the generated feed’s `updated_at` equal the newest emitted item date (or the legal snapshot date when no item exists), rather than always using the older legal snapshot.
- Add failing tests first for both behaviors, then implement the smallest change and regenerate the feed.

**Expected:** current 2026-11-29 operational sources display as current in Native/export output; `public/data/updates.json.updated_at` matches its newest item date; existing future-date and snapshot tests remain valid.

## Task 3 — Rebuild, inspect, and publish

**Files:** `source-health.json`, `maintenance-report.json`, `docs/MAINTENANCE.md`, plan ledger, all files from Tasks 1–2

- Run registry validation, tests, TypeScript/lint, build, source health, and the maintenance report as of 2026-11-29.
- Record source-health failures separately from legal evidence status.
- Run Native QA on country register, Maintenance, Change log, Germany/Sweden source lists, and update-feed surfaces; inspect browser console logs.
- Review the complete diff, commit on top of the current remote `main`, and push to GitHub.

## Review focus

- Source dates later than `DATA_AS_OF` must be current operational evidence, never silently legal-status upgrades.
- The feed timestamp must not claim an older snapshot when the feed contains a newer change item.
- Czech DGA/DSA material must not be presented as Data Act implementation.
- Actual enforcement remains an empty, explicitly qualified register.
