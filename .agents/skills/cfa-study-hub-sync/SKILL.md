---
name: cfa-study-hub-sync
description: Sync live CFA Level I STUDY_HQ markdown progress, mistakes, syllabus updates, and formulas into the CFA Study Hub web app, run privacy/math/build verification, and push safe updates to GitHub Pages.
---

# CFA Study Hub Sync (`cfa-study-hub-sync`)

Use this skill whenever any file in `d:\CFA STUDY MATERIAL-20261031T102634Z-1-001\STUDY_HQ\` (`progress.md`, `mistake_log.md`, `formula_and_calc.md`, `syllabus_2027_map.md`) is updated after a study session or micro-loop.

## Non-Negotiable Privacy & Copyright Guardrail
- **NEVER** copy, stage, commit, or embed any files or verbatim Q-bank passages from `d:\CFA STUDY MATERIAL-20261031T102634Z-1-001\CFA STUDY MATERIAL\` (including `.pdf`, `.epub`, `.zip`, `.docx`, Kaplan, Practice Pack, FinTree PDFs, or Mock PDFs) into `C:\Users\gaura\teamwork_projects\cfa_level1_study_hub`.
- `scripts/sync_study_hq.py` intentionally skips Section 3 (`Local Study Material Cross-Reference`) of `syllabus_2027_map.md`. Do not bypass that filter.

## Sync, Verify & Deploy Workflow

Run all commands from the web app repository:
```powershell
Set-Location "C:\Users\gaura\teamwork_projects\cfa_level1_study_hub"
```

1. **Sync `STUDY_HQ/` into generated JSON:**
   ```powershell
   python scripts/sync_study_hq.py
   ```
   Confirm the output summary reflects the updated `Current Position`, module statuses (`in_progress` / `completed` / `upcoming`), `ACTIVE` vs `CLEARED` mistake counts, and `formulaPlaybook` entries.

2. **Optional — Author/Update Rich Module Guide:**
   - Newly completed modules (e.g., Quant M9–M11 or Subjects 2–10) automatically render an **Auto-Synced Module View** from `src/data/studyHq.generated.json` immediately after Step 1.
   - If you also want a full first-principles interactive guide (`RichStudyModule`) for a newly completed module, author `src/data/modules/<subject>/<module>.ts` matching `src/types/study.ts` (`RichStudyModule`) with synthetic-number worked examples and register it in `src/data/modules/registry.ts`.

3. **Run All Verification Gates (Privacy, Math, TypeScript, Build):**
   ```powershell
   python scripts/check_privacy.py
   python scripts/verify_quant_math.py
   npm run typecheck
   npm run build
   ```
   Stop and fix any failure before touching git.

4. **Commit & Push Safe Files Only to Trigger GitHub Pages:**
   ```powershell
   git status
   git add src/data/studyHq.generated.json
   # Add any newly authored src/data/modules/... files if created in Step 2 (NEVER anything from CFA STUDY MATERIAL/)
   git commit -m "sync: update study progress (<step>)"
   git push origin main
   ```
