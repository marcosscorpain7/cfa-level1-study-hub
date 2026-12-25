import type { RichStudyModule } from '../../../types/study';

export const m7: RichStudyModule = {
  id: 'quant-m7',
  subjectId: 'quant',
  code: 'm7',
  displayCode: 'M7',
  title: 'Estimation and Hypothesis Testing',
  subtitle:
    'Sampling, CLT & standard error, Z vs. t confidence intervals, data biases, Type I/II errors & power, all 7 master test statistics, and non-parametric tests',
  finTreeTimestamp: '5:57:03 – 7:45:37 (LM7, LM8, LM9; skip Breaks 6:09:01–6:31:56 & Summary 7:17:47–7:23:10)',
  widgetIds: ['normal-z'],
  bigPictureStory:
    'In real investment management, you never observe the true population mean alpha or the true future variance of all market cycles—you only observe a finite sample of months, trades, or funds. Estimation theory tells you how wide your uncertainty band is (via the Central Limit Theorem and Standard Error) and exposes silent data traps like survivorship and look-ahead bias that make backtests look artificially profitable. Hypothesis testing then acts as your statistical courtroom: you start with a skeptical Null Hypothesis (always containing equality), choose a strict significance threshold (alpha), compute the right test statistic from the 7-test master toolkit, and decide whether the manager truly has skill or merely got lucky.',
  comparisonTable: {
    title: 'All 7 Master Parametric Hypothesis Tests — Complete Reference Matrix',
    headers: ['What Is Being Tested', 'Distribution & Degrees of Freedom', 'Test Statistic Formula', 'Key Watchout'],
    rows: [
      [
        '1. Single Mean ($H_0: \\mu = \\mu_0$)',
        '$t$ with $df = n - 1$ (or $Z$ if $\\sigma$ known)',
        '$t = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}}$',
        'ACTIVE TRAP: Divide $s$ by $\\sqrt{n}$ FIRST to get $SE$, never divide by raw $s$!',
      ],
      [
        '2. Two Independent Means ($H_0: \\mu_1 - \\mu_2 = 0$)',
        '$t$: Pooled $df = n_1 + n_2 - 2$; Welch unequal var',
        '$t = \\frac{(\\bar{X}_1 - \\bar{X}_2) - 0}{SE_{\\text{diff}}}$',
        'Use Pooled $s_p^2$ when equal variances assumed; Welch $t$ when unequal.',
      ],
      [
        '3. Matched Pairs / Dependent ($H_0: \\mu_d = \\mu_{d0}$)',
        '$t$ with $df = n - 1$ (pairs)',
        '$t = \\frac{\\bar{d} - \\mu_{d0}}{s_d / \\sqrt{n}}$',
        'Compute differences $d_i = X_{1,i} - X_{2,i}$ first; $n$ is number of PAIRS.',
      ],
      [
        '4. Single Variance ($H_0: \\sigma^2 = \\sigma_0^2$)',
        '$\\chi^2$ with $df = n - 1$ (asymmetric, $\\ge 0$)',
        '$\\chi^2 = \\frac{(n - 1) s^2}{\\sigma_0^2}$',
        'SQUARE standard deviations ($s$ and $\\sigma_0$) before plugging into formula!',
      ],
      [
        '5. Two Variances ($H_0: \\sigma_1^2 = \\sigma_2^2$)',
        '$F$ with $df_1 = n_1 - 1,\\; df_2 = n_2 - 1$',
        '$F = \\frac{s_1^2}{s_2^2}$ ($s_1^2 \\ge s_2^2$)',
        'Put LARGER variance on top ($F \\ge 1$); square SDs first!',
      ],
      [
        '6. Sample Correlation ($H_0: \\rho = 0$)',
        '$t$ with $df = n - 2$',
        '$t = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}}$',
        'Degrees of freedom is $n - 2$ (two variables), NOT $n - 1$.',
      ],
      [
        '7. Contingency Table Independence',
        '$\\chi^2$ with $df = (r - 1)(c - 1)$ (always right-tailed)',
        '$\\chi^2 = \\sum \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}$',
        'Expected count $E_{ij} = \\frac{\\text{Row}_i \\times \\text{Col}_j}{N}$; $df$ uses $(r-1)(c-1)$.',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'M7 Decision Flowchart: If the Question Says X -> Pick Method Y',
    rules: [
      {
        id: 'm7-rule-se',
        domain: 'Sampling & CIs',
        conceptId: 'm7-sampling-clt-se',
        ifQuestionSays: 'Cut standard error of the sample mean in half (or by factor k)',
        pickMethod: 'Square-Root-of-n Law (Quadruple n to halve SE)',
        formulaLatex: 's_{\\bar{X}} = \\frac{s}{\\sqrt{n}} \\implies \\text{New } n = k^2 \\cdot n_{\\text{old}}',
        why: 'Because n sits inside a square root in the denominator, reducing SE by factor k requires multiplying sample size by k^2.',
        tiTip: 'To cut SE to 1/2, multiply n by 2^2 = 4; to cut SE to 1/3, multiply n by 3^2 = 9.',
        keyWatchout: 'Doubling sample size does NOT halve standard error—it only reduces SE by 1 / sqrt(2) (~29%).',
      },
      {
        id: 'm7-rule-z-vs-t',
        domain: 'Sampling & CIs',
        conceptId: 'm7-confidence-intervals',
        ifQuestionSays: 'Build a confidence interval for the population mean when population variance sigma^2 is unknown',
        pickMethod: "Student's t-Distribution CI (df = n - 1)",
        formulaLatex: '\\text{CI} = \\bar{X} \\pm t_{\\alpha/2, \\; n-1} \\cdot \\frac{s}{\\sqrt{n}}',
        why: 'Replacing true sigma with sample s adds estimation uncertainty, requiring fatter tails than Z (especially for small n, and conservative for n >= 30).',
        tiTip: 'Compute SE = s / sqrt(n) first, multiply by t_crit to get Margin of Error, then add/subtract from x-bar.',
        keyWatchout: 'Use Z ONLY when population variance sigma^2 is actually KNOWN (or non-normal small sample cannot use either).',
      },
      {
        id: 'm7-rule-single-mean',
        domain: 'Hypothesis Testing',
        conceptId: 'm7-tests-means',
        ifQuestionSays: 'Test whether a single sample mean differs from hypothesized mu_0 (sigma unknown)',
        pickMethod: 'One-Sample t-Test (divide by SE = s / sqrt(n))',
        formulaLatex: 't = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}} \\quad (df = n - 1)',
        why: 'Compares sample-mean signal (x-bar - mu_0) against the standard error of the sample mean, not single-observation s.',
        tiTip: 'Step 1: Compute SE = s / sqrt(n) and press =. Step 2: Compute (x-bar - mu_0) / SE.',
        keyWatchout: 'ACTIVE MISTAKE ALERT (Step 12 Q1): NEVER divide (x-bar - mu_0) by raw s! Always divide s by sqrt(n) first!',
      },
      {
        id: 'm7-rule-matched-vs-indep',
        domain: 'Hypothesis Testing',
        conceptId: 'm7-tests-means',
        ifQuestionSays: 'Compare before-and-after returns or two correlated portfolios across the SAME time periods',
        pickMethod: 'Paired Comparisons (Matched-Pairs) t-Test on Differences d_i',
        formulaLatex: 't = \\frac{\\bar{d} - \\mu_{d0}}{s_d / \\sqrt{n}} \\quad (df = n - 1)',
        why: 'Observations across the same months or matched pairs are NOT independent; differencing pairs removes common market noise.',
        tiTip: 'Take d_i = X1_i - X2_i for each pair, enter d_i into STAT 1-V to read d-bar and s_d, then divide by s_d / sqrt(n).',
        keyWatchout: 'Using an independent two-sample t-test on dependent monthly returns is invalid—use matched pairs with df = n - 1.',
      },
      {
        id: 'm7-rule-var-tests',
        domain: 'Hypothesis Testing',
        conceptId: 'm7-tests-variances',
        ifQuestionSays: 'Test a single variance (chi-square) or equality of two independent variances (F-test)',
        pickMethod: 'Chi-Square Test (1 variance) or F-Test (2 variances, larger s^2 in numerator)',
        formulaLatex: '\\chi^2 = \\frac{(n - 1)s^2}{\\sigma_0^2}, \\qquad F = \\frac{s_1^2}{s_2^2} \\; (s_1^2 \\ge s_2^2)',
        why: 'Variances cannot be negative, producing right-skewed chi-square and F sampling distributions.',
        tiTip: 'Watch units carefully! If the question gives Standard Deviations (s), press x^2 before dividing.',
        keyWatchout: 'Both chi-square and F require Normal populations (very sensitive to non-normality) and squared SDs.',
      },
      {
        id: 'm7-rule-corr-nonparam',
        domain: 'Hypothesis Testing',
        conceptId: 'm7-tests-corr-contingency-nonparam',
        ifQuestionSays: 'Test correlation significance, table independence, OR data are ranked/non-normal with outliers',
        pickMethod: 't-test (r), Chi-Square (contingency), or Non-Parametric Spearman Rank r_s',
        formulaLatex: 't = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}} \\; (df=n-2), \\qquad \\chi^2 = \\sum \\frac{(O-E)^2}{E} \\; (df=(r-1)(c-1))',
        why: 'Correlation t-tests lose 2 df; contingency tables test categorical independence; non-parametric rank tests drop normality assumptions.',
        tiTip: 'Check df = n - 2 for correlation and df = (rows - 1)*(cols - 1) for contingency tables.',
        keyWatchout: 'Pick a non-parametric test (e.g., Spearman rank correlation) when samples are small/non-normal, ranked/ordinal, or outlier-heavy.',
      },
    ],
  },
  concepts: [
    {
      id: 'm7-sampling-clt-se',
      title: '1. Sampling Methods, Data Types, CLT, Standard Error, Resampling & Biases',
      abbreviationsAndSymbols: [
        {
          symbol: 'CLT',
          fullName: 'Central Limit Theorem',
          meaning: 'For sample size n >= 30, the sampling distribution of x-bar approaches Normal N(mu, sigma^2 / n) regardless of underlying population shape.',
        },
        {
          symbol: 'SE \\text{ (} s_{\\bar{X}} \\text{)}',
          fullName: 'Standard Error of the Sample Mean',
          meaning: 'Standard deviation of the sample mean across repeated samples: s / sqrt(n).',
        },
        {
          symbol: '\\text{U-E-C}',
          fullName: 'Unbiasedness, Efficiency, Consistency',
          meaning: 'Three desirable properties of point estimators.',
        },
      ],
      whyNeeded:
        'Testing an entire universe of historical or global bonds is impossible or prohibitively expensive. Sampling lets desks replicate indexes efficiently (stratified sampling), quantify estimation precision via Standard Error, and guard against look-ahead, survivorship, and data-snooping biases.',
      financeDeskScenario:
        'A fixed-income ETF manager replicates a 4,000-bond index by grouping bonds into maturity/sector/credit strata and sampling proportionally (Stratified Random Sampling). Meanwhile, a quant researcher evaluating a 36-month factor backtest checks whether cutting her standard error in half requires 4x as much data (144 months).',
      formulasAndDecoder: [
        {
          label: 'Standard Error of the Sample Mean',
          formulaLatex: '\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}} \\; (\\sigma \\text{ known}), \\qquad s_{\\bar{X}} = \\frac{s}{\\sqrt{n}} \\; (\\sigma \\text{ unknown})',
          decoder: [
            { symbolLatex: '\\sigma_{\\bar{X}}, s_{\\bar{X}}', fullName: 'Standard Error', explanation: 'Precision of the sample mean estimate; shrinks as sqrt(n) grows' },
            { symbolLatex: 'n', fullName: 'Sample Size', explanation: 'Number of observations; CLT kicks in reliably at n >= 30' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm7-ex-se',
          title: 'Computing Standard Error of the Sample Mean',
          given:
            'A sample of n = 36 monthly fund returns has sample standard deviation s = 18.0%. Calculate the standard error of the sample mean.',
          steps: [
            'Apply the unknown-sigma Standard Error formula: $s_{\\bar{X}} = \\frac{s}{\\sqrt{n}}$.',
            'Substitute $s = 18.0\\%$ and $n = 36$: $s_{\\bar{X}} = \\frac{18.0\\%}{\\sqrt{36}} = \\frac{18.0\\%}{6} = 3.00\\%$.',
          ],
          answer: '3.00%',
          numericValue: 3.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm7_ex_se',
        },
      ],
      implicationAndInference:
        'Know the three data structures: Time-Series (one entity over time), Cross-Sectional (many entities at one point in time), and Panel Data (many entities over time). Know the five data biases: (1) Data Snooping (overfitting past noise—fix with out-of-sample tests), (2) Survivorship / Sample Selection (dead funds omitted, inflating mean returns), (3) Look-Ahead (using annual report data before filing date), (4) Time-Period (window too short or cherry-picked), and (5) Self-Selection / Reporting Bias.',
      closestCousinComparison: {
        cousinName: 'Bootstrap vs. Jackknife Resampling',
        howTheyDiffer:
          'Bootstrap draws repeated samples of size n WITH replacement (computer-intensive, works for complex statistics). Jackknife repeatedly drops 1 observation at a time WITHOUT replacement (n subsamples of size n - 1).',
        whenToUseWhich:
          'Identify Bootstrap whenever resampling is done WITH replacement; identify Jackknife when leaving out one observation at a time without replacement.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Standard Error Calculation',
          steps: [
            'Enter n -> press sqrt -> STO 1',
            'Enter s -> press / RCL 1 = (reads SE)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Confusing Probability vs. Non-Probability Sampling & Data Biases',
          description:
            'Stratified Random Sampling and Cluster Sampling are PROBABILITY sampling methods (every unit has a known non-zero chance of selection). Convenience and Judgmental sampling are NON-PROBABILITY methods.',
        },
      ],
    },
    {
      id: 'm7-confidence-intervals',
      title: '2. Z vs. Student\'s t Confidence Intervals for Population Mean',
      abbreviationsAndSymbols: [
        {
          symbol: '\\text{CI}',
          fullName: 'Confidence Interval',
          meaning: 'Range [Point Estimate - Reliability Factor * SE, Point Estimate + Reliability Factor * SE].',
        },
        {
          symbol: 'df',
          fullName: 'Degrees of Freedom',
          meaning: 'Number of independent pieces of information entering a test/interval (n - 1 for single mean).',
        },
      ],
      whyNeeded:
        'A point estimate like "average return = 8.40%" hides how much sampling noise surrounds it. Confidence intervals wrap a statistically calibrated margin of error around the point estimate using either Z (when population variance is known) or Student t (when population variance is unknown).',
      financeDeskScenario:
        'Over n = 25 quarters, a small-cap value index averaged 8.40% per quarter with sample SD 3.00%. Because true population variance is unknown and n < 30, the analyst uses Student t with df = 24 (t_0.025,24 = 2.064) rather than Z = 1.96 to build the 95% confidence interval.',
      formulasAndDecoder: [
        {
          label: 'Confidence Interval Structure',
          formulaLatex: '\\text{CI} = \\bar{X} \\pm t_{\\alpha/2,\\, n-1} \\left(\\frac{s}{\\sqrt{n}}\\right) \\quad \\text{or} \\quad \\bar{X} \\pm Z_{\\alpha/2} \\left(\\frac{\\sigma}{\\sqrt{n}}\\right)',
          decoder: [
            { symbolLatex: 't_{\\alpha/2,\\, n-1}', fullName: 't-Distribution Reliability Factor', explanation: 'Wider than Z; converges toward Z as df -> infinity' },
            { symbolLatex: 's / \\sqrt{n}', fullName: 'Standard Error', explanation: 'Multiplied by reliability factor to form Margin of Error' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm7-ex-ci-upper',
          title: 'Upper Bound of a 95% Student t Confidence Interval',
          given:
            'Sample size n = 25, sample mean = 8.40%, sample SD = 3.00% (population SD unknown). Using two-tailed 95% critical t (df = 24) = 2.064, find the upper bound of the 95% CI.',
          steps: [
            'Compute Standard Error: $SE = \\frac{3.00\\%}{\\sqrt{25}} = \\frac{3.00\\%}{5} = 0.60\\%$.',
            'Compute Margin of Error: $ME = 2.064 \\times 0.60\\% = 1.2384\\%$.',
            'Upper Bound = $8.40\\% + 1.2384\\% = 9.6384\\% \\approx 9.64\\%$ (Lower Bound = $7.16\\%$).',
          ],
          answer: '9.64%',
          numericValue: 9.6384,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm7_ex_ci_upper',
        },
      ],
      implicationAndInference:
        'Higher confidence (e.g., 99% vs. 95%) widens the confidence interval (larger reliability factor). Larger sample size n narrows the confidence interval (smaller standard error). As df grows, Student t approaches Z.',
      closestCousinComparison: {
        cousinName: 'When to Use Z vs. Student t Reliability Factor',
        howTheyDiffer:
          'Z assumes true population variance sigma^2 is known. Student t accounts for extra uncertainty from estimating sigma with sample s.',
        whenToUseWhich:
          'Use Z ONLY when population variance sigma^2 is explicitly known (and either Normal or n >= 30). Use Student t whenever sigma^2 is unknown (always mandatory for Normal small samples, and conservative/preferred on CFA exams even when n >= 30).',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Confidence Interval Upper & Lower Bounds',
          steps: [
            'Compute SE = s / sqrt(n) -> * t_crit -> = -> STO 1 (Margin of Error)',
            'Upper Bound = x-bar + RCL 1 =',
            'Lower Bound = x-bar - RCL 1 =',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Using Z = 1.96 When Population Variance Is Unknown',
          description:
            'Even if n = 40, if only sample standard deviation s is given and a t-critical value is provided in the table/stem, always pick Student t (df = n - 1).',
        },
      ],
    },
    {
      id: 'm7-hypothesis-framework',
      title: '3. Hypothesis Formulation, p-Value, Type I/II Errors & Statistical Power',
      abbreviationsAndSymbols: [
        {
          symbol: 'H_0 / H_a',
          fullName: 'Null Hypothesis / Alternative Hypothesis',
          meaning: 'H_0 ALWAYS contains equality (=, <=, >=); H_a NEVER contains equality (!=, >, <).',
        },
        {
          symbol: '\\alpha',
          fullName: 'Significance Level (Type I Error Probability)',
          meaning: 'Probability of falsely rejecting a TRUE null hypothesis.',
        },
        {
          symbol: '\\beta',
          fullName: 'Type II Error Probability',
          meaning: 'Probability of failing to reject a FALSE null hypothesis.',
        },
        {
          symbol: '1 - \\beta',
          fullName: 'Power of a Test',
          meaning: 'Probability of correctly rejecting a FALSE null hypothesis.',
        },
      ],
      whyNeeded:
        'A rigorous research process separates genuine manager alpha from random noise. Framing H_0 and H_a properly prevents confirmation bias, while balancing alpha (false-positive hiring of an unskilled manager) against beta (missing a truly skilled manager) controls real portfolio capital.',
      financeDeskScenario:
        'A fund-of-funds CIO sets significance alpha = 5% when vetting active managers. If an evaluation test has Type II error beta = 0.18 against a 2% alpha benchmark, its Power is 1 - 0.18 = 82%—meaning an 82% chance of catching true skill when it exists.',
      formulasAndDecoder: [
        {
          label: 'Decision Rules & Power Relation',
          formulaLatex: '\\text{Reject } H_0 \\iff p\\text{-value} < \\alpha \\;\\;\\text{or}\\;\\; |\\text{Test Stat}| > |\\text{Critical Value}|, \\qquad \\text{Power} = 1 - \\beta',
          decoder: [
            { symbolLatex: 'p\\text{-value}', fullName: 'Observed Marginal Significance', explanation: 'Smallest alpha at which H_0 would be rejected ("If p is low, H_0 must go")' },
            { symbolLatex: '1 - \\beta', fullName: 'Statistical Power', explanation: 'Rises when alpha increases, true effect size increases, or sample size n increases' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm7-ex-power',
          title: 'Computing Test Power & Interpreting Alpha vs. Beta Trade-Off',
          given:
            'A hypothesis test at alpha = 0.05 has a Type II error probability beta = 0.18. Calculate the Power of the test in %.',
          steps: [
            'Power = $1 - \\beta = 1 - 0.18 = 0.82 = 82.0\\%$.',
            'Decreasing $\\alpha$ from $0.05$ to $0.01$ (for fixed $n$) increases $\\beta$ and lowers Power. Only **increasing sample size $n$** lowers BOTH $\\alpha$ and $\\beta$ simultaneously.',
          ],
          answer: '82.0%',
          numericValue: 82.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm7_ex_power',
        },
      ],
      implicationAndInference:
        'Never say "we accept H_0"—statistical evidence only lets us "reject H_0" or "fail to reject H_0." Economic significance (after transaction costs, taxes, and risk) is separate from statistical significance: a tiny 0.05% gross alpha can be statistically significant with n = 10,000 days yet economically worthless after fees.',
      closestCousinComparison: {
        cousinName: 'Type I Error (alpha) vs. Type II Error (beta)',
        howTheyDiffer:
          'Type I (alpha) = false positive (rejecting a true H_0; convicting an innocent person). Type II (beta) = false negative (failing to reject a false H_0; letting a guilty person go free).',
        whenToUseWhich:
          'For fixed n, lowering alpha raises beta; only collecting a larger sample size n improves both simultaneously.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Quick Power & Rejection Comparison',
          steps: [
            'Compute 1 - beta = (multiply by 100 for % Power)',
            'Decision rule: compare |Test Stat| > |Critical Value| OR p-value < alpha -> Reject H_0',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Putting Strict Inequality (> or !=) Inside H_0',
          description:
            'The hypothesis you want to PROVE (e.g., "manager mean return exceeds 8%") ALWAYS goes into H_a (mu > 8%), leaving equality inside H_0 (mu <= 8%).',
        },
      ],
    },
    {
      id: 'm7-tests-means',
      title: '4. Master Tests 1–3: Single Mean, Two Independent Means & Matched Pairs',
      abbreviationsAndSymbols: [
        {
          symbol: '\\bar{d},\\; s_d',
          fullName: 'Mean & Sample SD of Paired Differences',
          meaning: 'Sample average and SD of paired differences d_i = X_1i - X_2i.',
        },
        {
          symbol: 's_p^2',
          fullName: 'Pooled Variance Estimate',
          meaning: 'Weighted average of two independent sample variances assuming equal population variances.',
        },
      ],
      whyNeeded:
        'Testing mean returns is the bread-and-butter of performance attribution: checking if one fund beats a benchmark (Test 1), whether two independent fund styles have different average returns (Test 2), or whether a portfolio beat its own benchmark month-by-month on a paired basis (Test 3).',
      financeDeskScenario:
        'A quant analyst tests 36 monthly excess returns of a systematic strategy averaging x-bar = 9.20% (vs. benchmark mu_0 = 8.00%) with sample SD s = 2.40%. Dividing by raw s = 2.40% gives a misleading t = 0.50; dividing properly by Standard Error s / sqrt(36) = 0.40% gives t = 3.00 and decisively rejects H_0.',
      formulasAndDecoder: [
        {
          label: 'Test 1 (Single Mean), Test 2 (Two Independent Means) & Test 3 (Matched Pairs)',
          formulaLatex: 't_{\\text{1-sample}} = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}}, \\qquad t_{\\text{pooled}} = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{s_p^2}{n_1} + \\frac{s_p^2}{n_2}}}, \\qquad t_{\\text{paired}} = \\frac{\\bar{d} - \\mu_{d0}}{s_d / \\sqrt{n}}',
          decoder: [
            { symbolLatex: 's / \\sqrt{n}', fullName: 'Standard Error of Sample Mean', explanation: 'MUST divide sample SD by sqrt(n) before computing t!' },
            { symbolLatex: 's_p^2', fullName: 'Pooled Variance', explanation: '((n1 - 1)s1^2 + (n2 - 1)s2^2) / (n1 + n2 - 2); used only when equal variances assumed' },
            { symbolLatex: 'df', fullName: 'Degrees of Freedom', explanation: 'n - 1 (single & paired); n1 + n2 - 2 (pooled two-sample)' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm7-ex-tstat-single',
          title: 'One-Sample t-Test for Population Mean (SE First!)',
          given:
            'Over n = 36 months, a fund achieves sample mean 9.20% with sample SD s = 2.40%. Test H_0: mu <= 8.00% vs. H_a: mu > 8.00%. Compute the t-statistic.',
          steps: [
            'CRITICAL FIRST STEP — Compute Standard Error: $SE = \\frac{s}{\\sqrt{n}} = \\frac{2.40\\%}{\\sqrt{36}} = \\frac{2.40\\%}{6} = 0.40\\%$.',
            'Compute t-statistic: $t = \\frac{\\bar{X} - \\mu_0}{SE} = \\frac{9.20\\% - 8.00\\%}{0.40\\%} = \\frac{1.20\\%}{0.40\\%} = 3.00$.',
            'With $df = 35$ and one-tailed $\\alpha = 0.05$ ($t_{\\text{crit}} \\approx 1.690$), $3.00 > 1.690 \\implies$ Reject $H_0$.',
          ],
          answer: '3.00',
          numericValue: 3.0,
          tolerance: 0.01,
          unit: 't',
          verifyKey: 'm7_ex_tstat_single',
        },
        {
          id: 'm7-ex-matched-pairs',
          title: 'Matched-Pairs t-Test on Monthly Return Differences',
          given:
            'Across n = 16 paired months, mean return difference (Fund - Index) is d-bar = 1.50% with sample SD of differences s_d = 3.00%. Test H_0: mu_d = 0. Compute the paired t-statistic.',
          steps: [
            'Compute Standard Error of paired differences: $SE_d = \\frac{s_d}{\\sqrt{n}} = \\frac{3.00\\%}{\\sqrt{16}} = \\frac{3.00\\%}{4} = 0.75\\%$.',
            'Compute paired t-statistic: $t = \\frac{1.50\\% - 0}{0.75\\%} = 2.00$ ($df = 16 - 1 = 15$).',
          ],
          answer: '2.00',
          numericValue: 2.0,
          tolerance: 0.01,
          unit: 't',
          verifyKey: 'm7_ex_matched_pairs',
        },
      ],
      implicationAndInference:
        'Whenever two series are measured over the exact same calendar periods (e.g., Growth vs. Value returns in the same 16 quarters), they share common market shocks and are dependent—matched pairs is mandatory.',
      closestCousinComparison: {
        cousinName: 'Two Independent Means (Pooled vs. Welch) vs. Matched Pairs',
        howTheyDiffer:
          'Independent tests compare two unrelated groups (df = n1 + n2 - 2 if pooled equal-variance, or Welch modified df if unequal variance). Matched pairs differences paired items first and runs a single 1-sample t-test on d_i (df = n - 1 pairs).',
        whenToUseWhich:
          'Use Matched Pairs whenever observations come in natural pairs (same periods, same firms before/after); use Independent Means only for separate, uncorrelated samples.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'One-Sample / Matched-Pairs t-Statistic',
          steps: [
            's / ( n sqrt ) = -> STO 1 (stores Standard Error FIRST!)',
            '( x-bar - mu_0 ) / RCL 1 = (reads exact t-statistic)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'ACTIVE MISTAKE ALERT (Pending Recap — Step 12 Q1): Dividing by Raw s Instead of SE = s / sqrt(n)',
          description:
            'In Step 12 Q1, dividing 0.60% directly by raw s = 1.80% gave t = 0.33 (wrongly failing to reject H_0). ALWAYS compute SE = s / sqrt(n) FIRST (1.80% / sqrt(36) = 0.30%), then divide: 0.60% / 0.30% = 2.00 > 1.690 -> Reject H_0!',
          mistakeId: '2026-12-25-quant-m7b-step-12-q1',
        },
      ],
    },
    {
      id: 'm7-tests-variances',
      title: '5. Master Tests 4–5: Variance Tests (Chi-Square & F-Test)',
      abbreviationsAndSymbols: [
        {
          symbol: '\\chi^2',
          fullName: 'Chi-Square Test Statistic',
          meaning: 'Right-skewed non-negative test statistic used for single variance and contingency tables.',
        },
        {
          symbol: 'F',
          fullName: 'F-Test Statistic',
          meaning: 'Ratio of two independent sample variances (always placing the larger sample variance in the numerator).',
        },
      ],
      whyNeeded:
        'Risk managers do not just test expected return—they must verify whether a fund breached its target volatility limit (single variance chi-square test) or whether two trading regimes have significantly different volatility (two-variance F-test).',
      financeDeskScenario:
        'A risk mandate caps volatility at sigma_0 = 5.0%. Over n = 21 weeks, realized sample SD rises to s = 6.0%. Using the chi-square test (squaring both SDs first!), the risk officer obtains chi2 = 20 * 36 / 25 = 28.80 to test against the right-tail critical value.',
      formulasAndDecoder: [
        {
          label: 'Test 4 (Single Variance Chi-Square) & Test 5 (Two Variances F-Test)',
          formulaLatex: '\\chi^2 = \\frac{(n - 1) s^2}{\\sigma_0^2} \\; (df = n - 1), \\qquad F = \\frac{s_1^2}{s_2^2} \\; (s_1^2 \\ge s_2^2,\\; df_1 = n_1 - 1,\\; df_2 = n_2 - 1)',
          decoder: [
            { symbolLatex: 's^2, \\sigma_0^2', fullName: 'Sample & Hypothesized Variances', explanation: 'Must be VARIANCES (SD squared)—never plug raw SDs directly!' },
            { symbolLatex: 's_1^2 \\ge s_2^2', fullName: 'Larger Variance Numerator Rule', explanation: 'Ensures F >= 1.00 so you only check the upper critical F-table value' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm7-ex-chi2-var',
          title: 'Single-Variance Chi-Square Test Statistic',
          given:
            'Over n = 21 weeks, a portfolio has sample SD s = 6.0%. Test H_0: sigma^2 <= 25.0 (i.e., sigma_0 = 5.0%). Compute the chi-square statistic.',
          steps: [
            'Square standard deviations to get variances: $s^2 = 6.0^2 = 36.0$, $\\sigma_0^2 = 5.0^2 = 25.0$.',
            'Compute $\\chi^2 = \\frac{(21 - 1) \\times 36.0}{25.0} = \\frac{20 \\times 36.0}{25.0} = \\frac{720}{25.0} = 28.80$ ($df = 20$).',
          ],
          answer: '28.80',
          numericValue: 28.8,
          tolerance: 0.01,
          unit: 'chi2',
          verifyKey: 'm7_ex_chi2_var',
        },
        {
          id: 'm7-ex-f-var',
          title: 'Two-Variance F-Test Statistic',
          given:
            'Period 1 (n1 = 16) has sample SD s1 = 12.0%. Period 2 (n2 = 13) has sample SD s2 = 8.0%. Compute the F-statistic for equality of variances.',
          steps: [
            'Square both SDs and put the larger variance on top: $s_1^2 = 12.0^2 = 144.0$, $s_2^2 = 8.0^2 = 64.0$.',
            'Compute $F = \\frac{144.0}{64.0} = 2.25$ with $df_1 = 15$ (numerator) and $df_2 = 12$ (denominator).',
          ],
          answer: '2.25',
          numericValue: 2.25,
          tolerance: 0.01,
          unit: 'F',
          verifyKey: 'm7_ex_f_var',
        },
      ],
      implicationAndInference:
        'Because both chi-square and F tests rely heavily on normal-tail assumptions, non-normal leptokurtic returns can distort rejection rates. For two-tailed F-tests at alpha = 5%, look up the upper alpha/2 = 2.5% F-table value when using the F >= 1 convention.',
      closestCousinComparison: {
        cousinName: 'Chi-Square Variance Test vs. F-Test',
        howTheyDiffer:
          'Chi-Square compares ONE sample variance to a fixed benchmark sigma_0^2. F-Test compares TWO independent sample variances s1^2 and s2^2.',
        whenToUseWhich:
          'Count how many sample variances appear in the prompt: 1 sample -> Chi-Square; 2 samples -> F-test.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Square Standard Deviations First for Chi2 & F',
          steps: [
            'For Chi2: ( n - 1 ) * s x^2 / sigma_0 x^2 =',
            'For F: larger_s x^2 / smaller_s x^2 =',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Forgetting to Square Standard Deviations (s vs. s^2)',
          description:
            'The most frequent slip on variance tests is plugging s = 6% and sigma_0 = 5% without squaring them! Always hit x^2 on both numerator and denominator.',
        },
      ],
    },
    {
      id: 'm7-tests-corr-contingency-nonparam',
      title: '6. Master Tests 6–7: Correlation t-Test, Contingency Chi-Square & Non-Parametric Tests',
      abbreviationsAndSymbols: [
        {
          symbol: 'r_s',
          fullName: 'Spearman Rank Correlation Coefficient',
          meaning: 'Non-parametric correlation computed on observation ranks (robust to outliers and non-normality).',
        },
        {
          symbol: 'O_{ij},\\; E_{ij}',
          fullName: 'Observed & Expected Cell Frequencies',
          meaning: 'Actual cell count vs. expected count (Row_i * Col_j / N) under independence.',
        },
      ],
      whyNeeded:
        'Testing whether a correlation of 0.50 over 29 months is real or noise requires Test 6; testing whether categorical classifications (e.g., ESG tier vs. sector) are independent requires Test 7; and when financial data are ordinal ranks or severely skewed/outlier-heavy, non-parametric tests replace parametric assumptions.',
      financeDeskScenario:
        'An analyst measures sample correlation r = 0.50 between value-factor returns and bond yields across n = 29 quarters, obtaining t = 3.00 (df = 27). Separately, she checks whether 100 ESG funds are independent across High/Low fee tiers using a 2x2 contingency table.',
      formulasAndDecoder: [
        {
          label: 'Test 6 (Correlation t-Test) & Test 7 (Contingency Table Chi-Square)',
          formulaLatex: 't = \\frac{r \\sqrt{n - 2}}{\\sqrt{1 - r^2}} \\; (df = n - 2), \\qquad \\chi^2 = \\sum_{i,j} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}} \\; (df = (r - 1)(c - 1))',
          decoder: [
            { symbolLatex: 'n - 2', fullName: 'Correlation Degrees of Freedom', explanation: 'Two parameters estimated across (X, Y) pairs' },
            { symbolLatex: 'E_{ij}', fullName: 'Expected Cell Count', explanation: 'Row_i Total * Column_j Total / Grand Total N' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm7-ex-corr-t',
          title: 'Testing Significance of Sample Correlation (H_0: rho = 0)',
          given:
            'Over n = 29 quarters, sample correlation between two asset classes is r = 0.50. Compute the t-test statistic for H_0: rho = 0.',
          steps: [
            'Compute numerator: $r \\sqrt{n - 2} = 0.50 \\times \\sqrt{29 - 2} = 0.50 \\times \\sqrt{27}$.',
            'Compute denominator: $\\sqrt{1 - r^2} = \\sqrt{1 - 0.25} = \\sqrt{0.75}$.',
            'Divide: $t = \\frac{0.50 \\times \\sqrt{27}}{\\sqrt{0.75}} = 0.50 \\times \\sqrt{\\frac{27}{0.75}} = 0.50 \\times \\sqrt{36} = 0.50 \\times 6 = 3.00$ ($df = 27$).',
          ],
          answer: '3.00',
          numericValue: 3.0,
          tolerance: 0.01,
          unit: 't',
          verifyKey: 'm7_ex_corr_t',
        },
        {
          id: 'm7-ex-contingency',
          title: '2x2 Contingency Table Chi-Square Test of Independence',
          given:
            'Out of N = 100 funds: Active-Outperform O_11 = 30, Active-Underperform O_12 = 20 (row total 50); Passive-Outperform O_21 = 10, Passive-Underperform O_22 = 40 (row total 50). Column totals: Outperform = 40, Underperform = 60. Compute chi-square.',
          steps: [
            'Expected counts $E_{ij} = \\frac{\\text{Row} \\times \\text{Col}}{100}$: $E_{11} = \\frac{50 \\times 40}{100} = 20$, $E_{12} = \\frac{50 \\times 60}{100} = 30$, $E_{21} = 20$, $E_{22} = 30$.',
            'Squared deviations divided by $E_{ij}$: $\\frac{(30-20)^2}{20} + \\frac{(20-30)^2}{30} + \\frac{(10-20)^2}{20} + \\frac{(40-30)^2}{30} = 5.00 + 3.3333 + 5.00 + 3.3333 = 16.67$.',
            'Degrees of freedom: $df = (2 - 1)(2 - 1) = 1$. Since $16.67 > 3.841$ ($\\alpha = 5\\%$), reject independence.',
          ],
          answer: '16.67',
          numericValue: 16.6667,
          tolerance: 0.02,
          unit: 'chi2',
          verifyKey: 'm7_ex_contingency',
        },
      ],
      implicationAndInference:
        'Use Non-Parametric tests (such as Spearman rank correlation r_s, Mann-Whitney U, or Wilcoxon signed-rank) whenever: (1) data are ranked/ordinal (e.g., analyst star ratings 1–5), (2) parametric normality/variance assumptions fail in small samples or severe outliers distort Pearson r, or (3) the question tests something other than a specific numerical parameter.',
      closestCousinComparison: {
        cousinName: 'Pearson Correlation (r) vs. Spearman Rank Correlation (r_s)',
        howTheyDiffer:
          'Pearson r measures linear correlation on raw numerical values (sensitive to outliers and assumes bivariate normality for testing). Spearman r_s converts values to ranks 1..n first and measures monotonic relationship.',
        whenToUseWhich:
          'Use Pearson r for continuous normal return pairs; use Spearman r_s when data are ranked/ordinal or contain extreme outliers.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Correlation t-Test on TI BA II Plus',
          steps: [
            '( n - 2 ) sqrt * r = -> STO 1',
            '( 1 - r x^2 ) sqrt = -> STO 2',
            'RCL 1 / RCL 2 =',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Two-Tailed vs. One-Tailed Contingency Chi-Square Trap',
          description:
            'A Contingency Table Chi-Square test of independence is ALWAYS right-tailed (upper tail only), because any discrepancy (O - E)^2 > 0 pushes the statistic strictly upward.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Standard Error & Square-Root Law',
      formulaLatex: 's_{\\bar{X}} = \\frac{s}{\\sqrt{n}}',
      ruleOfThumb: 'Quadruple n to cut SE in half; CLT holds for n >= 30.',
    },
    {
      concept: 'Z vs. Student t CI',
      formulaLatex: '\\bar{X} \\pm t_{\\alpha/2, n-1} \\frac{s}{\\sqrt{n}}',
      ruleOfThumb: 'Unknown sigma -> use Student t (df = n - 1).',
    },
    {
      concept: 'Errors & Power',
      formulaLatex: '\\text{Power} = 1 - \\beta',
      ruleOfThumb: 'Type I (alpha) = false positive; Type II (beta) = false negative. Bigger n cuts BOTH.',
    },
    {
      concept: 'Single Mean & Paired t-Tests',
      formulaLatex: 't = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}}, \\; df = n - 1',
      ruleOfThumb: 'ACTIVE RULE: Compute SE = s / sqrt(n) FIRST before dividing!',
    },
    {
      concept: 'Variance Chi-Square & F-Test',
      formulaLatex: '\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2}, \\; F = \\frac{s_1^2}{s_2^2}',
      ruleOfThumb: 'Square SDs first; put larger variance on top for F >= 1.',
    },
    {
      concept: 'Correlation t & Contingency Chi2',
      formulaLatex: 't = \\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}, \\; df=(r-1)(c-1)',
      ruleOfThumb: 'Use Spearman r_s (non-parametric) for ranks, non-normal small samples, or outliers.',
    },
  ],
  recallQuestions: [
    {
      id: 'm7-rq-1',
      prompt:
        'A portfolio of n = 36 months posts a mean return of 10.80% with a sample standard deviation of 2.40%. Testing H_0: mu <= 10.00% against H_a: mu > 10.00% (critical t = 1.690), what is the correct t-statistic?',
      hint: 'Remember the Step 12 Q1 rule: compute Standard Error SE = s / sqrt(n) FIRST, never divide by raw s!',
      choices: ['0.33', '1.69', '2.00', '3.33'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '2.00 (Reject H_0)',
      numericValue: 2.0,
      tolerance: 0.01,
      explanation:
        'First compute Standard Error: SE = 2.40% / sqrt(36) = 2.40% / 6 = 0.40%. Then t = (10.80% - 10.00%) / 0.40% = 0.80% / 0.40% = 2.00 > 1.690 -> Reject H_0. (Dividing by raw s=2.40% wrongly yields 0.33.)',
      verifyKey: 'm7_rq_tstat_single',
    },
    {
      id: 'm7-rq-2',
      prompt:
        'An analyst tests whether Strategy A volatility differs from Strategy B volatility. Sample A (n = 16) has sample standard deviation 15.0%, and Sample B (n = 21) has sample standard deviation 10.0%. Using the F >= 1 convention, what is the F-test statistic?',
      hint: 'Square both standard deviations to get variances, placing the larger variance in the numerator.',
      choices: ['1.50', '2.00', '2.25', '3.00'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '2.25',
      numericValue: 2.25,
      tolerance: 0.01,
      explanation:
        'Convert SDs to variances: s_A^2 = 15.0^2 = 225 and s_B^2 = 10.0^2 = 100. Placing the larger variance on top: F = 225 / 100 = 2.25 (df1 = 15, df2 = 20). (Dividing raw SDs wrongly gives 1.50.)',
      verifyKey: 'm7_rq_f_var',
    },
    {
      id: 'm7-rq-3',
      prompt:
        'A researcher currently has a sample of n = 25 observations yielding a Standard Error of 2.00%. How many total observations are needed to reduce the Standard Error to 1.00% (assuming sample SD stays constant)?',
      hint: 'Use the Square-Root-of-n Law: to cut SE in half, multiply n by 2^2 = 4.',
      choices: ['50 observations', '75 observations', '100 observations', '125 observations'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '100 observations',
      numericValue: 100,
      tolerance: 0.01,
      explanation:
        'Because SE = s / sqrt(n), cutting SE by half (from 2.00% to 1.00%) requires doubling sqrt(n), which means quadrupling sample size n: 4 * 25 = 100 observations.',
      verifyKey: 'm7_rq_se_quad',
    },
  ],
};
