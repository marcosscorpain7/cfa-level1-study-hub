import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  Clock,
  Compass,
  GitCompare,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { MistakeEntry } from '../types/study';
import type { MergedModule, MergedStudyHub } from '../utils/mergeStudyData';
import { FlashcardSection } from './FlashcardSection';
import { MathBlock, RichText } from './MathBlock';
import { WidgetHost } from './widgets/WidgetHost';

interface ModuleViewProps {
  mergedModule: MergedModule;
  hub: MergedStudyHub;
  onNavigate: (route: string) => void;
}

function StatusPill({ status }: { status: 'completed' | 'in_progress' | 'upcoming' }) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Completed
      </span>
    );
  }
  if (status === 'in_progress') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
        <Clock className="h-3.5 w-3.5" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
      Upcoming
    </span>
  );
}

function findMatchingMistake(
  mistakeId: string | undefined,
  moduleMistakes: MistakeEntry[],
  allMistakes: MistakeEntry[],
): MistakeEntry | undefined {
  if (!mistakeId) return undefined;
  return (
    moduleMistakes.find((m) => m.id === mistakeId) ??
    allMistakes.find((m) => m.id === mistakeId) ??
    moduleMistakes.find(
      (m) =>
        m.id.toLowerCase().includes(mistakeId.toLowerCase()) ||
        m.source.toLowerCase().includes(mistakeId.toLowerCase()),
    )
  );
}

