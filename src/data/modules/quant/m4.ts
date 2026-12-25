import type { RichStudyModule } from '../../../types/study';

export const m4: RichStudyModule = {
  id: 'quant-m4',
  subjectId: 'quant',
  code: 'm4',
  displayCode: 'M4',
  title: 'The Time Value of Money in Finance',
  subtitle:
    'TVM 5-key mechanics, bond pricing & YTM, amortizing mortgages, delayed perpetuities, Gordon growth, forward rates, covered interest parity, and binomial option pricing.',
  finTreeTimestamp: '2:09:23 – 2:25:24',
  widgetIds: ['tvm'],
  bigPictureStory:
    'A dollar today is worth more than a dollar next year—not just because of inflation, but because capital deployed today compounds into tomorrow\'s cash flows. Every pricing desk in finance—whether valuing a 5-year corporate bond, structuring a 30-year fixed-rate mortgage, pricing a dividend growth stock, locking in a forward currency swap, or hedging an equity call option—is solving variations of one master principle: discount future cash flows back to t = 0 at the appropriate risk-adjusted or no-arbitrage rate. Module 4 unifies all nine CFA Equation Explorers under one roof.',
  comparisonTable: {
    title: 'TVM Applications Across Asset Classes',
    headers: ['Instrument / Model', 'Core Pricing Equation', 'TI BA II Plus / Key Inputs', 'Primary Exam Pitfall'],
    rows: [
      [
        'Fixed-Rate Bond & YTM',
        'Sum[PMT / (1+r)^t] + FV / (1+r)^N',
        'Keep P/Y=1; adjust N, I/Y, PMT to coupon frequency; PV negative',
        'Forgetting to multiply semiannual CPT I/Y by 2 to get annualized YTM',
      ],
      [
        'Amortizing Mortgage',
        'PV = PMT * [1 - (1+r)^(-N)] / r',
        'FV = 0; N = months, I/Y = annual/12; use AMORT (2nd PV)',
        'Confusing interest share vs. principal share across early vs. late payments',
      ],
      [
        'Perpetuity (or Delayed)',
        'V_0 = D / r (or V_(t-1) = D_t / r)',
        'Discount V_(t-1) back (t - 1) periods to reach t = 0',
        'Stopping at V_(t-1) instead of discounting back to t = 0',
      ],
      [
        'Gordon Growth Model (GGM)',
        'V_0 = D_1 / (r - g) = D_0(1 + g) / (r - g)',
        'Requires r > g; implied r = D_1 / P_0 + g',
        'Plugging D_0 directly into the numerator instead of D_1 = D_0(1 + g)',
      ],
      [
        'Implied Forward Rate (F_{1,1})',
        '(1 + r_2)^2 = (1 + r_1)(1 + F_{1,1})',
        'F_{1,1} = (1 + r_2)^2 / (1 + r_1) - 1',
        'Averaging 2*r_2 - r_1 instead of compounding spot factors',
      ],
      [
        'Covered Interest Parity (CIRP)',
        'F_{P/B} = S_{P/B} * (1 + r_P) / (1 + r_B)',
        'Price currency rate in numerator; Base currency rate in denominator',
        'Inverting Price/Base currency rates (higher-rate currency trades at forward discount)',
      ],
      [
        '1-Period Binomial Option',
        'c_0 = [pi*c_u + (1-pi)*c_d] / (1 + r_f)',
        'pi = [(1 + r_f) - d] / (u - d)',
        'Using real-world probabilities instead of risk-neutral probability pi',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'Module 4 Decision Rules: Selecting the Right Valuation Engine',
    rules: [
      {
        id: 'm4-rule-bond',
        domain: 'TVM & Valuation',
        conceptId: 'tvm-5-key-bond-pricing',
        ifQuestionSays: 'Price a fixed-coupon bond or solve for its Yield to Maturity (YTM) with semiannual payments.',
        pickMethod: 'TVM 5-Key Worksheet with P/Y = 1 and Frequency Scaling',
        formulaLatex: 'P_0 = \\sum_{t=1}^{N} \\frac{\\text{PMT}}{(1+r)^t} + \\frac{\\text{FV}}{(1+r)^N}',
        why: 'Bond coupons and discount rates must match the exact periodicity (e.g., semiannual N = years x 2, PMT = annual coupon / 2).',
        tiTip: '2nd FV (CLR TVM) -> N = 2*yrs -> PV (negative) -> PMT = par*cpn/2 -> FV = par -> CPT I/Y -> multiply result by 2!',
        keyWatchout: 'If PV and PMT/FV share the same sign, the calculator throws Error 5. Always enter PV as negative if inflows are positive.',
      },
      {
        id: 'm4-rule-amort',
        domain: 'TVM & Valuation',
        conceptId: 'amortizing-mortgages',
        ifQuestionSays: 'Compute a monthly mortgage payment, remaining loan balance, or interest/principal paid in period k.',
        pickMethod: 'Amortizing Loan (FV = 0) + AMORT Worksheet',
        formulaLatex: '\\text{PV} = \\text{PMT} \\cdot \\frac{1 - (1 + r)^{-N}}{r}, \\quad \\text{PRN}_t = \\text{PMT} - \\text{Balance}_{t-1} \\cdot r',
        why: 'Level payments keep total cash outflow constant while shifting gradually from interest-heavy to principal-heavy.',
        tiTip: 'Solve PMT with FV = 0, then 2nd PV (AMORT) -> set P1 and P2 -> scroll ↓ for BAL, PRN, INT.',
        keyWatchout: 'Divide the quoted annual mortgage rate by 12 and multiply years by 12 before pressing CPT PMT.',
      },
      {
        id: 'm4-rule-perp-ggm',
        domain: 'TVM & Valuation',
        conceptId: 'perpetuities-and-ggm',
        ifQuestionSays: 'Value a preferred share / perpetuity starting at t = 1 or delayed to t = k, or value a constant-growth stock (GGM).',
        pickMethod: 'Perpetuity (D/r) Discounted Back (k - 1) Periods or Gordon Growth Model',
        formulaLatex: 'V_{k-1} = \\frac{D_k}{r}, \\quad V_0 = \\frac{V_{k-1}}{(1+r)^{k-1}}; \\qquad V_0 = \\frac{D_1}{r - g} = \\frac{D_0(1+g)}{r - g}',
        why: 'Both D/r and D_1/(r-g) always value the stream ONE period before the first cash flow in the numerator.',
        tiTip: 'For delayed perpetuity starting at t = 4, first compute D/r (= V_3), then divide by (1+r)^3 to get V_0.',
        keyWatchout: 'Check whether the problem gives D_0 (just paid -> multiply by 1+g) or D_1 (expected next year -> use as-is).',
      },
      {
        id: 'm4-rule-forward-cirp',
        domain: 'TVM & Valuation',
        conceptId: 'cash-flow-additivity-forwards',
        ifQuestionSays: 'Extract a 1-year forward interest rate from 1- and 2-year spot rates, or compute a no-arbitrage forward FX rate.',
        pickMethod: 'Law of One Price: Implied Forward Rate or Covered Interest Rate Parity (CIRP)',
        formulaLatex: 'F_{1,1} = \\frac{(1 + r_2)^2}{1 + r_1} - 1; \\qquad F_{\\text{P/B}} = S_{\\text{P/B}} \\times \\frac{1 + r_{\\text{Price}}}{1 + r_{\\text{Base}}}',
        why: 'Two riskless paths over the same horizon must yield the exact same terminal value or arbitrage profits would exist.',
        tiTip: 'In P/B FX notation, Price currency is the numerator and Base currency is the denominator.',
        keyWatchout: 'The currency with the higher interest rate always trades at a forward DISCOUNT to prevent risk-free carry arbitrage.',
      },
      {
        id: 'm4-rule-binomial',
        domain: 'TVM & Valuation',
        conceptId: 'binomial-option-pricing',
        ifQuestionSays: 'Value a 1-period call or put option given spot S0, up/down prices Su and Sd, strike K, and risk-free rate r_f.',
        pickMethod: 'One-Period Binomial Risk-Neutral Valuation',
        formulaLatex: '\\pi = \\frac{(1 + r_f) - d}{u - d}, \\qquad c_0 = \\frac{\\pi c_u + (1 - \\pi) c_d}{1 + r_f}',
        why: 'Replication with stock and risk-free borrowing pins down a unique arbitrage-free option price independent of investor risk preferences.',
        tiTip: 'Compute u = Su/S0 and d = Sd/S0, solve pi, weight option payoffs at expiration, and discount at 1 + r_f.',
        keyWatchout: 'Ignore any real-world up/down probabilities given as distractors—only risk-neutral pi is used.',
      },
    ],
  },
  concepts: [
    {
      id: 'tvm-5-key-bond-pricing',
      title: '1. TVM 5-Key Rules, Bond Pricing & Implied YTM',
      abbreviationsAndSymbols: [
        {
          symbol: '\\text{PV}, \\text{FV}, \\text{PMT}',
          fullName: 'Present Value, Future Value, Periodic Payment',
          meaning: 'Core TVM cash-flow registers representing initial value, terminal par/principal, and level coupon/annuity payments.',
        },
        {
          symbol: 'N, I/Y',
          fullName: 'Number of Periods and Periodic Interest Rate (%)',
          meaning: 'Total compounding periods and rate per period entered as a percentage (e.g., 4 for 4%).',
        },
        {
          symbol: '\\text{YTM}',
          fullName: 'Yield to Maturity',
          meaning: 'Annualized internal rate of return implied by a bond\'s current market price if held to maturity with coupons reinvested at YTM.',
        },
      ],
      whyNeeded:
        'Almost every fixed-income and cash-flow problem on Level I maps directly onto the 5-key TVM row (N, I/Y, PV, PMT, FV). Keeping P/Y = 1 permanently and scaling N, I/Y, and PMT manually eliminates the notorious calculator mode errors caused by hidden P/Y settings.',
      financeDeskScenario:
        'A corporate bond trader prices a 5-year USD 1,000 par bond paying a 6.00% semiannual coupon when comparable credit yields 8.00% annualized. Immediately afterward, an institutional client bids USD 965.00 for a 4-year 5.00% semiannual bond, and the trader must quote its implied annualized YTM.',
      formulasAndDecoder: [
        {
          label: 'Fixed-Rate Coupon Bond Pricing',
          formulaLatex: 'P_0 = \\sum_{t=1}^{N} \\frac{\\text{PMT}}{(1 + r)^t} + \\frac{\\text{FV}}{(1 + r)^N} = \\text{PMT}\\cdot\\frac{1 - (1+r)^{-N}}{r} + \\frac{\\text{FV}}{(1+r)^N}',
          decoder: [
            {
              symbolLatex: '\\text{PMT} = \\frac{\\text{Coupon Rate} \\times \\text{Par}}{m}',
              fullName: 'Coupon Payment per Period',
              explanation: 'For semiannual bonds (m = 2), a 6% coupon on USD 1,000 par pays USD 30 every 6 months.',
            },
            {
              symbolLatex: 'r = \\frac{\\text{YTM}}{m}',
              fullName: 'Periodic Discount Rate',
              explanation: 'Semiannual YTM divided by 2 (e.g., 8.00% / 2 = 4.00% per 6-month period).',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm4-ex-bond-p',
          title: 'Pricing a 5-Year Semiannual Discount Bond',
          given:
            'Par FV = USD 1,000, maturity = 5 years, annual coupon rate = 6.00% paid semiannually (PMT = USD 30.00, N = 10), and market YTM = 8.00% (r = 4.00% per 6 months).',
          steps: [
            'Discount the 10-period coupon annuity at $4.00\\%$: $\\text{PV}_{\\text{coupons}} = 30 \\times \\frac{1 - (1.04)^{-10}}{0.04} = 30 \\times 8.110896 = \\text{USD } 243.3269$.',
            'Discount the USD 1,000 par at $4.00\\%$: $\\text{PV}_{\\text{par}} = \\frac{1,000}{(1.04)^{10}} = \\text{USD } 675.5642$.',
            'Sum both components: $P_0 = 243.3269 + 675.5642 = \\text{USD } 918.89$.',
            'Sanity check: Coupon ($6\\%$) < YTM ($8\\%$) $\\implies$ bond MUST trade at a discount (< USD 1,000).',
          ],
          answer: 'USD 918.89',
          numericValue: 918.891042,
          tolerance: 0.05,
          unit: '$',
          verifyKey: 'm4_ex_bond_price',
        },
        {
          id: 'm4-ex-ytm',
          title: 'Implied Annualized YTM on a 4-Year Semiannual Bond',
          given:
            'A 4-year USD 1,000 par bond pays a 5.00% annual coupon semiannually (PMT = USD 25.00, N = 8) and trades at P0 = USD 965.00.',
          steps: [
            'Enter TVM inputs (P/Y = 1): $N = 8$, $\\text{PV} = -965$, $\\text{PMT} = 25$, $\\text{FV} = 1,000$.',
            'Compute periodic semiannual yield (`CPT I/Y`): $r_{\\text{semi}} = 2.998567\\%$.',
            'Annualize on bond-equivalent basis by multiplying by $m = 2$: $\\text{YTM} = 2 \\times 2.998567\\% = 5.9971\\%$ (~$6.00\\%$).',
          ],
          answer: '6.00%',
          numericValue: 5.997134,
          tolerance: 0.03,
          unit: '%',
          verifyKey: 'm4_ex_implied_ytm',
        },
      ],
      implicationAndInference:
        'Bond prices and yields move inversely. Whenever coupon rate equals YTM, price equals par; whenever YTM exceeds coupon rate, the bond trades at a discount so capital appreciation up to par makes up the extra required return.',
      closestCousinComparison: {
        cousinName: 'Yield to Maturity (YTM) vs. Effective Annual Yield (EAY)',
        howTheyDiffer:
          'Standard CFA bond YTM for semiannual bonds doubles the semiannual rate (2 x r_semi, a stated annual rate), whereas Effective Annual Yield compounds it: (1 + r_semi)^2 - 1.',
        whenToUseWhich:
          'Report 2 x r_semi for standard bond-equivalent YTM unless a question specifically asks for Effective Annual Yield.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Price Semiannual Bond (P/Y = 1)',
          steps: [
            '2nd -> FV (CLR TVM)',
            '10 N -> 4 I/Y -> 30 PMT -> 1000 FV -> CPT PV (displays -918.89)',
          ],
        },
        {
          task: 'Solve Implied Semiannual YTM',
          steps: [
            '2nd -> FV (CLR TVM)',
            '8 N -> 965 +/- PV -> 25 PMT -> 1000 FV -> CPT I/Y (displays 2.9986)',
            '× 2 = (displays 5.9971%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Forgetting to Multiply Semiannual I/Y by 2',
          description:
            'When N = 2 x years and PMT = annual coupon / 2, CPT I/Y outputs the 6-month periodic rate. Always multiply by 2 for annual YTM!',
        },
        {
          title: 'Same-Sign Error 5',
          description:
            'PV must carry the opposite sign of PMT and FV (e.g., enter PV negative as purchase outflow and PMT/FV positive as cash inflows).',
        },
      ],
    },
    {
      id: 'amortizing-mortgages',
      title: '2. Amortizing Mortgages & the TI BA II Plus AMORT Schedule',
      abbreviationsAndSymbols: [
        {
          symbol: '\\text{BAL}_t',
          fullName: 'Remaining Loan Balance After Period t',
          meaning: 'Unpaid principal remaining after making payment t.',
        },
        {
          symbol: '\\text{PRN}_t, \\text{INT}_t',
          fullName: 'Principal Paid and Interest Paid in Period t',
          meaning: 'Breakdown of the level periodic payment PMT into principal reduction and interest expense.',
        },
      ],
      whyNeeded:
        'Unlike interest-only bonds that repay all principal at maturity, residential and commercial mortgages amortize smoothly down to zero (`FV = 0`) over 15 to 30 years. Borrowers, banks, and mortgage-backed securities (MBS) analysts must know how much of each monthly check goes toward interest versus equity build-up (principal repayment).',
      financeDeskScenario:
        'A residential lending desk originates a 30-year USD 300,000 fixed-rate mortgage at a stated annual rate of 6.00% compounded monthly. The loan officer must quote the fixed monthly payment and verify how much principal is retired in Month 1.',
      formulasAndDecoder: [
        {
          label: 'Level Amortizing Payment & Period Breakdown',
          formulaLatex: '\\text{PMT} = \\frac{\\text{PV} \\cdot r}{1 - (1 + r)^{-N}}, \\qquad \\text{INT}_t = \\text{BAL}_{t-1} \\cdot r, \\qquad \\text{PRN}_t = \\text{PMT} - \\text{INT}_t',
          decoder: [
            {
              symbolLatex: 'r = \\frac{r_s}{12}, \\quad N = 12 \\times \\text{Years}',
              fullName: 'Monthly Rate & Total Months',
              explanation: 'For a 30-year 6.00% loan, r = 0.50% per month and N = 360 months.',
            },
            {
              symbolLatex: '\\text{FV} = 0',
              fullName: 'Full Amortization Terminal Condition',
              explanation: 'Zero balance remains after the N-th payment.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm4-ex-mort-pmt',
          title: 'Monthly Payment on a 30-Year Fixed Mortgage',
          given: 'Loan principal PV = USD 300,000, term = 30 years (N = 360 months), stated annual rate = 6.00% (monthly rate r = 0.50%).',
          steps: [
            'Set $r = \\frac{0.06}{12} = 0.005$ and $N = 30 \\times 12 = 360$, with $\\text{FV} = 0$.',
            'Compute level monthly payment: $\\text{PMT} = \\frac{300,000 \\times 0.005}{1 - (1.005)^{-360}} = \\frac{1,500}{1 - 0.1660419} = \\frac{1,500}{0.8339581} = \\text{USD } 1,798.65$.',
          ],
          answer: 'USD 1,798.65',
          numericValue: 1798.651575,
          tolerance: 0.05,
          unit: '$',
          verifyKey: 'm4_ex_mortgage_pmt',
        },
        {
          id: 'm4-ex-mort-prn1',
          title: 'Month-1 Principal Paid in an Amortizing Mortgage',
          given: 'Using the USD 300,000, 6.00%, 30-year mortgage with monthly PMT = USD 1,798.6516, find the principal repaid in Month 1.',
          steps: [
            'Month-1 interest accrues on the full initial balance: $\\text{INT}_1 = 300,000 \\times 0.005 = \\text{USD } 1,500.00$.',
            'Month-1 principal reduction is the remainder of the payment: $\\text{PRN}_1 = 1,798.6516 - 1,500.00 = \\text{USD } 298.65$.',
          ],
          answer: 'USD 298.65',
          numericValue: 298.651575,
          tolerance: 0.05,
          unit: '$',
          verifyKey: 'm4_ex_mortgage_prn1',
        },
      ],
      implicationAndInference:
        'In Month 1 of a 30-year 6% mortgage, 83.4% of the payment is interest (USD 1,500) and only 16.6% retires principal (USD 298.65)! As balance drops each month, interest shrinks and principal repayment accelerates exponentially toward the end of the loan.',
      closestCousinComparison: {
        cousinName: 'Amortizing Loan vs. Interest-Only (Bullet) Bond',
        howTheyDiffer:
          'An amortizing loan sets FV = 0 so principal is gradually repaid inside each PMT; a bullet bond sets FV = Par so PMT covers interest only until maturity.',
        whenToUseWhich:
          'Always verify FV = 0 for mortgages/car loans and FV = Par for corporate/government bonds.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Solve Monthly Mortgage PMT & Month-1 Amortization',
          steps: [
            '2nd -> FV (CLR TVM)',
            '360 N -> 0.5 I/Y -> 300000 PV -> 0 FV -> CPT PMT (displays -1798.6516)',
            '2nd -> PV (AMORT)',
            'P1 = 1 ENTER -> ↓ -> P2 = 1 ENTER',
            '↓ BAL = 299,701.35 -> ↓ PRN = -298.65 -> ↓ INT = -1,500.00',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Forgetting FV = 0 After Solving a Bond Problem',
          description:
            'If you solved a USD 1,000 par bond earlier and forgot to press 2nd CLR TVM (or enter 0 FV), the lingering FV = 1000 corrupts your mortgage PMT!',
        },
      ],
    },
    {
      id: 'perpetuities-and-ggm',
      title: '3. Perpetuities (Delayed Start), Gordon Growth Model & Implied r / g',
      abbreviationsAndSymbols: [
        {
          symbol: 'V_0, V_{t-1}',
          fullName: 'Intrinsic Value at t = 0 or Period (t - 1)',
          meaning: 'Present value of an infinite stream of future dividends evaluated one period before the first dividend in the numerator.',
        },
        {
          symbol: 'D_0, D_1',
          fullName: 'Current Dividend (t = 0) and Next Expected Dividend (t = 1)',
          meaning: 'D_0 was just paid; D_1 = D_0(1 + g) is expected one period from today.',
        },
        {
          symbol: 'g',
          fullName: 'Constant Perpetual Dividend Growth Rate',
          meaning: 'Sustainable annual growth rate of dividends (must satisfy g < r for convergence).',
        },
      ],
      whyNeeded:
        'Preferred stocks pay fixed dividends forever (perpetuities), while mature blue-chip equities are valued assuming dividends grow steadily forever (Gordon Growth Model). Moreover, flipping the GGM formula reveals what total return or growth rate the market price is already baking in.',
      financeDeskScenario:
        'An equity research analyst values two securities: (1) a deferred preferred share promising USD 5.00 per year forever with its FIRST dividend arriving at t = 4 at a 10.00% discount rate; and (2) a mature utility that just paid D0 = USD 2.00, expected to grow at g = 4.00% forever with required return r = 9.00%.',
      formulasAndDecoder: [
        {
          label: 'Perpetuity & Delayed Perpetuity',
          formulaLatex: 'V_0 = \\frac{D_1}{r}, \\qquad V_{t-1} = \\frac{D_t}{r} \\implies V_0 = \\frac{D_t / r}{(1 + r)^{t-1}}',
          decoder: [
            {
              symbolLatex: 't - 1',
              fullName: 'Anchor Period One Step Before First Cash Flow',
              explanation: 'D/r ALWAYS lands one period prior to the first cash flow (e.g., cash flow at t = 4 gives V_3).',
            },
          ],
        },
        {
          label: 'Gordon Growth Model (GGM) & Implied Return / Growth',
          formulaLatex: 'V_0 = \\frac{D_1}{r - g} = \\frac{D_0(1 + g)}{r - g}, \\qquad r = \\frac{D_1}{P_0} + g, \\qquad g = r - \\frac{D_1}{P_0}',
          decoder: [
            {
              symbolLatex: '\\frac{D_1}{P_0}',
              fullName: 'Forward Dividend Yield',
              explanation: 'Next year\'s expected dividend divided by current share price.',
            },
            {
              symbolLatex: 'g',
              fullName: 'Capital Gains Yield (at Equilibrium)',
              explanation: 'When P_0 = V_0, share price grows at the same constant rate g as dividends.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm4-ex-del-perp',
          title: 'Valuing a Delayed Perpetuity Starting at t = 4',
          given: 'A preferred instrument pays D = USD 5.00 per year forever, with the first payment occurring at t = 4. The required annual discount rate is r = 10.00%.',
          steps: [
            'Applying $\\frac{D}{r}$ values the perpetuity one period before the first payment ($t = 4 - 1 = 3$): $V_3 = \\frac{5.00}{0.10} = \\text{USD } 50.00$.',
            'Discount $V_3$ back 3 periods to $t = 0$: $V_0 = \\frac{50.00}{(1.10)^3} = \\frac{50.00}{1.331} = \\text{USD } 37.57$.',
          ],
          answer: 'USD 37.57',
          numericValue: 37.56574,
          tolerance: 0.05,
          unit: '$',
          verifyKey: 'm4_ex_delayed_perp',
        },
        {
          id: 'm4-ex-ggm-val',
          title: 'Gordon Growth Model Using Current Dividend D0',
          given: 'A mature utility stock just paid a dividend of D0 = USD 2.00. Dividends are expected to grow at g = 4.00% perpetually, and required return is r = 9.00%.',
          steps: [
            'Grow $D_0$ by one period to obtain $D_1$: $D_1 = 2.00 \\times (1 + 0.04) = \\text{USD } 2.08$.',
            'Divide by $r - g$: $V_0 = \\frac{2.08}{0.09 - 0.04} = \\frac{2.08}{0.05} = \\text{USD } 41.60$.',
          ],
          answer: 'USD 41.60',
          numericValue: 41.6,
          tolerance: 0.02,
          unit: '$',
          verifyKey: 'm4_ex_ggm',
        },
      ],
      implicationAndInference:
        'Because both perpetuity and GGM formulas contain an implicit one-period lag (t = k - 1), drawing a quick timeline from t = 0 to t = k immediately prevents off-by-one discounting errors. Also notice how sensitive GGM is to small changes in (r - g).',
      closestCousinComparison: {
        cousinName: 'D_0 ("Just Paid") vs. D_1 ("Expected Next Year")',
        howTheyDiffer:
          'D_0 is historical and NOT received by a buyer purchasing the stock today; D_1 = D_0(1 + g) is the first future dividend the buyer receives.',
        whenToUseWhich:
          'Multiply by (1 + g) if the prompt says "just paid / current dividend"; use directly without multiplying if it says "expected next year / at t = 1".',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Delayed Perpetuity (First Payment at t = 4)',
          steps: [
            '5 ÷ 0.10 = 50 (this is V_3)',
            '÷ 1.10 y^x 3 = (displays 37.5657 -> USD 37.57)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Stopping at V3 on a Delayed Perpetuity Starting at t = 4',
          description:
            'D / r gives the value at t = 3 (one period BEFORE the first payment at t = 4), NOT at t = 0 and NOT discounting by 4 periods! Discount V3 back by (1 + r)^3.',
          mistakeId: '2026-12-06-quant-m4a-step-5-q6',
        },
      ],
    },
    {
      id: 'cash-flow-additivity-forwards',
      title: '4. Cash Flow Additivity, Implied Forward Rates & Covered Interest Parity',
      abbreviationsAndSymbols: [
        {
          symbol: 'F_{1,1}',
          fullName: '1-Year Forward Rate Starting 1 Year From Today',
          meaning: 'No-arbitrage 1-year interest rate locked in today for a loan running from t = 1 to t = 2.',
        },
        {
          symbol: 'S_{\\text{P/B}}, F_{\\text{P/B}}',
          fullName: 'Spot and Forward Exchange Rates (Price/Base)',
          meaning: 'Units of Price currency per 1 unit of Base currency today (S) and for future settlement (F).',
        },
        {
          symbol: 'r_{\\text{Price}}, r_{\\text{Base}}',
          fullName: 'Risk-Free Interest Rates in Price and Base Currencies',
          meaning: 'Money-market yields over the forward contract maturity.',
        },
      ],
      whyNeeded:
        'Under the Law of One Price (Cash Flow Additivity), two portfolios generating identical future cash flows must have identical prices today; otherwise a trader could buy the cheap portfolio, short the expensive one, and pocket risk-free money. This single principle derives both the forward yield curve and forward foreign exchange rates.',
      financeDeskScenario:
        'A rates and FX desk observes a 1-year spot rate of 4.00% and a 2-year spot rate of 5.00%, and simultaneously quotes 1-year USD/EUR forward exchange rates where spot USD/EUR = 1.1000 (USD = Price currency, EUR = Base currency), r_USD = 5.00%, and r_EUR = 3.00%.',
      formulasAndDecoder: [
        {
          label: 'Implied Forward Interest Rate F_{1,1}',
          formulaLatex: '(1 + r_2)^2 = (1 + r_1)(1 + F_{1,1}) \\implies F_{1,1} = \\frac{(1 + r_2)^2}{1 + r_1} - 1',
          decoder: [
            {
              symbolLatex: '(1 + r_2)^2',
              fullName: '2-Year Spot Compounding Factor',
              explanation: 'Terminal wealth from locking in the 2-year spot rate directly.',
            },
            {
              symbolLatex: '(1 + r_1)(1 + F_{1,1})',
              fullName: 'Rollover Strategy Compounding Factor',
              explanation: 'Investing for 1 year at r_1 and rolling at forward rate F_{1,1} for Year 2.',
            },
          ],
        },
        {
          label: 'Covered Interest Rate Parity (Price/Base Convention)',
          formulaLatex: 'F_{\\text{P/B}} = S_{\\text{P/B}} \\times \\frac{1 + r_{\\text{Price}}}{1 + r_{\\text{Base}}}',
          decoder: [
            {
              symbolLatex: '1 + r_{\\text{Price}}',
              fullName: 'Price Currency Growth Factor (Numerator)',
              explanation: 'Matches the numerator currency in the Price/Base FX quote.',
            },
            {
              symbolLatex: '1 + r_{\\text{Base}}',
              fullName: 'Base Currency Growth Factor (Denominator)',
              explanation: 'Matches the denominator (1-unit) currency in the Price/Base FX quote.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm4-ex-f11-calc',
          title: 'Extracting Implied 1-Year Forward Rate F_{1,1}',
          given: 'The 1-year spot rate is r1 = 4.00% and the 2-year spot rate is r2 = 5.00% (annual compounding).',
          steps: [
            'Equate the 2-year direct investment to the 1-year + forward rollover: $(1.05)^2 = (1.04)(1 + F_{1,1})$.',
            'Solve for $F_{1,1}$: $F_{1,1} = \\frac{(1.05)^2}{1.04} - 1 = \\frac{1.1025}{1.04} - 1 = 1.060096 - 1 = 6.01\\%$.',
          ],
          answer: '6.01%',
          numericValue: 6.009615,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm4_ex_f11',
        },
        {
          id: 'm4-ex-cirp-calc',
          title: 'No-Arbitrage 1-Year Forward FX Rate (CIRP)',
          given:
            'Spot USD/EUR = 1.1000 (1 EUR costs USD 1.1000, so Price = USD and Base = EUR). 1-year rates are r_USD = 5.00% and r_EUR = 3.00%.',
          steps: [
            'Place the Price currency rate (USD, 5.00%) in the numerator and the Base currency rate (EUR, 3.00%) in the denominator:',
            '$F_{\\text{USD/EUR}} = 1.1000 \\times \\frac{1 + 0.05}{1 + 0.03} = 1.1000 \\times \\frac{1.05}{1.03} = 1.121359$ USD/EUR.',
            'Check direction: USD has the higher interest rate (5% > 3%), so USD buys LESS EUR forward (1 EUR costs more USD: 1.1214 > 1.1000 -> USD trades at a forward discount, EUR at a forward premium).',
          ],
          answer: '1.1214 USD/EUR',
          numericValue: 1.121359,
          tolerance: 0.001,
          unit: 'USD/EUR',
          verifyKey: 'm4_ex_cirp_fx',
        },
      ],
      implicationAndInference:
        'Notice the exact symmetry: if an investor borrows EUR at 3%, converts to USD at 1.10, invests at 5%, and locks in the forward at 1.1214, the extra 2% USD interest yield is completely wiped out by the ~1.94% forward depreciation of USD against EUR.',
      closestCousinComparison: {
        cousinName: 'Spot Rate Averaging vs. Implied Forward Compounding',
        howTheyDiffer:
          '2*r2 - r1 = 6.00% is only a linear approximation of F_{1,1}; exact no-arbitrage requires dividing (1+r2)^2 by (1+r1) and subtracting 1 (6.01%).',
        whenToUseWhich:
          'Always use the exact compounding ratio for forward rate calculations.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Implied Forward Rate F_{1,1}',
          steps: [
            '1.05 x^2 ÷ 1.04 = (displays 1.060096)',
            '- 1 = (displays 0.060096 -> 6.01%)',
          ],
        },
        {
          task: 'Forward FX Rate via CIRP',
          steps: [
            '1.10 × 1.05 ÷ 1.03 = (displays 1.121359)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Flipping Price vs. Base Currency Interest Rates in CIRP',
          description:
            'In CFA notation, A/B means "units of A (Price currency) per 1 unit of B (Base currency)". Always put (1 + r_A) on TOP and (1 + r_B) on BOTTOM!',
        },
      ],
    },
    {
      id: 'binomial-option-pricing',
      title: '5. One-Period Binomial Option Pricing (No-Arbitrage & Risk-Neutral)',
      abbreviationsAndSymbols: [
        {
          symbol: 'u, d',
          fullName: 'Up Factor and Down Factor',
          meaning: 'Gross stock price multipliers S_u / S_0 (u > 1) and S_d / S_0 (d < 1) over one period.',
        },
        {
          symbol: '\\pi',
          fullName: 'Risk-Neutral Probability of an Up Move',
          meaning: 'Synthetic probability that makes the expected stock return equal the risk-free rate under no-arbitrage.',
        },
        {
          symbol: 'c_u, c_d',
          fullName: 'Call Option Payoffs in Up and Down States',
          meaning: 'Intrinsic expiration values max(0, S_u - K) and max(0, S_d - K).',
        },
        {
          symbol: 'K',
          fullName: 'Option Strike (Exercise) Price',
          meaning: 'Contractual price at which a call holder may purchase the underlying asset.',
        },
      ],
      whyNeeded:
        'An option\'s payoff is asymmetric (unlimited upside, zero floor), so you cannot discount its expected payoff using the stock\'s risky cost of capital. By forming a riskless hedge portfolio combining shares and the option—or equivalently using risk-neutral probability pi—no-arbitrage forces a single exact option price today.',
      financeDeskScenario:
        'An equity derivatives structurer prices a 1-period European call option with strike K = USD 105 on a stock trading at S0 = USD 100. Over one period, the stock moves either up to Su = USD 125 (u = 1.25) or down to Sd = USD 80 (d = 0.80), while the 1-period risk-free rate is r_f = 5.00%. (A client believes the true probability of an up move is 70%.)',
      formulasAndDecoder: [
        {
          label: 'Risk-Neutral Probability & Option Valuation',
          formulaLatex: '\\pi = \\frac{(1 + r_f) - d}{u - d}, \\qquad c_0 = \\frac{\\pi c_u + (1 - \\pi) c_d}{1 + r_f}',
          decoder: [
            {
              symbolLatex: 'u = \\frac{S_u}{S_0}, \\quad d = \\frac{S_d}{S_0}',
              fullName: 'Up and Down Price Ratios',
              explanation: 'Notice d < 1 + r_f < u must hold so arbitrage cannot exist.',
            },
            {
              symbolLatex: 'c_u = \\max(0, S_u - K), \\quad c_d = \\max(0, S_d - K)',
              fullName: 'Terminal Call Payoffs',
              explanation: 'For a put option, use p_u = max(0, K - S_u) and p_d = max(0, K - S_d) with the same pi.',
            },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm4-ex-binom-calc',
          title: 'Pricing a 1-Period European Call Option',
          given:
            'S0 = USD 100, Su = USD 125 (u = 1.25), Sd = USD 80 (d = 0.80), strike K = USD 105, and r_f = 5.00% (ignore the subjective 70% probability!).',
          steps: [
            'Compute terminal option payoffs: $c_u = \\max(0, 125 - 105) = \\text{USD } 20.00$; $c_d = \\max(0, 80 - 105) = \\text{USD } 0.00$.',
            'Compute risk-neutral up probability: $\\pi = \\frac{1.05 - 0.80}{1.25 - 0.80} = \\frac{0.25}{0.45} = \\frac{5}{9} \\approx 0.555556$.',
            'Compute $1 - \\pi = \\frac{4}{9} \\approx 0.444444$.',
            'Discount risk-neutral expected payoff at $r_f = 5.00\\%$: $c_0 = \\frac{(5/9)(20) + (4/9)(0)}{1.05} = \\frac{11.111111}{1.05} = \\text{USD } 10.58$.',
          ],
          answer: 'USD 10.58',
          numericValue: 10.582011,
          tolerance: 0.05,
          unit: '$',
          verifyKey: 'm4_ex_binomial_c0',
        },
      ],
      implicationAndInference:
        'Even if two traders disagree completely on whether the stock has a 70% or 30% real-world chance of going up, they MUST agree on USD 10.58—because any other price lets a desk buy/short the option and replicate its exact payoffs using shares and risk-free debt for a guaranteed arbitrage profit.',
      closestCousinComparison: {
        cousinName: 'Risk-Neutral Probability (pi) vs. Real-World Probability (p)',
        howTheyDiffer:
          'Real-world probability reflects actual growth expectations and investor risk appetite; risk-neutral probability pi is an artificial arbitrage-free weight determined strictly by u, d, and r_f.',
        whenToUseWhich:
          'Never plug real-world probabilities into binomial option pricing; always compute pi = [(1+r_f) - d] / (u - d).',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: '1-Period Binomial Call Price',
          steps: [
            '( 1.05 - 0.80 ) ÷ ( 1.25 - 0.80 ) = 0.555556 -> STO 1',
            'RCL 1 × 20 = 11.111111',
            '÷ 1.05 = (displays 10.5820 -> USD 10.58)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Using Subjective Real-World Probability Distractors',
          description:
            'CFA binomial questions frequently state "analysts estimate a 60% probability of an up move" solely as a trap. Discard it immediately and compute pi from u, d, and r_f.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Semiannual Bond YTM',
      formulaLatex: '\\text{YTM} = 2 \\times r_{\\text{semi}}',
      ruleOfThumb: 'Keep P/Y=1, scale N=2*yrs and PMT=cpn/2, then double CPT I/Y.',
    },
    {
      concept: 'Amortizing Mortgage',
      formulaLatex: '\\text{FV} = 0, \\quad \\text{PRN}_t = \\text{PMT} - \\text{INT}_t',
      ruleOfThumb: 'Early payments are mostly interest; use 2nd PV (AMORT).',
    },
    {
      concept: 'Delayed Perpetuity (starts at t=k)',
      formulaLatex: 'V_0 = \\frac{D / r}{(1 + r)^{k - 1}}',
      ruleOfThumb: 'D/r gives V_(k-1), then discount back (k-1) periods.',
    },
    {
      concept: 'Gordon Growth Model',
      formulaLatex: 'V_0 = \\frac{D_0(1+g)}{r - g} = \\frac{D_1}{r - g}',
      ruleOfThumb: 'Always confirm D_0 vs. D_1 before dividing by (r - g).',
    },
    {
      concept: 'Implied Forward Rate F_{1,1}',
      formulaLatex: 'F_{1,1} = \\frac{(1 + r_2)^2}{1 + r_1} - 1',
      ruleOfThumb: 'Equate 2-yr spot compounding to 1-yr spot x forward rollover.',
    },
    {
      concept: 'Covered Interest Parity (P/B)',
      formulaLatex: 'F_{\\text{P/B}} = S_{\\text{P/B}} \\times \\frac{1 + r_P}{1 + r_B}',
      ruleOfThumb: 'Higher-rate currency trades at a forward discount.',
    },
    {
      concept: 'Binomial Option Pricing',
      formulaLatex: '\\pi = \\frac{(1 + r_f) - d}{u - d}, \\quad c_0 = \\frac{\\pi c_u + (1 - \\pi)c_d}{1 + r_f}',
      ruleOfThumb: 'Ignore real-world probabilities; discount at 1 + r_f.',
    },
  ],
  recallQuestions: [
    {
      id: 'm4-rq-1',
      prompt:
        'A perpetuity promises to pay USD 8.00 per year forever, with the first payment occurring at t = 5. If the required annual discount rate is 8.00%, what is the present value today (at t = 0)?',
      hint: 'D / r gives V4 (one period before t = 5), not V0. Discount V4 back 4 periods at 8.00%.',
      choices: ['USD 100.00', 'USD 68.06', 'USD 73.50', 'USD 79.38'],
      correctChoiceIndex: 2,
      correctAnswerDisplay: 'USD 73.50',
      numericValue: 73.502985,
      tolerance: 0.05,
      verifyKey: 'm4_rq_delayed_perp',
      explanation:
        'V4 = D / r = 8.00 / 0.08 = USD 100.00 (valued at t = 4, one period before the first payment at t = 5). Discounting back 4 periods to t = 0 gives V0 = 100.00 / (1.08)^4 = USD 73.50.',
    },
    {
      id: 'm4-rq-2',
      prompt:
        'If the 1-year spot interest rate is 3.50% and the 2-year spot interest rate is 4.50% (annual compounding), what is the implied 1-year forward rate starting one year from today (F_{1,1})?',
      hint: 'Solve (1 + 0.045)^2 = (1 + 0.035)(1 + F_{1,1}).',
      choices: ['5.50%', '5.51%', '4.00%', '5.01%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '5.51%',
      numericValue: 5.509662,
      tolerance: 0.02,
      verifyKey: 'm4_rq_f11',
      explanation:
        'F_{1,1} = (1.045)^2 / 1.035 - 1 = 1.092025 / 1.035 - 1 = 1.055097 - 1 = 5.51% (note: 5.50% is the linear approximation 2 x 4.50% - 3.50%).',
    },
    {
      id: 'm4-rq-3',
      prompt:
        'A stock trades at S0 = USD 50.00. Over one period it will either rise to Su = USD 65.00 or fall to Sd = USD 40.00, while the 1-period risk-free rate is r_f = 4.00%. Analysts estimate a 65% real-world chance of an up move. What is the no-arbitrage value today of a 1-period European call option with strike K = USD 50.00?',
      hint: 'Ignore the 65% subjective probability. Compute u = 65/50 = 1.30, d = 40/50 = 0.80, risk-neutral pi = (1.04 - 0.80)/(1.30 - 0.80), then discount pi*15 / 1.04.',
      choices: ['USD 9.38', 'USD 6.92', 'USD 7.20', 'USD 8.15'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: 'USD 6.92',
      numericValue: 6.923077,
      tolerance: 0.05,
      verifyKey: 'm4_rq_binomial',
      explanation:
        'u = 65/50 = 1.30, d = 40/50 = 0.80. Risk-neutral pi = (1.04 - 0.80)/(1.30 - 0.80) = 0.24 / 0.50 = 0.48. Terminal call payoffs: cu = max(0, 65 - 50) = 15, cd = 0. Option value c0 = (0.48 x 15) / 1.04 = 7.20 / 1.04 = USD 6.92.',
    },
  ],
};
