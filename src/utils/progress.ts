import type {
  Chapter,
  ExportPayload,
  PackingGroup,
  PackingKit,
  ProgressState,
  Quest,
  QuestCategory,
  QuestDifficulty,
  WikiArticle,
  WikiCategory,
} from '../types/quest';

export const STORAGE_KEY = 'mc-1211-fabric-questbook-v1';

export function createEmptyProgress(): ProgressState {
  return {
    completedQuests: {},
    completedSteps: {},
    completedBosses: {},
    completedEyes: {},
    completedPlanets: {},
    completedSetup: {},
    completedCleanup: {},
    packedItems: {},
    notes: {},
  };
}

export function normalizeProgress(raw: unknown): ProgressState {
  const empty = createEmptyProgress();
  if (!raw || typeof raw !== 'object') {
    return empty;
  }
  const obj = raw as Partial<ProgressState>;
  const pickBools = (val: unknown): Record<string, boolean> => {
    if (!val || typeof val !== 'object') return {};
    const out: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v === true) out[k] = true;
    }
    return out;
  };
  const pickStrings = (val: unknown): Record<string, string> => {
    if (!val || typeof val !== 'object') return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (typeof v === 'string' && v.trim().length > 0) out[k] = v;
    }
    return out;
  };
  return {
    completedQuests: pickBools(obj.completedQuests),
    completedSteps: pickBools(obj.completedSteps),
    completedBosses: pickBools(obj.completedBosses),
    completedEyes: pickBools(obj.completedEyes),
    completedPlanets: pickBools(obj.completedPlanets),
    completedSetup: pickBools(obj.completedSetup),
    completedCleanup: pickBools(obj.completedCleanup),
    packedItems: pickBools(obj.packedItems),
    notes: pickStrings(obj.notes),
  };
}

