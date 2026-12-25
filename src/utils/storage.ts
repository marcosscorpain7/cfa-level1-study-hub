export type ThemeMode = 'light' | 'dark';
export type FlashcardStatus = 'unseen' | 'confident' | 'review';
export type FlashcardStateMap = Record<string, FlashcardStatus>;

export const THEME_STORAGE_KEY = 'cfa_hub_theme';
export const FLASHCARD_STORAGE_KEY = 'cfa_hub_flashcards_v1';

export function getStoredTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'dark' || raw === 'light') {
      return raw;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'light';
}

export function applyThemeClass(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function setStoredTheme(theme: ThemeMode): void {
  applyThemeClass(theme);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

export function getFlashcardStates(): FlashcardStateMap {
  try {
    const raw = window.localStorage.getItem(FLASHCARD_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: FlashcardStateMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (v === 'unseen' || v === 'confident' || v === 'review') {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveFlashcardStates(map: FlashcardStateMap): void {
  try {
    window.localStorage.setItem(FLASHCARD_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

export function setFlashcardStatus(
  questionId: string,
  status: FlashcardStatus,
): FlashcardStateMap {
  const current = getFlashcardStates();
  const next: FlashcardStateMap = { ...current, [questionId]: status };
  saveFlashcardStates(next);
  return next;
}

export function resetModuleFlashcards(questionIds: string[]): FlashcardStateMap {
  const current = getFlashcardStates();
  const next: FlashcardStateMap = { ...current };
  for (const id of questionIds) {
    delete next[id];
  }
  saveFlashcardStates(next);
  return next;
}
