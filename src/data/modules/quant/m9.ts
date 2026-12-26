import type { RichStudyModule } from '../../../types/study';

export const m9: RichStudyModule = {
  id: 'quant-m9',
  subjectId: 'quant',
  code: 'm9',
  displayCode: 'M9',
  title: 'Simulation of Financial Asset Prices and Returns',
  subtitle:
    'Historical simulation, bootstrapping (with replacement & block bootstrap), Monte Carlo simulation, Excel/Sheets inverse transform formulas, Geometric Brownian Motion (GBM), 1/sqrt(K) standard error scaling, and Cholesky correlated shocks',
  finTreeTimestamp: '5:41:14 – 5:57:03 (LM6: Simulation Methods)',
  widgetIds: ['normal-z'],
  bigPictureStory:
    'Closed-form formulas break down as soon as a portfolio holds path-dependent options, retirement withdrawals across 30 years, or non-normal assets. Instead of solving one giant equation, simulation lets a computer live through 10,000 possible futures and inspect the entire distribution of outcomes. On a risk or derivatives desk, you choose among three engines: Historical Simulation (replay the past literally), Bootstrapping (shuffle past returns with replacement to build new paths), and Monte Carlo Simulation (invent brand-new scenarios from a chosen probability model such as Geometric Brownian Motion). Knowing which engine preserves fat tails, how spreadsheets convert uniform random numbers into normal shocks, why cutting Monte Carlo error in half costs 4x more runs, and how to link correlated assets keeps you firmly ahead of model risk.',
  comparisonTable: {
    title: 'Three Simulation Engines — Side-by-Side',
    headers: ['Method', 'Parametric?', 'Preserves Fat Tails / Skew?', 'Generates New Extremes?', 'Key Limitation'],
    rows: [
      [
        'Historical Simulation',
        'No (non-parametric)',
        'Yes — literally uses empirical past returns',
        'No — bounded by historical min & max',
        'Assumes future repeats past; small sample misses rare crises',
      ],
      [
        'Simple Bootstrapping',
        'No (non-parametric)',
        'Yes — resamples empirical returns WITH replacement',
        'Yes for multi-period **paths** (not single-period shocks)',
        'Destroys serial correlation & volatility clustering',
      ],
      [
        'Block Bootstrapping',
        'No (non-parametric)',
        'Yes — resamples contiguous blocks WITH replacement',
        'Yes for multi-period paths while keeping streaks',
        'Requires picking block length; still bound to historical shocks',
      ],
      [
        'Monte Carlo Simulation',
        'Yes (parametric)',
        'Only if analyst explicitly specifies a fat-tailed model',
        'Yes — can generate unprecedented tail events',
        'Model risk / Garbage In, Garbage Out (GIGO); computationally heavy',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'M9 Decision Flowchart: If the Question Says X -> Pick Method Y',
    rules: [
      {
        id: 'm9-rule-hist-var',
        domain: 'Simulation',
        conceptId: 'm9-historical-simulation',
        ifQuestionSays: 'Estimate Value at Risk (VaR) directly from past returns with NO distributional assumption',
        pickMethod: 'Historical Simulation (sort returns worst-to-best & take the cutoff percentile)',
        formulaLatex: '\\text{VaR}_{95\\%} = |R_{5\\text{th pct}}| \\times \\text{Portfolio Value}',
        why: 'Avoids assuming normality and naturally captures empirical skewness, kurtosis, and realized cross-asset correlations.',
        tiTip: 'Multiply portfolio value directly by the absolute value of the percentile loss return.',
        keyWatchout: 'Cannot generate any single-period return worse than the worst day/month already in the sample.',
      },
      {
        id: 'm9-rule-bootstrap',
        domain: 'Simulation',
        conceptId: 'm9-bootstrapping',
        ifQuestionSays: 'Build thousands of new multi-period paths by resampling historical returns in Excel/Sheets (or preserve volatility clustering)',
        pickMethod: 'Bootstrapping WITH replacement (=INDEX(..., RANDBETWEEN(...))); Block Bootstrap for volatility clustering',
        formulaLatex: '\\texttt{=INDEX(\\$B\\$2:\\$B\\$61,\\; RANDBETWEEN(1,\\; 60))}',
        why: 'Drawing with replacement creates fresh combinations of actual historical shocks without forcing a bell-curve assumption.',
        tiTip: 'For cumulative multi-period path return, compound geometrically: (1+r1)(1+r2)(1+r3) - 1.',
        keyWatchout: 'Simple i.i.d. bootstrapping scrambles time order and breaks autocorrelation — pick Block Bootstrap if streaks matter!',
      },
      {
        id: 'm9-rule-gbm',
        domain: 'Simulation',
        conceptId: 'm9-monte-carlo-gbm',
        ifQuestionSays: 'Simulate a future stock price path with continuous compounding, drift, volatility, and a standard normal draw Z',
        pickMethod: 'Geometric Brownian Motion (GBM) with Inverse Transform Z = NORM.S.INV(RAND())',
        formulaLatex: 'S_t = S_{t-1} \\cdot e^{(\\mu - \\frac{1}{2}\\sigma^2)\\Delta t + \\sigma\\sqrt{\\Delta t}\\,Z_t}',
        why: 'Exponentiation guarantees strictly positive (lognormal) prices and matches continuous compounding with the Ito convexity adjustment.',
        tiTip: 'Compute exponent (mu - 0.5*s^2)*dt + s*sqrt(dt)*Z, press 2nd LN (e^x), then multiply by S_{t-1}.',
        keyWatchout: 'Do NOT forget the -0.5 * sigma^2 term inside the drift when using continuous GBM!',
      },
      {
        id: 'm9-rule-se-trials',
        domain: 'Simulation',
        conceptId: 'm9-monte-carlo-gbm',
        ifQuestionSays: 'Determine how many Monte Carlo trials (K) are needed to reduce simulation standard error by a factor',
        pickMethod: 'Inverse Square-Root Law (SE proportional to 1 / sqrt(K))',
        formulaLatex: 'K_{\\text{new}} = K_{\\text{old}} \\times \\left(\\frac{\\text{SE}_{\\text{old}}}{\\text{SE}_{\\text{new}}}\\right)^2',
        why: 'Monte Carlo estimation error shrinks with sqrt(K); halving SE requires 4x trials and cutting SE to 1/3 requires 9x trials.',
        tiTip: 'Square the error-reduction ratio first, then multiply by the starting number of trials.',
        keyWatchout: 'Doubling K only shrinks SE by 1/sqrt(2) (~29%), NOT by 50%!',
      },
      {
        id: 'm9-rule-cholesky',
        domain: 'Simulation',
        conceptId: 'm9-correlated-cholesky-risk',
        ifQuestionSays: 'Generate two correlated standard normal shocks (target correlation rho) from two independent draws Z1 and Z2',
        pickMethod: '2-Asset Cholesky Decomposition Formula',
        formulaLatex: 'Z_A = Z_1, \\qquad Z_B = \\rho Z_1 + \\sqrt{1 - \\rho^2}\\,Z_2',
        why: 'Blends a share rho of Asset A\'s shock with an orthogonal share sqrt(1 - rho^2) of fresh independent noise so Corr(Z_A, Z_B) = rho.',
        tiTip: 'Compute 1 - rho^2 -> sqrt -> multiply by Z2, then add rho * Z1.',
        keyWatchout: 'Remember the square root on (1 - rho^2) — forgetting it distorts the variance of Z_B away from 1!',
      },
    ],
  },
  concepts: [
    {
      id: 'm9-historical-simulation',
      title: '1. Historical Simulation (Non-Parametric Replay)',
      abbreviationsAndSymbols: [
        { symbol: 'VaR', fullName: 'Value at Risk', meaning: 'Estimated minimum loss at a given confidence level over a specified horizon' },
        { symbol: 'Non-parametric', fullName: 'Non-Parametric Method', meaning: 'Makes no assumption about a theoretical distribution (like Normal)' },
      ],
      whyNeeded:
        'Real financial returns have fat tails, crashes, and sudden correlations that bell curves miss. Historical simulation sidesteps formulas completely by treating the realized past as the best empirical blueprint of possible outcomes.',
      financeDeskScenario:
        'A bank risk team collects the last 20 monthly portfolio returns, sorts them from worst to best, and reads the 5th percentile loss directly to quote monthly 95% Value at Risk without assuming returns are normal.',
      formulasAndDecoder: [
        {
          label: 'Historical Value at Risk (VaR)',
          formulaLatex: '\\text{VaR}_{1-\\alpha} = |R_{\\alpha}| \\times \\text{Portfolio Value}',
          decoder: [
            { symbolLatex: '1 - \\alpha', fullName: 'Confidence Level', explanation: 'For example, 95% confidence uses alpha = 5% tail cutoff' },
            { symbolLatex: 'R_{\\alpha}', fullName: 'Empirical Tail Return', explanation: 'The sorted historical return at the alpha percentile' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm9-we-1',
          title: 'Monthly 95% Historical VaR on a $1,000,000 Portfolio',
          given:
            'A $1,000,000 portfolio has 20 sorted monthly returns whose 5th-percentile (worst-bucket) loss return is -8.4%.',
          steps: [
            'Identify the tail loss percentage directly from the empirical history: $|R_{5\\%}| = 8.4\\%$ (`0.084`).',
            'Multiply by portfolio value: $0.084 \\times \\$1{,}000{,}000 = \\$84{,}000$.',
          ],
          answer: '$84,000',
          numericValue: 84000,
          tolerance: 1,
          unit: '$',
          verifyKey: 'm9_ex_hist_var',
        },
      ],
      implicationAndInference:
        'Historical simulation excels at capturing observed skewness, excess kurtosis, and realized cross-asset crashes, yet it suffers from a blind spot: it can never simulate a crisis more severe than what already happened in the chosen sample window.',
      closestCousinComparison: {
        cousinName: 'Bootstrapping',
        howTheyDiffer:
          'Historical simulation evaluates each past period once in its original dataset, whereas bootstrapping repeatedly samples past returns with replacement to construct thousands of synthetic multi-period paths.',
        whenToUseWhich:
          'Use Historical Simulation for direct single-period tail percentiles (like 1-day or 1-month VaR); use Bootstrapping to estimate sampling variability or multi-period path distributions.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Historical VaR Dollar Loss',
          steps: ['Enter `1000000` × `0.084` `=` → `84000`'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Historical Simulation Cannot Invent New Single-Period Extremes',
          description:
            'If your dataset contains only calm expansion years, historical VaR dramatically understates crash risk.',
        },
      ],
    },
    {
      id: 'm9-bootstrapping',
      title: '2. Bootstrapping & Block Bootstrapping (With Replacement)',
      abbreviationsAndSymbols: [
        { symbol: 'i.i.d.', fullName: 'Independent and Identically Distributed', meaning: 'Each draw has the same distribution and no memory of prior draws' },
        { symbol: 'INDEX / RANDBETWEEN', fullName: 'Spreadsheet Lookup & Random Integer Functions', meaning: 'Excel/Google Sheets formula pair to draw random historical rows with replacement' },
      ],
      whyNeeded:
        'Simple historical simulation gives you only ONE realized 10-year path. Bootstrapping acts like shuffling a deck of historical return cards—putting each drawn card back after recording it—to generate 10,000 fresh multi-period return paths while keeping real-world fat tails intact.',
      financeDeskScenario:
        'A retirement advisor builds a 10,000-path stress test in Excel by drawing monthly returns with replacement from 60 months of actual equity history, compounding them to see the range of ending wealth.',
      formulasAndDecoder: [
        {
          label: 'Spreadsheet Bootstrap Draw (60 Historical Rows in B2:B61)',
          formulaLatex: '\\texttt{=INDEX(\\$B\\$2:\\$B\\$61,\\; RANDBETWEEN(1,\\; 60))}',
          decoder: [
            { symbolLatex: '\\$B\\$2:\\$B\\$61', fullName: 'Locked Historical Return Range', explanation: 'Dollar signs prevent the range from shifting when dragged down' },
            { symbolLatex: 'RANDBETWEEN(1,60)', fullName: 'Random Row Index', explanation: 'Picks an integer from 1 to 60 uniformly WITH replacement' },
          ],
        },
        {
          label: 'Compounded Multi-Period Path Return',
          formulaLatex: 'R_{\\text{path}} = \\prod_{t=1}^{T}(1 + r_t) - 1',
          decoder: [
            { symbolLatex: 'r_t', fullName: 'Bootstrapped Period Return', explanation: 'Historical return drawn randomly for simulated step t' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm9-we-2',
          title: '3-Month Bootstrapped Path Drawn With Replacement',
          given:
            'From a 6-month return history `[+4%, -2%, +6%, -5%, +3%, +1%]`, a random draw picks indices `[3, 4, 3]` (notice Month 3 appears twice—with replacement!): `+6%`, `-5%`, and `+6%`.',
          steps: [
            'Convert returns to growth factors: `1.06`, `0.95`, and `1.06`.',
            'Compound multiplicatively: $1.06 \\times 0.95 \\times 1.06 = 1.06742$.',
            'Subtract 1 and convert to percentage: $(1.06742 - 1) \\times 100 = \\mathbf{6.74\\%}$.',
          ],
          answer: '6.74%',
          numericValue: 6.74,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm9_ex_boot_path',
        },
      ],
      implicationAndInference:
        'Drawing single months randomly breaks real-world momentum and volatility clustering (calm months follow calm months; panic months cluster together). Block Bootstrapping fixes this by resampling contiguous chunks (e.g., 3-month or 6-month blocks) together.',
      closestCousinComparison: {
        cousinName: 'Jackknife Resampling',
        howTheyDiffer:
          'Bootstrap draws samples of size n WITH replacement (random duplicates allowed), while Jackknife leaves out exactly one observation at a time WITHOUT replacement.',
        whenToUseWhich:
          'Use Bootstrapping for full path simulations and empirical confidence intervals; use Jackknife to diagnose sensitivity to single outlier observations.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compound Bootstrapped Path',
          steps: ['`1.06` × `0.95` × `1.06` `−` `1` `=` → `0.06742` (`6.74%`)'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Volatility Clustering Requires Block Bootstrapping',
          description:
            'Simple single-period bootstrapping assumes i.i.d. returns and destroys serial correlation. Choose Block Bootstrapping when market regimes persist across periods.',
        },
      ],
    },
    {
      id: 'm9-monte-carlo-gbm',
      title: '3. Monte Carlo Simulation, Inverse Transform & GBM Paths',
      abbreviationsAndSymbols: [
        { symbol: 'GBM', fullName: 'Geometric Brownian Motion', meaning: 'Standard continuous-time stochastic process generating lognormal stock prices' },
        { symbol: 'U', fullName: 'Uniform(0, 1) Random Draw', meaning: 'Number generated by spreadsheet RAND() strictly between 0 and 1' },
        { symbol: 'Z', fullName: 'Standard Normal Random Variable', meaning: 'Shock drawn from N(0, 1) via NORM.S.INV(RAND())' },
        { symbol: 'K', fullName: 'Number of Simulation Trials', meaning: 'Total simulated paths; error shrinks with 1 / sqrt(K)' },
      ],
      whyNeeded:
        'When you want to simulate unprecedented future market scenarios—or price exotic derivatives without historical analogues—you specify a mathematical return distribution and use Monte Carlo simulation to generate thousands of synthetic price paths.',
      financeDeskScenario:
        'An options desk prices a 1-year lookback call option by turning Excel RAND() numbers into standard normal shocks via the Inverse Transform Method, evolving stock prices via Geometric Brownian Motion across 10,000 paths, and discounting the average payoff.',
      formulasAndDecoder: [
        {
          label: 'Inverse Transform Method (Spreadsheet)',
          formulaLatex: 'Z_t = \\Phi^{-1}(U_t) \\quad \\Longleftrightarrow \\quad \\texttt{=NORM.S.INV(RAND())}',
          decoder: [
            { symbolLatex: 'U_t', fullName: 'Uniform(0,1) Draw', explanation: 'Produced by RAND(); acts as a random cumulative probability' },
            { symbolLatex: '\\Phi^{-1}', fullName: 'Inverse Standard Normal CDF', explanation: 'Maps probability U into a Z-score shock from N(0,1)' },
          ],
        },
        {
          label: 'Geometric Brownian Motion (Discrete Step)',
          formulaLatex: 'S_t = S_{t-1} \\cdot e^{\\left(\\mu - \\frac{1}{2}\\sigma^2\\right)\\Delta t + \\sigma\\sqrt{\\Delta t}\\,Z_t}',
          decoder: [
            { symbolLatex: '\\mu - \\frac{1}{2}\\sigma^2', fullName: 'Itô-Adjusted Log Drift', explanation: 'Converts expected arithmetic drift mu to continuous log drift' },
            { symbolLatex: '\\sigma\\sqrt{\\Delta t}\\,Z_t', fullName: 'Random Volatility Shock', explanation: 'Volatility scales with the square root of time step dt' },
          ],
        },
        {
          label: 'Monte Carlo Standard Error Scaling',
          formulaLatex: '\\text{SE}_{\\text{MC}} = \\frac{s_{\\text{payoffs}}}{\\sqrt{K}} \\implies K_{\\text{new}} = K_{\\text{old}}\\left(\\frac{\\text{SE}_{\\text{old}}}{\\text{SE}_{\\text{new}}}\\right)^2',
          decoder: [
            { symbolLatex: 'K', fullName: 'Number of Simulation Trials', explanation: 'Must quadruple K to cut estimation error in half' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm9-we-3',
          title: '1-Month GBM Stock Price Step',
          given:
            'A stock starts at $S_0 = \\$100.00$, annual drift $\\mu = 8\\%$ (`0.08`), annual volatility $\\sigma = 20\\%$ (`0.20`), time step $\\Delta t = 1/12$ year (1 month), and random draw $U = 0.8849 \\implies Z = \\text{NORM.S.INV}(0.8849) = +1.20$.',
          steps: [
            'Drift term: $(0.08 - 0.5 \\times 0.20^2) \\times (1/12) = (0.08 - 0.02)/12 = +0.005000$.',
            'Shock term: $0.20 \\times \\sqrt{1/12} \\times 1.20 = +0.069282$.',
            'Exponent sum: $0.005000 + 0.069282 = 0.074282$.',
            'Ending price: $S_1 = \\$100.00 \\times e^{0.074282} = \\mathbf{\\$107.71}$.',
          ],
          answer: '$107.71',
          numericValue: 107.71,
          tolerance: 0.02,
          unit: '$',
          verifyKey: 'm9_ex_gbm_1m',
        },
        {
          id: 'm9-we-4',
          title: 'Quadrupling Trials to Halve Monte Carlo Standard Error',
          given:
            'A Monte Carlo option pricing run with $K = 1{,}000$ trials yields a standard error of `$0.60`. How many trials are needed to cut the standard error in half to `$0.30`?',
          steps: [
            'Compute the error reduction ratio: $\\$0.60 / \\$0.30 = 2$.',
            'Square it (inverse square-root law): $2^2 = 4\\times$ as many trials.',
            'Required trials: $K_{\\text{new}} = 1{,}000 \\times 4 = \\mathbf{4{,}000\\text{ trials}}$.',
          ],
          answer: '4,000 trials',
          numericValue: 4000,
          tolerance: 0.1,
          unit: 'trials',
          verifyKey: 'm9_ex_mc_trials',
        },
      ],
      implicationAndInference:
        'Because GBM wraps the shock inside an exponential function $e^{(\\cdots)}$, simulated stock prices can never fall below $0 and naturally form a right-skewed lognormal distribution—matching limited liability.',
      closestCousinComparison: {
        cousinName: 'Bootstrapping',
        howTheyDiffer:
          'Monte Carlo is parametric and creates entirely new single-period shocks from an assumed formula (like Normal), whereas Bootstrapping is non-parametric and only draws shocks that actually occurred in history.',
        whenToUseWhich:
          'Use Monte Carlo for forward-looking derivative pricing or hypothetical tail stress tests; use Bootstrapping when real-world fat tails are poorly captured by textbook distributions.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Evaluate GBM Price S1 = 100 * e^(0.074282)',
          steps: ['`0.074282` → `2nd` → `LN` (`e^x`) → `×` `100` `=` → `107.71`'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Forgetting the -0.5 * sigma^2 Drift Adjustment',
          description:
            'In continuous GBM, the expected log drift is (mu - 0.5*sigma^2)*dt, NOT just mu*dt. Omitting -0.5*sigma^2 biases simulated prices upward!',
        },
      ],
    },
    {
      id: 'm9-correlated-cholesky-risk',
      title: '4. Correlated Asset Shocks (Cholesky) & Model Risk (GIGO)',
      abbreviationsAndSymbols: [
        { symbol: 'rho', fullName: 'Target Correlation Coefficient', meaning: 'Desired linear co-movement between simulated shocks of Asset A and Asset B' },
        { symbol: 'GIGO', fullName: 'Garbage In, Garbage Out', meaning: 'Even 1,000,000 simulation runs produce wrong answers if input assumptions are flawed' },
      ],
      whyNeeded:
        'Assets rarely move independently during market stress. If you simulate equities and bonds using unrelated random draws, you accidentally assume zero correlation and massively overstate diversification benefits.',
      financeDeskScenario:
        'A multi-asset desk generates two independent standard normal shocks Z1 and Z2, applies Cholesky decomposition to inject target correlation rho = +0.60, and documents model-risk caveats for the investment committee.',
      formulasAndDecoder: [
        {
          label: '2-Asset Cholesky Correlated Normal Shocks',
          formulaLatex: 'Z_A = Z_1, \\qquad Z_B = \\rho Z_1 + \\sqrt{1 - \\rho^2}\\,Z_2',
          decoder: [
            { symbolLatex: 'Z_1, Z_2', fullName: 'Independent N(0,1) Draws', explanation: 'Generated separately with zero correlation between them' },
            { symbolLatex: '\\sqrt{1 - \\rho^2}', fullName: 'Orthogonal Weight', explanation: 'Ensures total variance of Z_B remains exactly 1.0' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm9-we-5',
          title: 'Correlating Two Independent Random Draws',
          given:
            'Given independent standard normal draws $Z_1 = +1.00$ and $Z_2 = -0.50$, construct correlated shock $Z_B$ for target correlation $\\rho = +0.60$.',
          steps: [
            'Compute the orthogonal weight: $\\sqrt{1 - 0.60^2} = \\sqrt{1 - 0.36} = \\sqrt{0.64} = 0.80$.',
            'Blend the shocks: $Z_B = (0.60)(+1.00) + (0.80)(-0.50) = 0.60 - 0.40 = \\mathbf{+0.20}$.',
          ],
          answer: '+0.20',
          numericValue: 0.2,
          tolerance: 0.01,
          unit: 'z',
          verifyKey: 'm9_ex_cholesky_zb',
        },
      ],
      implicationAndInference:
        'Remember: running 1,000,000 Monte Carlo paths eliminates *sampling* noise, **never** *model* error. If true returns are fat-tailed and you feed a thin-tailed Normal assumption into the simulator, your output is precisely wrong ("Garbage In, Garbage Out").',
      closestCousinComparison: {
        cousinName: 'Deterministic Scenario Analysis',
        howTheyDiffer:
          'Scenario analysis tests 3 hand-picked cases (Bull/Base/Bear) with no full distribution, whereas Monte Carlo with Cholesky simulates thousands of randomly correlated joint paths across the full risk surface.',
        whenToUseWhich:
          'Use Scenario Analysis for executive storytelling around specific macro shocks (e.g., +200 bps rate spike); use correlated Monte Carlo for VaR, option pricing, and probability-of-shortfall estimates.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Evaluate Cholesky Z_B',
          steps: ['`1` `−` `0.6` `x²` `=` → `√x` *(`0.80`)* → `×` `0.5` `+/−` `=` *(`-0.40`)* → `+` `0.6` `=` → **`0.20`**'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'More Trials Cannot Cure Model Risk (GIGO)',
          description:
            'Increasing K from 1,000 to 100,000 shrinks simulation standard error by 10x, but does ZERO to fix wrong distribution assumptions or correlation instability during crises.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Historical Simulation VaR',
      formulaLatex: '\\text{VaR}_{1-\\alpha} = |R_{\\alpha}| \\times V_0',
      ruleOfThumb: 'Non-parametric; keeps fat tails; cannot beat past worst day',
    },
    {
      concept: 'Excel Bootstrap Draw',
      formulaLatex: '\\texttt{=INDEX(\\$B\\$2:\\$B\\$61,\\; RANDBETWEEN(1,60))}',
      ruleOfThumb: 'WITH replacement; use Block Bootstrap for volatility clustering',
    },
    {
      concept: 'Inverse Transform (Excel)',
      formulaLatex: 'Z = \\texttt{NORM.S.INV(RAND())}',
      ruleOfThumb: 'Turns Uniform(0,1) probability into N(0,1) shock',
    },
    {
      concept: 'GBM Price Step',
      formulaLatex: 'S_t = S_{t-1} e^{(\\mu - \\frac{1}{2}\\sigma^2)\\Delta t + \\sigma\\sqrt{\\Delta t}\\,Z_t}',
      ruleOfThumb: 'Lognormal prices > 0; never drop -0.5 * sigma^2',
    },
    {
      concept: 'Monte Carlo SE Law',
      formulaLatex: 'K_{\\text{new}} = K_{\\text{old}}(\\text{SE}_{\\text{old}}/\\text{SE}_{\\text{new}})^2',
      ruleOfThumb: '4x trials to halve error; 9x trials for 1/3 error',
    },
    {
      concept: 'Cholesky Correlated Shock',
      formulaLatex: 'Z_B = \\rho Z_1 + \\sqrt{1 - \\rho^2}\\,Z_2',
      ruleOfThumb: 'Links assets accurately so diversification is not overstated',
    },
  ],
  recallQuestions: [
    {
      id: 'm9-rq-1',
      prompt:
        'A stock starts at $50.00 with expected annual drift mu = 10%, annual volatility sigma = 20%, time step dt = 1 year, and random standard normal draw Z = +1.00. Using Geometric Brownian Motion, what is the simulated price S_1?',
      hint: 'Compute drift (0.10 - 0.5 * 0.20^2) + shock (0.20 * 1.00), exponentiate, and multiply by $50.',
      choices: ['$66.16', '$67.49', '$61.07'],
      correctChoiceIndex: 0,
      correctAnswerDisplay: '$66.16',
      numericValue: 66.16,
      tolerance: 0.02,
      verifyKey: 'm9_rq_gbm_price',
      explanation:
        'Exponent = (0.10 - 0.5 * 0.04) * 1 + 0.20 * 1 = 0.08 + 0.20 = 0.28. So S_1 = $50 * e^(0.28) = $66.16. ($67.49 forgot the -0.5 * sigma^2 adjustment.)',
    },
    {
      id: 'm9-rq-2',
      prompt:
        'Two independent standard normal draws are Z_1 = +1.50 and Z_2 = -1.00. Using Cholesky decomposition with target correlation rho = +0.80, what is the correlated shock Z_B?',
      hint: 'Z_B = rho * Z_1 + sqrt(1 - rho^2) * Z_2.',
      choices: ['+0.60', '+0.84', '+1.20'],
      correctChoiceIndex: 0,
      correctAnswerDisplay: '+0.60',
      numericValue: 0.6,
      tolerance: 0.01,
      verifyKey: 'm9_rq_cholesky_shock',
      explanation:
        'sqrt(1 - 0.80^2) = sqrt(0.36) = 0.60. Thus Z_B = (0.80)(1.50) + (0.60)(-1.00) = 1.20 - 0.60 = +0.60.',
    },
    {
      id: 'm9-rq-3',
      prompt:
        'Which simulation method preserves empirical fat tails AND serial correlation / volatility clustering from realized historical returns without assuming a parametric distribution?',
      hint: 'Standard bootstrapping shuffles single months independently; which variant keeps consecutive months together?',
      choices: [
        'Block bootstrapping',
        'Simple single-period bootstrapping',
        'Normal Monte Carlo simulation',
      ],
      correctChoiceIndex: 0,
      correctAnswerDisplay: 'Block bootstrapping',
      explanation:
        'Block bootstrapping resamples contiguous multi-period chunks of actual historical returns with replacement, preserving both empirical fat tails/skewness and time-series volatility clustering.',
    },
  ],
};