export function ModuleView({ mergedModule, hub, onNavigate }: ModuleViewProps) {
  const { meta, subject, richModule, mistakes, playbookEntries } = mergedModule;

  const idx = hub.modules.findIndex((m) => m.id === mergedModule.id);
  const prevMod = idx > 0 ? hub.modules[idx - 1] : undefined;
  const nextMod = idx >= 0 && idx < hub.modules.length - 1 ? hub.modules[idx + 1] : undefined;

  const scrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Print-Only Header */}
      <div className="print-only border-b border-slate-300 pb-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
          CFA Level I ({hub.hq.meta.term}) · {subject.name} · {meta.displayCode}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{meta.title}</h1>
        <div className="text-xs text-slate-600">
          Synced {hub.hq.meta.syncedAt} · Status: {meta.status.replace('_', ' ')}
        </div>
      </div>

      {/* Top Module Header Card */}
      <header className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-sky-500/20 dark:text-sky-300">
              {subject.name} · {meta.displayCode}
            </span>
            <StatusPill status={meta.status} />
            {meta.kind === 'appendix' && (
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Reference Appendix
              </span>
            )}
            {mergedModule.activeMistakeCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('#/mistakes')}
                className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-xs font-bold text-white hover:bg-rose-700"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                {mergedModule.activeMistakeCount} ACTIVE
              </button>
            )}
            {mergedModule.clearedMistakeCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('#/mistakes')}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {mergedModule.clearedMistakeCount} CLEARED
              </button>
            )}
          </div>

          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Weight: {subject.weight}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          {richModule ? richModule.title : meta.title}
        </h1>
        {richModule?.subtitle && (
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            <RichText text={richModule.subtitle} />
          </p>
        )}
        {(richModule?.finTreeTimestamp || meta.finTreeTimestamp) && (
          <p className="mt-2 text-xs font-medium text-sky-700 dark:text-sky-400">
            FinTree Video Segment: {richModule?.finTreeTimestamp || meta.finTreeTimestamp}
          </p>
        )}
        {meta.alignmentNotes && (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            2027 Alignment: {meta.alignmentNotes}
          </p>
        )}

        {richModule && (
          <div className="no-print mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
            <span className="mr-1 self-center text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Jump to:
            </span>
            {richModule.concepts.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollToSection(c.id)}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-600"
              >
                {c.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('answer-key')}
              className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              Answer Key
            </button>
          </div>
        )}
      </header>

      {/* Live Mistake Banner if module has any logged mistakes */}
      {mistakes.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              Personal Mistake-Log Alerts for {meta.displayCode} ({mistakes.length})
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('#/mistakes')}
              className="no-print text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
            >
              Open Full Mistake Ledger →
            </button>
          </div>
          <ul className="mt-2.5 space-y-2">
            {mistakes.map((m) => (
              <li
                key={m.id}
                data-mistake-badge={m.status}
                className="flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-white/80 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/80 sm:text-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      m.status === 'ACTIVE'
                        ? 'bg-rose-600 text-white'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    }`}
                  >
                    {m.status}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {m.source}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    ({m.mistakeType} · {m.redoStatusRaw})
                  </span>
                </div>
                <div className="text-slate-700 dark:text-slate-300">
                  <RichText text={m.rootCause} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* RICH STUDY MODULE (M1-M8) */}
      {richModule ? (
        <>
          {/* 1. Big-Picture Story */}
          <section
            data-section="big-picture"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
              <Sparkles className="h-5 w-5 text-sky-500" />
              1. Big-Picture Story
            </h2>
            <div className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              <RichText text={richModule.bigPictureStory} />
            </div>
          </section>

          {/* Interactive Widgets */}
          {richModule.widgetIds.length > 0 && (
            <section
              data-section="widgets"
              className="no-print space-y-4 rounded-2xl border border-sky-200 bg-sky-50/40 p-4 dark:border-sky-900/60 dark:bg-sky-950/20 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
                    Interactive Visual Intuition Lab
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Drag sliders and test presets to build geometric &amp; numerical intuition for {meta.displayCode}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('#/widgets')}
                  className="text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Open All 5 Widgets Lab →
                </button>
              </div>
              <WidgetHost widgetIds={richModule.widgetIds} />
            </section>
          )}

          {/* 2. Side-by-Side Comparison Table */}
          <section
            data-section="comparison-table"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
              <GitCompare className="h-5 w-5 text-indigo-500" />
              2. {richModule.comparisonTable.title}
            </h2>
            <div className="table-scroll-guard mt-4 overflow-x-auto max-w-full">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                    {richModule.comparisonTable.headers.map((header) => (
                      <th key={header} className="px-3 py-2.5 font-bold">
                        <RichText text={header} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {richModule.comparisonTable.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3 py-2.5 align-top ${
                            cIdx === 0
                              ? 'font-semibold text-slate-900 dark:text-slate-100'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Decision Flowchart */}
          <section
            data-section="decision-flowchart"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
                <Compass className="h-5 w-5 text-cyan-500" />
                3. {richModule.decisionFlowchart.title}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('#/wizard')}
                className="no-print text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
              >
                Open Interactive Decision Wizard →
              </button>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {richModule.decisionFlowchart.rules.map((rule) => (
                <div
                  key={rule.id}
                  className="print-break-avoid flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      If the Question Says...
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <RichText text={rule.ifQuestionSays} />
                    </div>
                    <div className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-bold text-sky-900 dark:bg-sky-950/50 dark:text-sky-200 sm:text-sm">
                      → Pick: <RichText text={rule.pickMethod} />
                    </div>
                    {rule.formulaLatex && (
                      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                        <MathBlock latex={rule.formulaLatex} displayMode />
                      </div>
                    )}
                    {rule.why && (
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          Why:{' '}
                        </span>
                        <RichText text={rule.why} />
                      </div>
                    )}
                    {rule.tiTip && (
                      <div className="text-xs text-emerald-700 dark:text-emerald-300">
                        <span className="font-semibold">TI BA II Plus: </span>
                        <RichText text={rule.tiTip} />
                      </div>
                    )}
                  </div>
                  <div className="mt-3 border-t border-slate-200/80 pt-2 text-xs text-amber-800 dark:border-slate-800 dark:text-amber-300">
                    <span className="font-bold">Watchout: </span>
                    <RichText text={rule.keyWatchout} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Deep Concept Breakdowns (All 9 Sub-Elements) */}
          <section data-section="concepts" className="space-y-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
              4. Deep First-Principles Concept Breakdowns ({richModule.concepts.length} Concepts)
            </h2>

            {richModule.concepts.map((concept, cIdx) => (
              <article
                key={concept.id}
                id={concept.id}
                data-concept-id={concept.id}
                className="scroll-mt-20 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              >
                <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    Concept {cIdx + 1} of {richModule.concepts.length}
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-slate-100">
                    {concept.title}
                  </h3>
                </div>

                {/* 4.1 Abbreviations & Symbols */}
                <div
                  data-sub="abbreviations"
                  className="print-break-avoid rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Abbreviations &amp; Symbols
                  </h4>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {concept.abbreviationsAndSymbols.map((abbr, aIdx) => (
                      <div
                        key={aIdx}
                        className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900 sm:text-sm"
                      >
                        <span className="font-bold text-sky-700 dark:text-sky-300">
                          <RichText text={abbr.symbol} />
                        </span>{' '}
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          ({abbr.fullName})
                        </span>
                        <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          <RichText text={abbr.meaning} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4.2 Why Do We Need This? & 4.3 Finance Desk Scenario */}
                <div className="grid gap-4 lg:grid-cols-2">
                  <div
                    data-sub="why-needed"
                    className="print-break-avoid rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/20"
                  >
                    <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                      <HelpCircle className="h-3.5 w-3.5" />
                      Why Do We Need This?
                    </h4>
                    <div className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      <RichText text={concept.whyNeeded} />
                    </div>
                  </div>

                  <div
                    data-sub="desk-scenario"
                    className="print-break-avoid rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                  >
                    <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      Real-World Finance Desk Scenario
                    </h4>
                    <div className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      <RichText text={concept.financeDeskScenario} />
                    </div>
                  </div>
                </div>

                {/* 4.4 Core Formulas & Decoder */}
                <div data-sub="formulas" className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Core Formulas &amp; Symbol-by-Symbol Decoder
                  </h4>
                  {concept.formulasAndDecoder.map((f, fIdx) => (
                    <div
                      key={fIdx}
                      className="print-break-avoid rounded-xl border border-sky-200/80 bg-sky-50/40 p-4 dark:border-sky-900/60 dark:bg-sky-950/20"
                    >
                      <div className="text-xs font-bold text-sky-900 dark:text-sky-200 sm:text-sm">
                        <RichText text={f.label} />
                      </div>
                      <div className="mt-2 overflow-x-auto max-w-full rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                        <MathBlock latex={f.formulaLatex} displayMode />
                      </div>
                      {f.decoder.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {f.decoder.map((d, dIdx) => (
                            <li
                              key={dIdx}
                              className="flex flex-wrap items-baseline gap-1.5 text-xs text-slate-700 dark:text-slate-300"
                            >
                              <span className="inline-flex items-center rounded bg-white px-1.5 py-0.5 font-semibold text-slate-900 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700">
                                <MathBlock latex={d.symbolLatex} />
                              </span>
                              <span className="font-semibold text-slate-900 dark:text-slate-100">
                                {d.fullName}:
                              </span>
                              <span>
                                <RichText text={d.explanation} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                {/* 4.5 Worked Examples */}
                <div data-sub="worked-examples" className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Step-by-Step Worked Examples
                  </h4>
                  {concept.workedExamples.map((ex) => (
                    <div
                      key={ex.id}
                      className="print-break-avoid rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {ex.title}
                        </div>
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                          Python Verified
                        </span>
                      </div>
                      <div className="mt-1.5 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          Given:{' '}
                        </span>
                        <RichText text={ex.given} />
                      </div>
                      <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                        {ex.steps.map((step, sIdx) => (
                          <li key={sIdx}>
                            <RichText text={step} />
                          </li>
                        ))}
                      </ol>
                      <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-xs font-bold text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200 sm:text-sm">
                        Answer: <RichText text={ex.answer} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 4.6 Implication & Inference + 4.7 Closest Cousin */}
                <div className="grid gap-4 lg:grid-cols-2">
                  <div
                    data-sub="implication"
                    className="print-break-avoid rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                      <Lightbulb className="h-3.5 w-3.5" />
                      Implication &amp; Economic Inference
                    </h4>
                    <div className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      <RichText text={concept.implicationAndInference} />
                    </div>
                  </div>

                  <div
                    data-sub="closest-cousin"
                    className="print-break-avoid rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                      <GitCompare className="h-3.5 w-3.5" />
                      Closest Cousin: {concept.closestCousinComparison.cousinName}
                    </h4>
                    <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          How they differ:{' '}
                        </span>
                        <RichText text={concept.closestCousinComparison.howTheyDiffer} />
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          When to use which:{' '}
                        </span>
                        <RichText text={concept.closestCousinComparison.whenToUseWhich} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4.8 TI BA II Plus Keystrokes */}
                <div
                  data-sub="ti-keystrokes"
                  className="print-break-avoid rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20"
                >
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    <Calculator className="h-3.5 w-3.5" />
                    TI BA II Plus Keystrokes
                  </h4>
                  <div className="mt-2.5 space-y-2.5">
                    {concept.tiBaIIPlusKeystrokes.map((ti, tIdx) => (
                      <div key={tIdx} className="text-xs sm:text-sm">
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          {ti.task}
                        </div>
                        <ul className="mt-1 space-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                          {ti.steps.map((s, sIdx) => (
                            <li key={sIdx} className="flex gap-2">
                              <span className="text-emerald-600 dark:text-emerald-400">
                                {sIdx + 1}.
                              </span>
                              <span className="break-words">
                                <RichText text={s} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4.9 Exam Traps & Personal Mistake-Log Alerts */}
                <div
                  data-sub="exam-traps"
                  className="print-break-avoid rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/60 dark:bg-amber-950/20"
                >
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Exam Traps &amp; Personal Mistake-Log Alerts
                  </h4>
                  <div className="mt-2.5 space-y-2.5">
                    {concept.examTrapsAndMistakeAlerts.map((trap, trIdx) => {
                      const matched = findMatchingMistake(
                        trap.mistakeId,
                        mistakes,
                        hub.hq.mistakes,
                      );
                      return (
                        <div
                          key={trIdx}
                          className="rounded-lg border border-amber-200/80 bg-white/85 p-3 text-xs dark:border-amber-900/50 dark:bg-slate-900/80 sm:text-sm"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {trap.title}
                            </span>
                            {matched && (
                              <span
                                data-trap-mistake-status={matched.status}
                                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                  matched.status === 'ACTIVE'
                                    ? 'bg-rose-600 text-white'
                                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                }`}
                              >
                                {matched.status} · {matched.source}
                              </span>
                            )}
                          </div>
                          <div className="mt-1 text-slate-700 dark:text-slate-300">
                            <RichText text={trap.description} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* 5. 60-Second Rapid-Revision Summary Table */}
          <section
            data-section="rapid-revision"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
              5. 60-Second Rapid-Revision Summary Table
            </h2>
            <div className="table-scroll-guard mt-4 overflow-x-auto max-w-full">
              <table className="w-full min-w-[580px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                    <th className="px-3 py-2.5 font-bold">Concept</th>
                    <th className="px-3 py-2.5 font-bold">Key Formula</th>
                    <th className="px-3 py-2.5 font-bold">60-Second Rule of Thumb</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {richModule.rapidRevisionTable.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                    >
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">
                        <RichText text={row.concept} />
                      </td>
                      <td className="px-3 py-2.5 align-top">
                        <div className="overflow-x-auto max-w-[260px] sm:max-w-none">
                          <MathBlock latex={row.formulaLatex} />
                        </div>
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        <RichText text={row.ruleOfThumb} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Auto-Synced Formula Playbook Delta (only if new items appear in formula_and_calc.md) */}
          {(mergedModule.novelPlaybookBullets.length > 0 ||
            mergedModule.novelPlaybookLatex.length > 0) && (
            <section className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-900/60 dark:bg-sky-950/20 sm:p-6">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Auto-Synced Playbook Additions (from STUDY_HQ/formula_and_calc.md)
              </h2>
              {mergedModule.novelPlaybookLatex.length > 0 && (
                <div className="mt-3 space-y-2">
                  {mergedModule.novelPlaybookLatex.map((expr, i) => (
                    <div
                      key={i}
                      className="overflow-x-auto rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <MathBlock latex={expr} displayMode />
                    </div>
                  ))}
                </div>
              )}
              {mergedModule.novelPlaybookBullets.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                  {mergedModule.novelPlaybookBullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-sky-500">•</span>
                      <span>
                        <RichText text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* 6. Self-Check Flashcards & Printable Bottom Answer Key */}
          <FlashcardSection
            moduleId={mergedModule.id}
            questions={richModule.recallQuestions}
          />
        </>
      ) : (
        /* AUTO-SYNCED MODULE VIEW (M9-M11, M12 Appendix, Subjects 2-10) */
        <div className="space-y-6" data-section="auto-synced-module">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <BookOpen className="h-4 w-4" />
              Auto-Synced Module View ({meta.status.replace('_', ' ')})
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              2027 Learning Outcome Statements &amp; Syllabus Context
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              Subject: <span className="font-semibold">{subject.name}</span> ({subject.weight}) · Roadmap Phase:{' '}
              <span className="font-semibold">{subject.roadmapPhase}</span>
            </p>

            {meta.losList && meta.losList.length > 0 ? (
              <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                {meta.losList.map((los, i) => (
                  <li
                    key={i}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/40"
                  >
                    <RichText text={los} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-4 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-950/30 dark:text-slate-400 sm:text-sm">
                This module is synced from <code className="font-mono">STUDY_HQ/syllabus_2027_map.md</code>. As you study it in your micro-loops and update <code className="font-mono">formula_and_calc.md</code>, <code className="font-mono">progress.md</code>, and <code className="font-mono">mistake_log.md</code>, formulas and alerts will appear here automatically.
              </div>
            )}
          </section>

          {playbookEntries.length > 0 ? (
            <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100">
                <Calculator className="h-5 w-5 text-emerald-500" />
                Synced Formula &amp; Calculator Playbook
              </h2>
              {playbookEntries.map((entry) => (
                <div
                  key={entry.moduleKey}
                  className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                    {entry.heading}
                  </h3>
                  {entry.latexExpressions.length > 0 && (
                    <div className="space-y-2">
                      {entry.latexExpressions.map((expr, eIdx) => (
                        <div
                          key={eIdx}
                          className="overflow-x-auto rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <MathBlock latex={expr} displayMode />
                        </div>
                      ))}
                    </div>
                  )}
                  {entry.bullets.length > 0 && (
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 sm:text-sm">
                      {entry.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2">
                          <span className="text-sky-500">•</span>
                          <span>
                            <RichText text={b} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          ) : (
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-100">
                <Wrench className="h-4 w-4 text-emerald-500" />
                TI BA II Plus Readiness Checklist
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                No module-specific formulas logged in <code className="font-mono">formula_and_calc.md</code> yet. Keep your calculator in standard exam setup:
              </p>
              <ul className="mt-3 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {hub.hq.formulaPlaybook.tiSetup.slice(0, 6).map((line, i) => (
                  <li key={i}>
                    • <RichText text={line} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Prev / Next Module Footer Navigation */}
      <nav
        aria-label="Module pagination"
        className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800"
      >
        {prevMod ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/module/${prevMod.id}`)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {prevMod.meta.displayCode}: {prevMod.meta.title}
            </span>
          </button>
        ) : (
          <span />
        )}

        {nextMod && (
          <button
            type="button"
            onClick={() => onNavigate(`#/module/${nextMod.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-sky-700 sm:text-sm"
          >
            <span>
              {nextMod.meta.displayCode}: {nextMod.meta.title}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </nav>
    </div>
  );
}
