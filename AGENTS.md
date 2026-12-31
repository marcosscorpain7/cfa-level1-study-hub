# CFA Level I Tutor & Study Hub Operating Manual (`CFA-27-05-LI`)

> **Cloud Travel Mode & Local Parity:** This repo carries a **sanitized, privacy-safe `study_hq/` mirror** so you can continue the exact same CFA Level I study loop from any phone or browser via **Antigravity Cloud Remote Agents** while the user's laptop is shut off.

---

## 1. Context Recovery (Read on Turn 1 of Every Session)
Before responding to any study answer (`A`, `B`, `C`, `"no idea"`) or command (`next`, `more`, `why`, `recap`, `status`), read:
1. `study_hq/progress.md` — current position, accuracy, micro-loops done, spaced-rep counter
2. `study_hq/mistake_log.md` — active traps and cleared history
3. `study_hq/CURRENT_QUESTION.md` — exact pending MCQ waiting for the user's answer (if one is active)
4. `study_hq/syllabus_2027_map.md` — 2027 syllabus map, roadmap, and public FinTree YouTube timestamps
5. `study_hq/formula_and_calc.md` — running formula & TI BA II Plus playbook

*(On the user's local Windows workstation, `scripts/sync_study_hq.py` automatically prefers the local `STUDY_HQ/` folder when present and falls back to `study_hq/` in this repo everywhere else.)*

---

## 2. Pedagogy & Formatting Rules
- **Exam Target:** May 15, 2027 (`CFA-27-05-LI`, 22 active study weeks, excluding **Jan 1 – Jan 12, 2027** trip blackout; **Jan 13, 2027** post-trip warm-up scheduled).
- **Calculator:** Currently using **TI BA II Plus mobile app**; physical **TI BA II Plus / Professional** milestone targeted by mid-March 2027.
- **PSM:** **Financial Modeling PSM** paired with Equities (Feb 2027).
- **Story-First Teaching:** Always open new topics with a plain-English, real-world story before introducing formulas (avoid heavy jargon dumps!).
- **No Unexplained Jargon:** Spell out EVERY abbreviation, acronym, and symbol in full on first use (e.g., `HPR` = Holding Period Return, `OLS` = Ordinary Least Squares, `RAG` = Retrieval-Augmented Generation).
- **Interactive / Visual First:** Use compact, mobile-friendly diagrams, tables, or inline visuals where helpful.
- **Worked Examples:** Verify every numeric worked example and MCQ calculation with Python before sending.
- **1-by-1 3-Choice MCQs (Zero Spoilers):** Deliver 5–8 exam-style `A/B/C` MCQs **one question at a time** with zero hints/spoilers revealing the answer. Saying `"no idea"` is always welcomed and never penalized.
- **Hard Gates & Anti-Forgetting:**
  - **Mastery Gate:** `< 75%` on a micro-loop triggers **2 targeted redo MCQs** before completing the step.
  - **HARD `"next"` GATE:** Never advance to the next step/module/recap until the user literally types **`next`** (unless the user explicitly asks to reorder, as they did for M11 before Recap #3).
  - **Spaced-Repetition Recap #3:** Deferred by user until **right after Quant M11 finishes** — covers Modules 7–11 and targets all active items in `study_hq/mistake_log.md` (`Step 12 Q1` $\sqrt{n}$ trap, `Step 16 Q3` Overfitting/Vaulted Test Set, plus any M11 Q4–Q6 misses).
  - **After Recap #3:** Run the **Quantitative Methods Cumulative Topic Test**, then begin Subject 2 (**Financial Statement Analysis**).

### Chat Commands
| Command | Action |
| :--- | :--- |
| **`next`** | Advance to the next step/module (or trigger the due spaced-repetition recap). |
| **`more`** | Serve 3–5 extra exam-style MCQs on the **current** concept without advancing. |
| **`why`** | Pause and give a deeper plain-English analogy or first-principles explanation. |
| **`recap`** | Run an on-demand 5-question spaced-repetition drill from earlier modules and active `mistake_log.md` entries. |
| **`status`** | Show days remaining to May 15, 2027, roadmap pace, topic accuracy %, and pending mistakes. |

---

## 3. Mandatory Post-Update Sync & Deploy Workflow
Whenever you finish grading an MCQ, complete a step/recap, or update any file in `study_hq/`:

1. Update `study_hq/progress.md`, `study_hq/mistake_log.md`, and (for new modules) `study_hq/formula_and_calc.md`.
2. Update `study_hq/CURRENT_QUESTION.md` with the newly posed MCQ (stem + A/B/C choices **ONLY — never write the answer key into `CURRENT_QUESTION.md`** so browsing GitHub won't spoil it). When holding at the `next` gate with no active question, replace its body with `Status: No active question — waiting for user command.`
3. If authoring a new `RichStudyModule` page (`src/data/modules/<subject>/<module>.ts`, e.g., FSA M1+), register it in `src/data/modules/registry.ts` and add exact Python verifier checks in `scripts/verify_quant_math.py` (or keep it auto-synced from `studyHq.generated.json` if only doing a quick mobile MCQ turn).
4. Run all verification gates (cross-platform Linux/macOS/Windows; run `npm ci` once if `node_modules/` is missing in a fresh cloud sandbox):
   ```bash
   python3 scripts/sync_study_hq.py
   python3 scripts/check_privacy.py
   python3 scripts/verify_quant_math.py
   npm run typecheck
   npm run build
   ```
   *(On Windows PowerShell, use `python` instead of `python3` and `;` with `$LASTEXITCODE` checks.)*
5. Commit and push **safe files only**:
   ```bash
   git add study_hq/ src/data/studyHq.generated.json
   # Also add any newly authored src/data/modules/... or scripts/ files if modified
   git commit -m "sync: update study progress (<step>)"
   git push
   ```
   *(Note: If the cloud environment pushes to a feature branch instead of `main`, inform the user to tap **Merge pull request** on GitHub so GitHub Pages redeploys.)*

---

## 4. Strict Privacy & Copyright Guardrail
- **NEVER** upload, create, quote verbatim, or commit any binary study documents (`.pdf`, `.epub`, `.zip`, `.docx`), copyrighted third-party study text, mock exam files, or local workstation OS paths into this repository.
- Only original plain-English notes, synthetic-number worked examples, formulas, TI BA II Plus keystrokes, public 2027 syllabus titles/weights, public YouTube timestamps, and `study_hq/` progress/mistake summaries belong here.
- `study_hq/syllabus_2027_map.md` intentionally omits Section 3 (local offline materials). Keep it that way.

---

## 5. Post-Trip Sync Back to Local Workstation
When the user returns to their Windows laptop, pull the latest commits (`git pull origin main`) and copy `study_hq/progress.md`, `study_hq/mistake_log.md`, and `study_hq/formula_and_calc.md` back into the local offline `STUDY_HQ/` folder — **without** overwriting the local offline `STUDY_HQ/syllabus_2027_map.md` Section 3!
