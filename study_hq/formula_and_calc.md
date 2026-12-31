# CFA Level I — Formula, Intuition & TI BA II Plus Playbook

Built step-by-step during each `next` micro-loop. Only keep what actually helps you think fast on exam day.

---

## TI BA II Plus Essential Setup (Do Once on Mobile App & Physical Exam Calculator)

1. **Decimal Places (`4` or `9` floating):**
   - Press `2nd` → `.` (FORMAT) → type `4` (or `9` for floating) → `ENTER`. *(Tip: `9` avoids intermediate rounding traps; display shows up to 9 decimals as needed.)*
2. **Payments per Year (`P/Y = 1`, `C/Y = 1`):**
   - Press `2nd` → `I/Y` (P/Y) → `1` → `ENTER` → `↓` → verify `C/Y = 1` → `2nd` → `CPT` (QUIT).
   - *Rule:* Keep `P/Y = 1` permanently and manually adjust `N` and `I/Y` per compounding period—this prevents 90% of TVM exam errors.
3. **Calculation Method (`AOS` Algebraic Operating System):**
   - Press `2nd` → `.` (FORMAT) → press `↑` once. If it says `CHN`, press `2nd` → `ENTER` (SET) to switch to **`AOS`** (respects standard PEMDAS order of operations).
4. **Always Clear Registers Before Starting a New Problem:**
   - **TVM row (`N, I/Y, PV, PMT, FV`):** `2nd` → `FV` (`CLR TVM`)
   - **Cash Flow (`CF`) & Stats (`DATA`/`STAT`) worksheets:** `2nd` → `CE|C` (`CLR WORK`) while inside the worksheet
   - **Sign convention:** Cash **outflows = negative (`+/-`)**, cash **inflows = positive**.

---

## 1. Quantitative Methods

### M1A: Financial Returns & Compounding (Section 1.02, LOS 1)
- **Holding Period Return (HPR / Total Return):**
  $$\text{HPR} = \frac{P_1 - P_0 + CF_1}{P_0} = \frac{P_1 + CF_1}{P_0} - 1$$
  - Multi-period compounded HPR: $(1 + \text{HPR}) = (1 + R_1)(1 + R_2)\cdots(1 + R_N)$
- **Arithmetic Mean ($\bar{R}_A$) vs. Geometric Mean ($\bar{R}_G$):**
  - $\bar{R}_A = \frac{\sum R_i}{N}$ → best unbiased estimate for a **single future period**
  - $\bar{R}_G = \left[\prod_{i=1}^N (1 + R_i)\right]^{1/N} - 1$ → measures **actual multi-period compounded growth**
  - Always $\bar{R}_G \le \bar{R}_A$ (equality only when all returns are identical; gap widens with volatility = *volatility drag*, approx. $\bar{R}_G \approx \bar{R}_A - \frac{\sigma^2}{2}$)
  - **TI BA II Plus (Geometric Mean):** Multiply growth factors `(1+R_1) × (1+R_2) ... =`, then `y^x` → `( 1 ÷ N )` → `=` → `- 1 =`
- **Stated Annual Rate ($r_s$) vs. Effective Annual Rate (EAR):**
  - $\text{EAR} = \left(1 + \frac{r_s}{m}\right)^m - 1$
  - **TI BA II Plus (`ICONV` worksheet):** `2nd` → `2` (`ICONV`) → enter `NOM` (`r_s` as %, e.g. `8` not `0.08`) → `ENTER` → `↓` → `↓` → enter `C/Y` (`m`) → `ENTER` → `↑` → `CPT` (`EFF`)
- **Continuous Compounding & Log Returns:**
  - $\text{EAR} = e^{r_s} - 1$
  - Continuously compounded return: $r_{0,T} = \ln(1 + \text{HPR}) = \ln\left(\frac{S_T}{S_0}\right)$
  - Time-additivity: $r_{0,2} = r_{0,1} + r_{1,2}$
  - **TI BA II Plus:** For EAR, enter `r_s` as decimal → `2nd` → `LN` ($e^x$) → `- 1 =`. For log return, enter `(1 + HPR)` → `LN`.

### M1B: Common Return Measures (Section 1.03, LOS 2)
- **Required Rate of Return & Risk Premia:**
  $$r = r_{\text{RF}} + \text{Inflation Premium} + \text{Default/Liquidity/Maturity Risk Premia}$$
  - **Excess Return:** $R_{\text{excess}} = R_i - R_{\text{RF}}$ (reward above risk-free rate)
- **Nominal vs. Real Return (Exact Fisher Equation):**
  $$(1 + r_{\text{nominal}}) = (1 + r_{\text{real}})(1 + \pi) \implies r_{\text{real}} = \frac{1 + r_{\text{nominal}}}{1 + \pi} - 1$$
  - *CFA Exam Rule:* Always use the **exact** multiplicative Fisher equation (not $r_{\text{nom}} - \pi$) unless a question explicitly asks for the approximation.
