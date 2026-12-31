---
name: cfa-study-hub-sync
description: Sync live CFA Level I STUDY_HQ / study_hq markdown progress, mistakes, syllabus updates, and formulas into the CFA Study Hub web app, run privacy/math/build verification, and push safe updates to GitHub Pages.
---

# CFA Study Hub Sync (`cfa-study-hub-sync`)

Use this skill whenever any progress, mistake log, formula playbook, or syllabus file (`progress.md`, `mistake_log.md`, `formula_and_calc.md`, `syllabus_2027_map.md`) is updated after a study session or micro-loop — on either a local workstation (`STUDY_HQ/`) or a cloud sandbox (`study_hq/` inside this repo).

## Non-Negotiable Privacy & Copyright Guardrail
- **NEVER** copy, stage, commit, or embed any binary study documents (`.pdf`, `.epub`, `.zip`, `.docx`), copyrighted third-party study packs, mock exam files, or local OS paths into this repository.
- `scripts/sync_study_hq.py` intentionally skips Section 3 (`Local Study Material Cross-Reference`) of `syllabus_2027_map.md`. Do not bypass that filter.

## Sync, Verify & Deploy Workflow

Run all commands from the root of the `cfa-level1-study-hub` repository. *(If running inside a fresh cloud sandbox without `node_modules/`, run `npm ci` once first.)*

1. **Sync markdown progress into generated JSON:**
   - **Linux / macOS / Cloud Sandbox:**
     ```bash
     python3 scripts/sync_study_hq.py
     ```
   - **Windows PowerShell:**
     ```powershell
     python scripts/sync_study_hq.py
     ```
   Confirm the output reflects the updated `Current Position`, module statuses (`in_progress` / `completed` / `upcoming`), `ACTIVE` vs `CLEARED` mistake counts, and `formulaPlaybook` entries. *(When the local offline `STUDY_HQ/` folder is unavailable, `sync_study_hq.py` automatically falls back to `./study_hq/`.)*

2. **Optional — Author/Update Rich Module Guide:**
   - Newly updated modules automatically render an **Auto-Synced Module View** from `src/data/studyHq.generated.json` immediately after Step 1.
   - For a full first-principles interactive guide (`RichStudyModule`), author `src/data/modules/<subject>/<module>.ts` matching `src/types/study.ts` with synthetic-number worked examples and register it in `src/data/modules/registry.ts`.

3. **Run All Verification Gates (Privacy, Math, TypeScript, Build):**
   ```bash
   python3 scripts/check_privacy.py
   python3 scripts/verify_quant_math.py
   npm run typecheck
   npm run build
   ```
   *(On Windows PowerShell, use `python` and `;` with `$LASTEXITCODE` checks.)* Stop and fix any failure before touching git.

4. **Commit & Push Safe Files Only to Trigger GitHub Pages:**
   ```bash
   git status
   git add src/data/studyHq.generated.json study_hq/
   # Add any newly authored src/data/modules/... or scripts/ files if modified
   git commit -m "sync: update study progress (<step>)"
   git push
   ```
