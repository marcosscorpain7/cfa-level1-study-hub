import type { RichStudyModule } from '../../../types/study';

export const m6: RichStudyModule = {
  id: 'quant-m6',
  subjectId: 'quant',
  code: 'm6',
  displayCode: 'M6',
  title: 'Statistical Distributions for Financial Asset Prices and Returns',
  subtitle:
    'Probability rules, probability-weighted moments (no n−1!), Bayes updating, Uniform/Binomial, Normal & Roy Safety-First, and Lognormal asset prices',
  finTreeTimestamp: '4:03:58 – 5:28:08 (LM4 Parts 1–2, skip Break 4:14:30–4:55:03)',
  widgetIds: ['prob-tree', 'normal-z'],
  bigPictureStory:
    'Every valuation model and risk limit on a trading floor converts uncertainty into probability distributions. Before an earnings release or credit committee vote, analysts assign probabilities to macro regimes (Boom, Base, Recession), compute probability-weighted expected returns and forward variance without falling into sample-data n−1 traps, and dynamically update their conviction via Bayes Theorem the moment new guidance hits the tape. Then, depending on whether you are modeling discrete default counts (Binomial), continuous asset returns (Normal + Roy Safety-First shortfall probability), or bounded-at-zero future equity prices (Lognormal), picking the right distribution keeps you from mispricing tail risk.',
  comparisonTable: {
    title: 'Key Financial Probability Distributions — Side-by-Side Comparison',
    headers: ['Distribution', 'Variable Type & Bounds', 'Key Parameters & Moments', 'Primary Finance Application'],
    rows: [
      [
        'Discrete Uniform',
        'Discrete, finite $n$ outcomes',
        '$p(x) = \\frac{1}{n}$ for each outcome',
        'Equally likely scenario draws or integer roll simulations',
      ],
      [
        'Continuous Uniform $U(a, b)$',
        'Continuous, $a \\le X \\le b$',
        '$f(x) = \\frac{1}{b-a}$; $F(x) = \\frac{x-a}{b-a}$; $P(X=c)=0$',
        'Uninformative prior bounds; random number generation $[0, 1]$',
      ],
      [
        'Binomial $B(n, p)$',
        'Discrete count $x \\in \\{0, \\dots, n\\}$',
        '$E(X) = np$; $\\sigma^2 = np(1-p)$',
        'Number of defaults in $n$ loans or up-moves in binomial tree',
      ],
      [
        'Normal $N(\\mu, \\sigma^2)$',
        'Continuous, $(-\\infty, +\\infty)$',
        'Skew $= 0$, Excess Kurtosis $= 0$; $68/90/95/99\\%$ Z-bands',
        'Continuously compounded asset returns & Roy Safety-First shortfall',
      ],
      [
        'Lognormal',
        'Continuous, strictly $(0, +\\infty)$',
        'Right-skewed, bounded below at $0$; $\\sigma_T = \\sigma\\sqrt{T}$',
        'Future asset/stock prices $S_T = S_0 e^r$ (limited liability)',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'M6 Decision Flowchart: If the Question Says X -> Pick Method Y',
    rules: [
      {
        id: 'm6-rule-add-mult',
        domain: 'Probability & Bayes',
        conceptId: 'm6-prob-axioms-rules',
        ifQuestionSays: 'Find probability of A OR B occurring when both can happen together',
        pickMethod: 'General Addition Rule (subtract joint P(AB))',
        formulaLatex: 'P(A \\text{ or } B) = P(A) + P(B) - P(AB)',
        why: 'Adding P(A) + P(B) double-counts the overlap P(AB) unless events are mutually exclusive (P(AB) = 0).',
        tiTip: 'If events are independent, first compute P(AB) = P(A) * P(B), then subtract P(AB).',
        keyWatchout: 'Mutually exclusive events with positive probabilities are NEVER independent (if A happens, P(B|A) = 0).',
      },
      {
        id: 'm6-rule-prob-var',
        domain: 'Probability & Bayes',
        conceptId: 'm6-prob-weighted-moments',
        ifQuestionSays: 'Given economic states with unequal probabilities P(S_i) and returns R_i, find variance or SD',
        pickMethod: 'Probability-Weighted Variance (NEVER divide by n or n - 1)',
        formulaLatex: '\\sigma^2(X) = \\sum_{i=1}^{k} P(X_i)\\bigl[X_i - E(X)\\bigr]^2',
        why: 'The state probabilities already sum to 1.00 and serve as the weights—there is no sample-size divisor.',
        tiTip: 'Do NOT use DATA/STAT 1-V Sx! Manually compute sum of P_i * (X_i - E(X))^2, then take square root.',
        keyWatchout: 'Exam Trap (Cleared Mistake): Never divide probability-weighted squared deviations by n or (n - 1).',
      },
      {
        id: 'm6-rule-bayes',
        domain: 'Probability & Bayes',
        conceptId: 'm6-total-prob-bayes',
        ifQuestionSays: 'Update prior probability P(Event) after observing a new signal/test P(Info | Event)',
        pickMethod: "Bayes' Formula via Total Probability Rule",
        formulaLatex: 'P(\\text{Event} \\mid \\text{Info}) = \\frac{P(\\text{Info} \\mid \\text{Event}) P(\\text{Event})}{P(\\text{Info})}',
        why: 'Total Probability builds the normalizing denominator P(Info) across all mutually exclusive, exhaustive states.',
        tiTip: 'Store joint target branch in STO 1, add complement branch to get P(Info) in STO 2, then press RCL 1 / RCL 2 =.',
        keyWatchout: 'Never confuse likelihood P(Info | Event) with posterior P(Event | Info)—keep the conditioning bar straight!',
      },
      {
        id: 'm6-rule-binomial',
        domain: 'Distributions & Tail Risk',
        conceptId: 'm6-uniform-binomial',
        ifQuestionSays: 'Probability of exactly x successes out of n independent Bernoulli trials',
        pickMethod: 'Binomial Probability Formula',
        formulaLatex: 'P(X = x) = \\binom{n}{x} p^x (1 - p)^{n - x}',
        why: 'Counts the nCx distinct paths that achieve x successes and multiplies by each path probability.',
        tiTip: 'On TI BA II Plus: n -> 2ND -> + (nCr) -> x -> = to get combinations instantaneously.',
        keyWatchout: 'Watch "at least" or "at most" phrasing—you must sum individual Binomial terms or use 1 - P(complement).',
      },
      {
        id: 'm6-rule-roy-sf',
        domain: 'Distributions & Tail Risk',
        conceptId: 'm6-normal-safety-first',
        ifQuestionSays: 'Pick the portfolio that minimizes probability of falling below a threshold return R_L',
        pickMethod: "Roy's Safety-First Criterion (Highest SF Ratio)",
        formulaLatex: '\\text{SF Ratio} = \\frac{E(R_P) - R_L}{\\sigma_P}, \\qquad P(R_P < R_L) = N(-\\text{SF Ratio})',
        why: 'A higher SF Ratio pushes threshold R_L farther into the left tail (more standard deviations below expected return).',
        tiTip: 'Subtract R_L from E(R_P) first, then divide by sigma_P. Pick the portfolio with the LARGEST SF Ratio.',
        keyWatchout: 'Do not use Rf unless R_L = Rf! Roy SF uses the investor shortfall threshold R_L in the numerator.',
      },
      {
        id: 'm6-rule-lognormal',
        domain: 'Distributions & Tail Risk',
        conceptId: 'm6-lognormal-scaling',
        ifQuestionSays: 'Model future stock prices (limited liability, right-skewed) or scale log-return volatility over T years',
        pickMethod: 'Lognormal Price Distribution & Square-Root-of-Time Scaling',
        formulaLatex: 'S_T = S_0 e^r \\sim \\text{Lognormal}, \\qquad \\sigma_T = \\sigma \\sqrt{T}',
        why: 'Normal continuously compounded returns r imply exponential prices S_T bounded below at 0 and positively skewed.',
        tiTip: 'To scale annual volatility sigma to T years (or fractional year T = 0.25), multiply sigma by sqrt(T), NOT by T.',
        keyWatchout: 'Exam Trap (Cleared Mistake): Returns can be negative (Normal); asset PRICES stop at $0 (Lognormal). Variance scales by T, so SD scales by sqrt(T)!',
      },
    ],
  },
  concepts: [
    {
      id: 'm6-prob-axioms-rules',
      title: '1. Probability Axioms, Random Variables, Addition & Multiplication Rules',
      abbreviationsAndSymbols: [
        {
          symbol: 'PMF / p(x)',
          fullName: 'Probability Mass Function',
          meaning: 'Assigns exact probability P(X = x) to countable discrete outcomes.',
        },
        {
          symbol: 'PDF / f(x)',
          fullName: 'Probability Density Function',
          meaning: 'Density curve for continuous variables; area under curve equals probability, while point P(X = c) = 0.',
        },
        {
          symbol: 'CDF / F(x)',
          fullName: 'Cumulative Distribution Function',
          meaning: 'Gives P(X <= x) for either discrete or continuous random variables.',
        },
        {
          symbol: 'P(A \\mid B)',
          fullName: 'Conditional Probability of A given B',
          meaning: 'Probability that event A occurs given event B has already occurred.',
        },
      ],
      whyNeeded:
        'Multi-factor risk models and scenario trees require combining overlapping market events cleanly. Knowing when probabilities add, when an overlap must be subtracted, and why continuous point probabilities equal zero prevents fundamental modeling errors.',
      financeDeskScenario:
        'An event-driven desk estimates a 40% probability of a central bank rate cut (A), a 55% probability of a tech sector earnings beat (B), and a 25% probability that both occur together. Before pricing a straddle hedge, the trader computes the probability that at least one catalyst triggers.',
      formulasAndDecoder: [
        {
          label: 'Multiplication Rule & Addition Rule',
          formulaLatex: 'P(AB) = P(A \\mid B) P(B), \\qquad P(A \\text{ or } B) = P(A) + P(B) - P(AB)',
          decoder: [
            { symbolLatex: 'P(AB)', fullName: 'Joint Probability', explanation: 'Probability that both A and B happen simultaneously' },
            { symbolLatex: 'P(A \\text{ or } B)', fullName: 'Union Probability', explanation: 'Probability that at least one of A or B occurs' },
          ],
        },
        {
          label: 'Independence Test',
          formulaLatex: 'A \\perp B \\iff P(A \\mid B) = P(A) \\iff P(AB) = P(A) P(B)',
          decoder: [
            { symbolLatex: '\\perp', fullName: 'Statistical Independence', explanation: 'Knowing B occurred does not change the odds of A' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm6-ex-addition-rule',
          title: 'General Addition Rule for Overlapping Market Catalysts',
          given:
            'P(Rate Cut) = 0.40, P(Earnings Beat) = 0.55, and joint probability P(Rate Cut and Earnings Beat) = 0.25. Find the probability that at least one catalyst occurs.',
          steps: [
            'Apply the General Addition Rule: $P(A \\text{ or } B) = P(A) + P(B) - P(AB)$.',
            'Substitute values: $0.40 + 0.55 - 0.25 = 0.95 - 0.25 = 0.70$.',
            'Note check on independence: $P(A)\\cdot P(B) = 0.40 \\times 0.55 = 0.22 \\ne 0.25$, so the two events are slightly positively dependent.',
          ],
          answer: '0.70 (70.0%)',
          numericValue: 0.7,
          tolerance: 0.001,
          unit: 'probability',
          verifyKey: 'm6_ex_addition_rule',
        },
      ],
      implicationAndInference:
        'For any continuous random variable (such as Normal or Lognormal returns), the probability of hitting any exact single value is strictly 0, so P(X <= x) = P(X < x). For discrete variables, <= versus < matters enormously because P(X = x) > 0.',
      closestCousinComparison: {
        cousinName: 'Mutually Exclusive vs. Independent Events',
        howTheyDiffer:
          'Mutually exclusive means P(AB) = 0 (cannot happen together). Independent means P(AB) = P(A) * P(B) (one tells you nothing about the other).',
        whenToUseWhich:
          'Never treat mutually exclusive events with non-zero probabilities as independent—they are maximally dependent because seeing A guarantees B did not happen!',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Verify Union & Joint Probabilities',
          steps: [
            'Compute P(A) + P(B) - P(AB) directly in AOS mode',
            'To test independence: compute P(A) * P(B) and compare to given P(AB)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Forgetting to Subtract P(AB) or Equating Independence with Mutual Exclusivity',
          description:
            'Always check if P(AB) is non-zero before adding probabilities. Two positive-probability events cannot be both mutually exclusive and independent.',
        },
      ],
    },
    {
      id: 'm6-prob-weighted-moments',
      title: '2. Probability-Weighted Expected Value, Variance & Standard Deviation',
      abbreviationsAndSymbols: [
        {
          symbol: 'E(X)',
          fullName: 'Probability-Weighted Expected Value',
          meaning: 'Sum of each outcome multiplied by its probability weight.',
        },
        {
          symbol: '\\sigma^2(X)',
          fullName: 'Probability-Weighted Variance',
          meaning: 'Sum of squared deviations from E(X), each weighted directly by P(X_i).',
        },
      ],
      whyNeeded:
        'Forward-looking scenario analysis does not give you historical equal-weight observations—it gives you asymmetric macro probabilities (e.g., 30% Bull, 50% Base, 20% Bear). Using sample n − 1 formulas on probability models produces mathematically invalid variance.',
      financeDeskScenario:
        'An equity analyst models a cyclical industrial stock across three macro scenarios: 30% Bull (+22%), 50% Base (+10%), and 20% Bear (−8%). She needs the exact forward expected return and forward standard deviation for an options volatility comparison.',
      formulasAndDecoder: [
        {
          label: 'Probability-Weighted Expected Return & Variance',
          formulaLatex: 'E(X) = \\sum_{i=1}^{k} P(X_i) X_i, \\qquad \\sigma^2(X) = \\sum_{i=1}^{k} P(X_i)\\bigl[X_i - E(X)\\bigr]^2',
          decoder: [
            { symbolLatex: 'P(X_i)', fullName: 'State Probability', explanation: 'Must satisfy 0 <= P(X_i) <= 1 and sum to 1.00' },
            { symbolLatex: 'X_i - E(X)', fullName: 'Deviation from Expected Value', explanation: 'Distance of scenario i from the probability-weighted mean' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm6-ex-prob-sd',
          title: 'Scenario-Weighted Expected Return & Standard Deviation (No n−1!)',
          given:
            'Scenarios for Stock K: Bull (prob 0.30, return +22%), Base (prob 0.50, return +10%), Bear (prob 0.20, return -8%). Compute standard deviation sigma(R).',
          steps: [
            'Expected return: $E(R) = 0.30(22) + 0.50(10) + 0.20(-8) = 6.6 + 5.0 - 1.6 = 10.0\\%$.',
            'Squared deviations multiplied by probabilities: Bull: $0.30(22 - 10)^2 = 0.30(144) = 43.2$; Base: $0.50(10 - 10)^2 = 0$; Bear: $0.20(-8 - 10)^2 = 0.20(324) = 64.8$.',
            'Sum to get Variance (do NOT divide by $n$ or $n - 1$): $\\sigma^2 = 43.2 + 0 + 64.8 = 108.0 \\% ^2$.',
            'Take square root: $\\sigma = \\sqrt{108.0} = 10.3923\\%$.',
          ],
          answer: '10.39%',
          numericValue: 10.3923,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm6_ex_prob_sd',
        },
      ],
      implicationAndInference:
        'Notice that if all k states had equal probability 1/k, the formula reduces to dividing by k (population variance), NEVER k − 1. Anytime probabilities are explicitly given and sum to 1, your denominator is effectively 1.',
      closestCousinComparison: {
        cousinName: 'Probability-Weighted Variance vs. Historical Sample Variance',
        howTheyDiffer:
          'Probability-weighted variance uses forward probabilities P(X_i) summing to 1 (no n-1). Historical sample variance uses n past data points with equal 1/n weight and divides by (n - 1).',
        whenToUseWhich:
          'Use probability-weighted variance whenever a probability table or tree is given; use Sx (n - 1) only for unweighted historical observations.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Probability-Weighted Variance Cleanly Without 1-V',
          steps: [
            'First compute E(X) = P1*X1 + P2*X2 + P3*X3 -> STO 1',
            'Compute P1 * ( X1 - RCL 1 ) x^2 + P2 * ( X2 - RCL 1 ) x^2 + P3 * ( X3 - RCL 1 ) x^2 =',
            'Result is Variance sigma^2 (never divide by n-1!); press sqrt for SD',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Cleared Mistake Alert: Dividing Probability-Weighted Variance by n − 1',
          description:
            'In Step 9 Q3, dividing probability-weighted variance by n - 1 = 2 caused an immediate trap error (8.83% instead of 12.49%). When outcomes are ALREADY weighted by probabilities summing to 1, NEVER divide by n or n - 1 and NEVER use TI 1-V Sx!',
          mistakeId: '2026-12-13-quant-m6a-step-9-q3',
        },
      ],
    },
    {
      id: 'm6-total-prob-bayes',
      title: "3. Total Probability Rule, Conditional Expectation & Bayes' Formula",
      abbreviationsAndSymbols: [
        {
          symbol: 'P(A \\mid S_i)',
          fullName: 'Conditional Probability given State S_i',
          meaning: 'Likelihood of event A occurring within mutually exclusive regime S_i.',
        },
        {
          symbol: 'E(X \\mid S_i)',
          fullName: 'Conditional Expected Value',
          meaning: 'Expected value of X inside regime S_i.',
        },
      ],
      whyNeeded:
        'Markets run on information arrival: an analyst starts with a base-rate prior (e.g., 25% chance a firm gets a credit upgrade), observes a new earnings beat, and must rationally revise that probability upward using Bayes Theorem rather than anchoring on gut feel.',
      financeDeskScenario:
        'A credit analyst estimates a 25% prior probability that an issuer receives a rating upgrade. Historically, 80% of upgraded issuers beat consensus EBITDA, whereas only 20% of non-upgraded issuers beat. When the company reports an EBITDA beat today, the analyst updates the upgrade probability to 57.14%.',
      formulasAndDecoder: [
        {
          label: "Total Probability Rule & Bayes' Theorem",
          formulaLatex: 'P(B) = \\sum_{i=1}^{k} P(B \\mid A_i) P(A_i), \\qquad P(A_1 \\mid B) = \\frac{P(B \\mid A_1) P(A_1)}{P(B)}',
          decoder: [
            { symbolLatex: 'P(A_1)', fullName: 'Prior Probability', explanation: 'Initial probability before observing signal B' },
            { symbolLatex: 'P(B \\mid A_1)', fullName: 'Likelihood', explanation: 'Probability of observing signal B if state A_1 is true' },
            { symbolLatex: 'P(B)', fullName: 'Unconditional Signal Probability', explanation: 'Total probability of signal B across all states' },
            { symbolLatex: 'P(A_1 \\mid B)', fullName: 'Posterior Probability', explanation: 'Updated probability of A_1 after observing signal B' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm6-ex-bayes',
          title: "Bayesian Posterior Update After an Earnings Beat",
          given:
            'Prior P(Upgrade) = 0.25, so P(No Upgrade) = 0.75. Conditional likelihoods: P(Beat | Upgrade) = 0.80 and P(Beat | No Upgrade) = 0.20. Given an Earnings Beat occurred, calculate the posterior P(Upgrade | Beat) in %.',
          steps: [
            'Target joint branch (numerator): $P(\\text{Beat and Upgrade}) = P(\\text{Beat} \\mid \\text{Upgrade}) P(\\text{Upgrade}) = 0.80 \\times 0.25 = 0.20$. (Store in `STO 1`.)',
            'Other joint branch: $P(\\text{Beat and No Upgrade}) = 0.20 \\times 0.75 = 0.15$.',
            'Total Probability denominator: $P(\\text{Beat}) = 0.20 + 0.15 = 0.35$. (Store in `STO 2`.)',
            'Bayes posterior: $P(\\text{Upgrade} \\mid \\text{Beat}) = \\frac{0.20}{0.35} = \\frac{4}{7} \\approx 0.571429 = 57.14\\%$.',
          ],
          answer: '57.14%',
          numericValue: 57.1429,
          tolerance: 0.05,
          unit: '%',
          verifyKey: 'm6_ex_bayes',
        },
      ],
      implicationAndInference:
        'Notice how base rates dominate: even with an 80%-accurate signal, a low 25% prior caps the posterior at 57.14% rather than 80%. Ignoring the prior (base-rate fallacy) is a classic behavioral and exam mistake.',
      closestCousinComparison: {
        cousinName: 'Total Probability Rule vs. Bayes Formula',
        howTheyDiffer:
          'Total Probability moves forward from priors to unconditional P(Info). Bayes Formula flips the conditioning direction backward from observed Info to updated P(Event | Info).',
        whenToUseWhich:
          'You always compute Total Probability first as the denominator inside Bayes Formula.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Bayes Formula with STO 1 / STO 2 Zero-Rounding Precision',
          steps: [
            'Compute P(Info | Event) * P(Event) -> = -> STO 1',
            'Compute P(Info | Not Event) * P(Not Event) -> = -> + -> RCL 1 -> = -> STO 2',
            'Press RCL 1 / RCL 2 = (multiply by 100 for %)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Confusing P(Signal | Event) with P(Event | Signal)',
          description:
            'Always draw a 2-stage probability tree (or use the Probability Tree widget) from Prior Event -> Signal. Multiply across branches for joint probabilities, sum matching signal tips for P(Signal), then divide.',
        },
      ],
    },
    {
      id: 'm6-uniform-binomial',
      title: '4. Uniform Distribution & Binomial Distribution',
      abbreviationsAndSymbols: [
        {
          symbol: 'U(a, b)',
          fullName: 'Continuous Uniform Distribution',
          meaning: 'Flat probability density between lower bound a and upper bound b.',
        },
        {
          symbol: 'B(n, p)',
          fullName: 'Binomial Distribution',
          meaning: 'Counts x successes in n independent Bernoulli trials, each with success probability p.',
        },
      ],
      whyNeeded:
        'Continuous Uniform distributions model flat range assumptions (such as takeover bids uniformly spread between $40 and $50, or Monte Carlo random draws), whereas the Binomial distribution prices discrete binary paths—both default counts in a loan book and multi-period option trees.',
      financeDeskScenario:
        'A high-yield credit PM holds 5 independent speculative-grade bonds, each with a 40% probability of covenant breach over a 3-year recession window. She uses the Binomial formula to find the exact probability that 3 out of 5 bonds breach.',
      formulasAndDecoder: [
        {
          label: 'Continuous Uniform & Binomial Formulas',
          formulaLatex: 'P(x_1 \\le X \\le x_2) = \\frac{x_2 - x_1}{b - a}, \\qquad P(X = x) = \\binom{n}{x} p^x (1 - p)^{n - x}',
          decoder: [
            { symbolLatex: 'b - a', fullName: 'Uniform Support Width', explanation: 'Total length of the interval [a, b]' },
            { symbolLatex: '\\binom{n}{x}', fullName: 'Binomial Coefficient (nCr)', explanation: 'Number of combinations choosing x successes from n trials' },
            { symbolLatex: 'np,\\; np(1-p)', fullName: 'Binomial Mean & Variance', explanation: 'Expected count of successes and variance of count' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm6-ex-uniform',
          title: 'Continuous Uniform Interval Probability',
          given:
            'Annual return X follows a Continuous Uniform distribution U(4%, 20%). Find P(10% <= X <= 14%) in %.',
          steps: [
            'Height of PDF: $f(x) = \\frac{1}{20 - 4} = \\frac{1}{16}$.',
            'Interval probability: $P(10\\% \\le X \\le 14\\%) = \\frac{14 - 10}{20 - 4} = \\frac{4}{16} = 0.25 = 25.0\\%$.',
          ],
          answer: '25.00%',
          numericValue: 25.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm6_ex_uniform',
        },
        {
          id: 'm6-ex-binomial',
          title: 'Exact Binomial Probability Using nCr',
          given:
            'Out of n = 5 independent loans, each has default probability p = 0.40. Find the exact probability of x = 3 defaults in %.',
          steps: [
            'Combinations: $\\binom{5}{3} = \\frac{5!}{3!2!} = 10$.',
            'Single-path probability: $(0.40)^3 (0.60)^2 = 0.064 \\times 0.36 = 0.02304$.',
            'Multiply: $P(X = 3) = 10 \\times 0.02304 = 0.2304 = 23.04\\%$.',
          ],
          answer: '23.04%',
          numericValue: 23.04,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm6_ex_binomial',
        },
      ],
      implicationAndInference:
        'For a Binomial variable, notice the mean np and variance np(1 - p) require no distribution tables. When n is large and p is near 0.5, the Binomial bell approximates a Normal curve.',
      closestCousinComparison: {
        cousinName: 'Discrete Uniform vs. Continuous Uniform',
        howTheyDiffer:
          'Discrete Uniform has countable points (like rolling a 6-sided die: P(X=3) = 1/6). Continuous Uniform has uncountable points (P(X=3) = 0; only intervals have positive probability).',
        whenToUseWhich:
          'Check whether outcomes are integers/discrete steps or any real number across an interval [a, b].',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute Binomial Probability via nCr Key',
          steps: [
            'Compute combinations: 5 -> 2ND -> + (nCr) -> 3 -> = (shows 10)',
            'Multiply by p^x: * 0.4 y^x 3 =',
            'Multiply by (1-p)^(n-x): * 0.6 y^x 2 = (shows 0.2304)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Misreading "At Least" vs. "Exactly" in Binomial Questions',
          description:
            '"Exactly 3" means one term P(X=3). "At most 1" means P(X=0) + P(X=1). "At least 1" is fastest via complement: 1 - P(X=0).',
        },
      ],
    },
    {
      id: 'm6-normal-safety-first',
      title: "5. Normal Distribution, Z-Score Benchmarks & Roy's Safety-First Criterion",
      abbreviationsAndSymbols: [
        {
          symbol: 'Z',
          fullName: 'Standard Normal Random Variable',
          meaning: 'Number of standard deviations an observation X lies above or below the mean mu.',
        },
        {
          symbol: '\\text{SF Ratio}',
          fullName: "Roy's Safety-First Ratio",
          meaning: 'Standardized distance between expected portfolio return and minimum threshold R_L.',
        },
        {
          symbol: 'R_L',
          fullName: 'Minimum Threshold / Disaster Return Level',
          meaning: 'Floor return below which a portfolio suffers an unacceptable shortfall.',
        },
      ],
      whyNeeded:
        'Standardizing any Normal return onto the universal N(0, 1) Z-scale lets you read tail probabilities and confidence bands immediately. Roy Safety-First turns that Z-score directly into portfolio selection: maximizing SF Ratio minimizes the probability of breaching a client shortfall floor.',
      financeDeskScenario:
        'A pension fiduciary must ensure annual portfolio returns do not drop below R_L = 4.0% to meet benefit payouts. Portfolio Manager X proposes a balanced allocation with E(R) = 11.5% and sigma = 10.0%, delivering an SF Ratio of 0.75 (shortfall probability = N(-0.75) = 22.66%).',
      formulasAndDecoder: [
        {
          label: "Z-Score Standardization & Roy's Safety-First Ratio",
          formulaLatex: 'Z = \\frac{X - \\mu}{\\sigma}, \\qquad \\text{SF Ratio} = \\frac{E(R_P) - R_L}{\\sigma_P}, \\qquad P(R_P < R_L) = N(-\\text{SF Ratio})',
          decoder: [
            { symbolLatex: '\\mu, \\sigma', fullName: 'Mean & Standard Deviation', explanation: 'Completely specify any univariate Normal distribution' },
            { symbolLatex: 'R_L', fullName: 'Threshold Return', explanation: 'Target floor return in Roy Safety-First (not necessarily Rf)' },
            { symbolLatex: 'N(-\\text{SF})', fullName: 'Left-Tail Shortfall Probability', explanation: 'Normal CDF evaluated at minus SF Ratio' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm6-ex-roy-sf',
          title: "Computing Roy's Safety-First Ratio",
          given:
            'Portfolio P has E(R_P) = 11.5% and sigma_P = 10.0%. Minimum acceptable threshold R_L = 4.0%. Compute Roy Safety-First Ratio.',
          steps: [
            'Subtract threshold from expected return: $E(R_P) - R_L = 11.5\\% - 4.0\\% = 7.5\\%$.',
            'Divide by portfolio standard deviation: $\\text{SF Ratio} = \\frac{7.5\\%}{10.0\\%} = 0.75$.',
            'Interpretation: $R_L = 4.0\\%$ lies $0.75$ standard deviations below the mean ($Z = -0.75$), giving a shortfall probability of $N(-0.75) \\approx 22.66\\%$.',
          ],
          answer: '0.75',
          numericValue: 0.75,
          tolerance: 0.005,
          unit: 'ratio',
          verifyKey: 'm6_ex_roy_sf',
        },
      ],
      implicationAndInference:
        'Memorize the four golden two-tailed Normal confidence bands: 68% = +/-1.00 sigma, 90% = +/-1.65 sigma, 95% = +/-1.96 sigma, 99% = +/-2.58 sigma. A multivariate Normal portfolio of N assets requires N means, N variances, and N(N-1)/2 covariances.',
      closestCousinComparison: {
        cousinName: "Roy's Safety-First Ratio vs. Sharpe Ratio",
        howTheyDiffer:
          'Sharpe Ratio puts the risk-free rate Rf in the numerator. Roy SF Ratio puts the investor threshold floor R_L in the numerator.',
        whenToUseWhich:
          'They rank portfolios identically ONLY when R_L = Rf; whenever a client specifies a custom shortfall floor R_L (like 0% or 4%), use Roy SF Ratio.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Roy Safety-First & Z-Score Calculation',
          steps: [
            'Enter E(R_P) -> - R_L -> = (or X - mu)',
            'Press / sigma_P = to read SF Ratio (or Z-score)',
            'Higher SF Ratio = lower shortfall probability P(R_P < R_L)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Two-Tailed vs. One-Tailed Z-Table Confusion',
          description:
            '90% two-tailed leaves 5% in EACH tail (Z = 1.65). A 95% ONE-tailed right/left cutoff ALSO leaves 5% in one tail (Z = 1.65), whereas 95% TWO-tailed leaves 2.5% per tail (Z = 1.96). Always sketch the bell curve!',
        },
      ],
    },
    {
      id: 'm6-lognormal-scaling',
      title: '6. Lognormal Distribution (Asset Prices) & Square-Root-of-Time Volatility',
      abbreviationsAndSymbols: [
        {
          symbol: 'S_T',
          fullName: 'Future Asset Price at Horizon T',
          meaning: 'Modelled as S_0 * e^r, bounded strictly above 0 (limited liability).',
        },
        {
          symbol: '\\sigma_T',
          fullName: 'T-Period Volatility of Continuously Compounded Returns',
          meaning: 'Scales linearly with the square root of time T under i.i.d. returns.',
        },
      ],
      whyNeeded:
        'A Normal distribution allows outcomes down to negative infinity—fine for log returns, impossible for equity prices because shareholders have limited liability and a stock cannot fall below $0. Lognormality bridges Normal log returns to strictly positive, right-skewed asset prices.',
      financeDeskScenario:
        'A derivatives structurer simulates a stock whose continuously compounded annual returns are Normal with annual volatility 24%. Before pricing a 3-month (T = 0.25 year) barrier note, she scales volatility via sqrt(0.25) = 0.50 to obtain quarterly log-return volatility of 12.0%.',
      formulasAndDecoder: [
        {
          label: 'Lognormal Price Relation & Multi-Period Volatility Scaling',
          formulaLatex: 'S_T = S_0 e^{r_{0,T}}, \\qquad \\sigma_T = \\sigma_{\\text{annual}} \\sqrt{T}',
          decoder: [
            { symbolLatex: 'r_{0,T}', fullName: 'Continuously Compounded Return', explanation: 'Assumed Normally distributed; can take negative values' },
            { symbolLatex: 'S_T', fullName: 'Ending Stock Price', explanation: 'Lognormal, bounded below at 0, positively (right) skewed' },
            { symbolLatex: '\\sqrt{T}', fullName: 'Square Root of Time Factor', explanation: 'Because variance scales linearly with T, SD scales with sqrt(T)' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm6-ex-lognormal-vol',
          title: 'Scaling Annual Log-Return Volatility to a Quarterly Horizon',
          given:
            'Continuously compounded annual stock returns follow a Normal distribution with annual volatility 24.0%. Calculate the volatility over T = 0.25 years (one quarter).',
          steps: [
            'Under i.i.d. log returns, variance scales with $T$: $\\sigma_T^2 = \\sigma^2 \\cdot T$.',
            'Therefore standard deviation scales with $\\sqrt{T}$: $\\sigma_{0.25} = 24.0\\% \\times \\sqrt{0.25} = 24.0\\% \\times 0.50 = 12.0\\%$.',
          ],
          answer: '12.00%',
          numericValue: 12.0,
          tolerance: 0.01,
          unit: '%',
          verifyKey: 'm6_ex_lognormal_vol',
        },
      ],
      implicationAndInference:
        'Anchor the asymmetry forever: RETURNS are Normal (can be negative, symmetric); PRICES are Lognormal (stop at $0, right-skewed). And volatility scales with sqrt(T), never linearly with T.',
      closestCousinComparison: {
        cousinName: 'Normal Distribution vs. Lognormal Distribution',
        howTheyDiffer:
          'Normal is symmetric on (-infinity, +infinity) and models continuously compounded returns. Lognormal is positively skewed on (0, +infinity) and models future asset prices.',
        whenToUseWhich:
          'Pick Normal when modeling log returns (or Monte Carlo return innovations); pick Lognormal when modeling future asset/stock prices.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Scale Volatility by Square Root of Time',
          steps: [
            'Enter horizon T (e.g. 0.25 or 3/12 =) -> press sqrt',
            'Press * annual sigma = (e.g. 0.5 * 24 = 12%)',
          ],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Cleared Mistake Alert: Reversing Normal Returns and Lognormal Prices',
          description:
            'In Step 10 Q5, initially picking the right answer and then switching swapped returns and prices. Anchor permanently: stock RETURNS can be negative -> Normal; stock PRICES hit a floor at $0 (limited liability) -> Lognormal (bounded at 0, right-skewed).',
          mistakeId: '2026-12-20-quant-m6b-step-10-q5',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'General Addition & Independence',
      formulaLatex: 'P(A\\text{ or }B) = P(A) + P(B) - P(AB)',
      ruleOfThumb: 'Mutually exclusive (P(AB)=0) is NEVER independent for P>0 events.',
    },
    {
      concept: 'Probability-Weighted Variance',
      formulaLatex: '\\sigma^2(X) = \\sum P(X_i)[X_i - E(X)]^2',
      ruleOfThumb: 'Probabilities sum to 1—NEVER divide by n or n-1; no TI 1-V Sx!',
    },
    {
      concept: "Bayes' Formula",
      formulaLatex: 'P(A \\mid B) = \\frac{P(B \\mid A) P(A)}{P(B)}',
      ruleOfThumb: 'Use STO 1 for target joint branch, STO 2 for Total P(B), RCL 1 / RCL 2.',
    },
    {
      concept: 'Uniform & Binomial',
      formulaLatex: 'P(X=x) = \\binom{n}{x} p^x (1-p)^{n-x}',
      ruleOfThumb: 'Continuous P(X=c) = 0; TI BA II Plus nCr is 2ND -> +.',
    },
    {
      concept: "Normal & Roy's Safety-First",
      formulaLatex: '\\text{SF} = \\frac{E(R_P) - R_L}{\\sigma_P}',
      ruleOfThumb: 'Z bands: 68%(1.00), 90%(1.65), 95%(1.96), 99%(2.58). Highest SF wins.',
    },
    {
      concept: 'Lognormal & Time Scaling',
      formulaLatex: 'S_T = S_0 e^r,\\; \\sigma_T = \\sigma\\sqrt{T}',
      ruleOfThumb: 'Returns = Normal; Prices = Lognormal (>=0, right-skewed). SD scales by sqrt(T).',
    },
  ],
  recallQuestions: [
    {
      id: 'm6-rq-1',
      prompt:
        'An analyst estimates a 10% prior probability that a bond defaults. If a bond defaults, the probability it receives a prior credit downgrade is 90%. If it does not default, the probability of a downgrade is 10%. Given a downgrade just occurred, what is the updated probability of default?',
      hint: 'Build both joint branches for Downgrade, sum them for P(Downgrade), then divide the Default branch by P(Downgrade).',
      choices: ['10.00%', '50.00%', '81.00%', '90.00%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '50.00%',
      numericValue: 50.0,
      tolerance: 0.01,
      explanation:
        'Target joint branch: P(Downgrade and Default) = 0.90 * 0.10 = 0.09 (STO 1). Other branch: P(Downgrade and No Default) = 0.10 * 0.90 = 0.09. Total P(Downgrade) = 0.09 + 0.09 = 0.18 (STO 2). Posterior = 0.09 / 0.18 = 0.50 = 50.00%.',
      verifyKey: 'm6_rq_bayes',
    },
    {
      id: 'm6-rq-2',
      prompt:
        'A stock has three forward scenarios: Boom (25% probability, +24% return), Normal (50% probability, +12% return), and Recession (25% probability, 0% return). What is its forward standard deviation?',
      hint: 'Compute E(R) first, then sum P_i * (R_i - E(R))^2 without dividing by n or n - 1!',
      choices: ['6.00%', '8.49%', '10.39%', '12.00%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '8.49%',
      numericValue: 8.4853,
      tolerance: 0.02,
      explanation:
        'E(R) = 0.25(24) + 0.50(12) + 0.25(0) = 12.0%. Variance = 0.25(24 - 12)^2 + 0.50(12 - 12)^2 + 0.25(0 - 12)^2 = 36 + 0 + 36 = 72. SD = sqrt(72) = 8.4853% (~8.49%). (Dividing by n-1=2 wrongly gives 6.00%.)',
      verifyKey: 'm6_rq_prob_sd',
    },
    {
      id: 'm6-rq-3',
      prompt:
        'A pension portfolio has an expected return of 13.5% and standard deviation of 8.0%, while the minimum acceptable threshold return R_L is 3.5% (risk-free rate is 2.0%). What is Roy Safety-First Ratio for this portfolio?',
      hint: 'Use threshold R_L = 3.5% in the numerator, NOT Rf = 2.0%.',
      choices: ['1.00', '1.25', '1.44', '1.69'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '1.25',
      numericValue: 1.25,
      tolerance: 0.01,
      explanation:
        'Roy Safety-First Ratio = (E(R_P) - R_L) / sigma_P = (13.5% - 3.5%) / 8.0% = 10.0% / 8.0% = 1.25. Using Rf instead of R_L is a common distractor trap.',
      verifyKey: 'm6_rq_roy_sf',
    },
  ],
};
