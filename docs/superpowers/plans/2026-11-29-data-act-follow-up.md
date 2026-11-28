# Data Act 2026-11-29 Follow-up Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Continue the EU-27 Data Act tracker with a current source review, preserve the remote updates feed, and publish a reproducible maintenance snapshot without upgrading draft evidence into enacted law.

**Architecture:** Keep the registry as the source of truth, add only primary-source records and field-level evidence changes, and derive the external updates feed and maintenance report from the registry/changelog. Keep complaint routes, statutory penalty caps, actual cases, and source availability as separate layers.

**Tech Stack:** React + TypeScript + Vite, Node test runner with `tsx`, GitHub Actions, JSON exports.

**Spec:** `docs/superpowers/specs/2026-11-19-data-act-enforcement-tracker-design.md`

## Global Constraints

- Preserve the EU-27 registry shape and the exact three hardware issue lenses for every country.
- Treat enacted law, legislative/draft material, research leads, source availability, and actual enforcement cases as distinct evidence states.
- Never create a public enforcement case or a zero penalty from an unlocated official record.
- Keep the updates feed derived from `CHANGE_LOG` when the actual case register is empty.
- Use only official primary sources for legal-status upgrades.

## Review Focus

- Remote-only files must be synchronized before local edits so the update workflow is not lost.
- A newly reachable official page must not by itself upgrade a pending legal field; add it as source-health/current-status evidence unless the legal text proves enactment.
- The maintenance report’s `asOf`, source-health timestamp, and registry evidence dates must remain distinguishable.
- The generated updates feed must remain deterministic and bounded to eight items.
- Actual enforcement must remain empty unless an official decision identifies a Data Act matter.

### Task 1: Restore remote updates feed

**Files:**
- Create: `scripts/export-updates.ts`
- Create: `.github/workflows/export-updates.yml`
- Create: `public/data/updates.json`

- [x] Sync the remote feed files into the working copy and run the export script.
- [x] Verify that the feed contains at most eight change-log items and preserves the empty-case behavior.

### Task 2: Refresh primary-source evidence

**Files:**
- Modify: `src/data/registry.ts`
- Modify: `src/data/changelog.ts`
- Test: `tests/data.test.ts`

- [x] Add current official source records for the 2026-11-29 review where they materially clarify Data Act operation or national status.
- [x] Keep pending fields pending when the source is guidance, a bill, or a legislative-status page.
- [x] Add assertions for the updated source traceability and unchanged actual-case count.

### Task 3: Rebuild maintenance artifacts

**Files:**
- Modify: `maintenance-report.json`
- Modify: `source-health.json`
- Modify: `docs/MAINTENANCE.md`

- [x] Run the official-source health check and rebuild the maintenance report with `--as-of 2026-11-29`.
- [x] Record the source-health limitations separately from legal evidence status.

### Task 4: Verify and publish

**Files:**
- All changed files from Tasks 1–3.

- [x] Run tests, TypeScript/Lint, build, registry validation, and diff checks.
- [x] Inspect the Native preview for the maintenance/update surfaces and check browser console logs.
- [ ] Commit on top of the remote `main` head and push to GitHub.

## Self-review

- The plan covers the requested unfinished areas without changing the registry’s legal-status policy.
- Each task has an independently checkable output and preserves the feed/report derivation path.
- The main unresolved legal work remains visible as pending/not_located rather than being filled by inference.
