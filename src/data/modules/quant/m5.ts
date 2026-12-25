import type { RichStudyModule } from '../../../types/study';

export const m5: RichStudyModule = {
  id: 'quant-m5',
  subjectId: 'quant',
  code: 'm5',
  displayCode: 'M5',
  title: 'Statistical Characteristics of Asset Returns',
  subtitle:
    'Outlier-resistant means, dispersion & downside risk (with n−1 errata), skewness & kurtosis shape, and sample covariance/correlation',
  finTreeTimestamp: '2:25:31 – 3:53:44 (LM3 Parts 1–2, skip Break 2:48:51–3:03:59)',
  widgetIds: ['skew-kurtosis'],
  bigPictureStory:
    'Suppose you sit on a multi-asset equity research desk reviewing ten years of monthly fund returns before allocating $250 million of pension capital. Looking at the arithmetic average return alone is dangerously misleading: two funds can both average 10% per year, yet one achieves it smoothly while the other hides severe left-tail crash risk, fat tails (leptokurtosis), and a wild 2020 outlier that distorts the mean. On top of that, standard deviation treats a +30% upside surprise the same as a −30% drawdown, whereas institutional risk committees care asymmetrically about shortfall below a Minimum Acceptable Return (MAR). Finally, no single asset lives in isolation—you need covariance and correlation to measure whether two sleeves diversify each other or crash together when markets stress.',
  comparisonTable: {
    title: 'Central Tendency, Dispersion & Shape Measures — Side-by-Side Comparison',
    headers: ['Measure', 'Formula / Core Idea', 'Outlier Sensitivity', 'Primary Desk Use'],
    rows: [
      [
        'Arithmetic Mean ($\\bar{X}$)',
        '$\\frac{\\sum X_i}{n}$',
        'High (pulled toward extreme values)',
        'Unbiased estimate of single-period expected return',
      ],
      [
        'Trimmed Mean',
        'Drop top & bottom $x\\%$ of observations, then average remaining $n_{trim}$',
        'Low (deletes extremes; reduces $n$)',
        'Robust benchmark estimate when bad ticks/outliers exist',
      ],
      [
        'Winsorized Mean',
        'Replace top & bottom $x\\%$ extremes with nearest interior bounds, keep $n$ fixed',
        'Low (caps extremes without shrinking $n$)',
        'Preserves sample size while taming data spikes',
      ],
      [
        'Sample Standard Deviation ($s$)',
        '$\\sqrt{\\frac{\\sum (X_i - \\bar{X})^2}{n - 1}}$',
        'High (squaring amplifies outliers)',
        'Symmetric total volatility around the sample mean',
      ],
      [
        'Coefficient of Variation ($CV$)',
        '$\\frac{s}{\\bar{X}}$',
        'High (inherits $s$ and $\\bar{X}$ sensitivity)',
        'Risk per unit of return across funds with different scales ($\\bar{X} > 0$)',
      ],
      [
        'Sample Target Downside Deviation ($s_{\\text{Target}}$)',
        '$\\sqrt{\\frac{\\sum_{X_i < B} (X_i - B)^2}{n - 1}}$',
        'Focused solely on shortfalls below target $B$',
        'Asymmetric downside risk (Sortino denominator); divides by total $n-1$',
      ],
      [
        'Excess Kurtosis',
        '$\\text{Kurtosis} - 3$',
        'Very high (4th-power deviations)',
        'Detects fat tails / crash frequency vs. Normal ($0$ baseline)',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'M5 Decision Flowchart: If the Question Says X -> Pick Method Y',
    rules: [
      {
        id: 'm5-rule-winsor-trim',
        domain: 'Dispersion & Shape',
        conceptId: 'm5-central-tendency-outliers',
        ifQuestionSays: 'Compute a mean after replacing extreme outliers with boundary values (keeping n unchanged)',
        pickMethod: 'Winsorized Mean (replace extremes; contrast with Trimmed Mean which deletes them)',
        formulaLatex: '\\bar{X}_{\\text{Winsorized}} = \\frac{\\sum_{i=1}^{n} X_i^{\\text{capped}}}{n}',
        why: 'Winsorizing clamps the lowest and highest x% to the nearest non-extreme interior values so sample size n stays intact.',
        tiTip: 'Sort data first, swap the extreme slots with the adjacent interior values, then enter all n numbers into DATA/STAT 1-V.',
        keyWatchout: 'Do not confuse Trimmed (deletes observations, shrinks n) with Winsorized (replaces observations, preserves n).',
      },
      {
        id: 'm5-rule-cv',
        domain: 'Dispersion & Shape',
        conceptId: 'm5-dispersion-cv',
        ifQuestionSays: 'Compare relative risk per unit of return across portfolios with different average returns',
        pickMethod: 'Coefficient of Variation (CV)',
        formulaLatex: 'CV = \\frac{s}{\\bar{X}}',
        why: 'Raw standard deviation cannot fairly compare a 4%-return bond fund with a 16%-return equity fund; dividing by mean standardizes risk per 1% of return.',
        tiTip: 'Read Sx and x-bar from 2ND -> 8 (STAT 1-V), then divide Sx by x-bar.',
        keyWatchout: 'Lower CV is better when mean > 0. CV is meaningless/invalid if the mean return is zero or negative.',
      },
      {
        id: 'm5-rule-target-dd',
        domain: 'Dispersion & Shape',
        conceptId: 'm5-target-downside-deviation',
        ifQuestionSays: 'Compute sample target downside deviation (semideviation below target return B)',
        pickMethod: 'Sample Target Downside Deviation dividing by total (n - 1)',
        formulaLatex: 's_{\\text{Target}} = \\sqrt{\\frac{\\sum_{X_i < B} (X_i - B)^2}{n - 1}}',
        why: 'Only observations below target B contribute squared shortfalls to the numerator, while all n observations represent the full sampling horizon (n - 1 df).',
        tiTip: 'Manually square each (X_i - B) for X_i < B only, sum them, divide by (total n - 1), then press square root.',
        keyWatchout: 'CFA Exam Errata Trap: NEVER divide by population n or by the count of bad years—ALWAYS divide by total (n - 1)!',
      },
      {
        id: 'm5-rule-skew',
        domain: 'Dispersion & Shape',
        conceptId: 'm5-skewness-kurtosis',
        ifQuestionSays: 'Determine ordering of Mean, Median, and Mode given skewness or tail direction',
        pickMethod: 'Mean Chases the Tail Rule',
        formulaLatex: '\\text{Left Skew } (<0): \\text{Mean} < \\text{Median} < \\text{Mode} \\quad|\\quad \\text{Right Skew } (>0): \\text{Mode} < \\text{Median} < \\text{Mean}',
        why: 'Extreme tail observations pull the arithmetic mean strongly toward the long tail, pull the median slightly, and leave the peak (mode) anchored.',
        tiTip: 'Sketch the Skewness widget curve: whichever side has the longer tail is where the Mean sits.',
        keyWatchout: 'Negatively skewed asset returns carry frequent small gains and occasional severe crashes (Mean < Median < Mode).',
      },
      {
        id: 'm5-rule-kurtosis',
        domain: 'Dispersion & Shape',
        conceptId: 'm5-skewness-kurtosis',
        ifQuestionSays: 'Assess fat tails / extreme event risk from kurtosis or excess kurtosis',
        pickMethod: 'Excess Kurtosis vs. Normal Baseline of 3',
        formulaLatex: '\\text{Excess Kurtosis} = \\text{Kurtosis} - 3',
        why: 'A Normal distribution has total kurtosis = 3 (excess = 0, mesokurtic). Excess kurtosis > 0 (leptokurtic) signals fatter tails and higher crash probability.',
        tiTip: 'Always check whether the prompt gives Total Kurtosis (subtract 3) or already gives Excess Kurtosis (compare directly to 0).',
        keyWatchout: 'Leptokurtic = fatter tails and higher peak; Platykurtic = thinner tails and flatter peak.',
      },
      {
        id: 'm5-rule-cov-corr',
        domain: 'Dispersion & Shape',
        conceptId: 'm5-covariance-correlation',
        ifQuestionSays: 'Calculate sample covariance or sample correlation from paired X, Y return series',
        pickMethod: 'TI BA II Plus DATA/STAT in LIN Mode',
        formulaLatex: 'r_{XY} = \\frac{s_{XY}}{s_X s_Y}, \\qquad s_{XY} = r_{XY} \\cdot s_X \\cdot s_Y',
        why: 'Covariance is scale-dependent and unbounded; dividing by the product of sample standard deviations normalizes correlation strictly into [-1, +1].',
        tiTip: '2ND -> 7 (DATA), enter X01/Y01 pairs, then 2ND -> 8 (STAT) in LIN mode to read Sx, Sy, and r directly.',
        keyWatchout: 'Correlation misses nonlinear (e.g., U-shaped) relationships, distorts under outliers, and never proves causation.',
      },
    ],
  },
  concepts: [
    {
      id: 'm5-central-tendency-outliers',
      title: '1. Central Tendency & Outlier-Resistant Means (Trimmed vs. Winsorized)',
      abbreviationsAndSymbols: [
        {
          symbol: '\\bar{X}',
          fullName: 'Sample Arithmetic Mean',
          meaning: 'Sum of all sample observations divided by total sample size n.',
        },
        {
          symbol: 'n',
          fullName: 'Sample Size',
          meaning: 'Total number of observations in the return sample.',
        },
        {
          symbol: 'x\\%',
          fullName: 'Trimming / Winsorizing Percentage',
          meaning: 'Proportion of extreme observations removed (trimmed) or clamped (winsorized) from each tail.',
        },
      ],
      whyNeeded:
        'Equity and hedge fund return samples frequently contain bad price prints or once-in-a-decade crisis spikes. If an analyst feeds raw unadjusted data into an arithmetic mean, a single extreme outlier drags the center away from typical performance, distorting expected return forecasts and peer rankings.',
      financeDeskScenario:
        'An emerging-markets desk tracks 10-year annual returns for a frontier strategy that includes one −12% currency crisis year and one +46% post-crisis rebound year. Before setting baseline expectations for a client pitch, the analyst computes a 10% Winsorized mean so the two tail anomalies are dampened without throwing away 20% of the track record.',
      formulasAndDecoder: [
        {
          label: 'Sample Arithmetic Mean',
          formulaLatex: '\\bar{X} = \\frac{\\sum_{i=1}^{n} X_i}{n}',
          decoder: [
            { symbolLatex: '\\bar{X}', fullName: 'Sample Mean', explanation: 'Equal-weighted average of the n sample observations' },
            { symbolLatex: 'X_i', fullName: 'Observation i', explanation: 'Individual return or data point' },
            { symbolLatex: 'n', fullName: 'Sample Size', explanation: 'Total count of observations' },
          ],
        },
        {
          label: 'Trimmed Mean vs. Winsorized Mean (Symmetric x% per Tail)',
          formulaLatex: '\\bar{X}_{\\text{Trim}} = \\frac{\\sum_{i=k+1}^{n-k} X_{(i)}}{n - 2k}, \\qquad \\bar{X}_{\\text{Win}} = \\frac{k X_{(k+1)} + \\sum_{i=k+1}^{n-k} X_{(i)} + k X_{(n-k)}}{n}',
          decoder: [
            { symbolLatex: 'X_{(i)}', fullName: 'Order Statistic', explanation: 'Observations sorted from smallest X_(1) to largest X_(n)' },
            { symbolLatex: 'k', fullName: 'Tail Count per Side', explanation: 'Number of observations adjusted at each end (x% of n)' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm5-ex-winsorized',
          title: 'Computing a 10% Winsorized Mean vs. Trimmed Mean',
          given:
            'Ten sorted annual returns (%): -12.0, 2.0, 4.0, 6.0, 8.0, 9.0, 10.0, 12.0, 15.0, 46.0. Compute the 10% Winsorized mean (10% of 10 = 1 observation at each tail).',
          steps: [
            'Identify the extreme 1 observation at each end: lowest is $-12.0\\%$, highest is $46.0\\%$.',
            'Replace (clamp) $-12.0\\%$ with the adjacent interior minimum $2.0\\%$, and replace $46.0\\%$ with the adjacent interior maximum $15.0\\%$.',
            'Modified sample (still $n = 10$): $2.0, 2.0, 4.0, 6.0, 8.0, 9.0, 10.0, 12.0, 15.0, 15.0$.',
            'Sum = $2+2+4+6+8+9+10+12+15+15 = 83.0\\%$. Divide by $n = 10$: $\\bar{X}_{\\text{Win}} = 83.0 / 10 = 8.30\\%$. (Contrast: raw mean = $10.00\\%$; 10% trimmed mean drops $-12$ and $46$, averaging the middle 8 values = $66/8 = 8.25\\%$.)',
          ],
          answer: '8.30%',
          numericValue: 8.3,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm5_ex_winsorized',
        },
      ],
      implicationAndInference:
        'When the raw arithmetic mean diverges sharply from the median or Winsorized mean, the distribution is heavily skewed or outlier-contaminated. Always prefer the median or Winsorized mean for describing "typical" cross-sectional metrics (like P/E multiples across an index), while keeping the arithmetic mean for unbiased single-period expected return.',
      closestCousinComparison: {
        cousinName: 'Trimmed Mean vs. Winsorized Mean',
        howTheyDiffer:
          'A Trimmed Mean deletes k observations from each tail (shrinking sample size to n - 2k). A Winsorized Mean replaces those k tail values with the closest interior threshold values (keeping sample size at n).',
        whenToUseWhich:
          'Use Trimmed Mean when extreme points are confirmed data errors to discard; use Winsorized Mean when you want to keep full sample weighting while capping extreme tail influence.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Mean & Median in 1-Variable Stats',
          steps: [
            '2ND -> 7 (DATA) -> 2ND -> CE|C (CLR WORK)',
            'Enter each adjusted value X01, ENTER, down-arrow (leave Y=1), down-arrow X02 ...',
            '2ND -> 8 (STAT) -> verify 1-V mode (2ND -> ENTER SET if needed)',
            'Scroll down to n and x-bar (mean)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Trimmed vs. Winsorized Denominator Mix-Up',
          description:
            'If a question asks for a 10% Winsorized mean on 10 observations, the denominator stays 10 (not 8). Only Trimmed Mean shrinks the denominator to 8. Also confirm whether "10% trimmed" means 10% total (5% each tail) or 10% from each tail as stated in the prompt.',
        },
      ],
    },
    {
      id: 'm5-dispersion-cv',
      title: '2. Sample Dispersion & Coefficient of Variation (CV)',
      abbreviationsAndSymbols: [
        {
          symbol: 's^2',
          fullName: 'Sample Variance',
          meaning: 'Average squared deviation from the sample mean using n - 1 degrees of freedom.',
        },
        {
          symbol: 's \\text{ (or } S_x\\text{)}',
          fullName: 'Sample Standard Deviation',
          meaning: 'Square root of sample variance; expressed in the same units (%) as returns.',
        },
        {
          symbol: '\\sigma \\text{ (or } \\sigma_x\\text{)}',
          fullName: 'Population Standard Deviation',
          meaning: 'Dispersion across an entire population, dividing squared deviations by N.',
        },
        {
          symbol: 'CV',
          fullName: 'Coefficient of Variation',
          meaning: 'Ratio of standard deviation to mean return (risk per unit of return).',
        },
      ],
      whyNeeded:
        'Knowing an average return of 12% means nothing without knowing how wide the ride is. Standard deviation quantifies total dispersion in return units (%), while the Coefficient of Variation allows apples-to-apples risk-efficiency comparisons when two portfolios have very different average returns.',
      financeDeskScenario:
        'A wealth advisor is comparing two sleeve finalists: Fund Alpha averages 9.0% with 13.5% volatility, while Fund Beta averages 12.0% with 14.4% volatility. Raw volatility makes Alpha look safer, but dividing volatility by mean return reveals Beta delivers less risk per unit of return.',
      formulasAndDecoder: [
        {
          label: 'Sample Variance & Standard Deviation',
          formulaLatex: 's^2 = \\frac{\\sum_{i=1}^{n} (X_i - \\bar{X})^2}{n - 1}, \\qquad s = \\sqrt{s^2}',
          decoder: [
            { symbolLatex: 's^2', fullName: 'Sample Variance', explanation: 'Unbiased estimator of population variance using Bessel correction (n - 1)' },
            { symbolLatex: 's', fullName: 'Sample Standard Deviation', explanation: 'Dispersion in original units (e.g., %); denoted Sx on TI BA II Plus' },
            { symbolLatex: 'n - 1', fullName: 'Degrees of Freedom', explanation: 'Prevents downward bias when sample mean x-bar replaces true population mean mu' },
          ],
        },
        {
          label: 'Coefficient of Variation (CV)',
          formulaLatex: 'CV = \\frac{s}{\\bar{X}}',
          decoder: [
            { symbolLatex: 'CV', fullName: 'Coefficient of Variation', explanation: 'Dimensionless ratio measuring dispersion per unit of expected return' },
            { symbolLatex: 's', fullName: 'Sample Standard Deviation', explanation: 'Volatility in % or currency units' },
            { symbolLatex: '\\bar{X}', fullName: 'Sample Mean', explanation: 'Must be strictly positive for CV ranking to be valid' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm5-ex-cv',
          title: 'Comparing Two Funds Using Coefficient of Variation',
          given:
            'Fund Alpha has mean return 9.0% and sample SD 13.5%. Fund Beta has mean return 12.0% and sample SD 14.4%. Calculate the CV of the more risk-efficient fund (lower CV).',
          steps: [
            'Compute Fund Alpha CV: $CV_{\\text{Alpha}} = \\frac{13.5\\%}{9.0\\%} = 1.50$.',
            'Compute Fund Beta CV: $CV_{\\text{Beta}} = \\frac{14.4\\%}{12.0\\%} = 1.20$.',
            'Compare: $1.20 < 1.50$, so Fund Beta carries less total risk per unit of return and is more risk-efficient.',
          ],
          answer: '1.20 (Fund Beta)',
          numericValue: 1.2,
          tolerance: 0.01,
          unit: 'ratio',
          verifyKey: 'm5_ex_cv',
        },
      ],
      implicationAndInference:
        'A lower CV always indicates superior risk efficiency (fewer units of standard deviation per unit of return) as long as the mean is positive. Note that Sharpe Ratio is the conceptual cousin using excess return (R - Rf) in the numerator instead of raw mean return in the denominator.',
      closestCousinComparison: {
        cousinName: 'Sample Standard Deviation (Sx) vs. Population Standard Deviation (σx)',
        howTheyDiffer:
          'Sx divides by (n - 1) because the sample mean was estimated from the same sample; σx divides by N because every member of the entire population is observed.',
        whenToUseWhich:
          'Use Sx for almost all historical return samples (default in CFA Quant). Use σx only when explicitly told the data represent the entire population or an equal-probability state model.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Read Sx (Sample) vs. σx (Population) and Mean',
          steps: [
            '2ND -> 7 (DATA) -> 2ND -> CE|C (CLR WORK)',
            'Enter X01..X0n leaving Y=1 -> 2ND -> 8 (STAT) in 1-V mode',
            'Scroll to x-bar (mean), Sx (sample SD, n-1), and σx (population SD, n)',
            'For CV: divide Sx by x-bar directly',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Cleared Mistake Alert: Inverting CV or Picking Higher CV',
          description:
            'In Step 7 Q6, picking the fund with CV = 1.50 instead of 1.20 came from forgetting that CV = s / mean (not mean / s) and that LOWER CV means LESS risk per unit of return.',
          mistakeId: '2026-12-08-quant-m5a-step-7-q6',
        },
      ],
    },
    {
      id: 'm5-target-downside-deviation',
      title: '3. Target Downside Deviation (Semideviation) & FinTree Errata',
      abbreviationsAndSymbols: [
        {
          symbol: 's_{\\text{Target}}',
          fullName: 'Sample Target Downside Deviation',
          meaning: 'Sample root-mean-square of negative deviations below a chosen target return B, divided by total (n - 1).',
        },
        {
          symbol: 'B',
          fullName: 'Target Return (Benchmark / MAR)',
          meaning: 'Threshold return below which observations are penalized as downside shortfalls.',
        },
      ],
      whyNeeded:
        'Standard deviation penalizes a +35% rally identically to a −35% crash. Portfolio managers running hedge funds, options overlays, or endowment spending targets only care about volatility below their target threshold B—the exact risk measure that powers the Sortino Ratio.',
      financeDeskScenario:
        'An endowment board mandates a Minimum Acceptable Return of B = 4.0% per year to fund scholarships without eroding corpus. Over 5 years, a credit fund posts +10%, +6%, −2%, +8%, and −4%. Even though only 2 years missed the 4% target, risk reporting measures downside risk across the full 5-year track record (n − 1 = 4).',
      formulasAndDecoder: [
        {
          label: 'Sample Target Downside Deviation (CFA 2027 Standard)',
          formulaLatex: 's_{\\text{Target}} = \\sqrt{\\frac{\\sum_{\\text{for all } X_i < B} (X_i - B)^2}{n - 1}}',
          decoder: [
            { symbolLatex: 'X_i < B', fullName: 'Below-Target Filter', explanation: 'Only observations strictly below target B enter the numerator sum' },
            { symbolLatex: '(X_i - B)^2', fullName: 'Squared Shortfall', explanation: 'Observations >= B contribute 0 to the numerator' },
            { symbolLatex: 'n - 1', fullName: 'Total Sample Degrees of Freedom', explanation: 'Total sample size minus 1 (NOT population n, NOT count of bad observations!)' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm5-ex-target-dd',
          title: 'Sample Target Downside Deviation (Full n − 1 Denominator)',
          given:
            'Five annual returns (%): 10.0, 6.0, -2.0, 8.0, -4.0. Target return B = 4.0%. Calculate Sample Target Downside Deviation.',
          steps: [
            'Filter returns strictly below $B = 4.0\\%$: only $-2.0\\%$ and $-4.0\\%$ qualify. ($10.0\\%, 6.0\\%, 8.0\\%$ contribute $0$.)',
            'Compute squared shortfalls: $(-2.0 - 4.0)^2 = (-6.0)^2 = 36$; $(-4.0 - 4.0)^2 = (-8.0)^2 = 64$.',
            'Sum squared shortfalls: $36 + 64 = 100$.',
            'Divide by total $n - 1 = 5 - 1 = 4$ (FinTree Errata: do NOT divide by $n = 5$ or by $2$): $\\frac{100}{4} = 25$.',
            'Take square root: $s_{\\text{Target}} = \\sqrt{25} = 5.00\\%$.',
          ],
          answer: '5.00%',
          numericValue: 5.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm5_ex_target_dd',
        },
      ],
      implicationAndInference:
        'Target downside deviation is always smaller than (or equal to) total standard deviation around the same anchor because upside deviations are zeroed out. When a manager delivers right-skewed option payoffs, total SD exaggerates risk whereas target downside deviation reflects true shortfall danger.',
      closestCousinComparison: {
        cousinName: 'Sample Target Downside Deviation vs. Sample Semideviation',
        howTheyDiffer:
          'Target downside deviation sets an arbitrary external benchmark B (like 4% or Rf). Semideviation is the special case where B equals the sample mean x-bar.',
        whenToUseWhich:
          'Use target downside deviation when given an explicit MAR or threshold B; use semideviation when asked for downside dispersion relative to the sample mean.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Manual Target Downside Deviation (Never Use 1-V Sx Directly)',
          steps: [
            'Check each return X_i: if X_i < B, compute (X_i - B), press x^2, press +',
            'After summing all shortfalls, press = to get the numerator',
            'Press / (total n - 1) = (use total sample size minus 1)',
            'Press sqrt (square root key) for final s_Target',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'CRITICAL FinTree Errata & Cleared Mistake Alert: Divide by n − 1, NOT n',
          description:
            'The 2026 FinTree Session 4 video errata notes that the video divided by population n = 5 (giving 4.47% in Step 7 Q1). On the CFA exam, Sample Target Downside Deviation ALWAYS divides by total (n - 1) = 4, NOT n and NOT the count of below-target years!',
          mistakeId: '2026-12-08-quant-m5a-step-7-q1',
        },
      ],
    },
    {
      id: 'm5-skewness-kurtosis',
      title: '4. Distribution Shape: Skewness & Excess Kurtosis',
      abbreviationsAndSymbols: [
        {
          symbol: 'S_K',
          fullName: 'Sample Skewness',
          meaning: 'Standardized third central moment measuring asymmetry (0 = symmetric, >0 = right tail, <0 = left tail).',
        },
        {
          symbol: 'K_E',
          fullName: 'Excess Kurtosis',
          meaning: 'Total kurtosis minus 3 (Normal distribution baseline = 0). Positive values indicate fat tails.',
        },
      ],
      whyNeeded:
        'Mean and variance alone assume a symmetric bell curve—yet real financial markets crash faster than they rally and suffer "6-sigma" events far more often than a Normal curve predicts. Skewness warns you which tail is elongated, and Excess Kurtosis quantifies how thick those extreme tails are.',
      financeDeskScenario:
        'A credit-spread arbitrage fund earns steady +0.8% monthly carry 11 months a year, but drops −18% during liquidity freezes. Its distribution has negative skewness (Mean < Median < Mode) and high positive excess kurtosis (leptokurtic fat tails). A naive Normal model would vastly understate its Value at Risk.',
      formulasAndDecoder: [
        {
          label: 'Sample Skewness & Excess Kurtosis',
          formulaLatex: 'S_K \\approx \\frac{1}{n} \\sum_{i=1}^{n} \\frac{(X_i - \\bar{X})^3}{s^3}, \\qquad \\text{Excess Kurtosis} = \\text{Kurtosis} - 3',
          decoder: [
            { symbolLatex: '(X_i - \\bar{X})^3', fullName: 'Cubed Deviations', explanation: 'Odd power preserves sign (+ or -), revealing tail direction' },
            { symbolLatex: '3', fullName: 'Mesokurtic Normal Baseline', explanation: 'Total kurtosis of any Normal distribution is exactly 3' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm5-ex-excess-kurtosis',
          title: 'Classifying Tail Risk from Total Kurtosis',
          given:
            'A hedge fund return series has sample skewness of -0.85 and total sample kurtosis of 4.85. Compute its excess kurtosis and classify its shape.',
          steps: [
            'Subtract the Normal baseline of $3$: $\\text{Excess Kurtosis} = 4.85 - 3.00 = +1.85$.',
            'Since $+1.85 > 0$, the distribution is **leptokurtic** (fatter tails and sharper peak than a Normal distribution).',
            'Combined with negative skewness ($-0.85 < 0$), the fund has left-tail crash asymmetry ($\\text{Mean} < \\text{Median} < \\text{Mode}$) plus elevated extreme-event frequency.',
          ],
          answer: '1.85 (Leptokurtic)',
          numericValue: 1.85,
          tolerance: 0.01,
          unit: 'excess kurtosis',
          verifyKey: 'm5_ex_excess_kurtosis',
        },
      ],
      implicationAndInference:
        'Investors generally prefer positive skewness (capped downside, lottery-like upside) and low kurtosis (thin tails). Negative skewness combined with leptokurtosis signals "picking up nickels in front of a steamroller" risk.',
      closestCousinComparison: {
        cousinName: 'Leptokurtic vs. Platykurtic vs. Mesokurtic',
        howTheyDiffer:
          'Mesokurtic = Normal tail thickness (Excess Kurtosis = 0). Leptokurtic = fatter tails and narrower, taller peak (Excess Kurtosis > 0). Platykurtic = thinner tails and flatter peak (Excess Kurtosis < 0).',
        whenToUseWhich:
          'Use these terms when characterizing whether extreme tail events are more frequent (leptokurtic) or less frequent (platykurtic) than a Normal distribution.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Quick Excess Kurtosis Check',
          steps: [
            'Enter Total Kurtosis -> press - 3 =',
            'Result > 0 means Leptokurtic (fat tails); Result < 0 means Platykurtic (thin tails)',
            'For Skewness sign: compare Mean vs. Median (if Mean < Median -> negative skew)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Confusing Total Kurtosis (3) with Excess Kurtosis (0)',
          description:
            'If a CFA prompt states "Kurtosis = 2.6," Excess Kurtosis is 2.6 - 3 = -0.4 (platykurtic, thinner tails than Normal—NOT leptokurtic!). Always verify whether the word "excess" appears.',
        },
      ],
    },
    {
      id: 'm5-covariance-correlation',
      title: '5. Sample Covariance, Sample Correlation & 3 Correlation Limitations',
      abbreviationsAndSymbols: [
        {
          symbol: 's_{XY}',
          fullName: 'Sample Covariance',
          meaning: 'Unbounded measure of linear co-movement between X and Y, dividing cross-products by (n - 1).',
        },
        {
          symbol: 'r_{XY}',
          fullName: 'Sample Pearson Correlation Coefficient',
          meaning: 'Standardized linear co-movement bounded strictly between -1 and +1.',
        },
      ],
      whyNeeded:
        'Portfolio diversification hinges on how assets move relative to one another. Covariance tells you the sign and raw magnitude of linear co-movement (needed for portfolio variance), while correlation strips away unit scale so you can immediately judge relationship strength on a universal −1 to +1 scale.',
      financeDeskScenario:
        'A multi-strategy PM tests whether a defensive utility ETF moves together with a cyclical tech index over 5 quarters. Using TI BA II Plus LIN mode, she obtains correlation r = +0.8944, warning her that the ETF offers limited linear diversification during broad equity swings—while keeping watch for nonlinear regime shifts.',
      formulasAndDecoder: [
        {
          label: 'Sample Covariance & Sample Correlation',
          formulaLatex: 's_{XY} = \\frac{\\sum_{i=1}^{n} (X_i - \\bar{X})(Y_i - \\bar{Y})}{n - 1}, \\qquad r_{XY} = \\frac{s_{XY}}{s_X \\cdot s_Y}',
          decoder: [
            { symbolLatex: 's_{XY}', fullName: 'Sample Covariance', explanation: 'Positive if X and Y move above/below their means together; negative if opposite' },
            { symbolLatex: 'r_{XY}', fullName: 'Sample Correlation', explanation: 'Dimensionless, bounded in [-1, +1]; invariant to positive linear rescaling' },
            { symbolLatex: 's_X, s_Y', fullName: 'Sample Standard Deviations', explanation: 'Individual sample SDs (using n - 1)' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm5-ex-corr',
          title: 'Computing Sample Covariance & Sample Correlation',
          given:
            'Paired quarterly returns (%): (X, Y) = (2, 3), (4, 5), (6, 4), (8, 9), (10, 9). Calculate sample correlation r_XY.',
          steps: [
            'Means: $\\bar{X} = \\frac{2+4+6+8+10}{5} = 6$, $\\bar{Y} = \\frac{3+5+4+9+9}{5} = 6$.',
            'Cross-products $(X_i - 6)(Y_i - 6)$: $(-4)(-3) + (-2)(-1) + (0)(-2) + (2)(3) + (4)(3) = 12 + 2 + 0 + 6 + 12 = 32$.',
            'Sample covariance: $s_{XY} = \\frac{32}{5 - 1} = 8.00$.',
            'Sample SDs: $s_X = \\sqrt{\\frac{16+4+0+4+16}{4}} = \\sqrt{10} \\approx 3.1623$; $s_Y = \\sqrt{\\frac{9+1+4+9+9}{4}} = \\sqrt{8} \\approx 2.8284$.',
            'Sample correlation: $r_{XY} = \\frac{8.00}{\\sqrt{10} \\cdot \\sqrt{8}} = \\frac{8.00}{\\sqrt{80}} = 0.8944$.',
          ],
          answer: '0.8944',
          numericValue: 0.8944,
          tolerance: 0.005,
          unit: 'r',
          verifyKey: 'm5_ex_corr',
        },
      ],
      implicationAndInference:
        'Pearson correlation only measures straight-line co-movement. Three classic limitations on the CFA exam: (1) Nonlinearity (e.g., Y = X^2 gives r = 0 despite exact deterministic dependence), (2) Outlier distortion (one extreme pair can swing r from 0 to +0.9), and (3) Spurious correlation (two unrelated trending series appear correlated without causal link).',
      closestCousinComparison: {
        cousinName: 'Covariance vs. Correlation',
        howTheyDiffer:
          'Covariance ranges from -infinity to +infinity and changes if you switch from decimals to percentages (multiplies by 10,000!). Correlation is bounded in [-1, +1] and is unitless.',
        whenToUseWhich:
          'Use Correlation to interpret strength of linear association; use Covariance (or r * sX * sY) inside portfolio variance equations.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Sx, Sy, Correlation r, and Covariance s_XY via DATA/STAT LIN Mode',
          steps: [
            '2ND -> 7 (DATA) -> 2ND -> CE|C (CLR WORK)',
            'Enter X01 -> ENTER -> down-arrow -> Y01 -> ENTER -> down-arrow ... through X05, Y05',
            '2ND -> 8 (STAT) -> press 2ND -> ENTER (SET) repeatedly until display shows LIN',
            'Down-arrow to read Sx, Sy, and r; compute s_XY = r * Sx * Sy',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Leaving Calculator in 1-V Mode or Using σx instead of Sx',
          description:
            'If STAT stays in 1-V mode, it ignores Y values entirely! Switch to LIN mode (2ND -> ENTER SET) and always pair Sx and Sy (sample, n-1) with r when recovering sample covariance s_XY = r * Sx * Sy.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Winsorized vs. Trimmed Mean',
      formulaLatex: '\\text{Winsorized keeps } n;\\; \\text{Trimmed uses } n - 2k',
      ruleOfThumb: 'Winsorize = clamp extremes to interior bounds; Trim = delete extremes.',
    },
    {
      concept: 'Coefficient of Variation (CV)',
      formulaLatex: 'CV = \\frac{s}{\\bar{X}}',
      ruleOfThumb: 'Risk per unit of return; lower is better (requires positive mean).',
    },
    {
      concept: 'Sample Target Downside Deviation',
      formulaLatex: 's_{\\text{Target}} = \\sqrt{\\frac{\\sum_{X_i < B} (X_i - B)^2}{n - 1}}',
      ruleOfThumb: 'FinTree Errata: square only X_i < B, divide by TOTAL (n - 1).',
    },
    {
      concept: 'Skewness Mean-Median-Mode',
      formulaLatex: 'S_K < 0: \\bar{X} < \\text{Med} < \\text{Mode};\\; S_K > 0: \\text{Mode} < \\text{Med} < \\bar{X}',
      ruleOfThumb: 'Mean always chases the long tail; Mode stays at the peak.',
    },
    {
      concept: 'Excess Kurtosis',
      formulaLatex: 'K_E = \\text{Kurtosis} - 3',
      ruleOfThumb: 'Normal = 0 excess (3 total); >0 leptokurtic (fat tails), <0 platykurtic.',
    },
    {
      concept: 'Sample Covariance & Correlation',
      formulaLatex: 's_{XY} = \\frac{\\sum (X_i-\\bar{X})(Y_i-\\bar{Y})}{n-1},\\; r_{XY} = \\frac{s_{XY}}{s_X s_Y}',
      ruleOfThumb: 'Use TI DATA/STAT LIN mode; s_XY = r * Sx * Sy; r misses nonlinear/outliers.',
    },
  ],
  recallQuestions: [
    {
      id: 'm5-rq-1',
      prompt:
        'An analyst records 5 annual returns (%): 11.0, 8.0, -1.0, 15.0, and -8.0. Using a target return B = 4.0%, what is the Sample Target Downside Deviation?',
      hint: 'Only square shortfalls where X_i < 4.0%, and divide by total (n - 1) = 4, NOT 5 and NOT 2.',
      choices: ['5.81%', '6.50%', '9.19%', '5.00%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '6.50%',
      numericValue: 6.5,
      tolerance: 0.01,
      explanation:
        'Only -1.0% and -8.0% fall below B = 4.0%. Squared shortfalls: (-1 - 4)^2 + (-8 - 4)^2 = 25 + 144 = 169. Dividing by total (n - 1) = 4 gives 42.25, and sqrt(42.25) = 6.50%. (Dividing by n=5 wrongly yields 5.81%; dividing by 2 bad years wrongly yields 9.19%.)',
      verifyKey: 'm5_rq_target_dd',
    },
    {
      id: 'm5-rq-2',
      prompt:
        'Fund P has a mean return of 8.0% and sample standard deviation of 10.0%. Fund Q has a mean return of 15.0% and sample standard deviation of 16.5%. What is the Coefficient of Variation (CV) of the more risk-efficient fund?',
      hint: 'CV = s / mean; lower CV means less risk per unit of return.',
      choices: ['0.91', '1.10', '1.25', '1.50'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '1.10 (Fund Q)',
      numericValue: 1.1,
      tolerance: 0.01,
      explanation:
        'Fund P has CV = 10.0 / 8.0 = 1.25. Fund Q has CV = 16.5 / 15.0 = 1.10. Because lower CV indicates lower risk per unit of return, Fund Q is more risk-efficient with CV = 1.10.',
      verifyKey: 'm5_rq_cv',
    },
    {
      id: 'm5-rq-3',
      prompt:
        'A credit strategy exhibits frequent small positive months punctuated by rare, severe market drawdowns, yielding a total kurtosis of 5.2 and negative skewness. Which ordering and tail classification most accurately describe this return distribution?',
      hint: 'Mean chases the long left tail, and excess kurtosis = total kurtosis - 3.',
      choices: [
        'Mean < Median < Mode; platykurtic with excess kurtosis of 2.2',
        'Mode < Median < Mean; leptokurtic with excess kurtosis of 2.2',
        'Mean < Median < Mode; leptokurtic with excess kurtosis of 2.2',
        'Mean < Median < Mode; leptokurtic with excess kurtosis of 5.2',
      ],
      correctChoiceIndex: 2,
      correctAnswerDisplay: 'Mean < Median < Mode; leptokurtic with excess kurtosis of 2.2',
      explanation:
        'Severe left-tail drawdowns create negative skewness, pulling the Mean below the Median and Mode (Mean < Median < Mode). Excess kurtosis = 5.2 - 3.0 = +2.2 > 0, classifying the distribution as leptokurtic (fat tails).',
    },
  ],
};