export function loadProgress(storage?: Pick<Storage, 'getItem'>): ProgressState {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return createEmptyProgress();
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(
  state: ProgressState,
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return;
    store.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function countChapterProgress(
  chapter: Chapter,
  completedQuests: Record<string, boolean>
): { done: number; total: number; percent: number } {
  const total = chapter.quests.length;
  if (total === 0) return { done: 0, total: 0, percent: 0 };
  let done = 0;
  for (const q of chapter.quests) {
    if (completedQuests[q.id]) done += 1;
  }
  return { done, total, percent: Math.round((done / total) * 100) };
}

export function countOverallProgress(
  chapters: Chapter[],
  completedQuests: Record<string, boolean>
): { done: number; total: number; percent: number } {
  let done = 0;
  let total = 0;
  for (const ch of chapters) {
    total += ch.quests.length;
    for (const q of ch.quests) {
      if (completedQuests[q.id]) done += 1;
    }
  }
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export function countQuestSteps(
  quest: Quest,
  completedSteps: Record<string, boolean>
): { done: number; total: number } {
  const total = quest.steps.length;
  let done = 0;
  for (const step of quest.steps) {
    if (completedSteps[step.id]) done += 1;
  }
  return { done, total };
}

export function toggleQuestWithSteps(
  state: ProgressState,
  quest: Quest,
  markDone?: boolean
): ProgressState {
  const nextDone = markDone ?? !state.completedQuests[quest.id];
  const completedQuests = { ...state.completedQuests };
  const completedSteps = { ...state.completedSteps };

  if (nextDone) {
    completedQuests[quest.id] = true;
    for (const step of quest.steps) {
      completedSteps[step.id] = true;
    }
  } else {
    delete completedQuests[quest.id];
    for (const step of quest.steps) {
      delete completedSteps[step.id];
    }
  }

  return { ...state, completedQuests, completedSteps };
}

export function toggleStepAndSyncQuest(
  state: ProgressState,
  quest: Quest,
  stepId: string
): ProgressState {
  const completedSteps = { ...state.completedSteps };
  const completedQuests = { ...state.completedQuests };

  if (completedSteps[stepId]) {
    delete completedSteps[stepId];
  } else {
    completedSteps[stepId] = true;
  }

  const allStepsDone =
    quest.steps.length > 0 && quest.steps.every((s) => Boolean(completedSteps[s.id]));

  if (allStepsDone) {
    completedQuests[quest.id] = true;
  } else {
    delete completedQuests[quest.id];
  }

  return { ...state, completedQuests, completedSteps };
}

export interface QuestFilterOptions {
  query: string;
  status: 'all' | 'todo' | 'done';
  difficulty: 'all' | QuestDifficulty;
  category: 'all' | QuestCategory;
}

export function filterQuests(
  quests: Quest[],
  completedQuests: Record<string, boolean>,
  options: QuestFilterOptions
): Quest[] {
  const q = options.query.trim().toLowerCase();
  return quests.filter((quest) => {
    const isDone = Boolean(completedQuests[quest.id]);
    if (options.status === 'todo' && isDone) return false;
    if (options.status === 'done' && !isDone) return false;
    if (options.difficulty !== 'all' && quest.difficulty !== options.difficulty) return false;
    if (options.category !== 'all' && quest.category !== options.category) return false;

    if (!q) return true;
    const haystack = [
      quest.title,
      quest.mod,
      quest.category,
      quest.summary,
      quest.whyItMatters,
      quest.tip ?? '',
      quest.warning ?? '',
      quest.command ?? '',
      ...quest.keyItems,
      ...quest.nuances,
      ...quest.steps.map((s) => s.label),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function findNextRecommendedQuest(
  chapters: Chapter[],
  completedQuests: Record<string, boolean>
): { chapter: Chapter; quest: Quest } | null {
  for (const chapter of chapters) {
    for (const quest of chapter.quests) {
      if (completedQuests[quest.id]) continue;
      const prereqsMet = (quest.prerequisites ?? []).every((id) => Boolean(completedQuests[id]));
      if (prereqsMet) {
        return { chapter, quest };
      }
    }
  }
  for (const chapter of chapters) {
    for (const quest of chapter.quests) {
      if (!completedQuests[quest.id]) {
        return { chapter, quest };
      }
    }
  }
  return null;
}

export function countRecordDone(
  ids: string[],
  record: Record<string, boolean>
): { done: number; total: number } {
  let done = 0;
  for (const id of ids) {
    if (record[id]) done += 1;
  }
  return { done, total: ids.length };
}

export function buildExportJson(state: ProgressState): string {
  const payload: ExportPayload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    state,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseImportJson(
  jsonText: string
): { ok: true; state: ProgressState } | { ok: false; error: string } {
  const trimmed = jsonText.trim();
  if (!trimmed) {
    return { ok: false, error: 'Вставьте JSON-текст резервной копии.' };
  }
  try {
    const parsed = JSON.parse(trimmed) as unknown;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Неверный формат файла: ожидается JSON-объект.' };
    }
    const candidate =
      'state' in (parsed as Record<string, unknown>)
        ? (parsed as { state: unknown }).state
        : parsed;
    if (!candidate || typeof candidate !== 'object') {
      return { ok: false, error: 'Не найдено поле прогресса state.' };
    }
    return { ok: true, state: normalizeProgress(candidate) };
  } catch {
    return { ok: false, error: 'Не удалось разобрать JSON. Проверьте целостность текста.' };
  }
}

export function countPrerequisiteStatus(
  quest: Quest,
  allQuestsById: Record<string, Quest>,
  completedQuests: Record<string, boolean>
): { met: Quest[]; missing: Quest[] } {
  const met: Quest[] = [];
  const missing: Quest[] = [];
  for (const id of quest.prerequisites ?? []) {
    const target = allQuestsById[id];
    if (!target) continue;
    if (completedQuests[id]) met.push(target);
    else missing.push(target);
  }
  return { met, missing };
}

export function pluralSteps(count: number): string {
  const mod100 = Math.abs(count) % 100;
  const mod10 = mod100 % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} шагов`;
  if (mod10 === 1) return `${count} шаг`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} шага`;
  return `${count} шагов`;
}

export function getKitItemIds(kit: PackingKit): string[] {
  const ids: string[] = [];
  for (const section of kit.sections) {
    for (const item of section.items) {
      ids.push(item.id);
    }
  }
  return ids;
}

export function countKitPacked(
  kit: PackingKit,
  packedItems: Record<string, boolean>
): { done: number; total: number; percent: number } {
  const ids = getKitItemIds(kit);
  const total = ids.length;
  if (total === 0) return { done: 0, total: 0, percent: 0 };
  let done = 0;
  for (const id of ids) {
    if (packedItems[id]) done += 1;
  }
  return { done, total, percent: Math.round((done / total) * 100) };
}

export function countCompletedKits(
  kits: PackingKit[],
  packedItems: Record<string, boolean>
): { doneKits: number; totalKits: number; doneItems: number; totalItems: number } {
  let doneKits = 0;
  let doneItems = 0;
  let totalItems = 0;
  for (const kit of kits) {
    const p = countKitPacked(kit, packedItems);
    doneItems += p.done;
    totalItems += p.total;
    if (p.total > 0 && p.done === p.total) doneKits += 1;
  }
  return { doneKits, totalKits: kits.length, doneItems, totalItems };
}

export function resetKitPacked(state: ProgressState, kit: PackingKit): ProgressState {
  const packedItems = { ...state.packedItems };
  for (const id of getKitItemIds(kit)) {
    delete packedItems[id];
  }
  return { ...state, packedItems };
}

export function filterPackingKits(
  kits: PackingKit[],
  group: 'all' | PackingGroup,
  query: string
): PackingKit[] {
  const q = query.trim().toLowerCase();
  return kits.filter((kit) => {
    if (group !== 'all' && kit.group !== group) return false;
    if (!q) return true;
    const blob = [
      kit.title,
      kit.group,
      kit.summary,
      kit.warning ?? '',
      ...kit.sections.flatMap((s) => [s.title, ...s.items.map((i) => i.label)]),
    ]
      .join(' ')
      .toLowerCase();
    return blob.includes(q);
  });
}

export function filterWikiArticles(
  articles: WikiArticle[],
  category: 'all' | WikiCategory,
  query: string
): WikiArticle[] {
  const q = query.trim().toLowerCase();
  return articles.filter((article) => {
    if (category !== 'all' && article.category !== category) return false;
    if (!q) return true;
    const blockText = article.blocks.map((b) => {
      if (b.type === 'steps') return `${b.title} ${b.items.join(' ')}`;
      if (b.type === 'table') return `${b.title} ${b.headers.join(' ')} ${b.rows.flat().join(' ')}`;
      if (b.type === 'formula') return `${b.title} ${b.chain.join(' ')}`;
      if (b.type === 'command') return `${b.title} ${b.command} ${b.description}`;
      return `${b.title} ${b.text}`;
    });
    const blob = [article.title, article.mod, article.category, article.summary, article.keyTakeaway, ...blockText]
      .join(' ')
      .toLowerCase();
    return blob.includes(q);
  });
}


