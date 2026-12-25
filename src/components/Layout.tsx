import { useEffect, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  LayoutDashboard,
  Menu,
  Moon,
  Printer,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type { MergedStudyHub } from '../utils/mergeStudyData';
import type { ThemeMode } from '../utils/storage';

interface LayoutProps {
  hub: MergedStudyHub;
  currentRoute: string;
  activeModuleId?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onNavigate: (route: string) => void;
  children: ReactNode;
}

function getDaysUntilExam(examDateIso: string): number {
  const target = new Date(`${examDateIso}T00:00:00Z`).getTime();
  const now = Date.now();
  return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
}

export function Layout({
  hub,
  currentRoute,
  activeModuleId,
  theme,
  onToggleTheme,
  onOpenSearch,
  onNavigate,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSubjectId = activeModuleId
    ? hub.modulesById[activeModuleId]?.subject.id ?? hub.hq.progress.currentSubjectId
    : hub.hq.progress.currentSubjectId;

  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>(() => ({
    [activeSubjectId]: true,
  }));

  useEffect(() => {
    if (activeSubjectId) {
      setExpandedSubjects((prev) => ({ ...prev, [activeSubjectId]: true }));
    }
  }, [activeSubjectId]);

  const toggleSubject = (subjectId: string) => {
    setExpandedSubjects((prev) => ({ ...prev, [subjectId]: !prev[subjectId] }));
  };

  const daysLeft = getDaysUntilExam(hub.hq.meta.examDate);

  const handleNav = (route: string) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isDashboard = currentRoute === '#/' || currentRoute === '';
  const isWizard = currentRoute.startsWith('#/wizard');
  const isMistakes = currentRoute.startsWith('#/mistakes');
  const isWidgets = currentRoute.startsWith('#/widgets');

  const sidebarContent = (
    <div className="flex h-full flex-col overflow-y-auto px-3 py-4">
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => handleNav('#/')}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
            isDashboard
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <LayoutDashboard className="h-4 w-4 shrink-0" />
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          onClick={() => handleNav('#/wizard')}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
            isWizard
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <Compass className="h-4 w-4 shrink-0" />
          <span>Decision Wizard</span>
        </button>

        <button
          type="button"
          onClick={() => handleNav('#/mistakes')}
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
            isMistakes
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Mistake Ledger</span>
          </span>
          {hub.mistakeCounts.active > 0 && (
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                isMistakes
                  ? 'bg-white text-rose-700'
                  : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
              }`}
            >
              {hub.mistakeCounts.active} ACTIVE
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleNav('#/widgets')}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
            isWidgets
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <Cpu className="h-4 w-4 shrink-0" />
          <span>Interactive Widgets Lab</span>
        </button>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="mb-2 flex items-center justify-between px-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            2027 Curriculum (10 Subjects)
          </span>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {hub.coreModuleCounts.completed}/{hub.coreModuleCounts.total}
          </span>
        </div>

        <div className="space-y-1.5">
          {hub.hq.curriculum.map((subject) => {
            const isOpen = !!expandedSubjects[subject.id];
            const subjectModules = subject.modules
              .map((m) => hub.modulesById[m.id])
              .filter(Boolean);
            const activeSubjectMistakes = subjectModules.reduce(
              (acc, m) => acc + m.activeMistakeCount,
              0,
            );

            return (
              <div
                key={subject.id}
                className="rounded-xl border border-slate-200/70 bg-slate-50/50 dark:border-slate-800/80 dark:bg-slate-950/30"
              >
                <button
                  type="button"
                  onClick={() => toggleSubject(subject.id)}
                  className="flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left text-xs font-bold text-slate-800 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/50"
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    {isOpen ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    )}
                    <span className="truncate">
                      {subject.order}. {subject.name}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    {activeSubjectMistakes > 0 && (
                      <span className="h-2 w-2 rounded-full bg-rose-500" title="Active mistakes" />
                    )}
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {subject.weight}
                    </span>
                  </span>
                </button>

                {isOpen && (
                  <ul className="space-y-0.5 border-t border-slate-200/70 px-1.5 py-1.5 dark:border-slate-800/80">
                    {subjectModules.map((mod) => {
                      const isCurrent = activeModuleId === mod.id;
                      const status = mod.meta.status;
                      return (
                        <li key={mod.id}>
                          <button
                            type="button"
                            onClick={() => handleNav(`#/module/${mod.id}`)}
                            className={`flex w-full items-center justify-between gap-1.5 rounded-lg px-2 py-1.5 text-left text-xs transition ${
                              isCurrent
                                ? 'bg-sky-600 font-semibold text-white'
                                : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-1.5">
                              {status === 'completed' ? (
                                <CheckCircle2
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    isCurrent ? 'text-white' : 'text-emerald-500'
                                  }`}
                                />
                              ) : status === 'in_progress' ? (
                                <Clock
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    isCurrent ? 'text-white' : 'text-sky-500'
                                  }`}
                                />
                              ) : (
                                <BookOpen
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    isCurrent ? 'text-white' : 'text-slate-400'
                                  }`}
                                />
                              )}
                              <span className="shrink-0 font-bold">
                                {mod.meta.displayCode}
                              </span>
                              <span className="truncate">{mod.meta.title}</span>
                            </span>

                            <span className="flex shrink-0 items-center gap-1">
                              {mod.meta.kind === 'appendix' && (
                                <span
                                  className={`rounded px-1 py-0.5 text-[9px] font-bold uppercase ${
                                    isCurrent
                                      ? 'bg-white/20 text-white'
                                      : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                  }`}
                                >
                                  App
                                </span>
                              )}
                              {mod.activeMistakeCount > 0 && (
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                    isCurrent
                                      ? 'bg-rose-500 text-white'
                                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                  }`}
                                >
                                  {mod.activeMistakeCount} ACTIVE
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Sticky Top Header */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => handleNav('#/')}
              className="flex min-w-0 items-center gap-2 text-left"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-extrabold text-sky-400 dark:bg-sky-500/20 dark:text-sky-300">
                CFA
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                  CFA Level I Study Hub
                </div>
                <div className="hidden truncate text-[11px] text-slate-500 dark:text-slate-400 sm:block">
                  {hub.hq.meta.term} · Exam May 15, 2027 ({daysLeft}d)
                </div>
              </div>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search study hub"
              data-testid="open-search-btn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Search className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400 md:inline">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              data-testid="theme-toggle-btn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 shrink-0 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 shrink-0 text-slate-600" />
              )}
              <span className="hidden md:inline">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print to PDF"
              data-testid="print-btn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Printer className="h-4 w-4 shrink-0 text-slate-600 dark:text-slate-300" />
              <span className="hidden md:inline">Print PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Study Navigator
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{sidebarContent}</div>
          </aside>
        </div>
      )}

      {/* Main Layout */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 min-w-0">
        <aside className="no-print hidden lg:block lg:w-72 lg:shrink-0 lg:border-r lg:border-slate-200 lg:bg-white/70 dark:lg:border-slate-800 dark:lg:bg-slate-900/50">
          <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto">
            {sidebarContent}
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-3 py-5 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
