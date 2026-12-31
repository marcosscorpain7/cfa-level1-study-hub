# CFA Level I — Mistake & Trap Log

Every question missed (or guessed correctly without full confidence) is logged here and recycled into your **every-5th-`next` spaced-repetition recap** and **`recap`** drills.

**Mistake Categories:**
- `Concept` — Didn't understand the underlying finance/math intuition
- `Formula` — Forgot or inverted a formula / sign convention
- `Calc` — TI BA II Plus mode, register not cleared, or keystroke slip
- `Wording Trap` — Misread *least likely*, *most likely*, *annual vs. periodic*, or CFA phrasing

---

## Active Mistakes Ledger

| Date | Topic & Module | Source | Mistake Type | Root Cause & Intuitive Fix | Redo Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-11-28 | Quant M1A (Sec 1.02) | Step 1 Q1 | Concept (Low-Confidence Guess) | Guessed B (-1.26%) without certainty; lock in: include cash dividends in Year 1 HPR (30%), compound multiplicatively with Year 2 (-25%), take square root minus 1 | Cleared (Recap #1) |
| 2026-11-28 | Quant M1A (Sec 1.02) | Step 1 Q4 | Formula / Wording Trap | Picked A (9.88%, continuous ln(1+EAR)) instead of B (10.00%, quarterly m=4). Use ICONV (EFF=10.3813, C/Y=4 -> CPT NOM) or 4*((1.103813)^(1/4)-1) | Cleared (Redo 1) |
| 2026-11-28 | Quant M1A (Sec 1.02) | Step 1 Q6 | Formula / Wording Trap | Picked A (12.00%, total continuous return) instead of C (12.75%, discrete HPR = e^0.12 - 1). Always convert summed log returns back via e^r - 1 when discrete HPR is asked | Cleared (Redo 2) |
| 2026-12-03 | Quant M2 (Sec 2.02) | Step 3 Q1 | Wording Trap | Picked B (6.14%, using ^4 = 360/90) instead of C (6.22%, using ^(365/90)). Always check whether the question specifies a 365-day year vs. 360-day year | Cleared (Recap #1) |
| 2026-12-04 | Quant M3 (Sec 3.02) | Step 4 Q2 | Wording Trap / Calc | Calculated TWRR (A: 13.65%) when question asked for MWRR (C: 18.06%). For MWRR use CF worksheet: CF0=-100, C01=+4-96=-92, C02=+240+8=+248 -> IRR CPT | Cleared (Recap #1) |
| 2026-12-06 | Quant M4A (Sec 4.02) | Step 5 Q6 | Concept / Timeline Trap | Picked C ($60.00 = V3) instead of B ($45.08 = V0). For a perpetuity starting at t=4, D/r gives V3 (one period before first payment), then discount back 3 periods: 60 / (1.10)^3 = $45.08 | Cleared (Recap #2) |
| 2026-12-08 | Quant M5A (Sec 5.05) | Step 7 Q1 | Formula / Errata Trap | Picked A (4.47%, divided by n=5) instead of B (5.00%, divided by n-1=4). On CFA exam, Sample Target Downside Deviation ALWAYS divides by total n-1 (not n, and not count of bad years) | Cleared (Redo 1) |
| 2026-12-08 | Quant M5A (Sec 5.02) | Step 7 Q6 | Formula / Concept | Picked C (Portfolio Z, CV = 21/14 = 1.50) instead of B (Portfolio Y, CV = 12/10 = 1.20). CV = s / mean; lower CV = less risk per unit of return | Cleared (Redo 2) |
| 2026-12-13 | Quant M6A (Prob. Variance) | Step 9 Q3 | Formula / Wording Trap | Picked B (8.83%, divided probability-weighted variance 156 by n-1=2) instead of A (12.49%, sqrt(156)). When outcomes are ALREADY weighted by probabilities summing to 1, NEVER divide by n or n-1! | Cleared (Recap #2) |
| 2026-12-20 | Quant M6B (Lognormal) | Step 10 Q5 | Concept / Wording Trap | First wrote C (correct) then switched to B (reversed returns & prices). Anchor: stock RETURNS can be negative -> Normal; stock PRICES stop at $0 (limited liability) -> Lognormal (bounded at 0, right-skewed) | Cleared (Recap #2) |
| 2026-12-25 | Quant M7B (One-Sample t-Test) | Step 12 Q1 | Formula / Calc | Picked C (t=0.33, divided 0.60% by raw s=1.80%) instead of A (t=2.00 > 1.690, Reject H0). Always divide s by sqrt(n) to get Standard Error first: SE = 1.80%/sqrt(36) = 0.30%, then t = 0.60%/0.30% = 2.00! | Pending Recap |
| 2026-12-28 | Quant M10 (L-I-N-E / Heteroskedasticity) | Step 15 Q5 | Concept | Unsure on megaphone residual plot (correct: C). Decode the Greek: Homo=same, Hetero=different, Skedasticity=scatter/spread. A widening megaphone/cone of residuals = Heteroskedasticity -> breaks standard errors, t-stats & F-stats! | Cleared (Redo 1) |
| 2026-12-28 | Quant M10 (Functional Forms) | Step 15 Q6 | Concept / Second-Guessing | First answered A (Log-Lin, correct) then switched to B (Lin-Log). Remember Y-then-X naming: Log-Lin (ln Y vs X) straightens exponential constant-% growth; Lin-Log (Y vs ln X) models diminishing returns; Lin-Lin models constant flat-dollar growth. | Cleared (Redo 2) |
| 2026-12-28 | Quant M11 (Overfitting & Data Splits) | Step 16 Q3 | Concept | Picked C (tune on vaulted test set) instead of A (Overfitting / high variance). Tiny training error (1.2%) + huge validation error (19.8%) = Overfitting (memorized noise) -> simplify/regularize/add clean data. NEVER tune hyperparameters on the vaulted Test Set! | Pending Recap |
| 2026-12-31 | Quant M11 (Confusion Matrix: Precision & Recall) | Step 16 Q4 | Concept / Formula ("no idea") | Passed ("no idea") on Precision (B: 75.0%) vs. Recall (60.0%). Anchor: Precision = TP/(TP+FP) ("Of the alarms I sounded, how many were real?" = 30/40 = 75%); Recall = TP/(TP+FN) ("Of ALL real defaults out there, how many did I catch?" = 30/50 = 60%). Accuracy (220/250 = 88%) can mislead on rare events! | Pending Recap |
