export type MistakeStatus = 'ACTIVE' | 'CLEARED';

export interface MistakeEntry {
  id: string;              // Deterministic hash/slug e.g. "2026-12-25-quant-m7b-step12-q1"
  date: string;            // YYYY-MM-DD
  topicModuleRaw: string;  // e.g. "Quant M7B (One-Sample t-Test)"
  subjectId: string;       // e.g. "quant"
  moduleCode: string;      // e.g. "m7"
  subSection: string;      // e.g. "M7B" or "Sec 1.02"
  source: string;          // e.g. "Step 12 Q1"
  mistakeType: string;     // e.g. "Formula / Calc"
  rootCause: string;       // Intuitive fix text
  redoStatusRaw: string;   // e.g. "Pending Recap", "Cleared (Recap #1)"
  status: MistakeStatus;   // 'ACTIVE' if Pending/Active/Open/Redo, else 'CLEARED'
}

export interface SubjectProgress {
  order: number;
  id: string;              // 'quant' | 'fsa' | 'corp-fin' | 'equities' | 'fixed-income' | 'derivatives' | 'portfolio' | 'economics' | 'alts' | 'ethics'
  name: string;
  weight: string;
  targetDates: string;
  microLoopsDone: number;
  qBankAnswered: number;
  accuracyText: string;
  accuracyPct: number | null;
  correctCount: number | null;
  totalCount: number | null;
  pendingRecapCount: number;
  cumulativeTestStatus: string;
}

export interface SyllabusModuleMeta {
  id: string;              // e.g. "quant-m1"
  subjectId: string;
  code: string;            // "m1" .. "m19"
  displayCode: string;     // "M1" .. "M19"
  title: string;
  kind: 'core' | 'appendix'; // M12 "Appendices A–E" is 'appendix' so it does not skew core module counts
  finTreeTimestamp?: string;
  alignmentNotes?: string;
  losList?: string[];
  status: 'completed' | 'in_progress' | 'upcoming';
}

export interface PlaybookFormulaEntry {
  moduleKey: string;       // e.g. "quant-m1a", "quant-m8"
  subjectId: string;
  moduleCode: string;      // e.g. "m1" .. "m11"
  heading: string;
  bullets: string[];
  latexExpressions: string[];
}

export interface StudyHqGeneratedData {
  meta: {
    syncedAt: string;
    examDate: string;      // "2027-05-15"
    term: string;          // "CFA-27-05-LI"
    weeklyPace: string;
    blackoutPeriod: { start: string; end: string; label: string };
  };
  progress: {
    currentPosition: string;
    currentSubjectId: string;
    currentModuleCode: string;
    lastCompletedStep: string;
    spacedRepCurrent: number;
    spacedRepTarget: number;
    postTripWarmup: string;
    lesPortalSync: string;
    checklist: Array<{ label: string; done: boolean; detail: string }>;
    subjects: SubjectProgress[];
    mocks: Array<{
      mockNumber: number;
      source: string;
      dateTaken: string;
      session1Pct: string;
      session2Pct: string;
      overallPct: string;
      weakTopics: string;
    }>;
  };
  mistakes: MistakeEntry[];
  curriculum: Array<{
    order: number;
    id: string;
    name: string;
    coursePath: string;
    weight: string;
    roadmapPhase: string;
    modules: SyllabusModuleMeta[];
  }>;
  formulaPlaybook: {
    tiSetup: string[];
    entries: PlaybookFormulaEntry[];
  };
}

export interface ConceptBreakdown {
  id: string;
  title: string;
  abbreviationsAndSymbols: Array<{
    symbol: string;        // e.g. "HPR", "EAR", "s_Target"
    fullName: string;      // Spelled out in full on first use
    meaning: string;
  }>;
  whyNeeded: string;
  financeDeskScenario: string;
  formulasAndDecoder: Array<{
    label: string;
    formulaLatex: string;
    decoder: Array<{ symbolLatex: string; fullName: string; explanation: string }>;
  }>;
  workedExamples: Array<{
    id: string;
    title: string;
    given: string;
    steps: string[];       // Can include inline $...$ KaTeX
    answer: string;
    numericValue: number;  // Checked by verify_quant_math.py
    tolerance: number;
    unit: string;          // "%", "$", "ratio", "z", etc.
    verifyKey: string;     // Maps 1:1 to verifier function in verify_quant_math.py
  }>;
  implicationAndInference: string;
  closestCousinComparison: {
    cousinName: string;
    howTheyDiffer: string;
    whenToUseWhich: string;
  };
  tiBaIIPlusKeystrokes: Array<{
    task: string;
    steps: string[];
  }>;
  examTrapsAndMistakeAlerts: Array<{
    title: string;
    description: string;
    mistakeId?: string;    // Optional explicit link to mistake_log entry
  }>;
}

export interface RecallQuestion {
  id: string;
  prompt: string;
  hint: string;
  choices: string[];
  correctChoiceIndex: number;
  correctAnswerDisplay: string;
  numericValue?: number;
  tolerance?: number;
  verifyKey?: string;      // Checked by verify_quant_math.py when numeric
  explanation: string;
}

export type WidgetId =
  | 'tvm'
  | 'skew-kurtosis'
  | 'prob-tree'
  | 'normal-z'
  | 'efficient-frontier';

export interface RichStudyModule {
  id: string;              // e.g. "quant-m1"
  subjectId: string;
  code: string;            // "m1" .. "m8"
  displayCode: string;     // "M1" .. "M8"
  title: string;
  subtitle: string;
  finTreeTimestamp?: string;
  widgetIds: WidgetId[];
  bigPictureStory: string;
  comparisonTable: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  decisionFlowchart: {
    title: string;
    rules: Array<{
      id: string;
      domain?: string;         // Optional DecisionWizard domain group override
      conceptId?: string;      // Links wizard result directly to a concept in this module
      ifQuestionSays: string;
      pickMethod: string;
      formulaLatex?: string;
      why?: string;
      tiTip?: string;
      keyWatchout: string;
    }>;
  };
  concepts: ConceptBreakdown[];
  rapidRevisionTable: Array<{
    concept: string;
    formulaLatex: string;
    ruleOfThumb: string;
  }>;
  recallQuestions: [RecallQuestion, RecallQuestion, RecallQuestion]; // Exactly 3
}