- **Gross vs. Net Return:**
  - **Gross Return:** Before management/admin fees (measures investment skill).
  - **Net Return:** After management/admin fees (what the investor actually keeps; commissions/trading costs are already deducted in *both*).
- **Pre-Tax vs. After-Tax Nominal Return:**
  $$r_{\text{after-tax}} = r_{\text{pre-tax}} \times (1 - t)$$
  - *Watch out:* Real after-tax return combines both: $\frac{1 + r_{\text{pre-tax}}(1 - t)}{1 + \pi} - 1$ (taxes are paid on **nominal** gains, then inflation erodes what's left!).
- **Leveraged Return:**
  $$R_L = R_P + \frac{V_B}{V_E}(R_P - r_D)$$
  - Magnifies **both** gains and losses when $R_P > r_D$ or $R_P < r_D$. ($V_B/V_E$ = borrowed funds / equity.)

### M2: Types of Financial Returns (Section 2.02, 2027 LOS)
- **Annualizing Shorter / Longer Holding Period Returns:**
  $$R_{\text{annual}} = (1 + R_{\text{period}})^{c} - 1 \quad \text{where } c = \frac{365}{\text{days}} \text{ or } \frac{12}{\text{months}} \text{ or } \frac{1}{\text{years}}$$
  - *Exam Rule:* Compounding is standard unless a question explicitly specifies a **simple** (non-compounded) annualized rate.
- **Price Return vs. Total Return (Indexes & Assets):**
  - **Price Return** = $\frac{P_1 - P_0}{P_0}$ (capital appreciation/loss only).
  - **Total Return** = Price Return + Income Yield (dividends/coupons). Headline indexes (e.g., S&P 500 Price Index) exclude dividends; Total Return indexes reinvest them.
- **Domestic vs. Foreign Currency Return (FX Return):**
  $$(1 + R_{\text{DC}}) = (1 + R_{\text{FC}})(1 + R_{\text{FX}}) \implies R_{\text{DC}} = (1 + R_{\text{FC}})(1 + R_{\text{FX}}) - 1$$
  - *Trap:* Don't just add $R_{\text{FC}} + R_{\text{FX}}$—you miss the cross-term $R_{\text{FC}} \times R_{\text{FX}}$!
  - Make sure $R_{\text{FX}}$ is quoted as **DC/FC** (domestic currency per 1 unit of foreign currency) so a rising quote = foreign currency appreciating.

### M3: Benchmarking Returns (2027 Sections 3.02 & 3.03)
- **Money-Weighted Rate of Return (MWRR = IRR):**
  $$\sum_{t=0}^T \frac{CF_t}{(1 + \text{MWRR})^t} = 0$$
  - Sensitive to the **size and timing** of client deposits/withdrawals → measures the **investor's** actual dollar-weighted experience.
  - **TI BA II Plus (`CF` worksheet):** `CF` → `2nd` → `CE|C` (`CLR WORK`) → `CF0` (`+/-` outflow) `ENTER` → `↓` → `C01` (net cash flow at $t=1$; `+/-` if net deposit, `+` if net withdrawal) `ENTER` → `↓` → `F01 = 1` → `↓` → `C02` (ending value + final cash flow) `ENTER` → `IRR` → **`CPT`**
- **Time-Weighted Rate of Return (TWRR):**
  $$\text{TWRR}_{\text{annual}} = \left[(1 + R_1)(1 + R_2)\cdots(1 + R_N)\right]^{1/N} - 1$$
  - Break into sub-periods **right before every external cash flow**; calculate HPR per unit/portfolio for each sub-period; compound geometrically.
  - **Insensitive** to cash flow timing → **CFA industry standard** for judging **portfolio manager** skill.
- **MWRR vs. TWRR Direction Rule:**
  - Add cash **before** strong returns → **MWRR > TWRR**; add cash **before** weak/negative returns → **MWRR < TWRR**.
- **Index Weighting Methods (Section 3.03):**
  - **Price-Weighted** (e.g., DJIA, Nikkei): Sum of prices ÷ Divisor. High-priced stocks dominate; stock splits require **adjusting the divisor** (new divisor keeps index value unchanged).
  - **Equal-Weighted**: Simple arithmetic average of constituent returns. Small-cap bias; requires **frequent rebalancing** as prices drift.
  - **Market-Cap-Weighted** (e.g., S&P 500): Weighted by price × float-adjusted shares. Large-cap/momentum tilt; **self-rebalancing** (no weight adjustment needed after price moves or splits).

### M4A: TVM in Fixed Income, Mortgages & Equity (2027 Sections 4.02–4.03)
- **TI BA II Plus TVM Rules (`N, I/Y, PV, PMT, FV`):**
  - Always press `2nd` → `FV` (`CLR TVM`) before each problem; keep `P/Y = 1`.
  - Match `N`, `I/Y`, and `PMT` to **compounding/payment frequency** (semiannual: `N × 2`, `I/Y ÷ 2`, `PMT ÷ 2`; monthly: `N × 12`, `I/Y ÷ 12`).
  - **Opposite signs:** `PV` and `FV`/`PMT` must have opposite signs (or `CPT` gives the opposite sign).
- **Fixed-Income Bond Pricing & Implied Return (YTM):**
  - $\text{Bond Price} = \sum_{t=1}^N \frac{\text{PMT}}{(1+r)^t} + \frac{\text{FV}}{(1+r)^N}$
  - Sanity check: Coupon < YTM → **Discount** (< Par); Coupon > YTM → **Premium** (> Par).
  - **Implied Return (YTM):** Enter `N`, `PV` (negative price), `PMT`, `FV` (positive par) → `CPT` `I/Y` → **multiply by periods/year** (e.g., `× 2` if semiannual!).
- **Amortizing Mortgages (`FV = 0`):**
  - Enter `N` (months), `I/Y` (annual rate ÷ 12), `PV` (loan principal), `FV = 0` → `CPT` `PMT`.
  - **TI BA II Plus `AMORT` (`2nd` → `PV`):** Set `P1`, `P2` → `↓` shows `BAL` (remaining principal), `PRN` (principal paid), `INT` (interest paid). Early payments are mostly **interest**; later payments mostly **principal**.
- **Equity Valuation & Implied Return/Growth:**
  - **Perpetuity** (preferred stock / zero growth): $V_0 = \frac{D}{r}$
  - **Gordon Growth Model (GGM):** $V_0 = \frac{D_1}{r - g} = \frac{D_0(1+g)}{r - g}$ *(requires $r > g$; watch **$D_0$ vs. $D_1$**!)*
  - **Implied Required Return:** $r = \frac{D_1}{P_0} + g$ *(Dividend Yield + Capital Gains Yield)*
  - **Implied Growth Rate:** $g = r - \frac{D_1}{P_0}$

### M4B: Cash Flow Additivity & No-Arbitrage (2027 Section 4.04)
- **Law of One Price (Cash Flow Additivity):** Two portfolios/strategies with identical future cash flows must have the exact same price today (no arbitrage).
- **Implied Forward Interest Rate ($F_{1,1}$):**
  $$(1 + r_2)^2 = (1 + r_1)(1 + F_{1,1}) \implies F_{1,1} = \frac{(1 + r_2)^2}{1 + r_1} - 1$$
- **Implied Forward FX Rate (Covered Interest Rate Parity, `Price/Base` quote):**
  $$F_{\text{P/B}} = S_{\text{P/B}} \times \frac{1 + r_{\text{Price}}}{1 + r_{\text{Base}}}$$
  - *Rule:* The currency with the **higher** interest rate trades at a **forward discount** (so you can't earn risk-free interest carry).
- **One-Period Binomial Option Pricing (No-Arbitrage):**
  - Up/down factors: $u = \frac{S_u}{S_0}$, $d = \frac{S_d}{S_0}$
  - Risk-neutral up-probability: $\pi = \frac{(1 + r_f) - d}{u - d}$ *(real-world up/down probabilities are NEVER used!)*
  - Option value today: $c_0 = \frac{\pi \cdot c_u + (1 - \pi) \cdot c_d}{1 + r_f}$

### M5A: Central Tendency & Dispersion (2027 Sections 5.02 & 5.05)
- **Trimmed Mean vs. Winsorized Mean (Outlier Control):**
  - *Trimmed Mean:* **Deletes** the top $x\%$ and bottom $x\%$ observations (reduces $n$).
  - *Winsorized Mean:* **Replaces** the extreme values with the nearest remaining interior values (keeps $n$ unchanged).
- **Sample Standard Deviation (`Sx`) on TI BA II Plus:**
  - `2nd` → `7` (`DATA`) → `2nd` → `CE|C` (`CLR WORK`) → enter `X01`, `ENTER`, `↓` (leave `Y = 1`), `↓` `X02`... → `2nd` → `8` (`STAT`) → check `1-V` mode (if not, `2nd` → `ENTER` `SET` until `1-V`) → scroll to `Sx` (sample, $n-1$) vs. `σx` (population, $n$).
- **Coefficient of Variation ($CV$):**
  $$CV = \frac{s}{\bar{X}}$$
  - Measures **risk per unit of return** (lower = better when $\bar{X} > 0$; invalid if $\bar{X} \le 0$).
- **Sample Target Downside Deviation (*FinTree Video Errata Alert!*):**
  $$s_{\text{Target}} = \sqrt{\frac{\sum_{X_i < B} (X_i - B)^2}{n - 1}}$$
  - Only square shortfalls **below target $B$** ($X_i < B$), **but divide by total $n - 1$** (not the count of bad observations, and not population $n$ as shown in the 2026 FinTree video!).

### M5B: Distribution Shape, Covariance & Correlation (2027 Sections 5.03 & 5.04)
- **Skewness (Asymmetry — "Mean Chases the Tail"):**
  - *Symmetrical (Skewness = 0):* $\text{Mean} = \text{Median} = \text{Mode}$
  - *Positively / Right-Skewed (Skewness > 0, long right tail / big upside outliers):* $\text{Mode} < \text{Median} < \text{Mean}$
  - *Negatively / Left-Skewed (Skewness < 0, long left tail / crash risk):* $\text{Mean} < \text{Median} < \text{Mode}$
- **Kurtosis & Excess Kurtosis (Tail Heaviness):**
  - Normal distribution baseline: **Total Kurtosis = 3**, **Excess Kurtosis = Kurtosis − 3 = 0** (*Mesokurtic*).
  - *Leptokurtic* (Excess Kurtosis > 0): **fatter tails** & sharper peak → higher extreme-loss/crash risk than normal.
  - *Platykurtic* (Excess Kurtosis < 0): **thinner tails** & flatter peak.
- **Sample Covariance ($s_{XY}$) & Sample Correlation ($r_{XY}$):**
  $$s_{XY} = \frac{\sum_{i=1}^n (X_i - \bar{X})(Y_i - \bar{Y})}{n - 1}, \qquad r_{XY} = \frac{s_{XY}}{s_X \cdot s_Y} \quad (-1 \le r_{XY} \le +1)$$
  - **TI BA II Plus (`DATA` / `STAT` `LIN` mode):** `2nd` → `7` (`DATA`) → `2nd` → `CE|C` (`CLR WORK`) → enter pairs `X01`, `Y01`, `X02`, `Y02`... → `2nd` → `8` (`STAT`) → ensure **`LIN`** mode (`2nd` → `ENTER` `SET` if needed) → scroll to `Sx`, `Sy`, and **`r`** (correlation), then compute $s_{XY} = r \times S_x \times S_y$.
- **3 Correlation Limitations:** Only captures **linear** relationships (misses U-shapes); distorted by **outliers**; **spurious correlation** (correlation ≠ causation).

### M6A: Probability Foundations, Conditional Expectations & Bayes' Formula (2027 Module 6, Part 1)
- **Probability Axioms & Random Variables:**
  - $0 \le P(E) \le 1$, and for a mutually exclusive, exhaustive set of events, $\sum P(E_i) = 1$.
  - **Discrete Random Variable:** countable outcomes; probability mass function $p(x) = P(X = x)$.
  - **Continuous Random Variable:** uncountably infinite outcomes on an interval; **Probability Density Function (PDF)** gives area = probability, so exact point probability $P(X = c) = 0$.
  - **Cumulative Distribution Function (CDF):** $F(x) = P(X \le x)$ (works for both discrete and continuous variables).
- **Combining Events (Multiplication & Addition Rules):**
  - **Multiplication Rule (Joint Probability):** $P(AB) = P(A \mid B) \cdot P(B) = P(B \mid A) \cdot P(A)$.
  - **Independent Events:** $P(A \mid B) = P(A)$ and $P(AB) = P(A) \cdot P(B)$. *(Warning: Mutually exclusive events with $P > 0$ are NEVER independent because if one happens, the other becomes $0$!)*
  - **Addition Rule:** $P(A \text{ or } B) = P(A) + P(B) - P(AB)$. *(Only equals $P(A) + P(B)$ when mutually exclusive, i.e., $P(AB) = 0$.)*
- **Probability-Weighted Expected Value & Variance:**
  $$E(X) = \sum P(X_i) \cdot X_i, \qquad \sigma^2(X) = \sum P(X_i)\bigl[X_i - E(X)\bigr]^2$$
  - *Trap:* Do **NOT** divide by $n - 1$, and do **NOT** use TI BA II Plus `DATA`/`STAT` `1-V` `Sx` for unequal probabilities (that assumes equal $1/n$ weights).
- **Total Probability Rule & Conditional Expectation:**
  $$P(A) = \sum_{i=1}^n P(A \mid S_i) \cdot P(S_i), \qquad E(X) = \sum_{i=1}^n E(X \mid S_i) \cdot P(S_i)$$
- **Bayes' Formula (Updating Priors with New Evidence):**
  $$P(\text{Event} \mid \text{Info}) = \frac{P(\text{Info} \mid \text{Event}) \cdot P(\text{Event})}{P(\text{Info})}$$
  - **TI BA II Plus (`STO` / `RCL` precision trick):** Compute numerator $P(\text{Info} \mid \text{Event}) \times P(\text{Event})$ → `STO 1`; add the other joint branches $P(\text{Info} \mid \text{Not Event}) \times P(\text{Not Event})$ → `STO 2` ($= P(\text{Info})$); compute `RCL 1 ÷ RCL 2 =` to avoid rounding errors.

### M6B: Key Financial Distributions (2027 Module 6, Part 2)
- **Uniform Distributions:**
  - *Discrete Uniform:* $n$ equally likely outcomes $\implies p(x) = 1/n$.
  - *Continuous Uniform $U(a, b)$:*
    $$f(x) = \frac{1}{b - a}, \qquad P(x_1 \le X \le x_2) = \frac{x_2 - x_1}{b - a}, \qquad F(x) = \frac{x - a}{b - a} \quad (a \le x \le b)$$
- **Binomial Distribution $B(n, p)$:**
  $$P(X = x) = \binom{n}{x} p^x (1 - p)^{n - x}, \qquad E(X) = np, \qquad \sigma^2(X) = np(1 - p)$$
  - **TI BA II Plus `nCr` keystrokes:** `[n]` → `2nd` → `+` (`nCr`) → `[x]` → `=`
- **Normal Distribution $N(\mu, \sigma^2)$ & Standard Normal ($Z$-Score):**
  $$Z = \frac{X - \mu}{\sigma} \quad \text{and} \quad X = \mu + Z\sigma$$
  - Skewness $= 0$, Total Kurtosis $= 3$, Excess Kurtosis $= 0$; Mean $=$ Median $=$ Mode.
  - **Must-Know Two-Tailed Confidence Intervals:** `68%` ($\pm 1.00\sigma$), `90%` ($\pm 1.65\sigma$), `95%` ($\pm 1.96\sigma$), `99%` ($\pm 2.58\sigma$).
  - **Symmetry:** $P(Z \le -z) = P(Z \ge +z) = 1 - N(z)$.
- **Roy's Safety-First Criterion (`SF Ratio`):**
  $$\text{SF Ratio} = \frac{E(R_P) - R_L}{\sigma_P}, \qquad P(R_P < R_L) = N(-\text{SF Ratio})$$
  - Choose the portfolio with the **highest** Safety-First Ratio (minimizes shortfall probability below threshold $R_L$).
- **Lognormal Distribution:**
  - If continuously compounded return $r = \ln(S_T / S_0)$ is Normally distributed, ending asset price $S_T = S_0 e^r$ follows a **Lognormal** distribution.
  - Bounded below at **`0`** (limited liability), **positively (right) skewed**; multi-period log-return volatility scales with the square root of time: $\sigma_T = \sigma \sqrt{T}$.

### M7A: Sampling, Central Limit Theorem & Confidence Intervals (2027 Module 7, Part 1)
- **Sampling Methods & Data Types:**
  - *Probability Sampling:* Simple Random, Systematic (every $k$-th item), **Stratified Random** (divide into subgroups/strata, sample proportionally — used in bond index replication), Cluster (pick whole clusters).
  - *Non-Probability Sampling:* Convenience, Judgmental.
  - *Data Types:* **Time-Series** (one entity over time), **Cross-Sectional** (many entities at one point in time), **Panel Data** (many entities over time).
- **Central Limit Theorem (CLT):** For sufficiently large sample size ($n \ge 30$) from any population with finite variance, the sampling distribution of the sample mean $\bar{X}$ approaches $N(\mu, \sigma^2/n)$.
- **Standard Error of the Sample Mean:**
  $$\sigma_{\bar{X}} = \frac{\sigma}{\sqrt{n}} \quad (\sigma \text{ known}), \qquad s_{\bar{X}} = \frac{s}{\sqrt{n}} \quad (\sigma \text{ unknown})$$
  - *Square-Root-of-$n$ Law:* To cut Standard Error in **half**, **quadruple ($4\times$)** the sample size $n$.
- **Desirable Estimator Properties (U-E-C):** **U**nbiasedness ($E(\hat{\theta}) = \theta$), **E**fficiency (smallest variance among unbiased estimators), **C**onsistency (converges to $\theta$ as $n \to \infty$).
- **Resampling:** **Bootstrap** (resample size $n$ **with** replacement) vs. **Jackknife** (omit 1 observation at a time **without** replacement).
- **Confidence Interval (CI) for Population Mean:**
  $$\text{CI} = \bar{X} \pm \text{Reliability Factor} \times \text{Standard Error}$$
  - Use **$Z$** when population $\sigma^2$ is **known** (Normal or $n \ge 30$).
  - Use **Student's $t$ ($df = n - 1$)** whenever population $\sigma^2$ is **unknown** (mandatory if $n < 30$ and Normal; preferred/conservative even when $n \ge 30$).
- **5 Financial Data Biases:** Data Snooping (overfitting — fix with out-of-sample test), Survivorship / Sample Selection (excludes failed funds), Look-Ahead (uses data not publicly available on trade date), Time-Period (too short/long window), Self-Selection / Reporting Bias.

### M7B: Hypothesis Testing — Parametric & Non-Parametric (2027 Module 7, Part 2)
- **Hypotheses & Decision Rules:**
  - $H_0$ (Null Hypothesis) **ALWAYS** contains equality (`=`, `≤`, `≥`); $H_a$ (Alternative Hypothesis) **NEVER** contains equality (`≠`, `>`, `<`).
  - Reject $H_0$ if $|\text{Test Stat}| > |\text{Critical Value}|$ (in rejection region) **or** if **$p\text{-value} < \alpha$** (*"If $p$ is low, $H_0$ must go"*). Never say "accept $H_0$" — say **"fail to reject $H_0$."**
- **Errors & Power:**
  - **Type I Error ($\alpha$):** Rejecting a **TRUE** $H_0$ (false positive / convicting an innocent person).
  - **Type II Error ($\beta$):** Failing to reject a **FALSE** $H_0$ (false negative / acquitting a guilty person).
  - **Power of a Test ($1 - \beta$):** Probability of correctly rejecting a **FALSE** $H_0$.
  - Only **increasing sample size ($n$)** reduces *both* Type I and Type II errors simultaneously.
- **7 Master Test Statistics:**
  1. **Single Mean:** $t = \frac{\bar{X} - \mu_0}{s / \sqrt{n}}$ ($df = n - 1$)
  2. **Two Independent Means:** Pooled $t$ ($df = n_1 + n_2 - 2$, equal variances) or Welch's unpooled $t$ (unequal variances)
  3. **Dependent / Matched Pairs:** $t = \frac{\bar{d} - \mu_{d0}}{s_d / \sqrt{n}}$ ($df = n - 1$ pairs)
  4. **Single Variance:** $\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2}$ ($df = n - 1$; **square SDs first!**)
  5. **Two Variances:** $F = \frac{s_1^2}{s_2^2}$ ($s_1^2 \ge s_2^2$ on top; $df_1 = n_1 - 1, df_2 = n_2 - 1$; **square SDs first!**)
  6. **Sample Correlation ($H_0: \rho = 0$):** $t = \frac{r\sqrt{n - 2}}{\sqrt{1 - r^2}}$ ($df = n - 2$)
  7. **Contingency Table (Independence):** $\chi^2 = \sum \frac{(O_{ij} - E_{ij})^2}{E_{ij}}$ ($df = (r - 1)(c - 1)$, always right-tailed)
- **Non-Parametric Tests (e.g., Spearman Rank Correlation $r_s$):** Use when data are ranked/ordinal, distributional assumptions fail (small non-normal samples / extreme outliers), or the hypothesis is not about a numerical parameter.

### M8: The Return and Risk of a Financial Portfolio (2027 Module 8)
- **Portfolio Expected Return:**
  $$E(R_P) = \sum_{i=1}^N w_i \cdot E(R_i), \qquad \sum_{i=1}^N w_i = 1$$
- **2-Asset Portfolio Variance & Standard Deviation:**
  $$\sigma_P^2 = w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + 2 w_A w_B \text{Cov}(R_A, R_B) = w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + 2 w_A w_B \rho_{AB} \sigma_A \sigma_B$$
  - $\rho_{AB} = +1$: $\sigma_P = w_A \sigma_A + w_B \sigma_B$ (**zero** diversification benefit).
  - $\rho_{AB} < +1$: $\sigma_P < w_A \sigma_A + w_B \sigma_B$ (diversification **reduces** risk!).
  - $\rho_{AB} = -1$: $\sigma_P = |w_A \sigma_A - w_B \sigma_B|$ (zero-risk portfolio possible when $w_A \sigma_A = w_B \sigma_B$).
- **$N$-Asset Covariance Matrix:** Contains $N$ diagonal **variances** + $N(N - 1)$ off-diagonal covariance cells = $\frac{N(N - 1)}{2}$ **unique covariance pairs**. As $N \to \infty$, individual variances wash out and $\sigma_P^2 \to$ **average covariance**.
- **Joint-Probability Expected Covariance:**
  $$\text{Cov}(R_A, R_B) = \sum_{i=1}^S P(S_i)\bigl[R_{A,i} - E(R_A)\bigr]\bigl[R_{B,i} - E(R_B)\bigr]$$
  *(Never divide by $n - 1$ when probabilities already sum to `1`!)*
- **Global Minimum-Variance Portfolio (GMVP), Efficient Frontier & Optimal Portfolio:**
  - 2-Asset GMVP weight: $w_A^* = \frac{\sigma_B^2 - \text{Cov}_{AB}}{\sigma_A^2 + \sigma_B^2 - 2\text{Cov}_{AB}}$, $w_B^* = 1 - w_A^*$.
  - **Markowitz Efficient Frontier:** Upper portion of the Minimum-Variance Frontier **above** the GMVP (maximizes return for each risk level).
  - **Optimal Risky Portfolio:** Tangency point where the **Capital Allocation Line (CAL)** from the Risk-Free Rate ($R_f$) achieves the **highest Sharpe Ratio**.

### M9: Simulation of Financial Asset Prices and Returns (2027 Module 9)
- **Historical Simulation (Non-Parametric):** Replays actual historical returns directly — **preserves fat tails, skewness & cross-asset correlations** with no distribution assumption, but **cannot produce losses/gains worse than past data** and assumes history repeats.
- **Bootstrapping (Resampling *With* Replacement):** Draws random observations from historical returns **with replacement** (Excel/Sheets: `=INDEX($B$2:$B$61, RANDBETWEEN(1, 60))`). **Block Bootstrapping** draws contiguous blocks (e.g., 3-month chunks) to preserve **serial correlation & volatility clustering**.
- **Monte Carlo Simulation (Parametric):** Generates thousands of synthetic paths from an assumed distribution via the **Inverse Transform Method** (Excel/Sheets: `=NORM.S.INV(RAND())` for $Z \sim N(0,1)$, or `=NORM.INV(RAND(), mu, sigma)`).
- **Geometric Brownian Motion (GBM) Price Path:**
  $$S_t = S_{t-1} \cdot e^{(\mu - \frac{1}{2}\sigma^2)\Delta t + \sigma\sqrt{\Delta t}\,Z_t}$$
  - Guarantees $S_t > 0$ (lognormal prices); $-\frac{1}{2}\sigma^2$ is the **Itô convexity adjustment** (drift adjustment between arithmetic & log returns).
- **Monte Carlo Standard Error Scaling ($1/\sqrt{K}$):** Doubling accuracy (cutting SE in half) requires **$4\times$ the number of trials ($K$)**; cutting SE to one-third requires **$9\times$** trials.
- **Correlated Shocks (2-Asset Cholesky Decomposition):** Given independent $Z_1, Z_2 \sim N(0,1)$ and target correlation $\rho$:
  $$Z_A = Z_1, \qquad Z_B = \rho Z_1 + \sqrt{1 - \rho^2}\,Z_2$$
- **Model Risk:** **Garbage In, Garbage Out (GIGO)** — mis-specified distributions (e.g., assuming Normal returns during fat-tailed crashes) produce deceptively precise yet wrong risk estimates.

### M10: Applications of Simple Linear Regression in Finance (2027 Module 10)
- **Ordinary Least Squares (OLS) Line & Coefficients:**
  $$\hat{Y}_i = \hat{b}_0 + \hat{b}_1 X_i, \qquad \hat{b}_1 = \frac{\text{Cov}(X, Y)}{s_X^2} = r_{XY}\frac{s_Y}{s_X}, \qquad \hat{b}_0 = \bar{Y} - \hat{b}_1 \bar{X}$$
  - Residual: $e_i = Y_i - \hat{Y}_i$; OLS minimizes **Sum of Squared Errors ($\text{SSE} = \sum e_i^2$)**.
  - **TI BA II Plus (`LIN` mode):** `2nd` → `7` (`DATA`) → enter `(X, Y)` pairs → `2nd` → `8` (`STAT`) → ensure `LIN` → `a` = **intercept ($\hat{b}_0$)**, `b` = **slope ($\hat{b}_1$)**, `r` = correlation (`r² = R²`).
- **ANOVA Table & Goodness of Fit:**
  $$\text{SST} = \text{SSR} + \text{SSE}, \qquad R^2 = \frac{\text{SSR}}{\text{SST}} = r_{XY}^2, \qquad \text{SEE} = \sqrt{\text{MSE}} = \sqrt{\frac{\text{SSE}}{n - 2}}$$
  - $df_{\text{reg}} = 1$, $df_{\text{err}} = n - 2$, $df_{\text{total}} = n - 1$; $F = \frac{\text{MSR}}{\text{MSE}} = t_{\hat{b}_1}^2$ *(in simple linear regression!)*.
- **Slope Hypothesis Test ($df = n - 2$) & Forecast Standard Error ($s_f$):**
  $$t = \frac{\hat{b}_1 - B_1}{s_{\hat{b}_1}}, \qquad s_f = s_e \sqrt{1 + \frac{1}{n} + \frac{(X_f - \bar{X})^2}{(n - 1)s_X^2}}$$
  - Prediction intervals widen the **further** $X_f$ sits from the sample mean $\bar{X}$.
- **`L-I-N-E` Assumptions:** **L**inearity, **I**ndependence & Homoskedasticity (constant residual variance), **N**ormality of residuals, **E**xpected residual = `0`.
- **Functional Forms:** **Log-Lin** ($\ln Y = b_0 + b_1 X$, compound growth rate), **Lin-Log** ($Y = b_0 + b_1 \ln X$, diminishing marginal effect), **Log-Log** ($\ln Y = b_0 + b_1 \ln X$, constant elasticity).
- **CAPM / Market Model:** $(R_i - R_f) = \alpha_i + \beta_i(R_m - R_f) + \varepsilon_i$ (intercept = Jensen's alpha; slope = beta).

### M11: Introduction to Financial Data Science (2027 Module 11)
- **Big Data 4 Vs:** **V**olume (massive scale), **V**elocity (real-time streaming speed), **V**ariety (structured tables, semi-structured JSON/HTML, unstructured text/audio/satellite), **V**eracity (data reliability, bias & noise).
- **3 Alternative Data Sources:** **Individuals** (social media, web searches, product reviews), **Business Processes** (credit-card transactions, corporate exhaust, supply-chain invoices), **Sensors / IoT** (satellite imagery of parking lots, shipping-vessel AIS signals, weather/energy sensors).
- **AI / ML / DL / LLM Hierarchy & 3 ML Paradigms:**
  - *Supervised Learning* (labeled target $Y$): **Regression** (continuous $Y$, e.g., next-quarter return) & **Classification** (categorical $Y$, e.g., default vs. non-default).
  - *Unsupervised Learning* (no labels, $X$ only): **Clustering** (peer grouping, e.g., $K$-means) & **Dimension Reduction** (e.g., PCA — Principal Component Analysis).
  - *Reinforcement Learning (RL)*: An **agent** learns optimal actions inside an **environment** via trial-and-error **rewards/penalties** (e.g., optimal trade execution / dynamic hedging).
- **3-Way Data Split & Generalization:**
  - **Training Set** (~60%): fit model parameters. **Validation Set** (~20%): tune hyperparameters & pick model complexity. **Vaulted Test Set** (~20%): touched *once* at the end for an honest out-of-sample score.
  - *Time-Series Rule:* Split **chronologically** (train on past, test on future) — never randomly shuffle financial time series or you introduce **look-ahead bias**.
  - *Underfitting (High Bias):* too simple; high error on *both* train and validation. *Overfitting (High Variance):* memorizes noise; tiny train error, huge validation error (**large generalization gap**).
- **Confusion Matrix & Classifier Metrics:**
  $$\text{Precision} = \frac{\text{TP}}{\text{TP} + \text{FP}}, \qquad \text{Recall} = \frac{\text{TP}}{\text{TP} + \text{FN}}, \qquad F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}, \qquad \text{Accuracy} = \frac{\text{TP} + \text{TN}}{\text{Total}}$$
  - *Imbalanced-Class Trap:* If only 1% of bonds default, predicting "No Default" for every bond yields **99% accuracy** with **0% recall** — always inspect Precision, Recall & $F_1$ on rare-event finance problems!
- **NLP, LLMs & Generative AI:**
  - *Text Pipeline:* Tokenization → Stop-word removal → Stemming/Lemmatization → Bag of Words (BoW) / TF-IDF / Dense Embeddings.
  - *LLMs (Large Language Models):* Transformer-based deep neural networks trained on vast text; **RAG (Retrieval-Augmented Generation)** grounds outputs in verified filings/documents to cut **hallucinations**.
  - *4 Key AI/LLM Risks:* **Hallucinations** (plausible falsehoods), **Black-box opacity** (low explainability), **Data privacy / MNPI / bias**, and **Regime drift** (analysts retain fiduciary & Standard V(A) diligence responsibility).
- **FinTech Applications:** Robo-advisors, Algorithmic trading & High-Frequency Trading (HFT), NLP/sentiment analytics, Risk & RegTech anomaly detection, and Distributed Ledger Technology (DLT / Blockchain) & asset tokenization.

## 2. Financial Statement Analysis
*(Pending)*

## 3. Corporate Finance
*(Pending)*

## 4. Equities
*(Pending)*

## 5. Fixed Income
*(Pending)*

## 6. Derivatives & Risk Management
*(Pending)*

## 7. Portfolio Construction
*(Pending)*

## 8. Economics
*(Pending)*

## 9. Alternative Investments
*(Pending)*

## 10. Ethical & Professional Standards
*(Pending)*
