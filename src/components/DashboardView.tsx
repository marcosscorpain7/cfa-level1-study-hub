import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  Flame,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import type { MergedStudyHub } from '../utils/mergeStudyData';
import { RichText } from './MathBlock';

interface DashboardViewProps {
  hub: MergedStudyHub;
  onNavigate: (route: string) => void;
}

export function DashboardView({ hub, onNavigate }: DashboardViewProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('quant');
  const { hq, coreModuleCounts, mistakeCounts } = hub;
  const activeModuleId = `${hq.progress.currentSubjectId}-${hq.progress.currentModuleCode}`;

  const quantSubject = hq.progress.subjects.find((s) => s.id === 'quant');
  const selectedCurriculum =
    hq.curriculum.find((c) => c.id === selectedSubjectId) ?? hq.curriculum[0];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-5 text-white shadow-lg dark:border-slate-800 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-300 ring-1 ring-sky-400/30">
                <Flame className="h-3.5 w-3.5" />
                {hq.meta.term} · Live Synced
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                Exam: {hq.meta.examDate} · Pace: {hq.meta.weeklyPace}
              </span>
            </div>

            <h1 className="text-xl font-extrabold tracking-tight sm:text-3xl">
              {hq.progress.currentPosition}
            </h1>
            <p className="text-xs text-slate-300 sm:text-sm">
              Last Completed: <span className="font-semibold text-white">{hq.progress.lastCompletedStep}</span>{' '}
              · Spaced-Repetition Counter:{' '}
              <span className="font-semibold text-sky-300">
                {hq.progress.spacedRepCurrent} / {hq.progress.spacedRepTarget}
              </span>{' '}
              · Blackout: <span className="font-medium text-amber-300">{hq.meta.blackoutPeriod.label}</span>
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-2.5 lg:shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(`#/module/${activeModuleId}`)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-sky-400 sm:text-sm"
            >
              Resume {hq.progress.currentModuleCode.toUpperCase()}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/wizard')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:text-sm"
            >
              <Compass className="h-4 w-4 text-sky-300" />
              Decision Wizard
            </button>
            {mistakeCounts.active > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('#/mistakes')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/20 px-4 py-2.5 text-xs font-bold text-rose-200 ring-1 ring-rose-400/40 transition hover:bg-rose-500/30 sm:text-sm"
              >
                <AlertTriangle className="h-4 w-4 text-rose-400" />
                {mistakeCounts.active} Active Mistake
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4 Summary KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Core Modules</span>
            <BookOpen className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {coreModuleCounts.completed}
            </span>
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              / {coreModuleCounts.total} completed
            </span>
          </div>
          <div className="mt-1 text-xs text-sky-600 dark:text-sky-400">
            {coreModuleCounts.inProgress} in progress · {coreModuleCounts.upcoming} upcoming
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Quant Accuracy</span>
            <Award className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {quantSubject?.accuracyPct ?? 0}%
            </span>
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              ({quantSubject?.correctCount ?? 0}/{quantSubject?.totalCount ?? 0} Qs)
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {quantSubject?.microLoopsDone ?? 0} micro-loops completed
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('#/mistakes')}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-rose-800"
        >
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Mistake Ledger</span>
            <ShieldAlert className="h-4 w-4 text-rose-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
              {mistakeCounts.active} Active
            </span>
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              · {mistakeCounts.cleared} Cleared
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Click to review all {mistakeCounts.total} entries
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#/widgets')}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-800"
        >
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Interactive Labs</span>
            <Cpu className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              5 SVG Labs
            </span>
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              · {hub.richModules.length} Deep Guides
            </span>
          </div>
          <div className="mt-1 text-xs text-sky-600 dark:text-sky-400">
            TVM · Skew · Bayes · Normal Z · Frontier
          </div>
        </button>
      </section>

      {/* Curriculum Explorer Cards */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              2027 Curriculum Modules
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select a subject below to launch rich interactive study guides (M1–M8) or auto-synced LOS &amp; playbook views.
            </p>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {hq.curriculum.map((subj) => {
            const active = subj.id === selectedCurriculum.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSelectedSubjectId(subj.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {subj.order}. {subj.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {selectedCurriculum.modules.map((modMeta) => {
            const mod = hub.modulesById[modMeta.id];
            if (!mod) return null;
            const status = mod.meta.status;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(`#/module/${mod.id}`)}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition hover:shadow-md ${
                  status === 'in_progress'
                    ? 'border-sky-400 bg-sky-50/50 dark:border-sky-600 dark:bg-sky-950/25'
                    : 'border-slate-200 bg-slate-50/60 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-sky-700'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white dark:bg-slate-800">
                        {mod.meta.displayCode}
                      </span>
                      {mod.meta.kind === 'appendix' && (
                        <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          Appendix
                        </span>
                      )}
                      {mod.richModule && (
                        <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                          Full R2 Guide
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                          : status === 'in_progress'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {status === 'completed' ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : status === 'in_progress' ? (
                        <Clock className="h-3 w-3" />
                      ) : null}
                      {status === 'completed'
                        ? 'Completed'
                        : status === 'in_progress'
                          ? 'In Progress'
                          : 'Upcoming'}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {mod.meta.title}
                  </h3>
                  {mod.meta.finTreeTimestamp && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      FinTree: {mod.meta.finTreeTimestamp}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 text-xs dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {mod.activeMistakeCount > 0 && (
                      <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">
                        {mod.activeMistakeCount} ACTIVE
                      </span>
                    )}
                    {mod.clearedMistakeCount > 0 && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        {mod.clearedMistakeCount} Cleared
                      </span>
                    )}
                    {mod.activeMistakeCount === 0 && mod.clearedMistakeCount === 0 && (
                      <span className="text-[11px] text-slate-400">No logged mistakes</span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400">
                    Open <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Topic Mastery Dashboard Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Topic Mastery Dashboard (All 10 Subjects)
        </h2>
        <div className="table-scroll-guard mt-4">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <th className="px-3 py-2.5 font-semibold">Subject</th>
                <th className="px-3 py-2.5 font-semibold">Exam Weight</th>
                <th className="px-3 py-2.5 font-semibold">Target Dates</th>
                <th className="px-3 py-2.5 font-semibold">Micro-Loops</th>
                <th className="px-3 py-2.5 font-semibold">Q-Bank</th>
                <th className="px-3 py-2.5 font-semibold">Accuracy</th>
                <th className="px-3 py-2.5 font-semibold">Topic Test</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {hq.progress.subjects.map((subj) => (
                <tr
                  key={subj.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedSubjectId(subj.id)}
                      className="text-left hover:text-sky-600 dark:hover:text-sky-400"
                    >
                      {subj.order}. {subj.name}
                    </button>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">
                    {subj.weight}
                  </td>
                  <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">
                    {subj.targetDates}
                  </td>
                  <td className="px-3 py-2.5 font-medium">{subj.microLoopsDone}</td>
                  <td className="px-3 py-2.5 font-medium">{subj.qBankAnswered}</td>
                  <td className="px-3 py-2.5">
                    <span
                      className={
                        subj.accuracyPct !== null
                          ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-400'
                      }
                    >
                      {subj.accuracyText}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600 dark:text-slate-400">
                    {subj.cumulativeTestStatus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Checklist & TI Setup */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Hardware &amp; Practical Skills Checklist
          </h2>
          <ul className="mt-3 space-y-2.5">
            {hq.progress.checklist.map((item) => (
              <li
                key={item.label}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/40 sm:text-sm"
              >
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  {item.done ? '✅' : '⬜'} {item.label}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {item.detail}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-emerald-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              TI BA II Plus Global Setup
            </h2>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {hq.formulaPlaybook.tiSetup.map((line, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-sky-500">•</span>
                <span>
                  <RichText text={line} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
