import studyHqRaw from '../data/studyHq.generated.json';
import { RICH_MODULE_MAP, RICH_MODULES } from '../data/modules/registry';
import type {
  MistakeEntry,
  PlaybookFormulaEntry,
  RichStudyModule,
  StudyHqGeneratedData,
  SyllabusModuleMeta,
} from '../types/study';

export interface MergedSubjectSummary {
  order: number;
  id: string;
  name: string;
  coursePath: string;
  weight: string;
  roadmapPhase: string;
}

export interface MergedModule {
  id: string;
  meta: SyllabusModuleMeta;
  subject: MergedSubjectSummary;
  richModule?: RichStudyModule;
  mistakes: MistakeEntry[];
  activeMistakeCount: number;
  clearedMistakeCount: number;
  playbookEntries: PlaybookFormulaEntry[];
  novelPlaybookBullets: string[];
  novelPlaybookLatex: string[];
}

export interface MergedStudyHub {
  hq: StudyHqGeneratedData;
  modules: MergedModule[];
  modulesById: Record<string, MergedModule>;
  richModules: RichStudyModule[];
  mistakeCounts: {
    total: number;
    active: number;
    cleared: number;
  };
  coreModuleCounts: {
    completed: number;
    inProgress: number;
    upcoming: number;
    total: number;
  };
}

function normalizeForMatch(input: string): string {
  return input
    .toLowerCase()
    .replace(/[*`$_\\{}()[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildRichCorpus(mod: RichStudyModule): string {
  const parts: string[] = [
    mod.title,
    mod.subtitle,
    mod.bigPictureStory,
    ...mod.comparisonTable.rows.flat(),
    ...mod.decisionFlowchart.rules.flatMap((r) => [
      r.ifQuestionSays,
      r.pickMethod,
      r.formulaLatex ?? '',
      r.why ?? '',
      r.tiTip ?? '',
      r.keyWatchout,
    ]),
    ...mod.rapidRevisionTable.flatMap((r) => [r.concept, r.formulaLatex, r.ruleOfThumb]),
    ...mod.concepts.flatMap((c) => [
      c.title,
      c.whyNeeded,
      c.financeDeskScenario,
      c.implicationAndInference,
      ...c.formulasAndDecoder.flatMap((f) => [
        f.label,
        f.formulaLatex,
        ...f.decoder.flatMap((d) => [d.symbolLatex, d.fullName, d.explanation]),
      ]),
      ...c.tiBaIIPlusKeystrokes.flatMap((k) => [k.task, ...k.steps]),
      ...c.examTrapsAndMistakeAlerts.flatMap((t) => [t.title, t.description]),
    ]),
  ];
  return normalizeForMatch(parts.join(' '));
}

function stripLatexFormatting(latex: string): string {
  return latex.replace(/\\text\{([^}]*)\}/g, '$1').replace(/\s+/g, '').toLowerCase();
}

export function getMergedStudyData(
  hqData: StudyHqGeneratedData = studyHqRaw as StudyHqGeneratedData,
): MergedStudyHub {
  const modules: MergedModule[] = [];
  const modulesById: Record<string, MergedModule> = {};

  let completed = 0;
  let inProgress = 0;
  let upcoming = 0;
  let coreTotal = 0;

  for (const subjectGroup of hqData.curriculum) {
    const subjectSummary: MergedSubjectSummary = {
      order: subjectGroup.order,
      id: subjectGroup.id,
      name: subjectGroup.name,
      coursePath: subjectGroup.coursePath,
      weight: subjectGroup.weight,
      roadmapPhase: subjectGroup.roadmapPhase,
    };

    for (const meta of subjectGroup.modules) {
      const richModule = RICH_MODULE_MAP[meta.id];
      const mistakes = hqData.mistakes.filter(
        (m) => m.subjectId === meta.subjectId && m.moduleCode === meta.code,
      );
      const activeMistakeCount = mistakes.filter((m) => m.status === 'ACTIVE').length;
      const clearedMistakeCount = mistakes.filter((m) => m.status === 'CLEARED').length;

      const playbookEntries = hqData.formulaPlaybook.entries.filter(
        (e) => e.subjectId === meta.subjectId && e.moduleCode === meta.code,
      );

      let novelPlaybookBullets: string[] = [];
      let novelPlaybookLatex: string[] = [];

      if (richModule && playbookEntries.length > 0) {
        const corpus = buildRichCorpus(richModule);
        const richLatexNorm = stripLatexFormatting(
          [
            ...richModule.concepts.flatMap((c) =>
              c.formulasAndDecoder.map((f) => f.formulaLatex),
            ),
            ...richModule.rapidRevisionTable.map((r) => r.formulaLatex),
            ...richModule.decisionFlowchart.rules.map((r) => r.formulaLatex ?? ''),
          ].join(' '),
        );

        for (const entry of playbookEntries) {
          for (const bullet of entry.bullets) {
            const normBullet = normalizeForMatch(bullet);
            if (normBullet.length > 20) {
              const probe = normBullet.slice(0, 32);
              if (!corpus.includes(probe)) {
                novelPlaybookBullets.push(bullet);
              }
            }
          }
          for (const expr of entry.latexExpressions) {
            const normExpr = stripLatexFormatting(expr);
            if (normExpr.length > 4 && !richLatexNorm.includes(normExpr.slice(0, 18))) {
              novelPlaybookLatex.push(expr);
            }
          }
        }
      }

      if (meta.kind === 'core') {
        coreTotal += 1;
        if (meta.status === 'completed') completed += 1;
        else if (meta.status === 'in_progress') inProgress += 1;
        else upcoming += 1;
      }

      const merged: MergedModule = {
        id: meta.id,
        meta,
        subject: subjectSummary,
        richModule,
        mistakes,
        activeMistakeCount,
        clearedMistakeCount,
        playbookEntries,
        novelPlaybookBullets,
        novelPlaybookLatex,
      };

      modules.push(merged);
      modulesById[merged.id] = merged;
    }
  }

  const activeMistakes = hqData.mistakes.filter((m) => m.status === 'ACTIVE').length;
  const clearedMistakes = hqData.mistakes.filter((m) => m.status === 'CLEARED').length;

  return {
    hq: hqData,
    modules,
    modulesById,
    richModules: RICH_MODULES,
    mistakeCounts: {
      total: hqData.mistakes.length,
      active: activeMistakes,
      cleared: clearedMistakes,
    },
    coreModuleCounts: {
      completed,
      inProgress,
      upcoming,
      total: coreTotal,
    },
  };
}

export const MERGED_STUDY_HUB: MergedStudyHub = getMergedStudyData();
