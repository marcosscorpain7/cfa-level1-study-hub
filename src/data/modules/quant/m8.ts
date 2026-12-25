import type { RichStudyModule } from '../../../types/study';

export const m8: RichStudyModule = {
  id: 'quant-m8',
  subjectId: 'quant',
  code: 'm8',
  displayCode: 'M8',
  title: 'The Return and Risk of a Financial Portfolio',
  subtitle:
    'Portfolio expected return, 2-asset variance & diversification mechanics, N-asset covariance matrix, joint-probability covariance, GMVP weights, Efficient Frontier, and CAL/Sharpe optimization',
  finTreeTimestamp: '5:28:08 – 5:41:14 (LM5: Portfolio Mathematics)',
  widgetIds: ['efficient-frontier'],
  bigPictureStory:
    'Here is the core magic of Modern Portfolio Theory: portfolio expected return is simply the weighted average of its assets, yet portfolio risk (standard deviation) is strictly LESS than the weighted average of individual asset risks whenever correlation rho < +1. On an institutional asset-allocation desk, adding a volatile emerging-market sleeve or long-duration Treasury sleeve can actually LOWER overall portfolio volatility if its covariance with the existing book is low or negative. Understanding the covariance matrix, solving analytically for the Global Minimum-Variance Portfolio (GMVP), tracing the Markowitz Efficient Frontier, and drawing the steepest Capital Allocation Line (CAL) from the risk-free rate to maximize Sharpe Ratio turns raw statistics into optimal portfolio construction.',
  comparisonTable: {
    title: 'Portfolio Correlation Regimes & Frontier Landmarks — Side-by-Side',
    headers: ['Regime / Portfolio', 'Formula / Condition', 'Risk Outcome', 'Economic Interpretation'],
    rows: [
      [
        'Perfect Positive Correlation ($\\rho_{AB} = +1$)',
        '$\\sigma_P = w_A \\sigma_A + w_B \\sigma_B$',
        'Zero diversification benefit (straight line)',
        'Assets move in lockstep; risk is pure weighted sum',
      ],
      [
        'Imperfect Correlation ($-1 < \\rho_{AB} < +1$)',
        '$\\sigma_P < w_A \\sigma_A + w_B \\sigma_B$',
        'Non-linear bowed frontier; risk reduced',
        'Idiosyncratic swings partially cancel out',
      ],
      [
        'Perfect Negative Correlation ($\\rho_{AB} = -1$)',
        '$\\sigma_P = |w_A \\sigma_A - w_B \\sigma_B|$',
        'Zero-risk portfolio possible ($w_A \\sigma_A = w_B \\sigma_B$)',
        'Perfect hedge; $w_A^* = \\frac{\\sigma_B}{\\sigma_A + \\sigma_B}$ eliminates all SD',
      ],
      [
        'Global Minimum-Variance Portfolio (GMVP)',
        '$w_A^* = \\frac{\\sigma_B^2 - \\text{Cov}_{AB}}{\\sigma_A^2 + \\sigma_B^2 - 2\\text{Cov}_{AB}}$',
        'Lowest achievable $\\sigma_P$ among all risky combinations',
        'Starting anchor of the Markowitz Efficient Frontier',
      ],
      [
        'Optimal Risky Portfolio (Tangency)',
        'Maximizes $\\text{Sharpe} = \\frac{E(R_P) - R_f}{\\sigma_P}$',
        'Steepest Capital Allocation Line (CAL) from $R_f$',
        'Best risky bundle to combine with cash/T-bills',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'M8 Decision Flowchart: If the Question Says X -> Pick Method Y',
    rules: [
      {
        id: 'm8-rule-2asset-sd',
        domain: 'Portfolio Math',
        conceptId: 'm8-portfolio-return-2asset-risk',
        ifQuestionSays: 'Compute 2-asset portfolio variance or standard deviation given weights, SDs, and correlation (or covariance)',
        pickMethod: '2-Asset Portfolio Variance Formula (convert rho to Cov_AB = rho * s_A * s_B if needed)',
        formulaLatex: '\\sigma_P^2 = w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2 w_A w_B \\rho_{AB} \\sigma_A \\sigma_B',
        why: 'The cross-covariance term 2 * wA * wB * rho * sA * sB governs diversification benefit; when rho < +1, portfolio SD falls below weighted-average SD.',
        tiTip: 'Store wA^2*sA^2 + wB^2*sB^2 in STO 1, compute 2*wA*wB*rho*sA*sB, add RCL 1 = for variance, then press sqrt.',
        keyWatchout: 'Do not confuse Covariance (already includes sA*sB) with Correlation rho (must multiply by sA*sB)! Keep % vs. decimals consistent.',
      },
      {
        id: 'm8-rule-n-asset-matrix',
        domain: 'Portfolio Math',
        conceptId: 'm8-n-asset-covariance-matrix',
        ifQuestionSays: 'Count variance vs. unique covariance cells in an N-asset matrix, or explain large-N portfolio variance',
        pickMethod: 'N Variances + N(N - 1)/2 Unique Covariances; sigma_P^2 -> Average Covariance',
        formulaLatex: '\\text{Unique Cov Pairs} = \\frac{N(N - 1)}{2}, \\qquad \\lim_{N \\to \\infty} \\sigma_P^2 = \\overline{\\text{Cov}}',
        why: 'In an equal-weighted N-asset portfolio, the weight 1/N on individual variances vanishes while (N-1)/N stays on covariances.',
        tiTip: 'Total matrix cells = N^2; diagonal variances = N; off-diagonal covariance cells = N(N-1); unique pairs = half of off-diagonal.',
        keyWatchout: 'With many assets, covariance (systematic co-movement) dominates total portfolio risk, NOT individual asset variances.',
      },
      {
        id: 'm8-rule-joint-cov',
        domain: 'Portfolio Math',
        conceptId: 'm8-n-asset-covariance-matrix',
        ifQuestionSays: 'Calculate expected covariance between Asset A and Asset B from a scenario probability table',
        pickMethod: 'Probability-Weighted Cross-Product Sum (NO n - 1 divisor!)',
        formulaLatex: '\\text{Cov}(R_A, R_B) = \\sum_{i=1}^{S} P(S_i)\\bigl[R_{A,i} - E(R_A)\\bigr]\\bigl[R_{B,i} - E(R_B)\\bigr]',
        why: 'State probabilities sum to 1.00 and weight each scenario directly—never divide by S or S - 1.',
        tiTip: 'Compute E(R_A) and E(R_B) first, then sum P_i * (R_Ai - E_A) * (R_Bi - E_B) across all states.',
        keyWatchout: 'If working in percentages (e.g., 10 for 10%), Cov is in %^2 (divide by 10,000 for decimal^2).',
      },
      {
        id: 'm8-rule-gmvp',
        domain: 'Portfolio Math',
        conceptId: 'm8-gmvp-efficient-frontier',
        ifQuestionSays: 'Find the 2-asset weights that minimize portfolio variance (Global Minimum-Variance Portfolio)',
        pickMethod: '2-Asset Analytical GMVP Formula',
        formulaLatex: 'w_A^* = \\frac{\\sigma_B^2 - \\text{Cov}_{AB}}{\\sigma_A^2 + \\sigma_B^2 - 2\\text{Cov}_{AB}}, \\qquad w_B^* = 1 - w_A^*',
        why: 'Setting d(sigma_P^2) / d(w_A) = 0 yields the exact variance-minimizing allocation without trial-and-error.',
        tiTip: 'Compute Cov_AB = rho * sA * sB -> STO 1. Numerator = sB^2 - RCL 1 -> STO 2. Denominator = sA^2 + sB^2 - 2*RCL 1 -> RCL 2 / Denominator.',
        keyWatchout: 'Notice sigma_B^2 goes on top when solving for w_A*! Always double-check that the lower-volatility asset gets the larger weight.',
      },
      {
        id: 'm8-rule-cal-sharpe',
        domain: 'Portfolio Math',
        conceptId: 'm8-cal-sharpe-optimal',
        ifQuestionSays: 'Identify the optimal risky portfolio or compute expected return along the Capital Allocation Line (CAL)',
        pickMethod: 'Maximize Sharpe Ratio (Tangency Portfolio) & CAL Linear Equation',
        formulaLatex: 'E(R_C) = R_f + \\left(\\frac{E(R_P) - R_f}{\\sigma_P}\\right) \\sigma_C',
        why: 'Combining the risk-free asset with the tangency portfolio gives a straight line CAL whose slope is the highest achievable Sharpe Ratio.',
        tiTip: 'Compute Sharpe = (E(R_P) - Rf) / sigma_P first; multiply by target sigma_C and add Rf to get CAL expected return.',
        keyWatchout: 'Once a risk-free asset exists, ALL investors hold the SAME Optimal Risky (Tangency) Portfolio mixed with Rf according to risk aversion.',
      },
    ],
  },
  concepts: [
    {
      id: 'm8-portfolio-return-2asset-risk',
      title: '1. Portfolio Expected Return & 2-Asset Risk / Diversification Mechanics',
      abbreviationsAndSymbols: [
        {
          symbol: 'E(R_P)',
          fullName: 'Portfolio Expected Return',
          meaning: 'Linear weighted sum of constituent expected returns where weights sum to 1.',
        },
        {
          symbol: '\\sigma_P^2,\\; \\sigma_P',
          fullName: 'Portfolio Variance & Standard Deviation',
          meaning: 'Total portfolio return volatility incorporating both standalone variances and cross-asset covariance.',
        },
        {
          symbol: '\\rho_{AB}',
          fullName: 'Correlation Between Asset A and Asset B',
          meaning: 'Controls diversification power: +1 gives zero benefit, < +1 reduces risk, -1 allows zero risk.',
        },
      ],
      whyNeeded:
        'A portfolio return is a straightforward weighted average, but portfolio risk is NOT. Because assets rarely move in perfect lockstep (rho < +1), their idiosyncratic peaks and troughs partially cancel, shrinking total volatility below the weighted average of standalone SDs.',
      financeDeskScenario:
        'An allocation strategist splits capital 50% into U.S. Equities (E(R) = 12%, sigma = 20%) and 50% into Investment-Grade Credit (E(R) = 7%, sigma = 12%) with correlation rho = +0.50. While the weighted average SD would be 16.0%, diversification brings actual portfolio SD down to 14.00%.',
      formulasAndDecoder: [
        {
          label: 'Portfolio Expected Return & 2-Asset Variance',
          formulaLatex: 'E(R_P) = \\sum_{i=1}^{N} w_i E(R_i), \\qquad \\sigma_P^2 = w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2 w_A w_B \\rho_{AB} \\sigma_A \\sigma_B',
          decoder: [
            { symbolLatex: 'w_A, w_B', fullName: 'Portfolio Weights', explanation: 'Capital fractions summing to 1.00 (negative weight = short position)' },
            { symbolLatex: '2 w_A w_B \\rho_{AB} \\sigma_A \\sigma_B', fullName: 'Covariance Cross-Term', explanation: 'Equal to 2 * wA * wB * Cov(RA, RB); drives diversification' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm8-ex-port-return',
          title: '2-Asset Portfolio Expected Return',
          given:
            'Weight w_A = 60% in Equities (E(R_A) = 12.0%) and w_B = 40% in Bonds (E(R_B) = 7.0%). Calculate E(R_P).',
          steps: [
            'Multiply each weight by its expected return: $E(R_P) = 0.60(12.0\\%) + 0.40(7.0\\%) = 7.20\\% + 2.80\\% = 10.00\\%$.',
          ],
          answer: '10.00%',
          numericValue: 10.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm8_ex_port_return',
        },
        {
          id: 'm8-ex-port-sd',
          title: '2-Asset Portfolio Standard Deviation & Diversification Benefit',
          given:
            'w_A = 0.50 (sigma_A = 20.0%), w_B = 0.50 (sigma_B = 12.0%), correlation rho_AB = +0.50. Calculate portfolio standard deviation sigma_P.',
          steps: [
            'Term 1: $w_A^2 \\sigma_A^2 = (0.50)^2 (20)^2 = 0.25 \\times 400 = 100$.',
            'Term 2: $w_B^2 \\sigma_B^2 = (0.50)^2 (12)^2 = 0.25 \\times 144 = 36$.',
            'Cross-term: $2 w_A w_B \\rho_{AB} \\sigma_A \\sigma_B = 2(0.50)(0.50)(0.50)(20)(12) = 0.25 \\times 240 = 60$.',
            'Sum to get Variance: $\\sigma_P^2 = 100 + 36 + 60 = 196 \\% ^2$.',
            'Take square root: $\\sigma_P = \\sqrt{196} = 14.00\\%$ (saving $2.00\\%$ vs. the $16.00\\%$ naive weighted SD!).',
          ],
          answer: '14.00%',
          numericValue: 14.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm8_ex_port_sd',
        },
      ],
      implicationAndInference:
        'Check the three boundary correlation cases: (1) rho = +1 gives sigma_P = wA*sA + wB*sB (zero diversification); (2) rho < +1 strictly lowers sigma_P below the weighted average; (3) rho = -1 allows sigma_P = |wA*sA - wB*sB|, hitting exact zero risk when wA = sB / (sA + sB).',
      closestCousinComparison: {
        cousinName: 'Using Covariance Cov_AB vs. Correlation rho_AB in Portfolio Variance',
        howTheyDiffer:
          'Cov_AB already embeds sA * sB, so the cross term is 2 * wA * wB * Cov_AB. Correlation rho_AB is standardized, so you must write 2 * wA * wB * rho_AB * sA * sB.',
        whenToUseWhich:
          'Read the given label carefully: if Covariance is given, do NOT multiply by sA*sB again; if Correlation is given, ALWAYS multiply by sA*sB.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute 2-Asset Portfolio SD via STO / RCL',
          steps: [
            '( wA * sA ) x^2 + ( wB * sB ) x^2 = -> STO 1',
            '2 * wA * wB * rho * sA * sB = -> + RCL 1 =',
            'Press sqrt to obtain sigma_P',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Double-Multiplying by Standard Deviations or Mixing % and Decimals',
          description:
            'If given Cov(R_A, R_B) = 0.0120 (in decimal^2) alongside sA = 20% and sB = 12%, either convert everything to decimals (0.20, 0.12, 0.0120) or everything to % (20, 12, Cov = 120). Never mix 20 (%) with 0.0120 (decimal^2)!',
        },
      ],
    },
    {
      id: 'm8-n-asset-covariance-matrix',
      title: '2. N-Asset Covariance Matrix & Joint-Probability Expected Covariance',
      abbreviationsAndSymbols: [
        {
          symbol: '\\overline{\\text{Cov}}',
          fullName: 'Average Pairwise Covariance',
          meaning: 'Limit toward which equal-weighted portfolio variance converges as N grows large.',
        },
        {
          symbol: '\\text{Cov}(R_A, R_B)',
          fullName: 'Joint-Probability Expected Covariance',
          meaning: 'Probability-weighted sum of cross-deviations across economic states (no n-1).',
        },
      ],
      whyNeeded:
        'Institutional equity funds hold 40 to 500 stocks, not 2. Scaling the variance formula to N assets reveals why adding more stocks eliminates idiosyncratic variance while leaving systematic average covariance intact—and how forward scenario tables build that covariance matrix.',
      financeDeskScenario:
        'A multi-manager CIO oversees a 40-stock equal-weighted equity book and needs to know how many unique covariance pairs her risk engine must estimate (780 unique pairs alongside 40 variances). Separately, her analyst computes forward covariance between cyclical equities and high-yield credit across Boom, Normal, and Bust scenarios.',
      formulasAndDecoder: [
        {
          label: 'N-Asset Matrix Counts & Equal-Weight Limit',
          formulaLatex: '\\text{Unique Covariances} = \\frac{N(N - 1)}{2}, \\qquad \\sigma_P^2 = \\frac{\\overline{\\sigma^2}}{N} + \\frac{N - 1}{N}\\overline{\\text{Cov}}',
          decoder: [
            { symbolLatex: 'N', fullName: 'Number of Assets', explanation: 'N diagonal variance cells + N(N-1) off-diagonal cells = N^2 total cells' },
            { symbolLatex: '\\overline{\\sigma^2},\\; \\overline{\\text{Cov}}', fullName: 'Average Variance & Average Covariance', explanation: 'As N -> infinity, 1/N -> 0 and (N-1)/N -> 1, leaving only average covariance' },
          ],
        },
        {
          label: 'Joint-Probability Expected Covariance',
          formulaLatex: '\\text{Cov}(R_A, R_B) = \\sum_{i=1}^{S} P(S_i)\\bigl[R_{A,i} - E(R_A)\\bigr]\\bigl[R_{B,i} - E(R_B)\\bigr]',
          decoder: [
            { symbolLatex: 'P(S_i)', fullName: 'Scenario Probability', explanation: 'Probabilities sum to 1.00; NEVER divide by n or n - 1' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm8-ex-cov-pairs',
          title: 'Counting Unique Covariances in an N-Asset Matrix',
          given:
            'A portfolio contains N = 40 distinct stocks. How many unique pairwise covariances exist in its variance-covariance matrix?',
          steps: [
            'Total matrix entries = $N^2 = 40^2 = 1{,}600$, consisting of $40$ diagonal variances and $1{,}560$ off-diagonal covariance cells.',
            'Since $\\text{Cov}(i, j) = \\text{Cov}(j, i)$, unique pairs = $\\frac{N(N - 1)}{2} = \\frac{40 \\times 39}{2} = 780$.',
          ],
          answer: '780 unique pairs',
          numericValue: 780,
          tolerance: 0.01,
          unit: 'pairs',
          verifyKey: 'm8_ex_cov_pairs',
        },
        {
          id: 'm8-ex-joint-cov',
          title: 'Joint-Probability Expected Covariance Across Macro Scenarios',
          given:
            'Macro states: Boom (prob 0.30: R_A = 20%, R_B = 14%), Normal (prob 0.40: R_A = 10%, R_B = 8%), Bust (prob 0.30: R_A = 0%, R_B = 2%). Compute expected covariance Cov(R_A, R_B) in %^2.',
          steps: [
            'Expected returns: $E(R_A) = 0.30(20) + 0.40(10) + 0.30(0) = 10.0\\%$; $E(R_B) = 0.30(14) + 0.40(8) + 0.30(2) = 8.0\\%$.',
            'Probability-weighted cross products: Boom: $0.30(20 - 10)(14 - 8) = 0.30(10)(6) = 18.0$; Normal: $0.40(10 - 10)(8 - 8) = 0$; Bust: $0.30(0 - 10)(2 - 8) = 0.30(-10)(-6) = 18.0$.',
            'Sum directly (NO $n - 1$ divisor!): $\\text{Cov}(R_A, R_B) = 18.0 + 0 + 18.0 = 36.0 \\% ^2$ (or $0.0036$ in decimals).',
          ],
          answer: '36.00 %^2',
          numericValue: 36.0,
          tolerance: 0.01,
          unit: '%^2',
          verifyKey: 'm8_ex_joint_cov',
        },
      ],
      implicationAndInference:
        'As N expands, diversification eliminates asset-specific variance (1/N -> 0), leaving non-diversifiable market covariance as the permanent floor on portfolio risk.',
      closestCousinComparison: {
        cousinName: 'Joint-Probability Covariance vs. Historical Sample Covariance',
        howTheyDiffer:
          'Joint-probability covariance weights each state by P(S_i) summing to 1 (no n-1). Historical sample covariance weights n past pairs equally and divides by (n - 1).',
        whenToUseWhich:
          'Use probability weights whenever state probabilities are provided; use n - 1 only for historical time-series pairs.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Joint-Probability Covariance Cleanly',
          steps: [
            'Compute E(R_A) -> STO 1; compute E(R_B) -> STO 2',
            'For each state i: P_i * ( R_Ai - RCL 1 ) * ( R_Bi - RCL 2 ) = -> STO + 3',
            'Press RCL 3 to read exact Cov(R_A, R_B) (never divide by n-1)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Confusing Off-Diagonal Cells N(N − 1) with Unique Pairs N(N − 1)/2',
          description:
            'Always check whether the prompt asks for total off-diagonal covariance cells in the matrix (N(N-1) = 1,560) versus UNIQUE covariance pairs (N(N-1)/2 = 780).',
        },
      ],
    },
    {
      id: 'm8-gmvp-efficient-frontier',
      title: '3. Global Minimum-Variance Portfolio (GMVP) & Markowitz Efficient Frontier',
      abbreviationsAndSymbols: [
        {
          symbol: 'GMVP',
          fullName: 'Global Minimum-Variance Portfolio',
          meaning: 'The unique risky asset mix achieving the absolute lowest standard deviation on the Minimum-Variance Frontier.',
        },
        {
          symbol: 'w_A^*,\\; w_B^*',
          fullName: 'GMVP Optimal Weights',
          meaning: 'Analytical weights solving min sigma_P^2 subject to w_A + w_B = 1.',
        },
      ],
      whyNeeded:
        'Conservative endowments, risk-parity sleeves, and defensive multi-asset mandates often target the lowest possible volatility regardless of expected return forecast noise. Solving for the GMVP anchors the entire Markowitz Efficient Frontier.',
      financeDeskScenario:
        'An institutional risk-parity desk mixes Equity Sleeve A (sigma_A = 20%) and Defensive Bond Sleeve B (sigma_B = 10%) with correlation rho = +0.25. Rather than guessing weights, the quant solves analytically for w_A* = 12.5% and w_B* = 87.5% to hit the global minimum variance.',
      formulasAndDecoder: [
        {
          label: '2-Asset Global Minimum-Variance Portfolio (GMVP) Weight',
          formulaLatex: 'w_A^* = \\frac{\\sigma_B^2 - \\text{Cov}_{AB}}{\\sigma_A^2 + \\sigma_B^2 - 2\\text{Cov}_{AB}}, \\qquad w_B^* = 1 - w_A^*, \\qquad \\text{Cov}_{AB} = \\rho_{AB}\\sigma_A\\sigma_B',
          decoder: [
            { symbolLatex: '\\sigma_B^2 - \\text{Cov}_{AB}', fullName: 'GMVP Numerator for Asset A', explanation: 'Notice Asset B variance sits in the numerator when solving for Asset A weight' },
            { symbolLatex: '\\sigma_A^2 + \\sigma_B^2 - 2\\text{Cov}_{AB}', fullName: 'GMVP Denominator', explanation: 'Variance of the spread (R_A - R_B), always >= 0' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm8-ex-gmvp',
          title: 'Solving Analytically for 2-Asset GMVP Weight',
          given:
            'Asset A has sigma_A = 20.0%, Asset B has sigma_B = 10.0%, and correlation rho_AB = +0.25. Compute the GMVP weight w_A* (in %) allocated to Asset A.',
          steps: [
            'Compute covariance (in $\\%^2$): $\\text{Cov}_{AB} = 0.25 \\times 20.0 \\times 10.0 = 50.0$.',
            'Compute numerator for $w_A^*$: $\\sigma_B^2 - \\text{Cov}_{AB} = 10.0^2 - 50.0 = 100.0 - 50.0 = 50.0$.',
            'Compute denominator: $\\sigma_A^2 + \\sigma_B^2 - 2\\text{Cov}_{AB} = 400.0 + 100.0 - 2(50.0) = 400.0$.',
            'Divide: $w_A^* = \\frac{50.0}{400.0} = 0.125 = 12.50\\%$ (leaving $w_B^* = 87.50\\%$ in lower-volatility Asset B).',
          ],
          answer: '12.50%',
          numericValue: 12.5,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm8_ex_gmvp',
        },
      ],
      implicationAndInference:
        'Only the UPPER branch of the Minimum-Variance Frontier—starting at the GMVP and rising upward to the right—forms the Markowitz Efficient Frontier. Any portfolio below the GMVP is inefficient because another portfolio offers HIGHER expected return for the EXACT same risk.',
      closestCousinComparison: {
        cousinName: 'Minimum-Variance Frontier vs. Markowitz Efficient Frontier',
        howTheyDiffer:
          'The Minimum-Variance Frontier is the entire sideways hyperbola (both upper and lower branches). The Markowitz Efficient Frontier is strictly the upper half at or above the GMVP.',
        whenToUseWhich:
          'No rational risk-averse investor ever holds a portfolio on the lower half below the GMVP.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Exact 2-Asset GMVP Weight via STO / RCL',
          steps: [
            'rho * sA * sB = -> STO 1 (stores Cov_AB)',
            'sB x^2 - RCL 1 = -> STO 2 (stores Numerator for wA*)',
            'sA x^2 + sB x^2 - 2 * RCL 1 = -> STO 3 (stores Denominator)',
            'RCL 2 / RCL 3 = (reads decimal wA*; multiply by 100 for %)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Putting sigma_A^2 Instead of sigma_B^2 in the Numerator of w_A*',
          description:
            'Always run a quick sanity check on your GMVP weights: the asset with the LOWER standalone standard deviation must receive the HIGHER weight when rho is modest or positive.',
        },
      ],
    },
    {
      id: 'm8-cal-sharpe-optimal',
      title: '4. Capital Allocation Line (CAL), Sharpe Ratio & Optimal Risky Portfolio',
      abbreviationsAndSymbols: [
        {
          symbol: 'CAL',
          fullName: 'Capital Allocation Line',
          meaning: 'Straight line connecting the risk-free asset (0, Rf) to any risky portfolio (sigma_P, E(R_P)).',
        },
        {
          symbol: 'R_f',
          fullName: 'Risk-Free Rate',
          meaning: 'Zero-volatility return on short-term sovereign T-bills.',
        },
        {
          symbol: 'SR',
          fullName: 'Sharpe Ratio',
          meaning: 'Excess expected return per unit of total standard deviation: (E(R_P) - Rf) / sigma_P.',
        },
      ],
      whyNeeded:
        'Once investors can borrow or lend at the risk-free rate Rf, the curved Efficient Frontier is dominated by a straight line (the CAL). Finding the single tangency portfolio that produces the steepest CAL (maximum Sharpe Ratio) separates portfolio optimization from client risk tolerance (Two-Fund Separation).',
      financeDeskScenario:
        'A wealth strategist faces a risk-free Treasury bill yield of Rf = 3.5% and evaluates an optimal risky portfolio with E(R_P) = 12.5% and sigma_P = 15.0%. Its Sharpe Ratio of 0.60 sets the slope of the dominant CAL—any client wanting 10% volatility simply blends 2/3 risky portfolio + 1/3 T-bills along that CAL.',
      formulasAndDecoder: [
        {
          label: 'Sharpe Ratio & Capital Allocation Line (CAL)',
          formulaLatex: '\\text{Sharpe Ratio} = \\frac{E(R_P) - R_f}{\\sigma_P}, \\qquad E(R_C) = R_f + \\left(\\frac{E(R_P) - R_f}{\\sigma_P}\\right) \\sigma_C',
          decoder: [
            { symbolLatex: 'E(R_P) - R_f', fullName: 'Risk Premium', explanation: 'Expected return above the risk-free rate' },
            { symbolLatex: '\\sigma_C', fullName: 'Combined Portfolio Volatility', explanation: 'Equals w_P * sigma_P when mixing risky portfolio P with risk-free asset' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm8-ex-sharpe',
          title: 'Computing Sharpe Ratio (Slope of the Capital Allocation Line)',
          given:
            'Risky Portfolio T has E(R_T) = 12.5% and standard deviation sigma_T = 15.0%. The risk-free rate is R_f = 3.5%. Calculate Portfolio T Sharpe Ratio.',
          steps: [
            'Compute excess expected return: $E(R_T) - R_f = 12.5\\% - 3.5\\% = 9.0\\%$.',
            'Divide by total standard deviation: $\\text{Sharpe Ratio} = \\frac{9.0\\%}{15.0\\%} = 0.60$.',
          ],
          answer: '0.60',
          numericValue: 0.6,
          tolerance: 0.01,
          unit: 'ratio',
          verifyKey: 'm8_ex_sharpe',
        },
      ],
      implicationAndInference:
        'Under the Two-Fund Separation Theorem, EVERY investor—regardless of risk aversion—holds the exact same Optimal Risky (Tangency) Portfolio. Conservative investors place a larger weight in Rf (on the CAL between Rf and T), whereas aggressive investors borrow at Rf (moving past T on the CAL).',
      closestCousinComparison: {
        cousinName: 'Optimal Risky Portfolio (Max Sharpe) vs. GMVP',
        howTheyDiffer:
          'GMVP minimizes total variance without considering expected return or Rf. Optimal Risky Portfolio maximizes the Sharpe Ratio slope from Rf.',
        whenToUseWhich:
          'Pick GMVP when only variance minimization is requested (no Rf); pick Tangency/Optimal Risky Portfolio whenever Rf is present and Sharpe/CAL efficiency is evaluated.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Sharpe Ratio & CAL Expected Return',
          steps: [
            '( E_RP - Rf ) / sigma_P = -> STO 1 (Sharpe / CAL slope)',
            'For target sigma_C: Rf + RCL 1 * sigma_C = (CAL Expected Return)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Using Total Return Instead of Excess Return in Sharpe Ratio',
          description:
            'Never divide E(R_P) by sigma_P when Rf is given—always subtract Rf first! Also remember that mixing Rf with a risky portfolio P scales risk linearly (sigma_C = w_P * sigma_P) because sigma_Rf = 0 and Cov(R_P, R_f) = 0.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Portfolio Expected Return',
      formulaLatex: 'E(R_P) = \\sum w_i E(R_i)',
      ruleOfThumb: 'Pure weighted average; independent of asset correlations.',
    },
    {
      concept: '2-Asset Portfolio SD',
      formulaLatex: '\\sigma_P = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2w_A w_B\\rho_{AB}\\sigma_A\\sigma_B}',
      ruleOfThumb: 'rho < +1 reduces risk; rho = -1 allows zero risk.',
    },
    {
      concept: 'N-Asset Matrix & Joint Cov',
      formulaLatex: '\\text{Unique Pairs} = \\frac{N(N-1)}{2},\\; \\text{Cov} = \\sum P_i(R_A - E_A)(R_B - E_B)',
      ruleOfThumb: 'Large N -> variance equals average covariance. Joint Cov never uses n-1.',
    },
    {
      concept: '2-Asset GMVP Weight',
      formulaLatex: 'w_A^* = \\frac{\\sigma_B^2 - \\text{Cov}_{AB}}{\\sigma_A^2 + \\sigma_B^2 - 2\\text{Cov}_{AB}}',
      ruleOfThumb: 'Put other asset variance (sigma_B^2) on top; anchors Efficient Frontier.',
    },
    {
      concept: 'CAL & Optimal Sharpe Ratio',
      formulaLatex: '\\text{Sharpe} = \\frac{E(R_P) - R_f}{\\sigma_P},\\; E(R_C) = R_f + \\text{SR} \\cdot \\sigma_C',
      ruleOfThumb: 'Steepest CAL tangency portfolio is optimal for all investors.',
    },
  ],
  recallQuestions: [
    {
      id: 'm8-rq-1',
      prompt:
        'A portfolio allocates 50% to Asset A (sigma_A = 18.0%) and 50% to Asset B (sigma_B = 12.0%) with correlation rho_AB = +0.25. What is the portfolio standard deviation?',
      hint: 'Compute w_A^2*s_A^2 + w_B^2*s_B^2 + 2*w_A*w_B*rho*s_A*s_B, then take the square root.',
      choices: ['10.82%', '12.00%', '13.42%', '15.00%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '12.00%',
      numericValue: 12.0,
      tolerance: 0.01,
      explanation:
        'Variance = (0.50)^2*(18)^2 + (0.50)^2*(12)^2 + 2(0.50)(0.50)(0.25)(18)(12) = 81 + 36 + 27 = 144. Taking square root: sigma_P = sqrt(144) = 12.00% (well below the 15.00% weighted average!).',
      verifyKey: 'm8_rq_port_sd',
    },
    {
      id: 'm8-rq-2',
      prompt:
        'Given Asset A (sigma_A = 18.0%) and Asset B (sigma_B = 12.0%) with correlation rho_AB = +0.25, what weight w_A* (in %) produces the Global Minimum-Variance Portfolio (GMVP)?',
      hint: 'First compute Cov_AB = 0.25 * 18 * 12 = 54, then apply (s_B^2 - Cov_AB) / (s_A^2 + s_B^2 - 2*Cov_AB).',
      choices: ['18.75%', '25.00%', '33.33%', '75.00%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '25.00%',
      numericValue: 25.0,
      tolerance: 0.01,
      explanation:
        'Cov_AB = 0.25 * 18 * 12 = 54. Numerator = 12^2 - 54 = 144 - 54 = 90. Denominator = 18^2 + 12^2 - 2(54) = 324 + 144 - 108 = 360. Weight w_A* = 90 / 360 = 25.00% (and w_B* = 75.00%).',
      verifyKey: 'm8_rq_gmvp',
    },
    {
      id: 'm8-rq-3',
      prompt:
        'The risk-free rate is 4.0% and the Optimal Risky (Tangency) Portfolio delivers a Sharpe Ratio of 0.75. Using the Capital Allocation Line (CAL), what expected return is achieved by a combined portfolio targeting a standard deviation of 12.0%?',
      hint: 'Along the CAL, E(R_C) = R_f + Sharpe Ratio * sigma_C.',
      choices: ['9.00%', '11.50%', '13.00%', '15.00%'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '13.00%',
      numericValue: 13.0,
      tolerance: 0.01,
      explanation:
        'Along the Capital Allocation Line, E(R_C) = R_f + Sharpe * sigma_C = 4.0% + 0.75 * 12.0% = 4.0% + 9.0% = 13.00%.',
      verifyKey: 'm8_rq_sharpe_cal',
    },
  ],
};
