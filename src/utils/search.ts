import type { MergedStudyHub } from './mergeStudyData';

export type SearchResultCategory =
  | 'module'
  | 'concept'
  | 'formula'
  | 'decision'
  | 'trap'
  | 'mistake'
  | 'question';

export interface SearchIndexItem {
  id: string;
  category: SearchResultCategory;
  title: string;
  subtitle: string;
  snippet: string;
  route: string;
  moduleId: string;
  conceptId?: string;
  badge?: string;
  badgeTone?: 'emerald' | 'rose' | 'amber' | 'sky' | 'slate';
  searchText: string;
  titleLower: string;
}

export interface SearchResult extends SearchIndexItem {
  score: number;
}

export function buildSearchIndex(hub: MergedStudyHub): SearchIndexItem[] {
  const items: SearchIndexItem[] = [];

  for (const mod of hub.modules) {
    const modPrefix = `${mod.subject.name} ${mod.meta.displayCode}`;
    const modRoute = `#/module/${mod.id}`;
    const rich = mod.richModule;

    items.push({
      id: `mod-${mod.id}`,
      category: 'module',
      title: `${mod.meta.displayCode}: ${mod.meta.title}`,
      subtitle: `${mod.subject.name} · ${mod.meta.status.replace('_', ' ')}`,
      snippet: rich
        ? rich.subtitle
        : mod.meta.alignmentNotes ||
          (mod.meta.losList && mod.meta.losList[0]) ||
          `${mod.subject.name} (${mod.subject.weight})`,
      route: modRoute,
      moduleId: mod.id,
      badge:
        mod.activeMistakeCount > 0
          ? `${mod.activeMistakeCount} ACTIVE`
          : rich
            ? 'Full Guide'
            : mod.meta.status === 'upcoming'
              ? 'Syllabus'
              : 'Auto-Synced',
      badgeTone:
        mod.activeMistakeCount > 0
          ? 'rose'
          : mod.meta.status === 'completed'
            ? 'emerald'
            : mod.meta.status === 'in_progress'
              ? 'sky'
              : 'slate',
      titleLower: `${mod.meta.displayCode} ${mod.meta.title}`.toLowerCase(),
      searchText: [
        modPrefix,
        mod.meta.title,
        rich?.subtitle ?? '',
        rich?.bigPictureStory ?? '',
        mod.meta.alignmentNotes ?? '',
        ...(mod.meta.losList ?? []),
      ]
        .join(' ')
        .toLowerCase(),
    });

    if (rich) {
      for (const concept of rich.concepts) {
        const abbrevText = concept.abbreviationsAndSymbols
          .map((a) => `${a.symbol} ${a.fullName} ${a.meaning}`)
          .join(' ');
        const conceptRoute = `#/module/${mod.id}#${concept.id}`;

        items.push({
          id: `concept-${mod.id}-${concept.id}`,
          category: 'concept',
          title: concept.title,
          subtitle: `${mod.meta.displayCode} · Concept`,
          snippet: concept.whyNeeded,
          route: conceptRoute,
          moduleId: mod.id,
          conceptId: concept.id,
          badge: `${mod.meta.displayCode}`,
          badgeTone: 'sky',
          titleLower: `${concept.title} ${concept.abbreviationsAndSymbols.map((a) => a.symbol).join(' ')}`.toLowerCase(),
          searchText: [
            modPrefix,
            concept.title,
            abbrevText,
            concept.whyNeeded,
            concept.financeDeskScenario,
            concept.implicationAndInference,
            concept.closestCousinComparison.cousinName,
          ]
            .join(' ')
            .toLowerCase(),
        });

        for (const f of concept.formulasAndDecoder) {
          items.push({
            id: `formula-${mod.id}-${concept.id}-${f.label}`,
            category: 'formula',
            title: f.label,
            subtitle: `${mod.meta.displayCode} · ${concept.title}`,
            snippet: `$${f.formulaLatex}$`,
            route: conceptRoute,
            moduleId: mod.id,
            conceptId: concept.id,
            badge: 'Formula',
            badgeTone: 'emerald',
            titleLower: `${f.label} ${f.formulaLatex}`.toLowerCase(),
            searchText: [
              modPrefix,
              concept.title,
              f.label,
              f.formulaLatex,
              ...f.decoder.map((d) => `${d.symbolLatex} ${d.fullName} ${d.explanation}`),
            ]
              .join(' ')
              .toLowerCase(),
          });
        }

        for (const trap of concept.examTrapsAndMistakeAlerts) {
          items.push({
            id: `trap-${mod.id}-${concept.id}-${trap.title}`,
            category: 'trap',
            title: trap.title,
            subtitle: `${mod.meta.displayCode} · Exam Trap`,
            snippet: trap.description,
            route: conceptRoute,
            moduleId: mod.id,
            conceptId: concept.id,
            badge: trap.mistakeId ? 'Mistake Alert' : 'Trap',
            badgeTone: 'amber',
            titleLower: trap.title.toLowerCase(),
            searchText: [modPrefix, concept.title, trap.title, trap.description]
              .join(' ')
              .toLowerCase(),
          });
        }
      }

      for (const rule of rich.decisionFlowchart.rules) {
        const targetRoute = rule.conceptId
          ? `#/module/${mod.id}#${rule.conceptId}`
          : modRoute;
        items.push({
          id: `rule-${mod.id}-${rule.id}`,
          category: 'decision',
          title: rule.pickMethod,
          subtitle: `${mod.meta.displayCode} · Decision Cue`,
          snippet: `If question says: "${rule.ifQuestionSays}" — Watchout: ${rule.keyWatchout}`,
          route: targetRoute,
          moduleId: mod.id,
          conceptId: rule.conceptId,
          badge: 'Decision',
          badgeTone: 'sky',
          titleLower: `${rule.pickMethod} ${rule.ifQuestionSays}`.toLowerCase(),
          searchText: [
            modPrefix,
            rule.domain ?? '',
            rule.ifQuestionSays,
            rule.pickMethod,
            rule.formulaLatex ?? '',
            rule.why ?? '',
            rule.tiTip ?? '',
            rule.keyWatchout,
          ]
            .join(' ')
            .toLowerCase(),
        });
      }

      for (const q of rich.recallQuestions) {
        items.push({
          id: `q-${mod.id}-${q.id}`,
          category: 'question',
          title: q.prompt,
          subtitle: `${mod.meta.displayCode} · Recall Question`,
          snippet: `Answer: ${q.correctAnswerDisplay}`,
          route: `${modRoute}#answer-key`,
          moduleId: mod.id,
          badge: 'Recall Q',
          badgeTone: 'slate',
          titleLower: q.prompt.toLowerCase(),
          searchText: [
            modPrefix,
            q.prompt,
            q.hint,
            q.correctAnswerDisplay,
            q.explanation,
          ]
            .join(' ')
            .toLowerCase(),
        });
      }
    } else if (mod.playbookEntries.length > 0) {
      for (const entry of mod.playbookEntries) {
        items.push({
          id: `playbook-${mod.id}-${entry.moduleKey}`,
          category: 'formula',
          title: entry.heading,
          subtitle: `${mod.meta.displayCode} · Synced Playbook`,
          snippet: entry.bullets[0] ?? entry.latexExpressions[0] ?? '',
          route: modRoute,
          moduleId: mod.id,
          badge: 'Synced',
          badgeTone: 'emerald',
          titleLower: entry.heading.toLowerCase(),
          searchText: [
            modPrefix,
            entry.heading,
            ...entry.bullets,
            ...entry.latexExpressions,
          ]
            .join(' ')
            .toLowerCase(),
        });
      }
    }
  }

  for (const m of hub.hq.mistakes) {
    const targetModId = `${m.subjectId}-${m.moduleCode}`;
    items.push({
      id: `mistake-${m.id}`,
      category: 'mistake',
      title: `${m.topicModuleRaw} (${m.source})`,
      subtitle: `${m.mistakeType} · ${m.redoStatusRaw}`,
      snippet: m.rootCause,
      route: `#/module/${targetModId}`,
      moduleId: targetModId,
      badge: m.status,
      badgeTone: m.status === 'ACTIVE' ? 'rose' : 'emerald',
      titleLower: `${m.topicModuleRaw} ${m.source} ${m.mistakeType}`.toLowerCase(),
      searchText: [
        m.topicModuleRaw,
        m.source,
        m.mistakeType,
        m.rootCause,
        m.redoStatusRaw,
        m.status,
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  return items;
}

export function runSearch(
  index: SearchIndexItem[],
  query: string,
  categoryFilter: SearchResultCategory | 'all' = 'all',
  limit = 40,
): SearchResult[] {
  const trimmed = query.trim().toLowerCase();
  const tokens = trimmed.split(/\s+/).filter(Boolean);

  const filtered = index.filter((item) => {
    if (categoryFilter !== 'all' && item.category !== categoryFilter) {
      return false;
    }
    if (tokens.length === 0) {
      return true;
    }
    return tokens.every((tok) => item.searchText.includes(tok));
  });

  if (tokens.length === 0) {
    return filtered.slice(0, limit).map((item) => ({ ...item, score: 1 }));
  }

  const scored: SearchResult[] = filtered.map((item) => {
    let score = 0;
    if (item.titleLower.includes(trimmed)) score += 100;
    for (const tok of tokens) {
      if (item.titleLower.includes(tok)) score += 25;
      else score += 5;
    }
    if (item.category === 'module') score += 12;
    if (item.category === 'mistake' && item.badge === 'ACTIVE') score += 15;
    if (item.category === 'concept') score += 8;
    if (item.category === 'formula') score += 6;
    return { ...item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}
