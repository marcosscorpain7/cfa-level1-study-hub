import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  Compass,
  FileQuestion,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { MergedStudyHub } from '../utils/mergeStudyData';
import {
  buildSearchIndex,
  runSearch,
  type SearchResult,
  type SearchResultCategory,
} from '../utils/search';
import { RichText } from './MathBlock';

interface GlobalSearchModalProps {
  isOpen: boolean;
  hub: MergedStudyHub;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

const CATEGORY_TABS: Array<{ id: SearchResultCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'module', label: 'Modules' },
  { id: 'concept', label: 'Concepts' },
  { id: 'formula', label: 'Formulas' },
  { id: 'decision', label: 'Decisions' },
  { id: 'trap', label: 'Traps' },
  { id: 'mistake', label: 'Mistakes' },
  { id: 'question', label: 'Questions' },
];

function CategoryIcon({ category }: { category: SearchResultCategory }) {
  switch (category) {
    case 'module':
      return <BookOpen className="h-4 w-4 text-sky-500" />;
    case 'concept':
      return <Sparkles className="h-4 w-4 text-indigo-500" />;
    case 'formula':
      return <Calculator className="h-4 w-4 text-emerald-500" />;
    case 'decision':
      return <Compass className="h-4 w-4 text-cyan-500" />;
    case 'trap':
    case 'mistake':
      return <AlertTriangle className="h-4 w-4 text-rose-500" />;
    case 'question':
      return <FileQuestion className="h-4 w-4 text-amber-500" />;
  }
}

function badgeClasses(tone?: SearchResult['badgeTone']): string {
  switch (tone) {
    case 'rose':
      return 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 border-rose-200 dark:border-rose-800';
    case 'emerald':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
    case 'amber':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    case 'sky':
      return 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800';
    default:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  }
}

export function GlobalSearchModal({
  isOpen,
  hub,
  onClose,
  onNavigate,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchResultCategory | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo(() => buildSearchIndex(hub), [hub]);
  const results = useMemo(
    () => runSearch(index, query, category, 36),
    [index, query, category],
  );

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev + 1) % results.length,
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0
            ? 0
            : (prev - 1 + results.length) % results.length,
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        onNavigate(results[activeIndex].route);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, results, activeIndex, onClose, onNavigate]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-12 backdrop-blur-sm sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Global Study Hub Search"
      data-testid="global-search-modal"
      onClick={onClose}
    >
      <div
        className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-slate-200 px-3 py-3 dark:border-slate-800 sm:px-4">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts, formulas, TI keystrokes, traps, mistakes..."
            aria-label="Search study hub"
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-slate-100 sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/40 sm:px-4">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-2 sm:p-3">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching concepts, formulas, or mistakes found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1.5">
              {results.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate(item.route);
                        onClose();
                      }}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                        selected
                          ? 'border-sky-400 bg-sky-50/80 dark:border-sky-600 dark:bg-sky-950/40'
                          : 'border-transparent hover:border-slate-200 hover:bg-slate-50 dark:hover:border-slate-800 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        <CategoryIcon category={item.category} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            <RichText text={item.title} />
                          </span>
                          {item.badge && (
                            <span
                              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${badgeClasses(
                                item.badgeTone,
                              )}`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                          {item.subtitle}
                        </div>
                        {item.snippet && (
                          <div className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                            <RichText text={item.snippet} />
                          </div>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
          <span>
            {results.length} result{results.length === 1 ? '' : 's'} shown
          </span>
          <span className="hidden sm:inline">
            ↑↓ Navigate · Enter Open · Esc Close
          </span>
        </div>
      </div>
    </div>
  );
}
