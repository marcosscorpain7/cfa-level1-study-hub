import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Compass,
  Lightbulb,
  Search,
} from 'lucide-react';
import { RICH_MODULES } from '../data/modules/registry';
import { MathBlock, RichText } from './MathBlock';

interface DecisionWizardProps {
  onNavigate: (route: string) => void;
}

interface WizardRuleItem {
  key: string;
  moduleId: string;
  moduleCode: string;
  moduleTitle: string;
  domain: string;
  conceptId?: string;
  ifQuestionSays: string;
  pickMethod: string;
  formulaLatex?: string;
  why?: string;
  tiTip?: string;
  keyWatchout: string;
}

function inferDomain(
  moduleId: string,
  explicitDomain: string | undefined,
  text: string,
): string {
  if (explicitDomain && explicitDomain.trim().length > 0) {
    return explicitDomain.trim();
  }
  const lower = text.toLowerCase();
  if (moduleId === 'quant-m1' || moduleId === 'quant-m2' || moduleId === 'quant-m3') {
    return 'Returns & Benchmarking';
  }
  if (moduleId === 'quant-m4') {
    return 'TVM & Valuation';
  }
  if (moduleId === 'quant-m5') {
    return 'Dispersion & Shape';
  }
  if (moduleId === 'quant-m6') {
    if (
      lower.includes('bayes') ||
      lower.includes('conditional') ||
      lower.includes('prior') ||
      lower.includes('total probability') ||
      lower.includes('independent') ||
      lower.includes('mutually exclusive') ||
      lower.includes('joint')
    ) {
      return 'Probability & Bayes';
    }
    return 'Distributions & Tail Risk';
  }
  if (moduleId === 'quant-m7') {
    if (
      lower.includes('confidence') ||
      lower.includes('interval') ||
      lower.includes('central limit') ||
      lower.includes('standard error') ||
      lower.includes('bootstrap') ||
      lower.includes('jackknife') ||
      lower.includes('stratif') ||
      lower.includes('bias') ||
      lower.includes('sample size')
    ) {
      return 'Sampling & CIs';
    }
    return 'Hypothesis Testing';
  }
  if (moduleId === 'quant-m8') {
    return 'Portfolio Math';
  }
  return 'Quantitative Methods';
}

export function DecisionWizard({ onNavigate }: DecisionWizardProps) {
  const allRules = useMemo<WizardRuleItem[]>(() => {
    const list: WizardRuleItem[] = [];
    for (const mod of RICH_MODULES) {
      for (const rule of mod.decisionFlowchart.rules) {
        const domain = inferDomain(
          mod.id,
          rule.domain,
          `${rule.ifQuestionSays} ${rule.pickMethod} ${rule.why ?? ''}`,
        );
        list.push({
          key: `${mod.id}-${rule.id}`,
          moduleId: mod.id,
          moduleCode: mod.displayCode,
          moduleTitle: mod.title,
          domain,
          conceptId: rule.conceptId,
          ifQuestionSays: rule.ifQuestionSays,
          pickMethod: rule.pickMethod,
          formulaLatex: rule.formulaLatex,
          why: rule.why,
          tiTip: rule.tiTip,
          keyWatchout: rule.keyWatchout,
        });
      }
    }
    return list;
  }, []);

  const domains = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of allRules) {
      counts.set(r.domain, (counts.get(r.domain) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [allRules]);

  const [selectedDomain, setSelectedDomain] = useState<string>('ALL');
  const [keyword, setKeyword] = useState('');
  const [selectedRuleKey, setSelectedRuleKey] = useState<string>(
    () => allRules[0]?.key ?? '',
  );

  const filteredRules = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return allRules.filter((r) => {
      if (selectedDomain !== 'ALL' && r.domain !== selectedDomain) return false;
      if (!q) return true;
      const hay = [
        r.domain,
        r.moduleCode,
        r.ifQuestionSays,
        r.pickMethod,
        r.why ?? '',
        r.tiTip ?? '',
        r.keyWatchout,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allRules, selectedDomain, keyword]);

  const activeRule = useMemo(() => {
    return (
      filteredRules.find((r) => r.key === selectedRuleKey) ??
      filteredRules[0] ??
      null
    );
  }, [filteredRules, selectedRuleKey]);

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          <Compass className="h-4 w-4" />
          Interactive Exam Triage
        </div>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
          &ldquo;Which Method Should I Pick?&rdquo; Decision Wizard
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
          Step 1: Narrow by Quant domain or type an exam phrase (e.g.,{' '}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            continuous, perpetuity, downside, Bayes, unequal variance, GMVP
          </span>
          ). Step 2: Click the matching exam cue to see the exact formula, TI BA II Plus tip, and trap alert.
        </p>
      </header>

      {/* Step 1: Domain + Keyword Filter */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Step 1 · Choose Domain or Search Cue
          </h2>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Filter cues (e.g. Sharpe, t-test, FX)..."
              aria-label="Filter decision cues"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedDomain('ALL')}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              selectedDomain === 'ALL'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            All Domains ({allRules.length})
          </button>
          {domains.map((d) => (
            <button
              key={d.name}
              type="button"
              onClick={() => setSelectedDomain(d.name)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                selectedDomain === d.name
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {d.name} ({d.count})
            </button>
          ))}
        </div>
      </section>

      {/* Step 2: Cue List + Method Recommendation */}
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Step 2 · If the Question Says...
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {filteredRules.length} cues
            </span>
          </div>

          {filteredRules.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No exam cues match your filter. Try clearing the search box.
            </p>
          ) : (
            <div className="max-h-[34rem] space-y-2 overflow-y-auto pr-1">
              {filteredRules.map((rule) => {
                const isSelected = activeRule?.key === rule.key;
                return (
                  <button
                    key={rule.key}
                    type="button"
                    onClick={() => setSelectedRuleKey(rule.key)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/90 shadow-sm dark:border-sky-500 dark:bg-sky-950/50'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                        {rule.moduleCode}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {rule.domain}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                      <RichText text={rule.ifQuestionSays} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          {activeRule ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Recommended Method ({activeRule.moduleCode} · {activeRule.domain})
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                    <RichText text={activeRule.pickMethod} />
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      activeRule.conceptId
                        ? `#/module/${activeRule.moduleId}#${activeRule.conceptId}`
                        : `#/module/${activeRule.moduleId}`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-sky-700"
                >
                  Open Module Concept
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Exam Cue Trigger
                </div>
                <div className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                  <RichText text={activeRule.ifQuestionSays} />
                </div>
              </div>

              {activeRule.formulaLatex && (
                <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/30">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                    Core Formula
                  </div>
                  <div className="mt-2 overflow-x-auto">
                    <MathBlock latex={activeRule.formulaLatex} displayMode />
                  </div>
                </div>
              )}

              {activeRule.why && (
                <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Why This Method Works
                  </div>
                  <div className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <RichText text={activeRule.why} />
                  </div>
                </div>
              )}

              {activeRule.tiTip && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <Calculator className="h-3.5 w-3.5" />
                    TI BA II Plus Quick Tip
                  </div>
                  <div className="mt-1.5 text-sm text-emerald-950 dark:text-emerald-100">
                    <RichText text={activeRule.tiTip} />
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/30">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Key Watchout / Trap
                </div>
                <div className="mt-1.5 text-sm text-amber-950 dark:text-amber-100">
                  <RichText text={activeRule.keyWatchout} />
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Select a decision cue on the left to inspect its method and watchouts.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
