import { useCallback, useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { DecisionWizard } from './components/DecisionWizard';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { Layout } from './components/Layout';
import { MistakeLedgerView } from './components/MistakeLedgerView';
import { ModuleView } from './components/ModuleView';
import { AllWidgetsLab } from './components/widgets/WidgetHost';
import { MERGED_STUDY_HUB } from './utils/mergeStudyData';
import {
  applyThemeClass,
  getStoredTheme,
  setStoredTheme,
  type ThemeMode,
} from './utils/storage';

interface ParsedRoute {
  view: 'dashboard' | 'module' | 'wizard' | 'mistakes' | 'widgets';
  moduleId?: string;
  conceptId?: string;
}

function parseHashRoute(hash: string): ParsedRoute {
  const clean = hash.replace(/^#/, '');
  if (!clean || clean === '/') {
    return { view: 'dashboard' };
  }
  if (clean.startsWith('/wizard')) {
    return { view: 'wizard' };
  }
  if (clean.startsWith('/mistakes')) {
    return { view: 'mistakes' };
  }
  if (clean.startsWith('/widgets')) {
    return { view: 'widgets' };
  }
  if (clean.startsWith('/module/')) {
    const rest = clean.slice('/module/'.length);
    const [rawModuleId, rawConceptId] = rest.split('#');
    return {
      view: 'module',
      moduleId: rawModuleId || undefined,
      conceptId: rawConceptId || undefined,
    };
  }
  return { view: 'dashboard' };
}

export function App() {
  const [hash, setHash] = useState<string>(() => window.location.hash || '#/');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const stored = getStoredTheme();
    applyThemeClass(stored);
    return stored;
  });
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!isEditable && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const parsed = parseHashRoute(hash);

  useEffect(() => {
    if (parsed.view === 'module' && parsed.conceptId) {
      const targetId = parsed.conceptId;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [parsed.view, parsed.moduleId, parsed.conceptId]);

  const navigate = useCallback((route: string) => {
    const normalized = route.startsWith('#') ? route : `#${route}`;
    if (window.location.hash === normalized) {
      setHash(normalized);
      const reparsed = parseHashRoute(normalized);
      if (reparsed.conceptId) {
        document
          .getElementById(reparsed.conceptId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.location.hash = normalized;
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      setStoredTheme(next);
      return next;
    });
  }, []);

  const activeModule =
    parsed.view === 'module' && parsed.moduleId
      ? MERGED_STUDY_HUB.modulesById[parsed.moduleId]
      : undefined;

  return (
    <>
      <Layout
        hub={MERGED_STUDY_HUB}
        currentRoute={hash}
        activeModuleId={activeModule?.id}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={navigate}
      >
        {parsed.view === 'dashboard' && (
          <DashboardView hub={MERGED_STUDY_HUB} onNavigate={navigate} />
        )}

        {parsed.view === 'wizard' && <DecisionWizard onNavigate={navigate} />}

        {parsed.view === 'mistakes' && (
          <MistakeLedgerView hub={MERGED_STUDY_HUB} onNavigate={navigate} />
        )}

        {parsed.view === 'widgets' && <AllWidgetsLab />}

        {parsed.view === 'module' &&
          (activeModule ? (
            <ModuleView
              mergedModule={activeModule}
              hub={MERGED_STUDY_HUB}
              onNavigate={navigate}
            />
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Module Not Found
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Could not find module &ldquo;{parsed.moduleId}&rdquo; in the 2027 syllabus.
              </p>
              <button
                type="button"
                onClick={() => navigate('#/')}
                className="mt-4 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Back to Dashboard
              </button>
            </div>
          ))}
      </Layout>

      <GlobalSearchModal
        isOpen={searchOpen}
        hub={MERGED_STUDY_HUB}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </>
  );
}

export default App;
