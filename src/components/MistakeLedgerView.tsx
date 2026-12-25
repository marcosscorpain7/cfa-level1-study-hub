import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Search,
  ShieldAlert,
} from 'lucide-react';
import type { MergedStudyHub } from '../utils/mergeStudyData';
import { RichText } from './MathBlock';

interface MistakeLedgerViewProps {
  hub: MergedStudyHub;
  onNavigate: (route: string) => void;
}

type StatusFilter = 'all' | 'active' | 'cleared';

export function MistakeLedgerView({ hub, onNavigate }: MistakeLedgerViewProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const { total, active, cleared } = hub.mistakeCounts;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hub.hq.mistakes.filter((m) => {
      if (statusFilter === 'active' && m.status !== 'ACTIVE') return false;
      if (statusFilter === 'cleared' && m.status !== 'CLEARED') return false;
      if (!q) return true;
      return [
        m.topicModuleRaw,
        m.source,
        m.mistakeType,
        m.rootCause,
        m.redoStatusRaw,
        m.date,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [hub.hq.mistakes, statusFilter, query]);

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              <ShieldAlert className="h-4 w-4" />
              Live Synced from STUDY_HQ/mistake_log.md
            </div>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
              Personal Mistake Ledger
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every missed or low-confidence question with its first-principles fix. Active items trigger warning badges inside module guides until cleared in spaced-repetition recaps.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-center dark:border-rose-900 dark:bg-rose-950/40">
              <div className="text-lg font-bold text-rose-700 dark:text-rose-300">
                {active}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-400">
                Active Recap
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
              <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                {cleared}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                Cleared
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter mistakes by status">
          <button
            type="button"
            role="tab"
            aria-selected={statusFilter === 'all'}
            data-filter="all"
            onClick={() => setStatusFilter('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              statusFilter === 'all'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            All ({total})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={statusFilter === 'active'}
            data-filter="active"
            onClick={() => setStatusFilter('active')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              statusFilter === 'active'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-300'
            }`}
          >
            Active ({active})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={statusFilter === 'cleared'}
            data-filter="cleared"
            onClick={() => setStatusFilter('cleared')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              statusFilter === 'cleared'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300'
            }`}
          >
            Cleared ({cleared})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mistakes or root causes..."
            aria-label="Search mistake ledger"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </section>

      <div className="space-y-3" data-testid="mistake-list">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            No mistakes match this filter.
          </div>
        ) : (
          filtered.map((m) => {
            const isActive = m.status === 'ACTIVE';
            const targetModId = `${m.subjectId}-${m.moduleCode}`;
            const targetExists = Boolean(hub.modulesById[targetModId]);

            return (
              <article
                key={m.id}
                data-mistake-id={m.id}
                data-mistake-status={m.status}
                className={`print-break-avoid rounded-2xl border p-4 shadow-sm transition sm:p-5 ${
                  isActive
                    ? 'border-rose-300 bg-rose-50/50 dark:border-rose-800 dark:bg-rose-950/20'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isActive
                          ? 'bg-rose-600 text-white'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                      }`}
                    >
                      {isActive ? (
                        <AlertCircle className="h-3.5 w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      {m.status}
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {m.topicModuleRaw}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {m.source}
                    </span>
                    <span className="rounded-md bg-amber-100/80 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                      {m.mistakeType}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span>{m.date}</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {m.redoStatusRaw}
                    </span>
                  </div>
                </div>

                <div className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Root Cause &amp; Intuitive Fix:{' '}
                  </span>
                  <RichText text={m.rootCause} />
                </div>

                {targetExists && (
                  <div className="no-print mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/module/${targetModId}`)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300 dark:hover:bg-sky-900/50"
                    >
                      Open {m.subjectId.toUpperCase()} {m.moduleCode.toUpperCase()} Guide
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
