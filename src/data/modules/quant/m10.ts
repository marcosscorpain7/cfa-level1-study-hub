import type { RichStudyModule } from '../../../types/study';

export const m10: RichStudyModule = {
  id: 'quant-m10',
  subjectId: 'quant',
  code: 'm10',
  displayCode: 'M10',
  title: 'Applications of Simple Linear Regression in Finance',
  subtitle:
    'Ordinary Least Squares (OLS) slope & intercept, ANOVA decomposition (SST = SSR + SSE), R-squared, F-stat & slope t-test, prediction standard error, L-I-N-E assumptions, functional forms (Log-Lin / Lin-Log / Log-Log), and CAPM Market Model',
  finTreeTimestamp: '8:01:11 – 8:45:20 (Simple Linear Regression)',
  widgetIds: [],
  bigPictureStory:
    'Strip away all statistical jargon and simple linear regression does ONE everyday job: draw the single best straight line through a cloud of dots so you can predict Y using X. On an equity desk, X is the broad market return and Y is a stock\'s return—so the line\'s slope is literally the stock\'s beta (sensitivity to market swings) and the intercept is its alpha (excess return when the market is flat). Ordinary Least Squares finds that line by minimizing the sum of squared vertical misses (residuals). From there, ANOVA measures how much of the stock\'s movement the line actually explains (R-squared and F-stat), hypothesis tests check whether beta truly differs from 0 or 1, and L-I-N-E assumptions warn you when a straight line stops being trustworthy.',
  comparisonTable: {
    title: 'Four Regression Functional Forms — Side-by-Side',
    headers: ['Form', 'Equation', 'Slope (b1) Meaning', 'Best Finance Use Case'],
    rows: [
      [
        'Linear (Lin-Lin)',
        '$Y = b_0 + b_1 X$',
        '1-unit rise in $X$ changes $Y$ by $b_1$ units',
        'CAPM / Market Model (stock return vs. market return)',
      ],
      [
        'Log-Lin',
        '$\\ln Y = b_0 + b_1 X$',
        '1-unit rise in $X$ changes $Y$ by $\\approx b_1 \\times 100\\%$ (constant growth rate)',
        'Exponential revenue / asset-price trend over time',
      ],
      [
        'Lin-Log',
        '$Y = b_0 + b_1 \\ln X$',
        '1% rise in $X$ changes $Y$ by $\\approx 0.01\\,b_1$ units (diminishing effect)',
        'Diminishing returns to R&D or ad spending',
      ],
      [
        'Log-Log',
        '$\\ln Y = b_0 + b_1 \\ln X$',
        '1% rise in $X$ changes $Y$ by $b_1\\%$ (constant elasticity)',
        'Demand / revenue elasticity modeling',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'M10 Decision Flowchart: If the Question Says X -> Pick Method Y',
    rules: [
      {
        id: 'm10-rule-ols',
        domain: 'Regression',
        conceptId: 'm10-ols-estimation',
        ifQuestionSays: 'Find the slope (b1), intercept (b0), or predicted value Y-hat from Cov(X,Y), variance/SD, and means',
        pickMethod: 'OLS Coefficient Formulas (or TI BA II Plus LIN mode)',
        formulaLatex: '\\hat{b}_1 = \\frac{\\text{Cov}(X,Y)}{s_X^2} = r\\frac{s_Y}{s_X}, \\quad \\hat{b}_0 = \\bar{Y} - \\hat{b}_1\\bar{X}',
        why: 'OLS picks b0 and b1 to minimize the Sum of Squared Errors (SSE), and the fitted line always passes through (X-bar, Y-bar).',
        tiTip: 'In 2nd DATA -> 2nd STAT (LIN mode): read a = intercept (b0), b = slope (b1), r = correlation (r^2 = R^2).',
        keyWatchout: 'Do not confuse TI BA II Plus labels! Calculator "a" is intercept b0, and calculator "b" is slope b1.',
      },
      {
        id: 'm10-rule-anova',
        domain: 'Regression',
        conceptId: 'm10-anova-r2-fstat',
        ifQuestionSays: 'Compute R-squared, SEE, MSE, or F-stat from an ANOVA table (SSR, SSE, SST, n)',
        pickMethod: 'ANOVA Variance Decomposition (df_reg = 1, df_err = n - 2)',
        formulaLatex: 'R^2 = \\frac{\\text{SSR}}{\\text{SST}}, \\quad \\text{SEE} = \\sqrt{\\frac{\\text{SSE}}{n - 2}}, \\quad F = \\frac{\\text{MSR}}{\\text{MSE}} = t_{\\hat{b}_1}^2',
        why: 'SSR measures variation explained by the line; SSE measures leftover noise; F tests whether the regression explains significantly more than noise.',
        tiTip: 'Remember SST = SSR + SSE, and for simple linear regression, F ALWAYS equals t_slope squared!',
        keyWatchout: 'Divide SSE by n - 2 (NOT n - 1!) because simple regression estimates 2 parameters (b0 and b1).',
      },
      {
        id: 'm10-rule-beta-test',
        domain: 'Regression',
        conceptId: 'm10-slope-test-prediction',
        ifQuestionSays: 'Test whether a stock\'s beta (slope b1) differs from 0, exceeds 1, or equals a hypothesized B1',
        pickMethod: 'Slope t-Test with df = n - 2',
        formulaLatex: 't = \\frac{\\hat{b}_1 - B_1}{s_{\\hat{b}_1}} \\qquad (df = n - 2)',
        why: 'Measures how many standard errors the estimated slope sits from the hypothesized benchmark B1.',
        tiTip: 'Check the exact null value B1! Testing "defensive vs. aggressive" uses B1 = 1.0, NOT B1 = 0.',
        keyWatchout: 'Software p-values default to H0: b1 = 0 — if testing H0: b1 = 1, compute your own t-stat!',
      },
      {
        id: 'm10-rule-pred-se',
        domain: 'Regression',
        conceptId: 'm10-slope-test-prediction',
        ifQuestionSays: 'Compute the standard error of a forecast (s_f) or explain why a prediction interval widens',
        pickMethod: 'Individual Forecast Standard Error Formula',
        formulaLatex: 's_f = s_e \\sqrt{1 + \\frac{1}{n} + \\frac{(X_f - \\bar{X})^2}{(n - 1)s_X^2}}',
        why: 'Captures baseline noise (1), mean-estimation error (1/n), and distance penalty from extrapolating X_f far from X-bar.',
        tiTip: 'Notice s_f is ALWAYS strictly larger than SEE (s_e) because the factor inside sqrt is > 1.',
        keyWatchout: 'Predictions far from the historical average X-bar produce much wider (less reliable) confidence intervals.',
      },
      {
        id: 'm10-rule-forms',
        domain: 'Regression',
        conceptId: 'm10-line-assumptions-functional-forms',
        ifQuestionSays: 'Choose a model for constant percentage growth, constant elasticity, or diagnose non-constant residual spread',
        pickMethod: 'Log-Lin (growth), Log-Log (elasticity), or check L-I-N-E assumptions (heteroskedasticity)',
        formulaLatex: '\\ln Y = b_0 + b_1 X \\;(\\text{Log-Lin}), \\qquad \\ln Y = b_0 + b_1 \\ln X \\;(\\text{Log-Log})',
        why: 'Taking logs linearizes curved exponential or multiplicative relationships so OLS fits accurately.',
        tiTip: 'L-I-N-E: Linearity, Independence/Homoskedasticity, Normality of residuals, Expected error = 0.',
        keyWatchout: 'A fan-shaped residual plot means heteroskedasticity (non-constant error variance), invalidating standard t- and F-tests!',
      },
    ],
  },
  concepts: [
    {
      id: 'm10-ols-estimation',
      title: '1. Ordinary Least Squares (OLS): Slope, Intercept & Residuals',
      abbreviationsAndSymbols: [
        { symbol: 'OLS', fullName: 'Ordinary Least Squares', meaning: 'Method choosing the best line by minimizing sum of squared vertical misses (SSE)' },
        { symbol: 'b0, b1', fullName: 'Intercept & Slope Coefficients', meaning: 'b0 is Y when X = 0 (alpha); b1 is the change in Y per 1-unit change in X (beta)' },
        { symbol: 'e_i', fullName: 'Residual (Forecast Error)', meaning: 'Vertical gap between actual outcome Y_i and line prediction Y-hat_i' },
      ],
      whyNeeded:
        'A scatter plot of stock returns versus market returns looks messy. OLS turns that cloud into one objective equation Y-hat = b0 + b1*X so analysts can measure beta, alpha, and forecast expected returns.',
      financeDeskScenario:
        'An equity analyst regresses a cyclical industrial stock\'s monthly excess return (Y) against the market index\'s monthly excess return (X) to estimate its beta and forecast return during a +4% market rally.',
      formulasAndDecoder: [
        {
          label: 'OLS Slope, Intercept & Fitted Value',
          formulaLatex: '\\hat{b}_1 = \\frac{\\text{Cov}(X,Y)}{s_X^2} = r_{XY}\\frac{s_Y}{s_X}, \\quad \\hat{b}_0 = \\bar{Y} - \\hat{b}_1\\bar{X}, \\quad \\hat{Y}_i = \\hat{b}_0 + \\hat{b}_1 X_i',
          decoder: [
            { symbolLatex: '\\text{Cov}(X,Y)', fullName: 'Sample Covariance', explanation: 'Co-movement between X and Y (same units convention as s_X^2)' },
            { symbolLatex: 's_X^2', fullName: 'Sample Variance of X', explanation: 'Variance of the independent (explanatory) variable X' },
            { symbolLatex: '\\bar{X}, \\bar{Y}', fullName: 'Sample Means', explanation: 'OLS regression line ALWAYS passes directly through (X-bar, Y-bar)' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm10-we-1',
          title: 'Calculate OLS Slope (Beta)',
          given:
            'Monthly excess returns yield $\\text{Cov}(X, Y) = 24.0\\%^2$, variance of market returns $s_X^2 = 16.0\\%^2$, $\\bar{X} = 1.0\\%$, and $\\bar{Y} = 1.6\\%$.',
          steps: [
            'Divide covariance by the variance of X: $\\hat{b}_1 = 24.0 / 16.0 = \\mathbf{1.50}$.',
            'Meaning: for every +1% move in the market, the stock moves +1.50% on average.',
          ],
          answer: '1.50',
          numericValue: 1.5,
          tolerance: 0.01,
          unit: 'ratio',
          verifyKey: 'm10_ex_slope_b1',
        },
        {
          id: 'm10-we-2',
          title: 'Find Intercept & Predict Stock Return at X = 4.0%',
          given:
            'Continuing Example 1 with $\\hat{b}_1 = 1.50$, $\\bar{X} = 1.0\\%$, and $\\bar{Y} = 1.6\\%$, forecast $\\hat{Y}$ when $X = 4.0\\%$.',
          steps: [
            'Find intercept: $\\hat{b}_0 = \\bar{Y} - \\hat{b}_1\\bar{X} = 1.60\\% - (1.50)(1.00\\%) = \\mathbf{0.10\\%}$.',
            'Plug $X = 4.0\\%$ into line: $\\hat{Y} = 0.10\\% + (1.50)(4.00\\%) = \\mathbf{6.10\\%}$.',
          ],
          answer: '6.10%',
          numericValue: 6.1,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm10_ex_forecast_y',
        },
      ],
      implicationAndInference:
        'Because OLS squares every vertical error before summing them, a single extreme outlier dot pulls the line hard toward itself—always inspect the scatter plot visually before trusting b1!',
      closestCousinComparison: {
        cousinName: 'Pearson Correlation (r)',
        howTheyDiffer:
          'Correlation r is symmetric and unitless (-1 to +1), measuring ONLY strength of straight-line association. Slope b1 is directional, carries units (Y per X), and distinguishes independent X from dependent Y.',
        whenToUseWhich:
          'Use Correlation to assess diversification between two assets; use Regression Slope b1 to forecast Y or measure sensitivity (beta).',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Read Regression Line from (X, Y) Pairs',
          steps: [
            '`2nd` → `7` (`DATA`) → `2nd` → `CE|C` (`CLR WORK`)',
            'Enter `X01`, `ENTER`, `↓`, `Y01`, `ENTER`, `↓`, ...',
            '`2nd` → `8` (`STAT`) → ensure `LIN` mode (`2nd` → `ENTER` if needed)',
            'Scroll to `a` (`b0` intercept), `b` (`b1` slope), and `r` (square `r` for `R²`)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'TI BA II Plus Swaps the Letters a and b!',
          description:
            'On the BA II Plus, `a` is the intercept (b0) and `b` is the slope (b1) — matching Y = a + bX, not Y = b0 + b1X.',
        },
      ],
    },
    {
      id: 'm10-anova-r2-fstat',
      title: '2. ANOVA Table, R-Squared (R²), SEE & the F-Statistic',
      abbreviationsAndSymbols: [
        { symbol: 'SST / SSR / SSE', fullName: 'Total / Regression / Error Sum of Squares', meaning: 'SST = total Y variation; SSR = explained by X; SSE = unexplained noise' },
        { symbol: 'R²', fullName: 'Coefficient of Determination', meaning: 'Share of Y variance explained by X (SSR / SST); equals r² in simple regression' },
        { symbol: 'SEE (s_e)', fullName: 'Standard Error of the Estimate', meaning: 'Typical vertical miss around the regression line: sqrt(SSE / (n - 2))' },
        { symbol: 'ANOVA', fullName: 'Analysis of Variance', meaning: 'Summary table partitioning variance to compute the F-statistic' },
      ],
      whyNeeded:
        'You can draw a straight line through literally ANY scatter plot—even pure noise! ANOVA, R-squared, SEE, and the F-stat tell you whether your line actually explains meaningful variation or is just random guesswork.',
      financeDeskScenario:
        'A quantitative PM audits an equity factor model with n = 22 monthly observations, checking R-squared and the F-statistic in the ANOVA output before allocating real capital.',
      formulasAndDecoder: [
        {
          label: 'ANOVA Decomposition & Key Fit Metrics',
          formulaLatex: '\\text{SST} = \\text{SSR} + \\text{SSE}, \\quad R^2 = \\frac{\\text{SSR}}{\\text{SST}}, \\quad \\text{MSE} = \\frac{\\text{SSE}}{n - 2}, \\quad \\text{SEE} = \\sqrt{\\text{MSE}}, \\quad F = \\frac{\\text{MSR}}{\\text{MSE}}',
          decoder: [
            { symbolLatex: 'df_{\\text{reg}}, df_{\\text{err}}', fullName: 'Degrees of Freedom', explanation: 'In simple regression: df_reg = 1, df_err = n - 2, df_total = n - 1' },
            { symbolLatex: 'F', fullName: 'Regression F-Statistic', explanation: 'Always right-tailed; in simple linear regression, F = (t_slope)^2 exactly!' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm10-we-3',
          title: 'Compute R-Squared from ANOVA Sums of Squares',
          given:
            'A regression over $n = 22$ months reports $\\text{SSR} = 180$ and $\\text{SSE} = 120$.',
          steps: [
            'Find total variation: $\\text{SST} = 180 + 120 = 300$.',
            'Divide explained by total: $R^2 = 180 / 300 = 0.60 = \\mathbf{60.0\\%}$.',
          ],
          answer: '60.0%',
          numericValue: 60,
          tolerance: 0.1,
          unit: '%',
          verifyKey: 'm10_ex_anova_r2',
        },
        {
          id: 'm10-we-4',
          title: 'Compute F-Statistic from the Same ANOVA Table',
          given:
            'Using $n = 22$, $\\text{SSR} = 180$, and $\\text{SSE} = 120$.',
          steps: [
            'Regression mean square: $\\text{MSR} = \\text{SSR} / 1 = 180$.',
            'Error mean square ($df = 22 - 2 = 20$): $\\text{MSE} = 120 / 20 = 6.00$ (so $\\text{SEE} = \\sqrt{6} = 2.45$).',
            'F-statistic: $F = 180 / 6.00 = \\mathbf{30.00}$ (note: $|t_{\\hat{b}_1}| = \\sqrt{30} = 5.48$!).',
          ],
          answer: '30.00',
          numericValue: 30,
          tolerance: 0.05,
          unit: 'F',
          verifyKey: 'm10_ex_anova_f',
        },
      ],
      implicationAndInference:
        'A high R-squared does NOT prove causation (spurious correlation can give R² > 80%), nor does it guarantee profitable future forecasts outside the sample window.',
      closestCousinComparison: {
        cousinName: 'SEE (s_e) vs. Forecast SE (s_f)',
        howTheyDiffer:
          'SEE measures average residual noise INSIDE the historical sample; s_f adds extra uncertainty for predicting an individual future Y at a specific X_f.',
        whenToUseWhich:
          'Compare SEE across models to judge overall in-sample fit; use s_f to build prediction intervals for a new observation.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Quick F-Stat Check from ANOVA',
          steps: ['`120` `÷` `20` `=` `STO 1` *(MSE = 6)* → `180` `÷` `RCL 1` `=` **`30.00`**'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Dividing SSE by n − 1 Instead of n − 2',
          description:
            'Always divide SSE by n − 2 in simple linear regression because you estimated two coefficients (b0 and b1).',
        },
      ],
    },
    {
      id: 'm10-slope-test-prediction',
      title: '3. Slope Hypothesis Testing & Forecast Standard Error',
      abbreviationsAndSymbols: [
        { symbol: 'B1', fullName: 'Hypothesized Population Slope', meaning: 'Null benchmark value (e.g., 0 for no effect, or 1.0 for market-neutral beta)' },
        { symbol: 's_b1', fullName: 'Standard Error of Slope', meaning: 'Measures sampling uncertainty of the estimated slope b1-hat' },
      ],
      whyNeeded:
        'A stock showing an estimated beta of 1.30 in a 2-year sample might still truly have beta = 1.00 once you account for estimation noise. Slope t-tests formally check whether the difference is statistically meaningful.',
      financeDeskScenario:
        'A risk committee asks whether an "aggressive" equity fund with estimated beta = 1.30 (standard error 0.12) truly has a beta greater than 1.00.',
      formulasAndDecoder: [
        {
          label: 'Slope t-Statistic (df = n - 2)',
          formulaLatex: 't = \\frac{\\hat{b}_1 - B_1}{s_{\\hat{b}_1}} \\qquad (df = n - 2)',
          decoder: [
            { symbolLatex: 'B_1', fullName: 'Null Slope Value', explanation: 'Set B1 = 0 for significance test, or B1 = 1 to test beta vs. market' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm10-we-5',
          title: 'Testing Whether Stock Beta Exceeds 1.00',
          given:
            'A regression reports estimated slope $\\hat{b}_1 = 1.30$ with standard error $s_{\\hat{b}_1} = 0.12$. Test $H_0: b_1 \\le 1.00$ vs. $H_a: b_1 > 1.00$.',
          steps: [
            'Subtract the hypothesized benchmark $B_1 = 1.00$ (NOT 0!): $1.30 - 1.00 = 0.30$.',
            'Divide by the slope standard error: $t = 0.30 / 0.12 = \\mathbf{2.50}$.',
          ],
          answer: '2.50',
          numericValue: 2.5,
          tolerance: 0.02,
          unit: 't',
          verifyKey: 'm10_ex_beta_tstat',
        },
      ],
      implicationAndInference:
        'Every default regression table tests H0: b1 = 0 automatically. On the CFA exam, whenever the question asks whether beta differs from 1.0 (e.g., aggressive vs. defensive), ALWAYS calculate your own t-stat using B1 = 1.0!',
      closestCousinComparison: {
        cousinName: 'F-Test vs. Slope t-Test',
        howTheyDiffer:
          'In simple linear regression, the F-test checks only H0: b1 = 0 (two-sided), whereas the t-test can test ANY null value (like B1 = 1.0) and can be one-tailed.',
        whenToUseWhich:
          'Use t-test for one-tailed tests or non-zero benchmarks like beta > 1.0; verify F = t^2 whenever testing H0: b1 = 0.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Slope t-Stat',
          steps: ['`1.30` `−` `1.00` `=` `÷` `0.12` `=` **`2.50`**'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Using Software Default p-Value When Testing Beta = 1',
          description:
            'Software p-values assume H0: b1 = 0! Never use the printed p-value to test H0: b1 = 1.0.',
        },
      ],
    },
    {
      id: 'm10-line-assumptions-functional-forms',
      title: '4. L-I-N-E Assumptions, Forecast SE (s_f) & Functional Forms',
      abbreviationsAndSymbols: [
        { symbol: 'L-I-N-E', fullName: 'Linearity, Independence, Normality, Expected Error = 0', meaning: 'Core assumptions ensuring OLS t-tests, F-tests & CIs are trustworthy' },
        { symbol: 's_f', fullName: 'Standard Error of the Forecast', meaning: 'Total uncertainty around an individual predicted Y_f at input X_f' },
      ],
      whyNeeded:
        'Even if a straight line gives a neat equation, predicting far outside historical data explodes uncertainty, and violating L-I-N-E (such as heteroskedasticity) makes p-values and confidence intervals unreliable.',
      financeDeskScenario:
        'Before pitching a +5% market-return forecast to the CIO, an analyst calculates s_f (notice how it rises above SEE because 5% is far from the 1% historical mean!) and verifies the residual plot shows no fan shape.',
      formulasAndDecoder: [
        {
          label: 'Individual Prediction Standard Error (s_f)',
          formulaLatex: 's_f = s_e \\sqrt{1 + \\frac{1}{n} + \\frac{(X_f - \\bar{X})^2}{(n - 1)s_X^2}}',
          decoder: [
            { symbolLatex: 's_e', fullName: 'Standard Error of the Estimate', explanation: 'Baseline in-sample residual SD = sqrt(MSE)' },
            { symbolLatex: '(X_f - \\bar{X})^2', fullName: 'Extrapolation Distance Penalty', explanation: 'Uncertainty grows as X_f moves farther from sample mean X-bar' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm10-we-6',
          title: 'Calculate Forecast Standard Error (s_f) Away From Mean',
          given:
            'Using $n = 22$, $\\text{SEE} = s_e = \\sqrt{6} \\approx 2.4495$, $\\bar{X} = 1.0\\%$, $s_X^2 = 16.0\\%^2$, compute $s_f$ at $X_f = 5.0\\%$.',
          steps: [
            'Distance term: $(5 - 1)^2 / [(22 - 1)(16)] = 16 / 336 = 0.047619$.',
            'Inside square root: $1 + 1/22 + 0.047619 = 1 + 0.045455 + 0.047619 = 1.093074$.',
            'Take root and multiply by SEE: $s_f = \\sqrt{6} \\times \\sqrt{1.093074} = \\mathbf{2.56\\%}$ (wider than SEE = `2.45%`!).',
          ],
          answer: '2.56%',
          numericValue: 2.56,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm10_ex_pred_se',
        },
      ],
      implicationAndInference:
        'Look at a residual scatter plot: random horizontal cloud = healthy model; curved U-shape = broken Linearity (consider Log-Lin or Log-Log); cone/fan shape = Heteroskedasticity (violates homoskedasticity, biasing standard errors).',
      closestCousinComparison: {
        cousinName: 'Log-Lin vs. Log-Log Functional Form',
        howTheyDiffer:
          'Log-Lin puts log ONLY on Y (constant compound growth rate per 1-unit rise in X); Log-Log puts log on BOTH Y and X (constant percentage elasticity).',
        whenToUseWhich:
          'Pick Log-Lin for modeling revenue growing at a steady % per year; pick Log-Log for price/demand elasticity.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Evaluate s_f',
          steps: ['`16` `÷` `336` `+` `1` `÷` `22` `+` `1` `=` `×` `6` `=` `√x` → **`2.56`**'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Heteroskedasticity Distorts Standard Errors, NOT Coefficient Estimates',
          description:
            'Non-constant residual variance leaves b0 and b1 unbiased in large samples, but breaks t-stats, F-stats, and confidence intervals.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'OLS Slope & Intercept',
      formulaLatex: '\\hat{b}_1 = \\frac{\\text{Cov}(X,Y)}{s_X^2},\\; \\hat{b}_0 = \\bar{Y} - \\hat{b}_1\\bar{X}',
      ruleOfThumb: 'Line always passes through (X-bar, Y-bar); BA II Plus uses a=b0, b=b1',
    },
    {
      concept: 'R-Squared & SEE',
      formulaLatex: 'R^2 = \\frac{\\text{SSR}}{\\text{SST}},\\; \\text{SEE} = \\sqrt{\\frac{\\text{SSE}}{n - 2}}',
      ruleOfThumb: 'Divide SSE by n - 2 (two estimated coefficients)',
    },
    {
      concept: 'ANOVA F-Statistic',
      formulaLatex: 'F = \\frac{\\text{MSR}}{\\text{MSE}} = t_{\\hat{b}_1}^2',
      ruleOfThumb: 'df_reg = 1, df_err = n - 2; right-tailed test',
    },
    {
      concept: 'Slope t-Test',
      formulaLatex: 't = \\frac{\\hat{b}_1 - B_1}{s_{\\hat{b}_1}}',
      ruleOfThumb: 'Plug B1 = 1 when testing beta vs. market (df = n - 2)',
    },
    {
      concept: 'Forecast Standard Error',
      formulaLatex: 's_f = s_e\\sqrt{1 + \\frac{1}{n} + \\frac{(X_f - \\bar{X})^2}{(n - 1)s_X^2}}',
      ruleOfThumb: 'Always > SEE; widens as X_f moves away from X-bar',
    },
    {
      concept: 'L-I-N-E Assumptions',
      formulaLatex: '\\text{Lin, Indep/Homosk, Norm, } E(\\varepsilon)=0',
      ruleOfThumb: 'Fan-shaped residuals = heteroskedasticity (breaks t/F tests)',
    },
  ],
  recallQuestions: [
    {
      id: 'm10-rq-1',
      prompt:
        'A regression of stock return (Y) on market return (X) has Cov(X,Y) = 18.0 %^2, market standard deviation s_X = 3.0%, mean market return X-bar = 2.0%, and mean stock return Y-bar = 5.0%. What is the predicted stock return when the market return is 6.0%?',
      hint: 'Compute b1 = Cov / s_X^2, then b0 = Y-bar - b1 * X-bar, then evaluate b0 + b1 * 6.',
      choices: ['13.00%', '12.00%', '14.00%'],
      correctChoiceIndex: 0,
      correctAnswerDisplay: '13.00%',
      numericValue: 13,
      tolerance: 0.02,
      verifyKey: 'm10_rq_forecast',
      explanation:
        's_X^2 = 3^2 = 9, so b1 = 18 / 9 = 2.00. Intercept b0 = 5.0% - 2.0(2.0%) = 1.00%. At X = 6.0%, Y-hat = 1.00% + 2.0(6.0%) = 13.00%.',
    },
    {
      id: 'm10-rq-2',
      prompt:
        'A simple linear regression with n = 32 observations reports SSR = 240 and SSE = 160. What is the regression F-statistic?',
      hint: 'Compute MSR = SSR / 1 and MSE = SSE / (n - 2), then divide MSR by MSE.',
      choices: ['45.00', '46.50', '30.00'],
      correctChoiceIndex: 0,
      correctAnswerDisplay: '45.00',
      numericValue: 45,
      tolerance: 0.05,
      verifyKey: 'm10_rq_anova_f',
      explanation:
        'df_reg = 1 -> MSR = 240. df_err = 32 - 2 = 30 -> MSE = 160 / 30 = 5.3333. Thus F = 240 / 5.3333 = 45.00.',
    },
    {
      id: 'm10-rq-3',
      prompt:
        'An analyst plots regression residuals against X and observes a clear widening fan shape (small errors for low X, huge errors for high X). Which assumption is violated?',
      hint: 'Non-constant variance of the error terms has a specific name.',
      choices: [
        'Homoskedasticity (residual variance is not constant)',
        'Linearity (the true relationship must be quadratic)',
        'Unbiasedness of the sample mean X-bar',
      ],
      correctChoiceIndex: 0,
      correctAnswerDisplay: 'Homoskedasticity (residual variance is not constant)',
      explanation:
        'A fan- or cone-shaped residual plot signals heteroskedasticity—violating homoskedasticity (constant error variance) and making standard t-tests, F-tests, and confidence intervals unreliable.',
    },
  ],
};
