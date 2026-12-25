import type { RichStudyModule } from '../../../types/study';

export const m3: RichStudyModule = {
  id: 'quant-m3',
  subjectId: 'quant',
  code: 'm3',
  displayCode: 'M3',
  title: 'Benchmarking Returns',
  subtitle:
    'Money-weighted vs. time-weighted rates of return, cash-flow timing diagnostics, and price-, equal-, and market-cap-weighted index mechanics.',
  finTreeTimestamp: '11:36 – 2:07:39',
  widgetIds: [],
  bigPictureStory:
    'Suppose a portfolio manager delivers +24% in Year 1 and -6.7% in Year 2. A client who puts in USD 50 at launch and doubles down with USD 60 right before Year 2 walks away earning only +2.5% per year on their dollars—even though the manager compounded at +7.6% per year! Should the manager be fired for bad client timing? No! Module 3 separates investor dollar-timing performance (MWRR) from pure portfolio manager skill (TWRR), and then explains how the three classic benchmark index weighting rules—price, equal, and market-cap—behave during splits, rallies, and rebalances.',
  comparisonTable: {
    title: 'MWRR vs. TWRR & Index Weighting Schemes',
    headers: ['Method', 'Core Formula / Rule', 'Primary Use Case', 'Key Watchout / Bias'],
    rows: [
      [
        'Money-Weighted Return (MWRR)',
        'IRR solving Sum(CF_t / (1 + IRR)^t) = 0',
        'Measuring the actual investor dollar-weighted return',
        'Heavily skewed by size & timing of external deposits/withdrawals',
      ],
      [
        'Time-Weighted Return (TWRR)',
        '[Prod(1 + R_subperiod)]^(1/N) - 1',
        'CFA industry standard for evaluating portfolio manager skill',
        'Break into sub-periods right before every external cash flow',
      ],
      [
        'Price-Weighted Index',
        'Sum(Prices) / Divisor',
        'Legacy price-level averages (e.g., DJIA, Nikkei 225)',
        'High-price stock bias; stock splits require updating the divisor',
      ],
      [
        'Equal-Weighted Index',
        'Arithmetic mean of constituent returns',
        'Tracking broad average stock performance without size dominance',
        'Small-cap & value/contrarian tilt; requires frequent rebalancing',
      ],
      [
        'Market-Cap-Weighted Index',
        'Weighted by Price x Float-Adjusted Shares',
        'Investable institutional equity benchmarks (e.g., S&P 500)',
        'Large-cap & momentum tilt; self-rebalancing across price changes & splits',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'Module 3 Decision Rules: MWRR, TWRR, and Benchmark Indexes',
    rules: [
      {
        id: 'm3-rule-mwrr',
        domain: 'Returns & Benchmarking',
        conceptId: 'mwrr-irr',
        ifQuestionSays: 'Evaluate the actual return earned by the investor/account owner given cash inflows and outflows.',
        pickMethod: 'Money-Weighted Rate of Return (MWRR = IRR via CF Worksheet)',
        formulaLatex: '\\sum_{t=0}^T \\frac{CF_t}{(1 + \\text{MWRR})^t} = 0',
        why: 'MWRR weights each period return by the dollar capital actually deployed during that period.',
        tiTip: 'CF -> 2nd CE|C -> CF0 (initial deposit negative) -> C01 (net withdrawal + / net deposit -) -> C02 (ending value + final cash) -> IRR CPT.',
        keyWatchout: 'Dividends reinvested inside the fund are NOT external cash flows; only deposits from or withdrawals to the client count in CF.',
      },
      {
        id: 'm3-rule-twrr',
        domain: 'Returns & Benchmarking',
        conceptId: 'twrr-and-direction',
        ifQuestionSays: 'Evaluate portfolio manager skill independent of client cash deposits/withdrawals (or compare MWRR vs. TWRR).',
        pickMethod: 'Time-Weighted Rate of Return (TWRR) & Direction Rule',
        formulaLatex: '\\text{TWRR}_{\\text{annual}} = \\left[\\prod_{k=1}^M (1 + R_k)\\right]^{1/T} - 1',
        why: 'Chaining sub-period HPRs neutralizes external cash-flow timing, isolating manager security-selection skill.',
        tiTip: 'Compute each sub-period HPR right before each external cash flow, multiply (1 + R_k), then take the T-th root minus 1.',
        keyWatchout: 'If cash is added right BEFORE strong performance -> MWRR > TWRR; if added right BEFORE weak/negative performance -> MWRR < TWRR.',
      },
      {
        id: 'm3-rule-index',
        domain: 'Returns & Benchmarking',
        conceptId: 'index-weighting-methods',
        ifQuestionSays: 'Calculate a new divisor after a stock split, or compare rebalancing and size biases across index types.',
        pickMethod: 'Price-Weighted Divisor Continuity vs. Equal/Cap-Weighted Properties',
        formulaLatex: 'D_{\\text{new}} = \\frac{\\sum P_{i,\\text{post-split}}}{\\text{Index Level}_{\\text{pre-split}}}',
        why: 'A stock split is an accounting change, not economic value creation, so the price-weighted divisor must shrink to keep the index level continuous.',
        tiTip: 'Compute pre-split index value = Sum(pre-split prices) / old divisor; then D_new = Sum(post-split prices) / pre-split index value.',
        keyWatchout: 'Market-cap indexes are self-rebalancing across price moves and splits; equal-weighted indexes drift out of balance immediately.',
      },
    ],
  },
  concepts: [
    {
      id: 'mwrr-irr',
      title: '1. Money-Weighted Rate of Return (MWRR / IRR)',
      abbreviationsAndSymbols: [
        {
          symbol: '\\text{MWRR}',
          fullName: 'Money-Weighted Rate of Return',
          meaning: 'Internal rate of return (IRR) that sets the present value of all external cash inflows and outflows equal to zero.',
        },
        {
          symbol: 'CF_t',
          fullName: 'Net External Cash Flow at Time t',
          meaning: 'Investor deposits (negative, money going into the account) and withdrawals/ending liquidation value (positive, money coming back to the investor).',
        },
        {
          symbol: '\\text{IRR}',
          fullName: 'Internal Rate of Return',
          meaning: 'Discount rate at which Net Present Value (NPV) of cash flows equals zero.',
        },
      ],
      whyNeeded:
        'A client does not care only about percentage returns on a theoretical USD 100 unit—they care about how many dollars they actually made given when they deposited bonuses or withdrew cash for taxes. MWRR captures the real economic yield on the investor\'s actual capital timeline.',
      financeDeskScenario:
        'An investor opens a sleeve by buying 1 share at USD 50.00 (t = 0). At t = 1, the stock rises to USD 60.00, pays a USD 2.00 dividend, and the investor buys 1 additional share at USD 60.00 (paying USD 58.00 net out of pocket). At t = 2, the stock drops to USD 54.00, pays USD 2.00 per share (USD 4.00 total), and the investor sells both shares for USD 108.00 (receiving USD 112.00 total).',
      formulasAndDecoder: [
        {
          label: 'MWRR Cash-Flow Present Value Equation',
          formulaLatex: '\\sum_{t=0}^T \\frac{CF_t}{(1 + \\text{MWRR})^t} = 0',
          decoder: [
            {
              symbolLatex: 'CF_0 < 0',
              fullName: 'Initial Capital Contribution',
              explanation: 'Entered as negative because cash flows out of the investor pocket into the portfolio.',
            },
            {
              symbolLatex: 'CF_t',
              fullName: 'Intermediate Net Cash Flow',
              explanation: 'Dividends kept by investor minus new share purchases (negative if net deposit; positive if net withdrawal).',
            },
            {
              symbolLatex: 'CF_T > 0',
              fullName: 'Terminal Liquidation Value + Final Payouts',
              explanation: 'Total ending market value plus final distributions treated as a positive terminal inflow.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm3-ex-mwrr-calc',
          title: 'Two-Period MWRR via Cash-Flow Signs',
          given:
            'Investor buys 1 share at t = 0 for USD 50.00. At t = 1, receives USD 2.00 dividend per share and buys 1 more share at USD 60.00. At t = 2, receives USD 2.00 dividend per share on 2 shares (USD 4.00) and sells both shares at USD 54.00 each (USD 108.00).',
          steps: [
            'Map external cash flows from the investor perspective: $CF_0 = -50.00$.',
            'At $t = 1$, $+2.00$ dividend received and $-60.00$ spent on the second share gives net $CF_1 = +2 - 60 = -58.00$.',
            'At $t = 2$, ending liquidation + final dividends give $CF_2 = +108 + 4 = +112.00$.',
            'Solve $-50 - \\frac{58}{1+r} + \\frac{112}{(1+r)^2} = 0 \\implies 50(1+r)^2 + 58(1+r) - 112 = 0$.',
            'Quadratic root (or TI BA II Plus `CF` -> `IRR CPT`): $1 + r = \\frac{-58 + \\sqrt{58^2 + 4(50)(112)}}{100} = \\frac{-58 + 160.51168}{100} = 1.025117 \\implies \\text{MWRR} = 2.51\\%$.',
          ],
          answer: '2.51%',
          numericValue: 2.511682,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm3_ex_mwrr',
        },
      ],
      implicationAndInference:
        'Even though the stock went up +24% in Year 1 and only fell -6.67% in Year 2, the investor earned just +2.51% per year on their money because they doubled their bet (from 1 share to 2 shares) right before the Year 2 pullback.',
      closestCousinComparison: {
        cousinName: 'Internal Rate of Return (IRR) in Corporate Finance',
        howTheyDiffer:
          'Mathematically they are identical! MWRR is simply IRR applied to a portfolio account rather than a capital budgeting project.',
        whenToUseWhich:
          'Use MWRR when measuring the investor\'s return; switch to TWRR whenever evaluating the portfolio manager.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute MWRR in CF Worksheet',
          steps: [
            'CF -> 2nd -> CE|C (CLR WORK)',
            'CF0: 50 +/- ENTER -> ↓',
            'C01: 58 +/- ENTER -> ↓ (leave F01 = 1) -> ↓',
            'C02: 112 ENTER -> ↓ (F02 = 1)',
            'IRR -> CPT (displays 2.5117%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Cash-Flow Sign Convention & Reinvested Dividends Trap',
          description:
            'If a dividend is automatically reinvested inside the fund (no cash leaves or enters the client pocket), do NOT create a CF entry for it. Only net external deposits (-) and withdrawals (+) go into C01!',
        },
      ],
    },
    {
      id: 'twrr-and-direction',
      title: '2. Time-Weighted Rate of Return (TWRR) & Direction Rule',
      abbreviationsAndSymbols: [
        {
          symbol: '\\text{TWRR}',
          fullName: 'Time-Weighted Rate of Return',
          meaning: 'Compound geometric growth rate of USD 1.00 invested from start to finish, stripping out external cash-flow timing.',
        },
        {
          symbol: 'R_k',
          fullName: 'Sub-Period Holding Period Return',
          meaning: 'Return earned during sub-period k measured immediately before the next external cash flow occurs.',
        },
      ],
      whyNeeded:
        'Portfolio managers normally cannot control when clients deposit pension contributions or withdraw cash for expenses. Judging a manager using MWRR would unfairly punish them if a client dumped huge cash in right before a market dip. TWRR breaks the timeline at every external cash flow and chains the sub-period returns geometrically, creating a pure measure of manager skill.',
      financeDeskScenario:
        'Using the exact same two-year account from Concept 1 (1 share bought at USD 50; Year 1 rises to USD 60 + USD 2 dividend; client adds 1 share at USD 60; Year 2 falls to USD 54 + USD 2/share dividend), the performance compliance team must report the manager\'s GIPS-compliant annualized TWRR and explain why it differs from the client\'s 2.51% MWRR.',
      formulasAndDecoder: [
        {
          label: 'Annualized Time-Weighted Rate of Return',
          formulaLatex: '\\text{TWRR}_{\\text{annual}} = \\left[(1 + R_1)(1 + R_2)\\cdots(1 + R_M)\\right]^{1/T} - 1',
          decoder: [
            {
              symbolLatex: 'R_k = \\frac{V_{\\text{end, pre-CF}} - V_{\\text{start, post-CF}}}{V_{\\text{start, post-CF}}}',
              fullName: 'Sub-Period Return Before External Flow',
              explanation: 'Uses portfolio value right BEFORE the new deposit/withdrawal as ending value, and portfolio value right AFTER the prior flow as starting base.',
            },
            {
              symbolLatex: 'T',
              fullName: 'Total Years Elapsed',
              explanation: 'Takes the T-th root to annualize cumulative compounded return (for 2 years, T = 2).',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm3-ex-twrr-calc',
          title: 'Annualized TWRR Across an Intermediate Deposit',
          given:
            'Using the 2-year stock path: t = 0 price USD 50.00; t = 1 price USD 60.00 + USD 2.00 dividend (then client buys 1 share at USD 60.00); t = 2 price USD 54.00 + USD 2.00/share dividend.',
          steps: [
            'Sub-period 1 (1 share): $R_1 = \\frac{60 - 50 + 2}{50} = \\frac{12}{50} = +24.00\\%$.',
            'Sub-period 2 (start value per share is USD 60.00; total 2-share base USD 120.00 grows to USD 108.00 + USD 4.00 = USD 112.00): $R_2 = \\frac{112 - 120}{120} = \\frac{54 - 60 + 2}{60} = -6.6667\\%$.',
            'Compound and annualize over $T = 2$ years: $\\text{TWRR} = \\sqrt{(1.24)\\left(1 - \\frac{4}{60}\\right)} - 1 = \\sqrt{1.24 \\times \\frac{56}{60}} - 1 = \\sqrt{1.157333} - 1 = 7.58\\%$.',
            'Compare direction: Client added cash right before the negative Year 2 (-6.67%), so $\\text{MWRR} = 2.51\\% < \\text{TWRR} = 7.58\\%$.',
          ],
          answer: '7.58%',
          numericValue: 7.579428,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm3_ex_twrr',
        },
      ],
      implicationAndInference:
        'Direction Rule for rapid exam triage: Cash added BEFORE strong returns pushes MWRR > TWRR; cash added BEFORE weak/negative returns pushes MWRR < TWRR; cash withdrawn BEFORE weak returns pushes MWRR > TWRR. When zero external cash flows occur, MWRR equals TWRR.',
      closestCousinComparison: {
        cousinName: 'MWRR vs. TWRR',
        howTheyDiffer:
          'MWRR solves an IRR across all dollar cash flows (sensitive to flow timing), whereas TWRR chains sub-period HPRs equally by time (insensitive to flow size/timing).',
        whenToUseWhich:
          'CFA curriculum & GIPS require TWRR for discretionary investment managers; use MWRR for private equity / real estate funds where the GP controls capital call timing, or when reporting personal investor return.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Chain & Annualize 2-Year TWRR',
          steps: [
            'Sub-period 1 factor: ( 60 - 50 + 2 ) ÷ 50 + 1 = 1.24 -> STO 1',
            'Sub-period 2 factor: ( 54 - 60 + 2 ) ÷ 60 + 1 = 0.933333',
            'Multiply: × RCL 1 = 1.157333',
            'Annualize: √x (displays 1.075794) -> - 1 = 0.075794 (7.58%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Computing TWRR When the Question Asks for MWRR (and Vice Versa)',
          description:
            'Always read the final sentence twice: "return earned by the investor / money-weighted" requires the CF worksheet (IRR), whereas "evaluate the portfolio manager / time-weighted" requires sub-period chaining!',
          mistakeId: '2026-12-04-quant-m3-step-4-q2',
        },
      ],
    },
    {
      id: 'index-weighting-methods',
      title: '3. Market Index Weighting: Price, Equal, and Market-Cap',
      abbreviationsAndSymbols: [
        {
          symbol: 'D',
          fullName: 'Price-Weighted Index Divisor',
          meaning: 'Scaling denominator adjusted whenever a constituent stock splits or changes so the index value remains continuous.',
        },
        {
          symbol: 'w_i',
          fullName: 'Constituent Security Weight',
          meaning: 'Fraction of the benchmark index allocated to security i.',
        },
        {
          symbol: 'MCAP_i',
          fullName: 'Float-Adjusted Market Capitalization',
          meaning: 'Share price multiplied by publicly tradable (free-float) shares outstanding.',
        },
      ],
      whyNeeded:
        'A benchmark is the yardstick for active management. Yet three benchmarks built from the exact same stocks can deliver very different returns depending on how weights are assigned. A high-priced stock dominates a price-weighted index; a tiny rally in small caps moves an equal-weighted index; and mega-cap growth giants drive a cap-weighted index.',
      financeDeskScenario:
        'An index-structuring desk tracks a 3-stock price-weighted index (prices USD 40, USD 60, USD 100; divisor = 3.0) when the USD 100 stock executes a 2-for-1 split. Separately, the desk compares how a 2-stock universe (Stock X: USD 20 x 10M shares = USD 200M cap, +10% return; Stock Y: USD 80 x 10M shares = USD 800M cap, +25% return) performs under equal weighting vs. market-cap weighting.',
      formulasAndDecoder: [
        {
          label: 'Price-Weighted Index & Split Divisor Adjustment',
          formulaLatex: '\\text{Index}_{\\text{PW}} = \\frac{\\sum_{i=1}^N P_i}{D}, \\qquad D_{\\text{new}} = \\frac{\\sum P_{i,\\text{post-split}}}{\\text{Index}_{\\text{pre-split}}}',
          decoder: [
            {
              symbolLatex: '\\sum P_{i,\\text{post-split}}',
              fullName: 'Post-Split Sum of Share Prices',
              explanation: 'Lower sum after a forward stock split reduces the required divisor proportionally.',
            },
          ],
        },
        {
          label: 'Equal-Weighted vs. Market-Cap-Weighted Index Return',
          formulaLatex: 'R_{\\text{EW}} = \\frac{1}{N}\\sum_{i=1}^N R_i, \\qquad R_{\\text{MCW}} = \\sum_{i=1}^N \\left(\\frac{P_{i,0} Q_{i,0}}{\\sum_j P_{j,0} Q_{j,0}}\\right) R_i',
          decoder: [
            {
              symbolLatex: 'P_{i,0} Q_{i,0}',
              fullName: 'Beginning Market Capitalization',
              explanation: 'Weight equals beginning cap divided by total index market capitalization.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm3-ex-pw-div',
          title: 'Price-Weighted Divisor Adjustment After a 2-for-1 Split',
          given:
            'A price-weighted index holds Stock A = USD 40, Stock B = USD 60, and Stock C = USD 100 with initial divisor D = 3.00. Stock C executes a 2-for-1 split (price halves to USD 50). Find the new divisor.',
          steps: [
            'Compute the pre-split index level: $\\text{Index}_{\\text{pre}} = \\frac{40 + 60 + 100}{3.00} = \\frac{200}{3.00} = 66.6667$.',
            'Compute the post-split sum of prices: $40 + 60 + 50 = 150$.',
            'Solve for the new divisor keeping the index level unchanged: $D_{\\text{new}} = \\frac{150}{200 / 3} = 150 \\times \\frac{3}{200} = 2.25$.',
          ],
          answer: '2.25',
          numericValue: 2.25,
          tolerance: 0.01,
          unit: 'divisor',
          verifyKey: 'm3_ex_pw_divisor',
        },
        {
          id: 'm3-ex-ew',
          title: 'Equal-Weighted One-Period Index Return',
          given:
            'Stock X has USD 200M market cap and returns +10.00%; Stock Y has USD 800M market cap and returns +25.00%. Compute the equal-weighted index return.',
          steps: [
            'Equal weighting assigns $w_X = 50\\%$ and $w_Y = 50\\%$ regardless of market cap.',
            'Compute simple arithmetic average: $R_{\\text{EW}} = \\frac{10.00\\% + 25.00\\%}{2} = 17.50\\%$.',
          ],
          answer: '17.50%',
          numericValue: 17.5,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm3_ex_ew_ret',
        },
        {
          id: 'm3-ex-mcw',
          title: 'Market-Cap-Weighted One-Period Index Return',
          given:
            'Using the same two stocks (Stock X = USD 200M cap, +10.00%; Stock Y = USD 800M cap, +25.00%), compute the market-cap-weighted index return.',
          steps: [
            'Total beginning market cap = $200 + 800 = 1,000$ million, so $w_X = 20\\%$ and $w_Y = 80\\%$.',
            'Compute weighted return: $R_{\\text{MCW}} = 0.20(10.00\\%) + 0.80(25.00\\%) = 2.00\\% + 20.00\\% = 22.00\\%$.',
          ],
          answer: '22.00%',
          numericValue: 22.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm3_ex_mcw_ret',
        },
      ],
      implicationAndInference:
        'Notice that a 2-for-1 split shrinks Stock C\'s weight in a price-weighted index from 50% (100/200) down to 33.3% (50/150) purely due to a cosmetic split! By contrast, a market-cap-weighted index is completely immune to splits and price changes (self-rebalancing), though it tilts heavily toward the largest winners (momentum bias). Equal-weighted indexes avoid mega-cap concentration but incur high turnover from periodic rebalancing (selling winners, buying losers).',
      closestCousinComparison: {
        cousinName: 'Equal-Weighted vs. Fundamental-Weighted Index',
        howTheyDiffer:
          'Equal weighting gives every stock 1/N weight, whereas fundamental weighting weights by accounting size (sales, earnings, book value, dividends) and also exhibits a value/contrarian rebalancing tilt.',
        whenToUseWhich:
          'Use market-cap weighting as the passive macro benchmark (low turnover); recognize equal weighting creates small-cap tilt and higher rebalancing costs.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Solve Post-Split Price-Weighted Divisor',
          steps: [
            'Pre-split index: ( 40 + 60 + 100 ) ÷ 3 = 66.6667 -> STO 1',
            'Post-split sum: ( 40 + 60 + 50 ) = 150',
            '÷ RCL 1 = (displays 2.25)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Confusing Index Rebalancing Needs',
          description:
            'Market-cap-weighted indexes do NOT need rebalancing after price moves or stock splits (prices and weights move together automatically). Equal-weighted indexes DO require constant rebalancing because winners grow heavier than 1/N!',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'MWRR (Investor Return)',
      formulaLatex: '\\sum_{t=0}^T \\frac{CF_t}{(1+\\text{MWRR})^t} = 0',
      ruleOfThumb: 'Use CF worksheet IRR; sensitive to deposit/withdrawal timing.',
    },
    {
      concept: 'TWRR (Manager Skill)',
      formulaLatex: '\\text{TWRR} = \\left[\\prod (1+R_k)\\right]^{1/T} - 1',
      ruleOfThumb: 'Break right before every external cash flow; GIPS standard.',
    },
    {
      concept: 'MWRR vs. TWRR Direction',
      formulaLatex: '\\text{Add before rally} \\implies \\text{MWRR} > \\text{TWRR}',
      ruleOfThumb: 'Add before crash -> MWRR < TWRR.',
    },
    {
      concept: 'Price-Weighted Divisor',
      formulaLatex: 'D_{\\text{new}} = \\frac{\\sum P_{\\text{post-split}}}{\\text{Index}_{\\text{pre-split}}}',
      ruleOfThumb: 'High-price stocks dominate; splits lower the divisor.',
    },
    {
      concept: 'Equal vs. Cap Weighting',
      formulaLatex: 'R_{\\text{MCW}} = \\sum w_{i,\\text{cap}} R_i',
      ruleOfThumb: 'Equal = small-cap bias & high rebalancing; Cap = large-cap bias & self-rebalancing.',
    },
  ],
  recallQuestions: [
    {
      id: 'm3-rq-1',
      prompt:
        'An investor opens an account with USD 100.00 at t = 0. At t = 1, the investor deposits an additional USD 108.00 net cash into the account. At t = 2, the investor liquidates the entire portfolio for USD 260.00. What is the annualized money-weighted rate of return (MWRR)?',
      hint: 'Enter CF0 = -100, C01 = -108, C02 = +260 into the TI BA II Plus CF worksheet and press IRR -> CPT.',
      choices: ['13.65%', '16.05%', '18.20%', '12.50%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '16.05%',
      numericValue: 16.047052,
      tolerance: 0.05,
      verifyKey: 'm3_rq_mwrr',
      explanation:
        'Solve -100 - 108/(1+r) + 260/(1+r)^2 = 0 -> 100(1+r)^2 + 108(1+r) - 260 = 0. The positive root gives 1 + r = 1.160471, so MWRR = 16.05%.',
    },
    {
      id: 'm3-rq-2',
      prompt:
        'A price-weighted index contains three stocks priced at USD 30, USD 50, and USD 120 with a divisor of 3.00. If the USD 120 stock executes a 3-for-1 split (new price USD 40), what is the new divisor?',
      hint: 'First compute the pre-split index level (200 / 3), then divide the post-split price sum (120) by that pre-split index level.',
      choices: ['1.80', '2.00', '2.40', '1.50'],
      correctChoiceIndex: 0,
      correctAnswerDisplay: '1.80',
      numericValue: 1.8,
      tolerance: 0.01,
      verifyKey: 'm3_rq_divisor',
      explanation:
        'Pre-split index level = (30 + 50 + 120) / 3.00 = 200 / 3 = 66.6667. Post-split sum = 30 + 50 + 40 = 120. New divisor = 120 / (200 / 3) = 360 / 200 = 1.80.',
    },
    {
      id: 'm3-rq-3',
      prompt:
        'A fund begins Year 1 at USD 100 and rises to USD 120 (+20.00%). At the start of Year 2, a client deposits USD 380 (bringing the portfolio to USD 500), and the fund then falls to USD 450 (-10.00%) by the end of Year 2. What is the portfolio manager\'s annualized time-weighted rate of return (TWRR)?',
      hint: 'Chain the two sub-period returns (+20% and -10%) geometrically and take the square root minus 1; ignore the dollar deposit size.',
      choices: ['5.00%', '-5.36%', '3.92%', '8.00%'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '3.92%',
      numericValue: 3.923048,
      tolerance: 0.02,
      verifyKey: 'm3_rq_twrr',
      explanation:
        'Sub-period 1 return R1 = +20.00%; Sub-period 2 return R2 = (450 - 500)/500 = -10.00%. Annualized TWRR = sqrt(1.20 x 0.90) - 1 = sqrt(1.08) - 1 = 3.92%. (Note: MWRR would be negative because the large USD 380 deposit occurred right before the -10% drop!)',
    },
  ],
};
