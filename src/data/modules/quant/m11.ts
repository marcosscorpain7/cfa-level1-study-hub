import type { RichStudyModule } from '../../../types/study';

export const m11: RichStudyModule = {
  id: 'quant-m11',
  subjectId: 'quant',
  code: 'm11',
  displayCode: 'M11',
  title: 'Introduction to Financial Data Science',
  subtitle:
    'Big Data (4 Vs & alternative data), Machine Learning paradigms (supervised, unsupervised, reinforcement), Train/Validation/Test splits & overfitting, Confusion Matrix (Precision, Recall, F1 & Accuracy Trap), NLP/LLMs/RAG & AI risks, and FinTech applications',
  finTreeTimestamp: '2027 CFA LES Only (Not in 2026 FinTree Video)',
  widgetIds: [],
  bigPictureStory:
    'For decades, financial analysts relied on clean rows and columns inside quarterly spreadsheets. Today, an investment desk also faces a firehose of real-time data—earnings call transcripts, satellite photos of retail parking lots, credit-card receipts, and news feeds. Financial Data Science is the toolkit that turns that messy firehose into repeatable investment signals: Big Data describes the raw ingredients, Machine Learning (ML) learns patterns without hand-coded rules, validation splits and confusion matrices keep analysts from fooling themselves, Large Language Models (LLMs) read unstructured text at scale, and FinTech packages those capabilities into robo-advisors, risk monitors, and automated trading systems. Unlike earlier Quant modules, M11 is mostly conceptual—focused on knowing which tool fits which finance job and where models fail.',
  comparisonTable: {
    title: 'Four Core AI & Machine Learning Approaches — Side-by-Side',
    headers: ['Approach', 'Labels Needed?', 'Core Goal', 'Classic Examples', 'Finance Desk Use Case'],
    rows: [
      [
        'Supervised Learning',
        'Yes (known target $Y$)',
        'Predict a number (regression) or category (classification) from inputs $X$',
        'Linear/logistic regression, decision trees, random forests',
        'Predicting corporate bond default (yes/no) or next-quarter EPS',
      ],
      [
        'Unsupervised Learning',
        'No (inputs $X$ only)',
        'Discover hidden structure, peer groups, or key drivers',
        'K-means clustering, PCA (Principal Component Analysis)',
        'Grouping 600 stocks into risk-factor peer clusters',
      ],
      [
        'Reinforcement Learning (RL)',
        'No static labels (rewards)',
        'Learn optimal sequential actions via trial-and-error feedback',
        'Q-learning, policy-gradient agents',
        'Optimizing multi-hour trade execution to minimize slippage',
      ],
      [
        'LLMs / Generative AI',
        'Pre-trained on massive text',
        'Understand, summarize, extract, or generate unstructured text',
        'Transformer models, RAG (Retrieval-Augmented Generation)',
        'Summarizing 10-K filings & scoring earnings-call sentiment',
      ],
    ],
  },
  decisionFlowchart: {
    title: 'M11 Decision Flowchart: If the Question Says X -> Pick Concept Y',
    rules: [
      {
        id: 'm11-rule-bigdata',
        domain: 'Data Science & AI',
        conceptId: 'm11-big-data-alt-data',
        ifQuestionSays: 'Describe satellite photos, social-media posts, or real-time card feeds used for alpha research',
        pickMethod: 'Big Data 4 Vs & Alternative Data Sources (Unstructured / Semi-Structured)',
        formulaLatex: '\\text{4 Vs}: \\; \\text{Volume, Velocity, Variety, Veracity}',
        why: 'Volume (size), Velocity (speed), Variety (text/image/table formats), and Veracity (trustworthiness/noise) distinguish big data from traditional spreadsheets.',
        tiTip: 'Conceptual question—no calculator needed; check whether data comes from Individuals, Business Processes, or Sensors.',
        keyWatchout: 'Veracity matters most in finance: noisy or biased alternative data leads directly to bad signals.',
      },
      {
        id: 'm11-rule-paradigm',
        domain: 'Data Science & AI',
        conceptId: 'm11-ml-paradigms',
        ifQuestionSays: 'Predict labeled defaults/returns vs. cluster unlabeled stocks vs. adapt trade execution from feedback',
        pickMethod: 'Supervised (labeled) / Unsupervised (unlabeled) / Reinforcement Learning (rewards)',
        formulaLatex: '\\text{Labeled } Y \\Rightarrow \\text{Supervised}, \\quad \\text{No } Y \\Rightarrow \\text{Unsupervised}, \\quad \\text{Reward} \\Rightarrow \\text{RL}',
        why: 'The single fastest way to classify any ML question is to check whether historical target labels exist.',
        tiTip: 'Regression predicts continuous numbers; Classification predicts categories (e.g., buy/hold/sell or default/no-default).',
        keyWatchout: 'Clustering similar stocks with no target outcome is ALWAYS Unsupervised—even if financial ratios look structured.',
      },
      {
        id: 'm11-rule-split',
        domain: 'Data Science & AI',
        conceptId: 'm11-validation-overfitting',
        ifQuestionSays: 'Prevent overfitting, tune hyperparameters, or report honest out-of-sample model performance',
        pickMethod: '3-Way Data Split (Training / Validation / Vaulted Test) — Chronological for Time Series',
        formulaLatex: '\\text{Generalization Gap} = \\text{Validation Error} - \\text{Training Error}',
        why: 'Low training error with high validation error proves overfitting (memorizing historical noise instead of true patterns).',
        tiTip: 'Compute split counts cleanly by multiplying total observations by 0.60 / 0.20 / 0.20.',
        keyWatchout: 'Never randomly shuffle financial time-series data—train on earlier dates and test on later dates to prevent look-ahead bias.',
      },
      {
        id: 'm11-rule-confusion',
        domain: 'Data Science & AI',
        conceptId: 'm11-confusion-matrix',
        ifQuestionSays: 'Evaluate a default/fraud classifier with TP, FP, FN, TN—especially on rare events (imbalanced classes)',
        pickMethod: 'Precision, Recall & F1 Score (Never rely on raw Accuracy alone!)',
        formulaLatex: '\\text{Precision} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}}, \\; \\text{Recall} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}, \\; F_1 = \\frac{2PR}{P+R}',
        why: 'When 99% of bonds do not default, predicting "safe" for everyone hits 99% accuracy while catching 0% of actual defaults.',
        tiTip: 'Remember the denominator: Precision divides by Predicted Positives (TP + FP); Recall divides by Actual Positives (TP + FN).',
        keyWatchout: 'Recall is critical when missing a disaster (FN, e.g., missed default) is far more costly than a false alarm (FP).',
      },
      {
        id: 'm11-rule-nlp-fintech',
        domain: 'Data Science & AI',
        conceptId: 'm11-nlp-llm-fintech',
        ifQuestionSays: 'Summarize filings, extract sentiment, explain hallucinations/RAG, or classify robo-advisors & DLT',
        pickMethod: 'NLP / LLM Pipeline, RAG Grounding & FinTech Governance',
        formulaLatex: '\\text{Text} \\to \\text{Tokens} \\to \\text{Clean/Embed} \\to \\text{LLM (+ RAG)} \\to \\text{Human Review}',
        why: 'RAG feeds verified source documents to an LLM before answering, sharply reducing fabricated claims (hallucinations).',
        tiTip: 'Conceptual question—tie AI risks back to analyst diligence and responsibility for outputs.',
        keyWatchout: 'An analyst can NEVER blame an AI hallucination or black-box error; human oversight and verification remain mandatory.',
      },
    ],
  },
  concepts: [
    {
      id: 'm11-big-data-alt-data',
      title: '1. Big Data (4 Vs), Data Formats & Alternative Data Sources',
      abbreviationsAndSymbols: [
        { symbol: '4 Vs', fullName: 'Volume, Velocity, Variety, Veracity', meaning: 'Four defining traits of big data in modern investment research' },
        { symbol: 'IoT', fullName: 'Internet of Things', meaning: 'Connected physical sensors generating real-time alternative data (satellites, shipping trackers)' },
        { symbol: 'JSON / HTML', fullName: 'JavaScript Object Notation / HyperText Markup Language', meaning: 'Common semi-structured formats containing tags or nested keys' },
      ],
      whyNeeded:
        'Traditional quarterly filings arrive weeks after a quarter ends and look identical to every competitor\'s spreadsheet. Alternative big data helps analysts spot revenue trends, supply-chain bottlenecks, or consumer sentiment weeks earlier—if they can filter out noise.',
      financeDeskScenario:
        'A retail-sector analyst pairs traditional quarterly sales reports (structured) with tagged web-scraped price feeds (semi-structured) and satellite counts of store parking-lot traffic plus earnings-call audio (unstructured) to preview holiday revenue.',
      formulasAndDecoder: [
        {
          label: 'Three Data Formats & Three Alternative Data Sources',
          formulaLatex: '\\text{Data Formats}: \\; \\text{Structured (Tables)} \\;\\mid\\; \\text{Semi-Structured (Tags/JSON)} \\;\\mid\\; \\text{Unstructured (Text/Images)}',
          decoder: [
            { symbolLatex: '\\text{Individuals}', fullName: 'Individual-Generated Data', explanation: 'Social-media posts, product reviews, search trends, and news comments.' },
            { symbolLatex: '\\text{Business}', fullName: 'Business-Process Data', explanation: 'Credit-card transaction panels, invoices, corporate exhaust, and web traffic.' },
            { symbolLatex: '\\text{Sensors}', fullName: 'Sensor / IoT Data', explanation: 'Satellite imagery, GPS foot traffic, shipping AIS pings, and weather/energy meters.' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm11-ex-1',
          title: 'Designing a Chronological 60 / 20 / 20 Data Split',
          given: 'A quant team collects 5,000 monthly stock-factor observations (from 2010 to 2026) and allocates 60% to Training, 20% to Validation, and 20% to a vaulted final Test set.',
          steps: [
            'Sort all 5,000 observations strictly chronologically (oldest first, newest last) so future returns never leak into past training.',
            'Training set size (oldest 60%): $5{,}000 \\times 0.60 = 3{,}000$ observations.',
            'Validation set size (middle 20%): $5{,}000 \\times 0.20 = 1{,}000$ observations.',
            'Vaulted final Test set size (newest 20%): $5{,}000 \\times 0.20 = 1{,}000$ observations.',
          ],
          answer: '1,000 observations',
          numericValue: 1000,
          tolerance: 0.5,
          unit: 'obs',
          verifyKey: 'm11_ex_split_counts',
        },
      ],
      implicationAndInference:
        'More data is useless if Veracity is weak. Always check selection bias, survivorship bias, missing timestamps, and privacy/MNPI (Material Nonpublic Information) compliance before feeding alternative data into any model.',
      closestCousinComparison: {
        cousinName: 'Structured Data vs. Unstructured Data',
        howTheyDiffer: 'Structured data fits neatly into spreadsheet rows and columns (prices, EPS); unstructured data has no fixed schema (PDF filings, audio calls, satellite photos).',
        whenToUseWhich: 'Use classic SQL/regression tools directly on structured tables; apply NLP, computer vision, or LLMs first to extract numbers from unstructured data.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Quick 3-way split sizing',
          steps: ['5000 × 0.20 = → 1000 (vaulted Test set)', '5000 × 0.60 = → 3000 (Training set)'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Random Shuffling Trap on Financial Time Series',
          description: 'Shuffling dates randomly puts tomorrow\'s prices inside the training set, creating look-ahead bias and fake backtest profits.',
        },
        {
          title: 'Confusing Volume with Veracity',
          description: 'A giant dataset full of bots or mis-tagged tickers has high Volume and Velocity but terrible Veracity.',
        },
      ],
    },
    {
      id: 'm11-ml-paradigms',
      title: '2. AI Hierarchy & the Three Machine Learning Paradigms',
      abbreviationsAndSymbols: [
        { symbol: 'AI', fullName: 'Artificial Intelligence', meaning: 'Broad field of computer systems performing tasks associated with human intelligence' },
        { symbol: 'ML', fullName: 'Machine Learning', meaning: 'Subset of AI where algorithms learn patterns from data instead of hard-coded rules' },
        { symbol: 'DL', fullName: 'Deep Learning', meaning: 'Subset of ML using multi-layer neural networks for complex patterns (images, speech, language)' },
        { symbol: 'PCA', fullName: 'Principal Component Analysis', meaning: 'Unsupervised dimension-reduction method compressing correlated features into key factors' },
      ],
      whyNeeded:
        'CFA exam questions routinely describe a real portfolio task and ask whether it is Supervised, Unsupervised, or Reinforcement Learning. Think of nested Russian dolls: AI (outermost) ⊃ ML ⊃ Deep Learning ⊃ LLMs / Generative AI (innermost).',
      financeDeskScenario:
        'A multi-asset desk uses three tools side by side: (1) a random forest trained on past defaults to score new corporate bonds (Supervised), (2) K-means clustering to group global equities with no labels (Unsupervised), and (3) a smart order router learning to slice big block trades for minimal price impact (Reinforcement).',
      formulasAndDecoder: [
        {
          label: 'Nested AI Hierarchy & Label Test',
          formulaLatex: '\\text{AI} \\;\\supset\\; \\text{ML (Supervised, Unsupervised, RL)} \\;\\supset\\; \\text{Deep Learning} \\;\\supset\\; \\text{LLMs / GenAI}',
          decoder: [
            { symbolLatex: '\\text{Supervised}', fullName: 'Labeled Target Data', explanation: 'Learns mapping f(X) -> Y. Regression predicts numbers; Classification predicts categories.' },
            { symbolLatex: '\\text{Unsupervised}', fullName: 'Unlabeled Input Data', explanation: 'No Y column! Finds natural groupings (Clustering) or reduces redundant features (PCA).' },
            { symbolLatex: '\\text{RL}', fullName: 'Reinforcement Learning', explanation: 'Agent interacts with an environment, choosing actions to maximize cumulative reward over time.' },
          ],
        },
      ],
      workedExamples: [],
      implicationAndInference:
        'Remember the one-question filter: "Does the dataset include a known right answer (target Y)?" Yes = Supervised. No, just find patterns = Unsupervised. No static labels, learn by doing for a reward = Reinforcement Learning.',
      closestCousinComparison: {
        cousinName: 'Regression vs. Classification (both Supervised)',
        howTheyDiffer: 'Regression outputs a continuous number (e.g., forecast return = +7.4%); Classification outputs a discrete label or probability bucket (e.g., "Default" vs. "No Default").',
        whenToUseWhich: 'Pick Regression when the question asks "how much?"; pick Classification when it asks "which category?".',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'No calculator needed — Exam decision test',
          steps: ['Check for known target label Y → Supervised', 'No Y label (peer groups / PCA) → Unsupervised', 'Trial-and-error rewards → Reinforcement'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Mislabeling Logistic Regression as Regression',
          description: 'Despite its name, Logistic Regression outputs class probabilities (0 to 1) and is a Supervised **Classification** algorithm.',
        },
      ],
    },
    {
      id: 'm11-validation-overfitting',
      title: '3. Data Splitting, Overfitting vs. Underfitting & Generalization',
      abbreviationsAndSymbols: [
        { symbol: 'Bias', fullName: 'Underfitting Error (High Bias)', meaning: 'Model is too simple and misses real signal in both training and validation sets' },
        { symbol: 'Variance', fullName: 'Overfitting Error (High Variance)', meaning: 'Model is too complex and memorizes historical noise, failing on new unseen data' },
        { symbol: 'k-fold CV', fullName: 'k-Fold Cross-Validation', meaning: 'Splits non-time-series data into k folds to reuse data fairly during tuning' },
      ],
      whyNeeded:
        'Anyone can torture historical stock data until a wildly complex model achieves 99% accuracy on the past—and then loses money immediately on live markets. Disciplined data splitting separates real edge from memorized coincidence.',
      financeDeskScenario:
        'An analyst tests polynomial models from complexity 1 (too simple straight line) to complexity 10 (squiggly line passing through every single historical dot). Complexity 10 wins on Training Error (near 0%) but blows up on Validation Error—classic overfitting.',
      formulasAndDecoder: [
        {
          label: 'Bias–Variance & Generalization Gap Intuition',
          formulaLatex: '\\text{Total Error} = \\text{Bias}^2 + \\text{Variance} + \\text{Irreducible Noise}',
          decoder: [
            { symbolLatex: '\\text{Bias}^2', fullName: 'Underfitting Penalty', explanation: 'High when the model is too rigid to capture true curvature or relationships.' },
            { symbolLatex: '\\text{Variance}', fullName: 'Overfitting Penalty', explanation: 'High when the model over-reacts to random quirks in one specific training sample.' },
            { symbolLatex: '\\text{Noise}', fullName: 'Irreducible Market Noise', explanation: 'Random unpredictable shocks that no model can ever forecast.' },
          ],
        },
      ],
      workedExamples: [],
      implicationAndInference:
        'The "sweet spot" sits at the bottom of the U-shaped validation error curve—complex enough to learn the signal, simple enough to ignore noise. Regularization (penalizing extra complexity), simpler models, and more clean training data all fight overfitting.',
      closestCousinComparison: {
        cousinName: 'Validation Set vs. Test Set',
        howTheyDiffer: 'You peek at the Validation set repeatedly to tune hyperparameters; the Test set stays locked in a vault until the very end.',
        whenToUseWhich: 'Never tune model settings on your Test set—once you peek repeatedly, the Test set becomes contaminated and stops measuring true out-of-sample skill.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Conceptual diagnostic check',
          steps: ['High train error + High val error → Underfitting (High Bias)', 'Tiny train error + High val error → Overfitting (High Variance)'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Overfitting Looks Amazing in Pitch Decks',
          description: 'A giant backtest Sharpe ratio with low in-sample error and high out-of-sample error is a textbook overfitting / data-snooping red flag.',
        },
      ],
    },
    {
      id: 'm11-confusion-matrix',
      title: '4. Confusion Matrix: Precision, Recall, F1 Score & the Accuracy Trap',
      abbreviationsAndSymbols: [
        { symbol: 'TP / TN', fullName: 'True Positive / True Negative', meaning: 'Correctly predicted defaults (TP) and correctly predicted safe bonds (TN)' },
        { symbol: 'FP / FN', fullName: 'False Positive / False Negative', meaning: 'False alarm on a safe bond (FP) vs. missed actual default (FN)' },
        { symbol: 'F1', fullName: 'F1 Score (Harmonic Mean)', meaning: 'Single balanced metric combining Precision and Recall; punishes extreme imbalance' },
      ],
      whyNeeded:
        'When predicting rare events like corporate defaults, accounting fraud, or market crashes, plain "Accuracy" lies to you. A lazy model that predicts "everything is fine" gets 99% accuracy while blowing up your fund on the 1% that default.',
      financeDeskScenario:
        'A credit-risk team screens 200 high-yield bonds (40 actual defaults, 160 healthy). Their classifier flags 45 bonds as risky: 36 actually default (TP = 36), 9 are false alarms (FP = 9), 4 defaults slip through (FN = 4), and 151 healthy bonds pass cleanly (TN = 151).',
      formulasAndDecoder: [
        {
          label: 'Confusion Matrix Evaluation Formulas',
          formulaLatex: '\\text{Precision} = \\frac{\\text{TP}}{\\text{TP}+\\text{FP}}, \\quad \\text{Recall} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}, \\quad F_1 = \\frac{2PR}{P+R}, \\quad \\text{Accuracy} = \\frac{\\text{TP}+\\text{TN}}{N}',
          decoder: [
            { symbolLatex: '\\text{Precision}', fullName: 'Positive Predictive Value', explanation: 'Of all alerts raised by the model, what % were real threats?' },
            { symbolLatex: '\\text{Recall}', fullName: 'Sensitivity / True Positive Rate', explanation: 'Of all real threats that happened, what % did the model catch?' },
            { symbolLatex: 'F_1', fullName: 'Harmonic Mean of P and R', explanation: 'Balances both; drops sharply if either Precision or Recall collapses.' },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'm11-ex-2',
          title: 'Credit Classifier Precision',
          given: 'Bond-default classifier outputs: TP = 36, FP = 9, FN = 4, TN = 151 (total = 200 bonds).',
          steps: [
            'Total flagged ("predicted default") bonds = $\\text{TP} + \\text{FP} = 36 + 9 = 45$.',
            '$\\text{Precision} = \\frac{36}{45} = 0.80 = 80.0\\%$.',
          ],
          answer: '80.0%',
          numericValue: 80.0,
          tolerance: 0.05,
          unit: '%',
          verifyKey: 'm11_ex_precision',
        },
        {
          id: 'm11-ex-3',
          title: 'Credit Classifier Recall (Sensitivity)',
          given: 'Same bond-default classifier outputs: TP = 36, FP = 9, FN = 4, TN = 151.',
          steps: [
            'Total actual defaults = $\\text{TP} + \\text{FN} = 36 + 4 = 40$.',
            '$\\text{Recall} = \\frac{36}{40} = 0.90 = 90.0\\%$.',
          ],
          answer: '90.0%',
          numericValue: 90.0,
          tolerance: 0.05,
          unit: '%',
          verifyKey: 'm11_ex_recall',
        },
        {
          id: 'm11-ex-4',
          title: 'Credit Classifier F1 Score',
          given: 'Precision = 80.0% (0.80) and Recall = 90.0% (0.90).',
          steps: [
            'Harmonic mean: $F_1 = \\frac{2 \\times 0.80 \\times 0.90}{0.80 + 0.90} = \\frac{1.44}{1.70} = 0.847059$.',
            'Convert to percentage: $84.71\\%$ (notice it sits *below* the simple average 85.0%!).',
          ],
          answer: '84.71%',
          numericValue: 84.71,
          tolerance: 0.02,
          unit: '%',
          verifyKey: 'm11_ex_f1',
        },
        {
          id: 'm11-ex-5',
          title: 'The 99% Accuracy Trap (Imbalanced Defaults)',
          given: '1,000 investment-grade bonds include 10 actual defaults and 990 healthy bonds. A naive model predicts "No Default" for every single bond (TP = 0, FP = 0, FN = 10, TN = 990).',
          steps: [
            '$\\text{Accuracy} = \\frac{\\text{TP} + \\text{TN}}{1{,}000} = \\frac{0 + 990}{1{,}000} = 99.0\\%$.',
            'Yet $\\text{Recall} = \\frac{0}{10} = 0\\%$ — it missed **every single default**!',
          ],
          answer: '99.0%',
          numericValue: 99.0,
          tolerance: 0.05,
          unit: '%',
          verifyKey: 'm11_ex_imbalanced_acc',
        },
      ],
      implicationAndInference:
        'In credit defaults, fraud detection, or cancer screening, missing a real positive (FN) is vastly more expensive than investigating a false alarm (FP)—so teams prioritize **Recall** (or F1) instead of raw Accuracy.',
      closestCousinComparison: {
        cousinName: 'Precision vs. Recall',
        howTheyDiffer: 'Precision asks "When I sound the alarm, am I right?" (penalizes FP). Recall asks "When there is a real fire, did I sound the alarm?" (penalizes FN).',
        whenToUseWhich: 'Favor Precision when false alarms are costly (e.g., auto-blocking valid trades); favor Recall when missed disasters are costly (e.g., missed bond defaults).',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'Compute F1 Score from P = 0.80, R = 0.90',
          steps: ['2 × 0.80 × 0.90 = → 1.44', '÷ ( 0.80 + 0.90 ) = → 0.8471 (84.71%)'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Using Simple Average Instead of Harmonic Mean for F1',
          description: 'F1 is the harmonic mean (2PR / (P + R)), NEVER (P + R) / 2. Harmonic mean pulls sharply toward the weaker score (recall the M1 harmonic mean rule!).',
        },
      ],
    },
    {
      id: 'm11-nlp-llm-fintech',
      title: '5. NLP, LLMs, RAG, AI Risks & FinTech Applications',
      abbreviationsAndSymbols: [
        { symbol: 'NLP', fullName: 'Natural Language Processing', meaning: 'Converting raw human text/speech into structured quantitative signals' },
        { symbol: 'TF-IDF', fullName: 'Term Frequency–Inverse Document Frequency', meaning: 'Weighs words that appear often in one filing but rarely across all filings' },
        { symbol: 'LLM', fullName: 'Large Language Model', meaning: 'Transformer-based deep neural network trained on massive text corpora' },
        { symbol: 'RAG', fullName: 'Retrieval-Augmented Generation', meaning: 'Grounds an LLM answer in retrieved verified documents (e.g., actual 10-K filings)' },
        { symbol: 'DLT', fullName: 'Distributed Ledger Technology', meaning: 'Shared tamper-evident ledger (e.g., blockchain) enabling tokenization & settlement' },
      ],
      whyNeeded:
        'Over 80% of financial information lives inside text—regulatory filings, central-bank minutes, earnings calls, and analyst notes. NLP and LLMs let investment teams read and synthesize thousands of pages in minutes, while FinTech delivers those insights via automated platforms.',
      financeDeskScenario:
        'A macro analyst connects an LLM with RAG directly to central-bank meeting minutes to compare hawkish vs. dovish tone shifts across five years—then personally verifies every cited paragraph before adjusting bond duration.',
      formulasAndDecoder: [
        {
          label: 'Standard Financial NLP Text Pipeline',
          formulaLatex: '\\text{Raw Text} \\to \\text{Tokenize} \\to \\text{Remove Stop Words} \\to \\text{Stem / Lemmatize} \\to \\text{BoW / TF-IDF / Embeddings}',
          decoder: [
            { symbolLatex: '\\text{Tokenize}', fullName: 'Tokenization', explanation: 'Split sentences into word or sub-word pieces ("tokens").' },
            { symbolLatex: '\\text{Clean}', fullName: 'Stop Words & Normalization', explanation: 'Remove filler ("the", "and") and reduce words to roots ("investing" -> "invest").' },
            { symbolLatex: '\\text{Embed}', fullName: 'Vector Representation', explanation: 'Map words/sentences into numbers that preserve meaning and context for ML/LLMs.' },
          ],
        },
      ],
      workedExamples: [],
      implicationAndInference:
        'Four mandatory AI/LLM risks on every exam checklist: (1) **Hallucinations** (confident fabricated numbers/citations — mitigated with RAG & human review), (2) **Black-box opacity** (hard to audit exact causal reasoning), (3) **Data privacy, MNPI & training bias**, and (4) **Regime drift** (markets change, breaking yesterday\'s patterns). Analysts remain 100% accountable under CFA ethical diligence.',
      closestCousinComparison: {
        cousinName: 'Bag of Words (BoW) vs. LLM Embeddings (Transformers)',
        howTheyDiffer: 'BoW counts isolated words and loses word order ("not profitable" looks like "profitable"); Transformer/LLM embeddings understand context, negation, and tone across whole paragraphs.',
        whenToUseWhich: 'BoW/TF-IDF is fast and transparent for simple keyword tracking; LLMs (+ RAG) shine for summarizing nuanced filings, footnotes, and Q&A calls.',
      },
      tiBaIIPlusKeystrokes: [
        {
          task: 'FinTech quick-map (no calculator)',
          steps: ['Robo-advisors → automated goal-based allocation', 'Algo / HFT → low-latency execution', 'RegTech → automated compliance & anomaly detection', 'DLT → shared ledger & asset tokenization'],
        },
      ],
      examTrapsAndMistakeAlerts: [
        {
          title: 'Blindly Trusting LLM Citations or Calculations',
          description: 'LLMs predict plausible next tokens—they can invent fake footnotes or slightly wrong financial ratios. Always verify via RAG + deterministic math + human review.',
        },
      ],
    },
  ],
  rapidRevisionTable: [
    {
      concept: 'Big Data 4 Vs',
      formulaLatex: '\\text{Volume, Velocity, Variety, Veracity}',
      ruleOfThumb: 'Veracity = reliability/noise; Alt data = Individuals, Business Processes, Sensors/IoT',
    },
    {
      concept: 'ML Paradigms',
      formulaLatex: 'Y \\text{ labeled? } \\to \\text{Sup / Unsup / RL}',
      ruleOfThumb: 'Supervised predicts numbers or classes; Unsupervised clusters/PCA; RL optimizes rewards',
    },
    {
      concept: '3-Way Split & Overfitting',
      formulaLatex: '60\\% \\text{ Train} / 20\\% \\text{ Val} / 20\\% \\text{ Test}',
      ruleOfThumb: 'Sort chronologically for time series; tiny train error + big val error = Overfitting',
    },
    {
      concept: 'Precision & Recall',
      formulaLatex: 'P=\\frac{\\text{TP}}{\\text{TP}+\\text{FP}},\\; R=\\frac{\\text{TP}}{\\text{TP}+\\text{FN}}',
      ruleOfThumb: 'Precision = alert quality; Recall = % of real threats caught (vital for defaults!)',
    },
    {
      concept: 'F1 & Accuracy Trap',
      formulaLatex: 'F_1 = \\frac{2PR}{P+R}',
      ruleOfThumb: 'Imbalanced rare events make raw Accuracy lie (99% safe = 99% acc, 0% recall)',
    },
    {
      concept: 'NLP, LLMs & RAG',
      formulaLatex: '\\text{LLM} + \\text{RAG} + \\text{Human Check}',
      ruleOfThumb: 'RAG cuts hallucinations by grounding answers in filings; analyst owns final diligence',
    },
  ],
  recallQuestions: [
    {
      id: 'm11-rq-1',
      prompt: 'A fraud-detection classifier flags 50 suspicious wire transfers: 40 are genuine fraud (TP = 40) and 10 are false alarms (FP = 10). It also misses 10 real frauds (FN = 10). What is the model\'s Precision?',
      hint: 'Precision divides True Positives by ALL predicted positives (TP + FP).',
      choices: ['66.7%', '80.0%', '90.0%'],
      correctChoiceIndex: 1,
      correctAnswerDisplay: '80.0%',
      numericValue: 80.0,
      tolerance: 0.05,
      verifyKey: 'm11_rq_precision',
      explanation: 'Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 80.0%. (Recall is also 40 / (40 + 10) = 80.0% here.)',
    },
    {
      id: 'm11-rq-2',
      prompt: 'An earnings-sentiment classifier achieves Precision = 60.0% (0.60) and Recall = 90.0% (0.90). What is its F1 Score?',
      hint: 'Use the harmonic mean: 2 × P × R ÷ (P + R) — never the simple average!',
      choices: ['72.0%', '75.0%', '78.0%'],
      correctChoiceIndex: 0,
      correctAnswerDisplay: '72.0%',
      numericValue: 72.0,
      tolerance: 0.05,
      verifyKey: 'm11_rq_f1',
      explanation: 'F1 = 2 × 0.60 × 0.90 / (0.60 + 0.90) = 1.08 / 1.50 = 0.72 = 72.0% (lower than the 75.0% simple average!).',
    },
    {
      id: 'm11-rq-3',
      prompt: 'An analyst feeds 12 balance-sheet ratios for 500 equities into an algorithm with NO labeled target variable to discover five natural peer groups. Which paradigm is this?',
      hint: 'Check the label test: is there a known historical Y answer column?',
      choices: [
        'Supervised learning (classification)',
        'Unsupervised learning (clustering)',
        'Reinforcement learning (reward optimization)',
      ],
      correctChoiceIndex: 1,
      correctAnswerDisplay: 'Unsupervised learning (clustering)',
      explanation: 'With no target labels (no Y column), discovering hidden peer groups from input features alone is Unsupervised Learning (clustering).',
    },
  ],
};
