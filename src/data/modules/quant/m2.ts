import type { RichStudyModule } from '../../../types/study';

export const m2: RichStudyModule = {
  id: 'quant-m2',
  subjectId: 'quant',
  code: 'm2',
  displayCode: 'M2',
  title: 'Types of Financial Returns',
  subtitle:
    'Annualizing sub-annual and multi-year holding period returns, price return vs. total return, and domestic currency returns on foreign assets.',
  finTreeTimestamp: '11:36 – 2:07:39',
  widgetIds: [],
  bigPictureStory:
    'Imagine sitting on a multi-asset trading desk comparing three opportunities at 8:30 AM: a 73-day US Treasury bill, a dividend-heavy European equity index whose headline quote strips out cash payouts, and a Japanese stock whose local-currency rally looks brilliant until you translate yen gains back into US dollars. None of those three quotes can be compared raw. Module 2 equips you to normalize time horizons (annualization), capture hidden cash-yield engines (total return vs. price return), and translate cross-border FX swings into home-currency performance.',
  comparisonTable: {
    title: 'Return Translation & Standardization Matrix',
    headers: ['Return Dimension', 'Formula', 'Default Exam Convention', 'Common Trap'],
    rows: [
      [
        'Annualizing Short Return (< 1 yr)',
        '(1 + R_period)^(365 / days) - 1',
        'Compounded annualization using 365-day year unless 360 is stated',
        'Multiplying R_period * (365/days) or blindly using 360/days = 4 quarters',
      ],
      [
        'Annualizing Long Return (> 1 yr)',
        '(1 + R_period)^(1 / years) - 1',
        'Compounded geometric annual rate (e.g., exponent 12/18 for 18 months)',
        'Dividing cumulative return by number of years instead of taking roots',
      ],
      [
        'Price Return (PR)',
        '(P1 - P0) / P0',
        'Measures capital appreciation or loss only',
        'Evaluating high-dividend equities or bonds solely on headline price index',
      ],
      [
        'Total Return (TR)',
        '(P1 - P0 + Income) / P0 = PR + Income Yield',
        'Includes dividends/coupons; multi-period TR assumes reinvestment',
        'Adding price index change without dividend yield contribution',
      ],
      [
        'Domestic Currency Return (R_DC)',
        '(1 + R_FC)(1 + R_FX) - 1',
        'Multiplicative combination with FX quoted as DC/FC',
        'Adding R_FC + R_FX (drops cross-term) or inverting FC/DC quote direction',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'Module 2 Decision Rules: Standardizing Horizon, Income, and Currency',
    rules: [
      {
        id: 'm2-rule-annualize',
        domain: 'Returns & Benchmarking',
        conceptId: 'annualizing-returns',
        ifQuestionSays: 'Given a return over d days (or m months, or T > 1 years) and asked for the annualized return.',
        pickMethod: 'Compounded Annualization with Exact Day-Count Check (365 vs. 360)',
        formulaLatex: 'R_{\\text{annual}} = (1 + R_{\\text{period}})^{c} - 1, \\quad c = \\frac{365}{d} \\text{ or } \\frac{12}{m} \\text{ or } \\frac{1}{T}',
        why: 'Compounding scales any sub-annual or multi-year return onto a uniform 1-year yardstick.',
        tiTip: 'Enter (1 + R_period), press y^x ( 365 ÷ days ) = - 1 =.',
        keyWatchout: 'Check whether the problem specifies a 365-day year or 360-day money-market convention, and whether it specifies compounded vs. simple.',
      },
      {
        id: 'm2-rule-price-total',
        domain: 'Returns & Benchmarking',
        conceptId: 'price-vs-total-return',
        ifQuestionSays: 'Compare an equity or bond index excluding income vs. including reinvested dividends/coupons.',
        pickMethod: 'Price Return vs. Total Return Decomposition',
        formulaLatex: '\\text{Total Return} = \\frac{P_1 - P_0 + CF_1}{P_0} = \\text{Price Return} + \\text{Income Yield}',
        why: 'Over multi-year horizons, reinvested income creates compounding divergence between total return and price return indexes.',
        tiTip: 'Compute Price Return = (P1 - P0)/P0 and add Income/P0 (or chain multi-period total returns).',
        keyWatchout: 'Over multiple periods, the gap between Total Return and Price Return exceeds the simple sum of annual dividend yields because dividends compound.',
      },
      {
        id: 'm2-rule-fx',
        domain: 'Returns & Benchmarking',
        conceptId: 'domestic-vs-foreign-return',
        ifQuestionSays: 'An investor in domestic currency DC holds a foreign-currency FC asset while the exchange rate moves.',
        pickMethod: 'Multiplicative Foreign-to-Domestic Currency Return',
        formulaLatex: 'R_{\\text{DC}} = (1 + R_{\\text{FC}})(1 + R_{\\text{FX}}) - 1',
        why: 'Both the local asset price change and the currency conversion apply to the same invested capital simultaneously.',
        tiTip: 'First verify the FX quote is DC/FC (domestic units per 1 foreign unit); then compute (1+R_FC)*(1+R_FX) - 1.',
        keyWatchout: 'If FX is quoted as FC/DC, take the reciprocal ratio S0/S1 - 1 (or invert quotes first) before multiplying.',
      },
    ],
  },
  concepts: [
    {
      id: 'annualizing-returns',
      title: '1. Annualizing Short & Long Holding Period Returns',
      abbreviationsAndSymbols: [
        {
          symbol: 'R_{\\text{period}}',
          fullName: 'Holding Period Return for Non-Annual Horizon',
          meaning: 'Observed discrete return over d days, m months, or T years.',
        },
        {
          symbol: 'c',
          fullName: 'Annualization Exponent (Periods per Year)',
          meaning: 'Ratio scaling the observed holding horizon to 1 full year (365/d, 12/m, or 1/T).',
        },
        {
          symbol: 'R_{\\text{annual}}',
          fullName: 'Compounded Annualized Return',
          meaning: 'Equivalent annual compounded rate corresponding to R_period.',
        },
      ],
      whyNeeded:
        'Money market instruments mature in 30, 73, or 90 days, while private equity lockups run 18 months or 4 years. Portfolio managers cannot compare a 73-day return of 0.90% against an 18-month return of 15.00% without converting both onto an annualized basis. Compounded annualization prevents distorting both short-dated roll yields and multi-year cumulative returns.',
      financeDeskScenario:
        'A cash-management trader evaluates a 73-day commercial paper issue yielding 0.90% over its holding period alongside an 18-month bridge note returning 15.00% cumulatively. The trader must report both annualized yields on a 365-day / 12-month compounded basis.',
      formulasAndDecoder: [
        {
          label: 'Compounded Annualized Return',
          formulaLatex: 'R_{\\text{annual}} = (1 + R_{\\text{period}})^{c} - 1, \\qquad c = \\frac{365}{\\text{days}} \\text{ or } \\frac{12}{\\text{months}} \\text{ or } \\frac{1}{\\text{years}}',
          decoder: [
            {
              symbolLatex: '1 + R_{\\text{period}}',
              fullName: 'Period Wealth Factor',
              explanation: 'Gross value generated per unit of capital over the observed period.',
            },
            {
              symbolLatex: 'c',
              fullName: 'Annual Scaling Exponent',
              explanation: 'Greater than 1 when horizon < 1 year (scales up); between 0 and 1 when horizon > 1 year (scales down).',
            },
          ],
        },
        {
          label: 'Simple (Non-Compounded) Annualized Convention (When Specified)',
          formulaLatex: 'R_{\\text{simple, annual}} = R_{\\text{period}} \\times c',
          decoder: [
            {
              symbolLatex: 'R_{\\text{period}} \\times c',
              fullName: 'Uncompounded Scaling',
              explanation: 'Used only for money-market add-on/discount conventions or when a question explicitly asks for simple annualized rate.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm2-ex-ann-73d',
          title: 'Annualizing a 73-Day Return (365-Day Convention)',
          given: 'A short-term money market instrument earns R_period = 0.90% over exactly 73 days (assume a 365-day year).',
          steps: [
            'Determine the annualization exponent: $c = \\frac{365}{73} = 5$.',
            'Compound the 73-day wealth factor to a full year: $R_{\\text{annual}} = (1 + 0.0090)^{365/73} - 1 = (1.0090)^5 - 1$.',
            'Calculate: $1.04581732 - 1 = 4.5817\\%$.',
          ],
          answer: '4.58%',
          numericValue: 4.581732,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm2_ex_annualize_73d',
        },
        {
          id: 'm2-ex-ann-18m',
          title: 'Annualizing an 18-Month Cumulative Return',
          given: 'A private credit fund delivers a cumulative return of 15.00% over an 18-month horizon.',
          steps: [
            'Determine the annualization exponent: $c = \\frac{12}{18} = \\frac{2}{3} = 0.666667$.',
            'Compute the annualized compounded return: $R_{\\text{annual}} = (1 + 0.15)^{12/18} - 1 = (1.15)^{2/3} - 1$.',
            'Calculate: $1.097653 - 1 = 9.7653\\%$.',
          ],
          answer: '9.77%',
          numericValue: 9.76534,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm2_ex_annualize_18m',
        },
      ],
      implicationAndInference:
        'Compounded annualization assumes interim proceeds can be reinvested at the same periodic rate, which can produce extreme extrapolated numbers for very brief high-return windows (e.g., a 2-day equity bounce). Always verify day-count conventions (365 vs. 360) before hitting y^x.',
      closestCousinComparison: {
        cousinName: 'Effective Annual Rate (EAR) from Stated Rate',
        howTheyDiffer:
          'EAR starts from a quoted annual stated rate r_s and divides by m first before raising to m; annualizing an HPR starts from an already-realized periodic return R_period and raises (1 + R_period) directly to c.',
        whenToUseWhich:
          'Use EAR when given a nominal annual rate with compounding frequency; use HPR annualization when given an actual return over d days or m months.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Annualize 73-Day Return of 0.90% (365-Day Year)',
          steps: [
            '1.009 y^x ( 365 ÷ 73 ) = (displays 1.045817)',
            '- 1 = (displays 0.045817 -> 4.58%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: '365-Day vs. 360-Day Exponent Trap',
          description:
            'A 90-day return compounded with 360/90 = 4 produces a noticeably lower number than 365/90 = 4.0556! Always check whether the question uses a 365-day calendar year or a 360-day year.',
          mistakeId: '2026-12-03-quant-m2-step-3-q1',
        },
      ],
    },
    {
      id: 'price-vs-total-return',
      title: '2. Price Return vs. Total Return & Dividend Reinvestment',
      abbreviationsAndSymbols: [
        {
          symbol: '\\text{PR}',
          fullName: 'Price Return',
          meaning: 'Percentage change in market price alone, excluding dividends or interest.',
        },
        {
          symbol: '\\text{TR}',
          fullName: 'Total Return',
          meaning: 'Combined percentage return from capital change plus cash income distributions.',
        },
        {
          symbol: '\\text{IY}',
          fullName: 'Income Yield',
          meaning: 'Cash distribution received during the period divided by beginning price (CF_1 / P_0).',
        },
      ],
      whyNeeded:
        'Major headline stock benchmarks (such as the S&P 500 Price Index or Nikkei 225) report Price Return only. Evaluating an income-producing portfolio against a price-only benchmark creates an unfair apples-to-oranges illusion, especially over multi-year bull markets where reinvested dividends account for a massive share of cumulative wealth.',
      financeDeskScenario:
        'A European equity index rises from 2,400 to 2,520 over one year while constituent stocks pay cash dividends worth 60 index points. A junior analyst must separate the headline price return from the full total return required for performance attribution.',
      formulasAndDecoder: [
        {
          label: 'Price Return and Total Return',
          formulaLatex: '\\text{PR} = \\frac{P_1 - P_0}{P_0}, \\qquad \\text{TR} = \\frac{P_1 - P_0 + \\text{Income}}{P_0} = \\text{PR} + \\frac{\\text{Income}}{P_0}',
          decoder: [
            {
              symbolLatex: '\\frac{P_1 - P_0}{P_0}',
              fullName: 'Capital Appreciation Component',
              explanation: 'Return driven solely by changes in asset or index market price.',
            },
            {
              symbolLatex: '\\frac{\\text{Income}}{P_0}',
              fullName: 'Income Yield Component',
              explanation: 'Dividend yield (equities) or coupon income yield (bonds) relative to starting capital.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm2-ex-price-ret',
          title: 'Headline Index Price Return',
          given: 'An equity index starts the year at P0 = 2,400 and closes at P1 = 2,520, while distributing 60 index points in dividends.',
          steps: [
            'Price return ignores cash dividends: $\\text{PR} = \\frac{2,520 - 2,400}{2,400} = \\frac{120}{2,400} = 5.00\\%$.',
          ],
          answer: '5.00%',
          numericValue: 5.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm2_ex_price_return',
        },
        {
          id: 'm2-ex-total-ret',
          title: 'Full Index Total Return Including Dividends',
          given: 'Using the same index (P0 = 2,400, P1 = 2,520, dividends = 60 index points), compute Total Return.',
          steps: [
            'Compute income yield: $\\frac{60}{2,400} = 2.50\\%$.',
            'Add to price return: $\\text{TR} = \\frac{2,520 - 2,400 + 60}{2,400} = \\frac{180}{2,400} = 7.50\\%$ ($5.00\\% + 2.50\\%$).',
          ],
          answer: '7.50%',
          numericValue: 7.5,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm2_ex_total_return',
        },
      ],
      implicationAndInference:
        'Over a single period, Total Return equals Price Return plus Income Yield. Over multiple periods, however, Total Return grows faster than chaining Price Returns and adding annual yields because reinvested dividends themselves earn subsequent price and dividend returns.',
      closestCousinComparison: {
        cousinName: 'Single-Period Total Return vs. Multi-Period Compounded Total Return',
        howTheyDiffer:
          'Single-period TR simply adds Income / P_0 to Price Return; multi-period TR chains (1 + TR_1)(1 + TR_2)... - 1 to capture reinvestment compounding.',
        whenToUseWhich:
          'Always match a dividend-paying portfolio against a Total Return benchmark (e.g., S&P 500 TR) rather than a Price Index.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Total Return from Index Points',
          steps: [
            '( 2520 - 2400 + 60 ) ÷ 2400 = (displays 0.075 -> 7.50%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Benchmarking Total-Return Funds Against Price Indexes',
          description:
            'Comparing a mutual fund total return against a price-only index falsely inflates apparent manager alpha by roughly the benchmark dividend yield.',
        },
      ],
    },
    {
      id: 'domestic-vs-foreign-return',
      title: '3. Domestic Currency vs. Foreign Currency Return (FX Translation)',
      abbreviationsAndSymbols: [
        {
          symbol: 'R_{\\text{DC}}',
          fullName: 'Domestic Currency Return',
          meaning: 'Total return experienced by the investor after converting foreign proceeds back into home currency.',
        },
        {
          symbol: 'R_{\\text{FC}}',
          fullName: 'Foreign (Local) Currency Return',
          meaning: 'Return of the foreign asset measured strictly in its local market currency.',
        },
        {
          symbol: 'R_{\\text{FX}}',
          fullName: 'Exchange Rate Return (DC per FC)',
          meaning: 'Percentage appreciation or depreciation of the foreign currency relative to the domestic currency.',
        },
      ],
      whyNeeded:
        'Unhedged international investing is always a bundle of two bets: the foreign asset itself and the foreign exchange rate. A US investor buying a German stock gets paid in euros; if the stock rises +14% in euros while the euro falls -5% against the US dollar, the investor takes home +8.30% in dollars—not +9.00%.',
      financeDeskScenario:
        'A US-based global equity manager invests in a Eurozone industrial stock. Over the year, the stock returns +14.00% in EUR, while the EUR/USD exchange rate (quoted in DC/FC convention as USD per 1 EUR) declines from USD 1.1000/EUR to USD 1.0450/EUR. The desk must report the exact USD return.',
      formulasAndDecoder: [
        {
          label: 'Multiplicative Currency Return Translation',
          formulaLatex: '1 + R_{\\text{DC}} = (1 + R_{\\text{FC}})(1 + R_{\\text{FX}}) \\implies R_{\\text{DC}} = (1 + R_{\\text{FC}})(1 + R_{\\text{FX}}) - 1',
          decoder: [
            {
              symbolLatex: 'R_{\\text{FX}} = \\frac{S_{1,\\text{ DC/FC}}}{S_{0,\\text{ DC/FC}}} - 1',
              fullName: 'Foreign Currency Return (DC/FC Quote)',
              explanation: 'Positive when 1 unit of foreign currency buys MORE domestic currency at period end.',
            },
            {
              symbolLatex: 'R_{\\text{FC}} \\times R_{\\text{FX}}',
              fullName: 'Cross-Product Interaction Term',
              explanation: 'Captures the FX gain or loss on the foreign-currency profit itself (missed by naive addition).',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm2-ex-fx-dc',
          title: 'Translating Foreign Equity Return into Domestic USD',
          given:
            'A US investor earns R_FC = +14.00% on a Eurozone stock. Over the period, the exchange rate moves from USD 1.1000 per EUR to USD 1.0450 per EUR.',
          steps: [
            'Verify quote convention: USD per EUR is DC/FC (domestic USD per 1 foreign EUR).',
            'Compute the FX return of the euro: $R_{\\text{FX}} = \\frac{1.0450}{1.1000} - 1 = 0.95 - 1 = -5.00\\%$.',
            'Multiply local asset and currency growth factors: $R_{\\text{DC}} = (1 + 0.14)(1 - 0.05) - 1 = 1.14 \\times 0.95 - 1 = 1.0830 - 1 = 8.30\\%$.',
          ],
          answer: '8.30%',
          numericValue: 8.3,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm2_ex_fx_return',
        },
      ],
      implicationAndInference:
        'Because currency return compounds multiplicatively with local return, adding R_FC + R_FX = 14% - 5% = 9.00% overstates the true USD return by 70 bps (0.14 x (-0.05) = -0.70%). Furthermore, currency volatility can either amplify or offset local asset gains.',
      closestCousinComparison: {
        cousinName: 'DC/FC Quote vs. FC/DC Quote',
        howTheyDiffer:
          'In DC/FC (domestic per 1 foreign), a rising number means the foreign currency strengthened (+R_FX). In FC/DC (foreign per 1 domestic), a rising number means the DOMESTIC currency strengthened and the foreign currency weakened.',
        whenToUseWhich:
          'Always check which currency is in the denominator ("per 1 unit of ...") before computing R_FX = (S1/S0) - 1.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Domestic Return from Local Return & DC/FC Spot Rates',
          steps: [
            '1.045 ÷ 1.10 = (displays 0.95, which is 1 + R_FX)',
            '× 1.14 = (displays 1.083)',
            '- 1 = (displays 0.083 -> 8.30%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Additive FX Shortcut & Quote Direction Trap',
          description:
            'Never compute R_FC + R_FX (you drop the R_FC x R_FX cross-term), and never plug an FC/DC quote directly into (S1/S0) - 1 without inverting it to DC/FC first.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Short-Horizon Annualization',
      formulaLatex: 'R_{\\text{annual}} = (1 + R_{\\text{period}})^{365/d} - 1',
      ruleOfThumb: 'Verify 365 vs. 360 days; compound unless "simple" is stated.',
    },
    {
      concept: 'Long-Horizon Annualization',
      formulaLatex: 'R_{\\text{annual}} = (1 + R_{\\text{period}})^{1/T} - 1',
      ruleOfThumb: 'Scale multi-year cumulative return down via fractional root.',
    },
    {
      concept: 'Total Return vs. Price Return',
      formulaLatex: '\\text{TR} = \\frac{P_1 - P_0 + CF_1}{P_0} = \\text{PR} + \\text{Income Yield}',
      ruleOfThumb: 'Price Return excludes cash payouts; Total Return includes and reinvests them.',
    },
    {
      concept: 'Domestic Currency Return',
      formulaLatex: 'R_{\\text{DC}} = (1 + R_{\\text{FC}})(1 + R_{\\text{FX}}) - 1',
      ruleOfThumb: 'Always multiply (1+R_FC)(1+R_FX)-1 using DC/FC quotes.',
    },
  ],
  recallQuestions: [
    {
      id: 'm2-rq-1',
      prompt:
        'A 90-day money market certificate earns a holding period return of 1.50%. Assuming a standard 365-day year and compounded annualization, what is the annualized return?',
      hint: 'Raise (1 + 0.015) to the exponent (365 / 90), then subtract 1.',
      choices: ['6.08%', '6.14%', '6.22%', '6.00%'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '6.22%',
      numericValue: 6.224182,
      tolerance: 0.02,
      verifyKey: 'm2_rq_annualize_90d',
      explanation:
        'Using the 365-day convention, R_annual = (1.015)^(365/90) - 1 = 1.062242 - 1 = 6.22%. (6.14% is the trap using 360/90 = 4; 6.08% is simple 1.50% x 365/90.)',
    },
    {
      id: 'm2-rq-2',
      prompt:
        'An equity index starts the year at 4,000, ends at 4,240, and pays cash dividends equivalent to 80 index points during the year. What is the Total Return of the index?',
      hint: 'Total Return combines capital appreciation (P1 - P0) and cash income (80) divided by starting index level (4,000).',
      choices: ['6.00%', '2.00%', '8.00%', '8.12%'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: '8.00%',
      numericValue: 8.0,
      tolerance: 0.01,
      verifyKey: 'm2_rq_total_return',
      explanation:
        'Price return = (4,240 - 4,000)/4,000 = 6.00%. Income yield = 80/4,000 = 2.00%. Total Return = (4,240 - 4,000 + 80)/4,000 = 320/4,000 = 8.00%.',
    },
    {
      id: 'm2-rq-3',
      prompt:
        'A UK-based investor (domestic currency GBP) holds a US equity portfolio that returns +12.00% in USD. Over the period, the GBP/USD exchange rate (quoted as GBP per 1 USD) rises from 0.7500 to 0.8100. What is the investor\'s return in GBP?',
      hint: 'GBP per 1 USD is already DC/FC (domestic GBP per foreign USD). Compute R_FX = 0.8100/0.7500 - 1, then multiply (1 + R_FC)(1 + R_FX) - 1.',
      choices: ['20.00%', '20.96%', '3.70%', '18.67%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '20.96%',
      numericValue: 20.96,
      tolerance: 0.02,
      verifyKey: 'm2_rq_fx_dc',
      explanation:
        'R_FX = (0.8100 / 0.7500) - 1 = +8.00% (USD strengthened by 8% against GBP). R_DC = (1 + 0.12)(1 + 0.08) - 1 = 1.2096 - 1 = 20.96%. (20.00% forgets the cross-term 0.12 x 0.08 = 0.96%.)',
    },
  ],
};
