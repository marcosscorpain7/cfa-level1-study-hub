import { useState } from 'react';
import type { WidgetId } from '../../types/study';
import { TvmCompoundingWidget } from './TvmCompoundingWidget';
import { SkewKurtosisWidget } from './SkewKurtosisWidget';
import { ProbabilityTreeWidget } from './ProbabilityTreeWidget';
import { NormalZCurveWidget } from './NormalZCurveWidget';
import { EfficientFrontierWidget } from './EfficientFrontierWidget';

const WIDGET_META: Array<{
  id: WidgetId;
  shortTitle: string;
  modules: string;
}> = [
  { id: 'tvm', shortTitle: 'TVM & Compounding', modules: 'M1 · M4' },
  { id: 'skew-kurtosis', shortTitle: 'Skewness & Kurtosis', modules: 'M5' },
  { id: 'prob-tree', shortTitle: "Bayes' Probability Tree", modules: 'M6' },
  { id: 'normal-z', shortTitle: "Normal Z & Roy's SF", modules: 'M6 · M7' },
  { id: 'efficient-frontier', shortTitle: 'Efficient Frontier & CAL', modules: 'M8' },
];

function renderWidget(id: WidgetId) {
  switch (id) {
    case 'tvm':
      return <TvmCompoundingWidget />;
    case 'skew-kurtosis':
      return <SkewKurtosisWidget />;
    case 'prob-tree':
      return <ProbabilityTreeWidget />;
    case 'normal-z':
      return <NormalZCurveWidget />;
    case 'efficient-frontier':
      return <EfficientFrontierWidget />;
  }
}

export function WidgetHost({ widgetIds }: { widgetIds: WidgetId[] }) {
  if (!widgetIds || widgetIds.length === 0) {
    return null;
  }

  return (
    <div className="space-y-5">
      {widgetIds.map((id) => (
        <div key={id} className="print-break-avoid">
          {renderWidget(id)}
        </div>
      ))}
    </div>
  );
}

export function AllWidgetsLab() {
  const [activeTab, setActiveTab] = useState<WidgetId | 'all'>('all');

  const jumpToWidget = (id: WidgetId) => {
    setActiveTab(id);
    const el = document.getElementById(`lab-widget-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div data-testid="all-widgets-lab" className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Interactive Quant Visual Lab
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              5 live SVG math simulators mapped directly to Quant Modules M1–M8 and TI BA II Plus workflows.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors no-print ${
              activeTab === 'all'
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            Show All 5
          </button>
        </div>

        {/* Quick Jump Tabs */}
        <div className="flex flex-wrap gap-2 mt-4 no-print" role="tablist" aria-label="Widget Quick Jump Tabs">
          {WIDGET_META.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`lab-jump-${item.id}`}
                onClick={() => jumpToWidget(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span>{item.shortTitle}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                    isActive
                      ? 'bg-sky-500/40 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.modules}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        {WIDGET_META.map((item) => (
          <section
            key={item.id}
            id={`lab-widget-${item.id}`}
            className={`scroll-mt-20 transition-all ${
              activeTab !== 'all' && activeTab !== item.id ? 'opacity-90' : ''
            }`}
          >
            {renderWidget(item.id)}
          </section>
        ))}
      </div>
    </div>
  );
}
