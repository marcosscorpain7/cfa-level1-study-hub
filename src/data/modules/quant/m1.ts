import type { RichStudyModule } from '../../../types/study';

export const m1: RichStudyModule = {
  id: 'quant-m1',
  subjectId: 'quant',
  code: 'm1',
  displayCode: 'M1',
  title: 'Returns of Financial Assets and Instruments',
  subtitle:
    'Holding period returns, geometric compounding, effective annual rates, continuous log returns, Fisher real returns, taxes, and leverage.',
  finTreeTimestamp: '11:36 – 2:07:39',
  widgetIds: ['tvm'],
  bigPictureStory:
    'Every investment committee meeting starts with a single deceptively simple question: "What did we earn?" On a real portfolio desk, two funds can report seemingly identical headline numbers while delivering completely different wealth to the client. One quote might be a simple arithmetic average that ignores volatility drag; another might be a stated annual rate before quarterly compounding, before inflation erosion, before taxes, or before margin borrowing costs. Module 1 builds the universal measurement ruler of finance so you can translate any raw cash flow, stated rate, inflation print, fee schedule, or leveraged balance sheet onto one apples-to-apples scale.',
  comparisonTable: {
    title: 'Core Return Measures at a Glance',
    headers: ['Measure', 'Formula Core', 'Best Used For', 'Key Watchout'],
    rows: [
      [
        'Holding Period Return (HPR)',
        '(P1 - P0 + CF1) / P0',
        'Single or multi-period total realized return including income',
        'Never omit dividends/coupons; compound multi-period HPRs multiplicatively',
      ],
      [
        'Arithmetic Mean (R_A)',
        'Sum(R_i) / N',
        'Unbiased forecast for one single future period',
        'Overstates actual multi-period compounded wealth whenever returns vary',
      ],
      [
        'Geometric Mean (R_G)',
        '[Prod(1 + R_i)]^(1/N) - 1',
        'True historical compounded annual growth rate (CAGR)',
        'Always <= R_A; gap widens with variance (volatility drag ~ sigma^2 / 2)',
      ],
      [
        'Effective Annual Rate (EAR)',
        '(1 + r_s / m)^m - 1',
        'Comparing investments with different compounding frequencies',
        'Do not confuse stated rate r_s (NOM) with EAR (EFF) or continuous e^r_s - 1',
      ],
      [
        'Continuous Log Return (r)',
        'ln(1 + HPR) = ln(S_T / S_0)',
        'Time-additive modeling across sub-periods and option pricing',
        'Summed log returns give continuous return; convert back via e^r - 1 for discrete HPR',
      ],
      [
        'Exact Real Return (Fisher)',
        '(1 + r_nom) / (1 + pi) - 1',
        'Measuring true growth in purchasing power',
        'Always use the multiplicative Fisher ratio on the CFA exam, not r_nom - pi',
      ],
      [
        'Real After-Tax Return',
        '[1 + r_nom(1 - t)] / (1 + pi) - 1',
        'Net purchasing power kept by a taxable investor',
        'Taxes apply to nominal gains first; inflation erodes the after-tax remainder',
      ],
      [
        'Leveraged Return (R_L)',
        'R_P + (V_B / V_E)(R_P - r_D)',
        'Equity return when a portfolio is partially funded with debt',
        'Amplifies losses just as sharply as gains when R_P falls below borrowing cost r_D',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'Module 1 Decision Rules: Which Return Method Do I Pick?',
    rules: [
      {
        id: 'm1-rule-hpr',
        domain: 'Returns & Benchmarking',
        conceptId: 'hpr-multi-period',
        ifQuestionSays: 'An asset was bought at P0, paid cash income CF1, and ended at P1 (or gives multi-year returns).',
        pickMethod: 'Holding Period Return (HPR) & Multiplicative Chaining',
        formulaLatex: '\\text{HPR} = \\frac{P_1 - P_0 + CF_1}{P_0}, \\quad 1 + \\text{HPR}_{0,T} = \\prod_{t=1}^T (1 + R_t)',
        why: 'Total return must include both price appreciation and interim cash flows, and multi-period wealth compounds multiplicatively.',
        tiTip: 'Compute each period growth factor (1 + R_t), multiply them together, then subtract 1.',
        keyWatchout: 'Never add periodic discrete HPRs together; include dividends/coupons in the numerator.',
      },
      {
        id: 'm1-rule-mean',
        domain: 'Returns & Benchmarking',
        conceptId: 'arithmetic-vs-geometric',
        ifQuestionSays: 'Compare historical multi-year compounded growth vs. expected return for a single future period.',
        pickMethod: 'Geometric Mean for Multi-Period Growth; Arithmetic Mean for Single-Period Forecast',
        formulaLatex: '\\bar{R}_G = \\left[\\prod_{i=1}^N (1 + R_i)\\right]^{1/N} - 1 \\le \\bar{R}_A = \\frac{1}{N}\\sum_{i=1}^N R_i',
        why: 'Geometric mean reflects compounding path dependency, while arithmetic mean is the unbiased expected value of one draw.',
        tiTip: 'Multiply (1+R_1) * (1+R_2) ... = then press y^x ( 1 / N ) = - 1 =.',
        keyWatchout: 'Higher return volatility increases the gap between arithmetic and geometric means.',
      },
      {
        id: 'm1-rule-ear',
        domain: 'Returns & Benchmarking',
        conceptId: 'stated-ear-continuous',
        ifQuestionSays: 'Given a stated annual rate with m compounding periods (or convert between EAR and stated rate).',
        pickMethod: 'Effective Annual Rate (EAR) via Discrete Compounding or ICONV',
        formulaLatex: '\\text{EAR} = \\left(1 + \\frac{r_s}{m}\\right)^m - 1',
        why: 'Stated rates with different compounding frequencies cannot be compared directly until converted to annual effective terms.',
        tiTip: '2nd -> 2 (ICONV): enter NOM as % (e.g. 8), down-arrow twice, enter C/Y = m, up-arrow, CPT EFF.',
        keyWatchout: 'Read carefully whether m = 4 (quarterly), m = 12 (monthly), or continuous (e^r_s - 1).',
      },
      {
        id: 'm1-rule-log',
        domain: 'Returns & Benchmarking',
        conceptId: 'stated-ear-continuous',
        ifQuestionSays: 'Given sub-period continuously compounded (log) returns and asked for the discrete HPR.',
        pickMethod: 'Sum Log Returns First, Then Exponentiate Back to Discrete HPR',
        formulaLatex: 'r_{0,T} = \\sum_{t=1}^T r_t, \\quad \\text{HPR}_{0,T} = e^{r_{0,T}} - 1',
        why: 'Continuous returns are additive across time, but a discrete HPR asks for percentage wealth change.',
        tiTip: 'Add log returns as decimals, then press 2nd -> LN (e^x) - 1 =.',
        keyWatchout: 'Do not stop at the summed continuous return if the question asks for discrete holding period return.',
      },
      {
        id: 'm1-rule-fisher',
        domain: 'Returns & Benchmarking',
        conceptId: 'required-return-fisher',
        ifQuestionSays: 'Convert a nominal return into a real (inflation-adjusted) return.',
        pickMethod: 'Exact Multiplicative Fisher Equation',
        formulaLatex: 'r_{\\text{real}} = \\frac{1 + r_{\\text{nominal}}}{1 + \\pi} - 1',
        why: 'Nominal return compensates for both real growth and inflation compounding on top of that growth.',
        tiTip: '( 1 + r_nom ) / ( 1 + pi ) - 1 =',
        keyWatchout: 'Only use r_nominal - pi if a question explicitly asks for the approximation.',
      },
      {
        id: 'm1-rule-tax-lev',
        domain: 'Returns & Benchmarking',
        conceptId: 'gross-net-tax-leverage',
        ifQuestionSays: 'Adjust returns for tax rate t and inflation pi, or compute equity return with borrowed debt V_B.',
        pickMethod: 'After-Tax Nominal First Then Deflate; Leveraged Return Formula for Debt',
        formulaLatex: 'r_{\\text{real, after-tax}} = \\frac{1 + r_{\\text{pre-tax}}(1 - t)}{1 + \\pi} - 1, \\quad R_L = R_P + \\frac{V_B}{V_E}(R_P - r_D)',
        why: 'Tax authorities tax nominal dollars before inflation is removed; leverage multiplies spread (R_P - r_D) by debt-to-equity.',
        tiTip: 'Compute r_pre-tax * (1 - t) first, add 1, divide by (1 + pi), then subtract 1.',
        keyWatchout: 'Do not deflate by inflation before applying the tax rate t.',
      },
    ],
  },
  concepts: [
    {
      id: 'hpr-multi-period',
      title: '1. Holding Period Return (HPR) & Multi-Period Compounding',
      abbreviationsAndSymbols: [
        {
          symbol: 'HPR',
          fullName: 'Holding Period Return',
          meaning: 'Total percentage return earned over a specific investment horizon, combining capital gain/loss and cash distributions.',
        },
        {
          symbol: 'P_0, P_1',
          fullName: 'Beginning Price and Ending Price',
          meaning: 'Market value of the financial asset at the start (t = 0) and end (t = 1) of the holding period.',
        },
        {
          symbol: 'CF_1',
          fullName: 'Interim Cash Flow',
          meaning: 'Cash distribution received during the period, such as a stock dividend or bond coupon.',
        },
        {
          symbol: 'R_t',
          fullName: 'Single-Period Return in Period t',
          meaning: 'Discrete total return realized during sub-period t.',
        },
      ],
      whyNeeded:
        'Price appreciation alone tells only half the story. A corporate bond paying a 6% coupon whose price stays flat still delivered a 6% return; a dividend-paying utility stock that drops 2% in price while paying a 4% dividend actually generated a positive +2% total return. HPR captures total economic wealth creation in one clean ratio.',
      financeDeskScenario:
        'An equity analyst reviews a two-year position in an industrial manufacturer. In Year 1, the stock rallies and distributes a cash dividend; in Year 2, a sector sell-off pushes the price down despite another smaller dividend. The analyst must report the true two-year cumulative wealth multiplier to the portfolio manager rather than mistakenly summing the two annual percentages.',
      formulasAndDecoder: [
        {
          label: 'Single-Period Holding Period Return',
          formulaLatex: '\\text{HPR} = \\frac{P_1 - P_0 + CF_1}{P_0} = \\frac{P_1 + CF_1}{P_0} - 1',
          decoder: [
            {
              symbolLatex: 'P_0',
              fullName: 'Initial Asset Price',
              explanation: 'Capital committed at the beginning of the holding period (cost basis for the period).',
            },
            {
              symbolLatex: 'P_1 - P_0',
              fullName: 'Capital Gain or Loss',
              explanation: 'Pure price change over the holding period.',
            },
            {
              symbolLatex: 'CF_1',
              fullName: 'Cash Flow Distribution',
              explanation: 'Dividends or interest received during the holding period (assumed received at period end in basic HPR).',
            },
          ],
        },
        {
          label: 'Multi-Period Compounded HPR',
          formulaLatex: '1 + \\text{HPR}_{0,T} = (1 + R_1)(1 + R_2)\\cdots(1 + R_T) = \\prod_{t=1}^T (1 + R_t)',
          decoder: [
            {
              symbolLatex: '1 + R_t',
              fullName: 'Period Wealth Relative (Growth Factor)',
              explanation: 'Dollar value at the end of period t per USD 1.00 invested at the start of period t.',
            },
            {
              symbolLatex: '\\text{HPR}_{0,T}',
              fullName: 'Cumulative Multi-Period HPR',
              explanation: 'Total compounded return from t = 0 through t = T assuming proceeds remain invested.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm1-ex-hpr-calc',
          title: 'Two-Year Cumulative HPR Including Cash Dividends',
          given:
            'An investor buys a share at P0 = USD 80.00. At the end of Year 1, the share pays a dividend of CF1 = USD 4.00 and trades at P1 = USD 96.00. At the end of Year 2, the share pays a dividend of CF2 = USD 2.00 and trades at P2 = USD 78.00.',
          steps: [
            'Compute Year 1 HPR including the cash dividend: $R_1 = \\frac{96 - 80 + 4}{80} = \\frac{20}{80} = +25.00\\%$.',
            'Compute Year 2 HPR using Year 1 ending price as the new base: $R_2 = \\frac{78 - 96 + 2}{96} = \\frac{-16}{96} = -16.6667\\%$.',
            'Compound the two growth factors multiplicatively: $1 + \\text{HPR}_{0,2} = (1 + 0.25)(1 - 0.166667) = 1.25 \\times \\frac{5}{6} = 1.041667$.',
            'Subtract 1 to recover the cumulative two-year HPR: $\\text{HPR}_{0,2} = 1.041667 - 1 = +4.17\\%$ (exact $4.1667\\%$).',
          ],
          answer: '+4.17%',
          numericValue: 4.166667,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm1_ex_hpr',
        },
      ],
      implicationAndInference:
        'Notice that adding Year 1 (+25.00%) and Year 2 (-16.67%) would falsely suggest +8.33%, whereas true cumulative wealth grew by only +4.17%. Losses hit a larger post-gain dollar base, which is why compounding is always asymmetric: a +25% gain followed by a -20% drop leaves you at 0% (1.25 x 0.80 = 1.00), not +5%.',
      closestCousinComparison: {
        cousinName: 'Price Return',
        howTheyDiffer: 'Price return measures (P1 - P0) / P0 and ignores dividends or coupons, whereas HPR (total return) includes CF1 in the numerator.',
        whenToUseWhich: 'Use HPR whenever measuring total investor wealth or evaluating total-return performance; use Price Return only when tracking price-only index levels.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Two-Period Compounded HPR',
          steps: [
            'Compute R_1: ( 96 - 80 + 4 ) ÷ 80 = 0.25 -> add 1 = 1.25 -> STO 1',
            'Compute R_2: ( 78 - 96 + 2 ) ÷ 96 = -0.166667 -> add 1 = 0.833333',
            'Multiply: × RCL 1 = 1.041667 -> - 1 = 0.041667 (4.17%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Dividend Omission & Additive Chaining Trap',
          description:
            'Always add Year 1 cash dividends into Year 1 HPR before compounding with Year 2, and remember that taking the square root of (1 + R1)(1 + R2) gives the annualized geometric mean rather than the cumulative 2-year HPR.',
          mistakeId: '2026-11-28-quant-m1a-step-1-q1',
        },
      ],
    },
    {
      id: 'arithmetic-vs-geometric',
      title: '2. Arithmetic Mean vs. Geometric Mean & Volatility Drag',
      abbreviationsAndSymbols: [
        {
          symbol: '\\bar{R}_A',
          fullName: 'Arithmetic Mean Return',
          meaning: 'Simple unweighted average of N single-period returns.',
        },
        {
          symbol: '\\bar{R}_G',
          fullName: 'Geometric Mean Return',
          meaning: 'Compound annual growth rate (CAGR) that links initial wealth to ending wealth over N periods.',
        },
        {
          symbol: '\\sigma^2',
          fullName: 'Return Variance',
          meaning: 'Squared dispersion of periodic returns around the mean; drives the gap between arithmetic and geometric means.',
        },
      ],
      whyNeeded:
        'Suppose a fund gains +50% in Year 1 and loses -50% in Year 2. Its arithmetic average is (50% - 50%) / 2 = 0%, implying you broke even. In reality, USD 100 became USD 150 and then fell to USD 75—a -25% loss and a geometric mean of -13.40% per year! Distinguishing arithmetic from geometric mean prevents catastrophic overstatement of historical track records.',
      financeDeskScenario:
        'A wealth advisor compares two model portfolios over a 4-year backtest. Portfolio Alpha had steady returns; Portfolio Beta had wild swings. Both have the same arithmetic mean, so the advisor must compute the geometric mean to see which portfolio actually grew client capital faster, while still knowing which mean belongs in a one-year-ahead expected return model.',
      formulasAndDecoder: [
        {
          label: 'Arithmetic Mean Return',
          formulaLatex: '\\bar{R}_A = \\frac{R_1 + R_2 + \\cdots + R_N}{N} = \\frac{1}{N}\\sum_{i=1}^N R_i',
          decoder: [
            {
              symbolLatex: 'N',
              fullName: 'Number of Periods',
              explanation: 'Count of equal-length sub-periods in the return series.',
            },
          ],
        },
        {
          label: 'Geometric Mean Return & Volatility Drag Approximation',
          formulaLatex: '\\bar{R}_G = \\left[\\prod_{i=1}^N (1 + R_i)\\right]^{1/N} - 1, \\qquad \\bar{R}_G \\approx \\bar{R}_A - \\frac{\\sigma^2}{2}',
          decoder: [
            {
              symbolLatex: '\\bar{R}_G',
              fullName: 'Geometric Mean Return',
              explanation: 'Constant annual rate that reproduces the exact cumulative terminal wealth over N periods.',
            },
            {
              symbolLatex: '\\frac{\\sigma^2}{2}',
              fullName: 'Volatility Drag',
              explanation: 'Approximate compounding penalty caused by return variance; equals zero only when all periodic returns are identical.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm1-ex-arith-calc',
          title: 'Single-Period Forecast via Arithmetic Mean',
          given: 'A global equity strategy generated annual returns of +20.00%, -10.00%, +15.00%, and +5.00% over four consecutive years.',
          steps: [
            'Sum the four annual returns: $0.20 + (-0.10) + 0.15 + 0.05 = 0.30$ (or $30.00\\%$).',
            'Divide by $N = 4$: $\\bar{R}_A = \\frac{30.00\\%}{4} = 7.50\\%$.',
          ],
          answer: '7.50%',
          numericValue: 7.5,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm1_ex_arith_mean',
        },
        {
          id: 'm1-ex-geom-calc',
          title: 'Actual Compounded Growth via Geometric Mean',
          given: 'Using the same four annual returns (+20.00%, -10.00%, +15.00%, and +5.00%), calculate the true annualized compounded return.',
          steps: [
            'Convert each return to a wealth relative $(1 + R_i)$: $1.20,\\; 0.90,\\; 1.15,\\; 1.05$.',
            'Multiply all four wealth relatives: $1.20 \\times 0.90 \\times 1.15 \\times 1.05 = 1.3041$.',
            'Take the $4$-th root and subtract $1$: $\\bar{R}_G = (1.3041)^{1/4} - 1 = 1.068631 - 1 = 6.8631\\%$.',
            'Sanity check: $\\bar{R}_G = 6.86\\% < \\bar{R}_A = 7.50\\%$, confirming the volatility drag.',
          ],
          answer: '6.86%',
          numericValue: 6.863089,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm1_ex_geom_mean',
        },
      ],
      implicationAndInference:
        'For any return series with non-zero variance, the geometric mean is strictly less than the arithmetic mean. When a marketing brochure highlights a multi-year average, always check whether it is an arithmetic average (biased upward for multi-year wealth) or a geometric CAGR.',
      closestCousinComparison: {
        cousinName: 'Harmonic Mean',
        howTheyDiffer:
          'Harmonic mean N / Sum(1 / X_i) averages ratios like P/E multiples or fixed-dollar cost-averaging share prices, whereas geometric mean averages multiplicative growth rates.',
        whenToUseWhich:
          'Remember the CFA ordering inequality: Harmonic <= Geometric <= Arithmetic. Use Geometric for compounded returns, Arithmetic for single-period expectation, Harmonic for cost-averaging prices or P/E valuation ratios.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute 4-Period Geometric Mean',
          steps: [
            '1.20 × 0.90 × 1.15 × 1.05 = (displays 1.3041)',
            'y^x ( 1 ÷ 4 ) = (displays 1.068631)',
            '- 1 = (displays 0.068631 -> 6.86%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Using Arithmetic Mean for Multi-Year Wealth Projections',
          description:
            'If a question asks for the "actual compound annual growth rate" or "historical multi-period performance," choose Geometric Mean; if it asks for the "best unbiased estimate for a single future year," choose Arithmetic Mean.',
        },
      ],
    },
    {
      id: 'stated-ear-continuous',
      title: '3. Stated Annual Rate, Effective Annual Rate (EAR) & Continuous Log Returns',
      abbreviationsAndSymbols: [
        {
          symbol: 'r_s',
          fullName: 'Stated (Nominal) Annual Interest Rate',
          meaning: 'Quoted annual rate before accounting for intra-year compounding.',
        },
        {
          symbol: 'm',
          fullName: 'Compounding Periods per Year',
          meaning: 'Number of times interest compounds within 1 year (m = 2 semiannual, 4 quarterly, 12 monthly, 365 daily).',
        },
        {
          symbol: 'EAR',
          fullName: 'Effective Annual Rate',
          meaning: 'True annualized rate earned after intra-year compounding.',
        },
        {
          symbol: 'r_{0,T}',
          fullName: 'Continuously Compounded (Log) Return',
          meaning: 'Natural logarithm of the price/wealth relative from t = 0 to t = T.',
        },
      ],
      whyNeeded:
        'Banks quote mortgages monthly, corporate bonds pay semiannually, money market funds quote daily, and derivatives desks price continuously. Without converting stated rates to Effective Annual Rates (EAR), comparing an 8.00% quarterly certificate against an 8.05% annual bond is guesswork. Furthermore, continuous log returns are mathematically additive across time, making multi-horizon risk and option modeling clean.',
      financeDeskScenario:
        'A corporate treasurer evaluates a short-term credit line quoted at 8.00% compounded quarterly versus a derivatives hedge desk reporting two consecutive quarterly continuous log returns of +5.00% and +3.00%. The treasurer needs the exact EAR on the credit line and the exact discrete HPR from the desk log returns.',
      formulasAndDecoder: [
        {
          label: 'Effective Annual Rate (Discrete vs. Continuous)',
          formulaLatex: '\\text{EAR}_{\\text{discrete}} = \\left(1 + \\frac{r_s}{m}\\right)^m - 1, \\qquad \\text{EAR}_{\\text{continuous}} = e^{r_s} - 1',
          decoder: [
            {
              symbolLatex: '\\frac{r_s}{m}',
              fullName: 'Periodic Interest Rate',
              explanation: 'Interest rate earned in a single compounding sub-period.',
            },
            {
              symbolLatex: 'e',
              fullName: "Euler's Number (~2.7182818)",
              explanation: 'Limit of (1 + 1/m)^m as compounding frequency m approaches infinity.',
            },
          ],
        },
        {
          label: 'Continuously Compounded Return & Time-Additivity',
          formulaLatex: 'r_{0,T} = \\ln(1 + \\text{HPR}_{0,T}) = \\ln\\left(\\frac{S_T}{S_0}\\right) = \\sum_{t=1}^T r_t \\implies \\text{HPR}_{0,T} = e^{r_{0,T}} - 1',
          decoder: [
            {
              symbolLatex: '\\ln(\\cdot)',
              fullName: 'Natural Logarithm',
              explanation: 'Inverse of the exponential function e^x; converts multiplicative wealth relatives into additive log returns.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm1-ex-ear-q',
          title: 'Converting a Stated Quarterly Rate to EAR',
          given: 'A bank offers a stated annual interest rate of r_s = 8.00% compounded quarterly (m = 4).',
          steps: [
            'Find the quarterly periodic rate: $\\frac{r_s}{m} = \\frac{0.08}{4} = 0.02$ ($2.00\\%$ per quarter).',
            'Compound over $m = 4$ quarters: $\\text{EAR} = (1 + 0.02)^4 - 1 = 1.08243216 - 1 = 8.2432\\%$.',
          ],
          answer: '8.24%',
          numericValue: 8.243216,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm1_ex_ear_quarterly',
        },
        {
          id: 'm1-ex-log-hpr',
          title: 'Summing Log Returns and Recovering Discrete HPR',
          given: 'A stock records continuously compounded (log) returns of r1 = +5.00% in Q1 and r2 = +3.00% in Q2. Find the discrete 6-month HPR.',
          steps: [
            'Because continuous returns are time-additive, sum them directly: $r_{0,2} = 0.05 + 0.03 = 0.08$ ($8.00\\%$ continuous).',
            'Convert the summed continuous return back to a discrete HPR via $e^r - 1$: $\\text{HPR}_{0,2} = e^{0.08} - 1 = 1.083287 - 1 = 8.33\\%$.',
          ],
          answer: '8.33%',
          numericValue: 8.328707,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm1_ex_log_to_hpr',
        },
      ],
      implicationAndInference:
        'As compounding frequency m rises from annual to semiannual, quarterly, monthly, daily, and continuous, EAR rises monotonically toward its upper bound e^r_s - 1. Conversely, when backing out a stated rate from a given EAR, a smaller m (e.g., quarterly) requires a higher stated rate than continuous compounding.',
      closestCousinComparison: {
        cousinName: 'Discrete Sub-Period Return vs. Continuous Log Return',
        howTheyDiffer:
          'Discrete returns compound multiplicatively via (1+R1)(1+R2)-1, whereas continuous log returns add linearly via r1+r2 and convert back via e^r - 1.',
        whenToUseWhich:
          'Use discrete compounding for contractual cash flows (bonds, CDs, loans); use continuous log returns when the problem states "continuously compounded" or models lognormal prices.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Stated Rate to EAR via ICONV Worksheet',
          steps: [
            '2nd -> 2 (ICONV)',
            'NOM: type 8 -> ENTER (note: enter as %, not 0.08)',
            'Press ↓ twice to reach C/Y -> type 4 -> ENTER',
            'Press ↑ once to EFF -> CPT (displays 8.2432)',
          ],
        },
        {
          task: 'Continuous EAR / Discrete HPR from Log Return',
          steps: [
            'Enter 0.08 (decimal, not 8)',
            '2nd -> LN (computes e^x = 1.083287)',
            '- 1 = (displays 0.083287 -> 8.33%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Quarterly Stated Rate vs. Continuous Rate Confusion',
          description:
            'When given EAR and asked for a quarterly stated rate (m = 4), use ICONV with C/Y = 4 and CPT NOM—do not press LN(1 + EAR), which gives the continuous rate!',
          mistakeId: '2026-11-28-quant-m1a-step-1-q4',
        },
        {
          title: 'Stopping at Summed Log Return When Discrete HPR Is Asked',
          description:
            'Adding log returns r1 + r2 gives the cumulative continuous return; always apply e^r - 1 as the final step when the question asks for discrete holding period return.',
          mistakeId: '2026-11-28-quant-m1a-step-1-q6',
        },
      ],
    },
    {
      id: 'required-return-fisher',
      title: '4. Required Return, Risk Premia, Excess Return & Exact Fisher Real Return',
      abbreviationsAndSymbols: [
        {
          symbol: 'r_{\\text{RF}}',
          fullName: 'Nominal Risk-Free Rate',
          meaning: 'Return on a default-free benchmark (approximated by real risk-free rate plus expected inflation).',
        },
        {
          symbol: '\\pi',
          fullName: 'Inflation Rate',
          meaning: 'Rate of general price-level increase eroding purchasing power over the period.',
        },
        {
          symbol: 'r_{\\text{real}}',
          fullName: 'Real Rate of Return',
          meaning: 'Return measured in constant purchasing-power units after stripping out inflation.',
        },
        {
          symbol: 'R_{\\text{excess}}',
          fullName: 'Excess Return',
          meaning: 'Return earned above the risk-free benchmark: R_i - r_RF.',
        },
      ],
      whyNeeded:
        'A 9% return sounds strong when inflation is 2%, but disastrous when inflation is 12%. Investors demand compensation for delaying consumption (real risk-free rate), losing purchasing power (expected inflation), locking up funds (maturity premium), thin trading (liquidity premium), and borrower insolvency (default risk premium). Separating nominal illusion from real purchasing power is essential for retirement planning and cross-country comparisons.',
      financeDeskScenario:
        'A fixed-income strategist builds a required yield target for a 7-year corporate note from its building blocks, and then evaluates whether a 9.00% nominal bond return truly grew real client wealth during a year with 3.00% CPI inflation.',
      formulasAndDecoder: [
        {
          label: 'Building Blocks of Required Rate of Return',
          formulaLatex: 'r = r_{\\text{real, RF}} + E(\\pi) + \\text{IRP/DRP} + \\text{LP} + \\text{MP}, \\qquad R_{\\text{excess}} = R_i - r_{\\text{RF}}',
          decoder: [
            {
              symbolLatex: 'r_{\\text{real, RF}} + E(\\pi)',
              fullName: 'Nominal Risk-Free Base (approx.)',
              explanation: 'Real risk-free rate combined with expected inflation (exact: (1 + r_real,RF)(1 + E(pi)) - 1).',
            },
            {
              symbolLatex: '\\text{DRP, LP, MP}',
              fullName: 'Default, Liquidity, and Maturity Risk Premia',
              explanation: 'Incremental yield demanded for credit risk, marketability friction, and longer duration sensitivity.',
            },
          ],
        },
        {
          label: 'Exact Fisher Equation (Nominal vs. Real)',
          formulaLatex: '(1 + r_{\\text{nominal}}) = (1 + r_{\\text{real}})(1 + \\pi) \\implies r_{\\text{real}} = \\frac{1 + r_{\\text{nominal}}}{1 + \\pi} - 1',
          decoder: [
            {
              symbolLatex: 'r_{\\text{nominal}}',
              fullName: 'Nominal Return',
              explanation: 'Observed money-terms return unadjusted for inflation.',
            },
            {
              symbolLatex: '\\pi',
              fullName: 'Inflation Rate',
              explanation: 'Percentage rise in the price index over the identical horizon.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm1-ex-req-ret',
          title: 'Additive Risk-Premia Required Return',
          given:
            'A 10-year corporate bond requires a real risk-free rate of 2.50%, expected inflation of 3.00%, maturity premium of 1.00%, liquidity premium of 0.50%, and default risk premium of 1.50% (additive building-block convention).',
          steps: [
            'Sum the base real rate, expected inflation, and all three risk premia:',
            '$r = 2.50\\% + 3.00\\% + 1.00\\% + 0.50\\% + 1.50\\% = 8.50\\%$.',
          ],
          answer: '8.50%',
          numericValue: 8.5,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm1_ex_req_return',
        },
        {
          id: 'm1-ex-fisher',
          title: 'Exact Fisher Real Return',
          given: 'A portfolio earns a nominal return of r_nominal = 9.00% while inflation is pi = 3.00%. Compute the exact real return.',
          steps: [
            'Apply the exact multiplicative Fisher ratio: $r_{\\text{real}} = \\frac{1 + 0.09}{1 + 0.03} - 1$.',
            'Compute: $\\frac{1.09}{1.03} - 1 = 1.058252 - 1 = 5.8252\\%$ (notice the simple approximation $9\\% - 3\\% = 6.00\\%$ overstates real return by 17 bps!).',
          ],
          answer: '5.83%',
          numericValue: 5.825243,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm1_ex_fisher_real',
        },
      ],
      implicationAndInference:
        'Using the subtraction shortcut (9% - 3% = 6%) introduces noticeable error whenever inflation or nominal rates are non-trivial. On the CFA exam, always use the exact Fisher ratio unless explicitly instructed to use the approximation.',
      closestCousinComparison: {
        cousinName: 'Excess Return vs. Risk Premium',
        howTheyDiffer:
          'Risk premium is forward-looking (expected return above r_RF), whereas excess return can also describe realized historical performance above r_RF (or above a benchmark).',
        whenToUseWhich:
          'Use Fisher for inflation stripping; use Excess Return (R_i - r_RF) when computing Sharpe ratios or risk-adjusted alpha.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Exact Fisher Real Return',
          steps: [
            '1.09 ÷ 1.03 = (displays 1.058252)',
            '- 1 = (displays 0.058252 -> 5.83%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Approximate vs. Exact Fisher Trap',
          description:
            'In multiple-choice questions, both the exact answer (5.83%) and the subtraction distractor (6.00%) almost always appear together. Always divide (1 + r_nom) by (1 + pi) and subtract 1.',
        },
      ],
    },
    {
      id: 'gross-net-tax-leverage',
      title: '5. Gross vs. Net, Pre-Tax vs. After-Tax & Leveraged Returns',
      abbreviationsAndSymbols: [
        {
          symbol: 't',
          fullName: 'Effective Marginal Tax Rate',
          meaning: 'Proportion of nominal investment return paid in taxes.',
        },
        {
          symbol: 'R_L',
          fullName: 'Leveraged Return on Equity',
          meaning: 'Return earned on investor equity when part of the portfolio is financed with borrowed debt.',
        },
        {
          symbol: 'V_E, V_B',
          fullName: 'Equity Value and Borrowed Funds Value',
          meaning: 'Investor own capital (V_E) and margin/loan capital (V_B) summing to total assets invested (V_E + V_B).',
        },
        {
          symbol: 'R_P, r_D',
          fullName: 'Unleveraged Portfolio Return and Borrowing Cost',
          meaning: 'Return generated by total invested assets (R_P) and interest rate paid on borrowed capital (r_D).',
        },
      ],
      whyNeeded:
        'Institutional clients evaluate managers on Gross Return (investment skill before management/custody fees), but retail investors spend Net Return (after management fees), pay taxes on nominal gains, and sometimes amplify bets via margin loans. Understanding each friction—fees, taxes, inflation, and financing—explains why two investors holding the exact same portfolio walk away with completely different net real wealth.',
      financeDeskScenario:
        'A private wealth client earned 9.00% nominal pre-tax return in a 25% tax bracket during 3.00% inflation, while an institutional hedge desk invested USD 400,000 of equity plus USD 600,000 of margin debt at 5.00% borrowing cost into a strategy returning 11.00%.',
      formulasAndDecoder: [
        {
          label: 'After-Tax Nominal & Real After-Tax Return',
          formulaLatex: 'r_{\\text{after-tax}} = r_{\\text{pre-tax}}(1 - t), \\qquad r_{\\text{real, after-tax}} = \\frac{1 + r_{\\text{pre-tax}}(1 - t)}{1 + \\pi} - 1',
          decoder: [
            {
              symbolLatex: 'r_{\\text{pre-tax}}(1 - t)',
              fullName: 'After-Tax Nominal Return',
              explanation: 'Nominal return remaining after paying taxes on nominal gains.',
            },
          ],
        },
        {
          label: 'Leveraged Portfolio Return',
          formulaLatex: 'R_L = R_P + \\frac{V_B}{V_E}(R_P - r_D) = \\frac{R_P(V_E + V_B) - r_D V_B}{V_E}',
          decoder: [
            {
              symbolLatex: '\\frac{V_B}{V_E}',
              fullName: 'Debt-to-Equity Leverage Ratio',
              explanation: 'Multiplier applied to the spread between portfolio return and borrowing rate.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm1-ex-real-at',
          title: 'Real After-Tax Return (Taxes on Nominal Gains First)',
          given: 'Pre-tax nominal return = 9.00%, marginal tax rate t = 25.00%, and inflation pi = 3.00%.',
          steps: [
            'First compute the after-tax nominal return: $r_{\\text{after-tax}} = 9.00\\% \\times (1 - 0.25) = 6.75\\%$.',
            'Next strip out inflation via the exact Fisher equation: $r_{\\text{real, after-tax}} = \\frac{1 + 0.0675}{1 + 0.03} - 1 = \\frac{1.0675}{1.03} - 1 = 3.6408\\%$.',
          ],
          answer: '3.64%',
          numericValue: 3.640777,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm1_ex_real_after_tax',
        },
        {
          id: 'm1-ex-lev',
          title: 'Margin-Leveraged Equity Return',
          given:
            'An investor contributes V_E = USD 400,000 of equity and borrows V_B = USD 600,000 at r_D = 5.00% to invest USD 1,000,000 in a portfolio returning R_P = 11.00%.',
          steps: [
            'Compute the debt-to-equity ratio: $\\frac{V_B}{V_E} = \\frac{600,000}{400,000} = 1.50$.',
            'Compute the return spread above borrowing cost: $R_P - r_D = 11.00\\% - 5.00\\% = 6.00\\%$.',
            'Apply the leveraged return formula: $R_L = 11.00\\% + 1.50(6.00\\%) = 11.00\\% + 9.00\\% = 20.00\\%$.',
            'Dollar check: USD 1,000,000 earns USD 110,000 minus USD 30,000 interest = USD 80,000 profit on USD 400,000 equity = $20.00\\%$.',
          ],
          answer: '20.00%',
          numericValue: 20.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm1_ex_leveraged_return',
        },
      ],
      implicationAndInference:
        'Taxing nominal returns means inflation increases your effective real tax burden—during high inflation, even positive real pre-tax returns can turn negative after tax. Meanwhile, leverage is a double-edged sword: if R_P fell to -5% in that same 1.5x margin account, R_L would plunge to -5% + 1.5(-5% - 5%) = -20%.',
      closestCousinComparison: {
        cousinName: 'Gross Return vs. Net Return',
        howTheyDiffer:
          'Commissions and trading expenses are already deducted in BOTH Gross and Net returns; only ongoing management and administrative fees separate Gross from Net.',
        whenToUseWhich:
          'Evaluate manager skill with Gross Return; evaluate actual investor take-home wealth with Net, After-Tax, and Real Return.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Real After-Tax Return',
          steps: [
            '0.09 × ( 1 - 0.25 ) = 0.0675 -> + 1 = 1.0675',
            '÷ 1.03 = 1.036408 -> - 1 = 0.036408 (3.64%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Trading Costs Are Already Deducted in Gross Return',
          description:
            'A common exam trick claims Gross Return ignores brokerage commissions. False! Gross Return deducts trading expenses and only excludes investment management/admin fees.',
        },
        {
          title: 'Deflating Before Taxing Trap',
          description:
            'Never apply inflation before applying the tax rate t unless the jurisdiction specifically indexes capital gains for inflation.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Single-Period HPR',
      formulaLatex: '\\text{HPR} = \\frac{P_1 - P_0 + CF_1}{P_0}',
      ruleOfThumb: 'Always include dividends/coupons in the numerator.',
    },
    {
      concept: 'Geometric vs. Arithmetic Mean',
      formulaLatex: '\\bar{R}_G = \\left[\\prod (1+R_i)\\right]^{1/N} - 1 \\le \\bar{R}_A',
      ruleOfThumb: 'Geometric = multi-year compounded growth; Arithmetic = 1-year forecast.',
    },
    {
      concept: 'Effective Annual Rate (Discrete)',
      formulaLatex: '\\text{EAR} = \\left(1 + \\frac{r_s}{m}\\right)^m - 1',
      ruleOfThumb: 'Use ICONV (NOM, C/Y = m -> CPT EFF).',
    },
    {
      concept: 'Continuous Log Return -> Discrete HPR',
      formulaLatex: '\\text{HPR} = e^{\\sum r_t} - 1',
      ruleOfThumb: 'Log returns add across time; convert back via e^r - 1.',
    },
    {
      concept: 'Exact Fisher Real Return',
      formulaLatex: 'r_{\\text{real}} = \\frac{1 + r_{\\text{nom}}}{1 + \\pi} - 1',
      ruleOfThumb: 'Divide growth factors; never subtract unless approximation is requested.',
    },
    {
      concept: 'Real After-Tax Return',
      formulaLatex: 'r_{\\text{real, AT}} = \\frac{1 + r_{\\text{pre}}(1 - t)}{1 + \\pi} - 1',
      ruleOfThumb: 'Tax nominal return first, then divide by (1 + inflation).',
    },
    {
      concept: 'Leveraged Equity Return',
      formulaLatex: 'R_L = R_P + \\frac{V_B}{V_E}(R_P - r_D)',
      ruleOfThumb: 'Magnifies both upside and downside by V_B / V_E.',
    },
  ],
  recallQuestions: [
    {
      id: 'm1-rq-1',
      prompt:
        'An investor buys a stock for USD 50.00. In Year 1, it pays a USD 2.00 dividend and rises to USD 60.00. In Year 2, it pays a USD 2.00 dividend and drops to USD 52.00. What is the annualized geometric mean return over the two years?',
      hint: 'Compute Year 1 HPR on USD 50.00 and Year 2 HPR on USD 60.00 (including dividends), multiply (1 + R1)(1 + R2), take the square root, and subtract 1.',
      choices: ['5.64%', '7.00%', '11.60%', '3.92%'],
      correctChoiceIndex: 0,
      correctAnswerDisplay: '5.64%',
      numericValue: 5.640901,
      tolerance: 0.02,
      verifyKey: 'm1_rq_geom',
      explanation:
        'Year 1 HPR = (60 - 50 + 2) / 50 = +24.00%. Year 2 HPR = (52 - 60 + 2) / 60 = -10.00%. Geometric mean = sqrt(1.24 x 0.90) - 1 = sqrt(1.116) - 1 = 5.6409%. (7.00% is the arithmetic mean; 11.60% is the cumulative 2-year HPR.)',
    },
    {
      id: 'm1-rq-2',
      prompt:
        'A quantitative trading desk records two consecutive monthly continuously compounded (log) returns of +6.50% and +2.50%. What is the discrete two-month holding period return (HPR)?',
      hint: 'Sum the two continuous returns first, then convert from continuous to discrete using e^r - 1.',
      choices: ['9.00%', '9.16%', '9.42%', '8.62%'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '9.42%',
      numericValue: 9.417428,
      tolerance: 0.02,
      verifyKey: 'm1_rq_log_hpr',
      explanation:
        'Continuous log returns are time-additive: r_total = 0.065 + 0.025 = 0.090 (9.00%). Converting to a discrete HPR gives e^0.09 - 1 = 1.094174 - 1 = 9.42%.',
    },
    {
      id: 'm1-rq-3',
      prompt:
        'An investor earns a 10.00% pre-tax nominal return while facing a 30.00% marginal tax rate and 4.00% inflation. What is the exact real after-tax return?',
      hint: 'Apply the 30% tax rate to the 10% nominal return first, then divide (1 + after-tax nominal) by (1 + inflation).',
      choices: ['3.00%', '2.88%', '4.04%', '6.00%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '2.88%',
      numericValue: 2.884615,
      tolerance: 0.02,
      verifyKey: 'm1_rq_real_at',
      explanation:
        'After-tax nominal return = 10.00% x (1 - 0.30) = 7.00%. Exact real after-tax return = (1.07 / 1.04) - 1 = 2.8846% (~2.88%).',
    },
  ],
};
