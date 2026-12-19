import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildExportJson,
  countChapterProgress,
  countCompletedKits,
  countKitPacked,
  countOverallProgress,
  countPrerequisiteStatus,
  createEmptyProgress,
  filterPackingKits,
  filterQuests,
  filterWikiArticles,
  findNextRecommendedQuest,
  normalizeProgress,
  parseImportJson,
  pluralSteps,
  resetKitPacked,
  toggleQuestWithSteps,
  toggleStepAndSyncQuest,
} from './progress';
import { PACKING_KITS, WIKI_ARTICLES } from '../data/guideData';
import type { Chapter, Quest } from '../types/quest';

const sampleQuestA: Quest = {
  id: 'q-a',
  chapterId: 'ch-1',
  title: 'Первый верстак',
  mod: 'Vanilla',
  difficulty: 'Новичок',
  category: 'Основы',
  summary: 'Собрать первые ресурсы и инструменты.',
  whyItMatters: 'Открывает базовый крафт.',
  steps: [
    { id: 's-1', label: 'Добыть дерево' },
    { id: 's-2', label: 'Скрафтить кирку' },
  ],
  keyItems: ['Деревянная кирка'],
  nuances: ['Работает FallingTree'],
};

const sampleQuestB: Quest = {
  id: 'q-b',
  chapterId: 'ch-1',
  title: 'Ракета на Луну',
  mod: 'Ad Astra',
  difficulty: 'Эндгейм',
  category: 'Космос',
  summary: 'Построить ракету первого уровня.',
  whyItMatters: 'Путь в космос.',
  steps: [{ id: 's-3', label: 'Скрафтить NASA Workbench' }],
  keyItems: ['Tier 1 Rocket'],
  nuances: ['Нужно топливо'],
  prerequisites: ['q-a'],
};

const sampleChapters: Chapter[] = [
  {
    id: 'ch-1',
    number: '01',
    title: 'Старт',
    shortTitle: 'Старт',
    subtitle: 'Первые шаги',
    description: 'Описание главы',
    stage: 'Старт',
    mainMods: ['FallingTree'],
    quests: [sampleQuestA, sampleQuestB],
  },
];

test('toggleQuestWithSteps marks quest and all its steps complete/incomplete', () => {
  const empty = createEmptyProgress();
  const checked = toggleQuestWithSteps(empty, sampleQuestA);
  assert.equal(checked.completedQuests['q-a'], true);
  assert.equal(checked.completedSteps['s-1'], true);
  assert.equal(checked.completedSteps['s-2'], true);

  const unchecked = toggleQuestWithSteps(checked, sampleQuestA);
  assert.equal(unchecked.completedQuests['q-a'], undefined);
  assert.equal(unchecked.completedSteps['s-1'], undefined);
  assert.equal(unchecked.completedSteps['s-2'], undefined);
});

test('toggleStepAndSyncQuest auto-completes quest when all steps done', () => {
  let state = createEmptyProgress();
  state = toggleStepAndSyncQuest(state, sampleQuestA, 's-1');
  assert.equal(state.completedQuests['q-a'], undefined);
  state = toggleStepAndSyncQuest(state, sampleQuestA, 's-2');
  assert.equal(state.completedQuests['q-a'], true);
  state = toggleStepAndSyncQuest(state, sampleQuestA, 's-1');
  assert.equal(state.completedQuests['q-a'], undefined);
});

test('progress counters compute chapter and overall percentages accurately', () => {
  const chapterProg = countChapterProgress(sampleChapters[0], { 'q-a': true });
  assert.deepEqual(chapterProg, { done: 1, total: 2, percent: 50 });

  const overall = countOverallProgress(sampleChapters, { 'q-a': true, 'q-b': true });
  assert.deepEqual(overall, { done: 2, total: 2, percent: 100 });

  const emptyCh = countChapterProgress({ ...sampleChapters[0], quests: [] }, {});
  assert.deepEqual(emptyCh, { done: 0, total: 0, percent: 0 });
});

test('filterQuests matches Russian queries, status, difficulty, and category', () => {
  const completed = { 'q-a': true };
  assert.equal(
    filterQuests([sampleQuestA, sampleQuestB], completed, {
      query: 'луну',
      status: 'all',
      difficulty: 'all',
      category: 'all',
    }).length,
    1
  );
  assert.equal(
    filterQuests([sampleQuestA, sampleQuestB], completed, {
      query: '',
      status: 'todo',
      difficulty: 'all',
      category: 'all',
    })[0].id,
    'q-b'
  );
  assert.equal(
    filterQuests([sampleQuestA, sampleQuestB], completed, {
      query: '',
      status: 'all',
      difficulty: 'Новичок',
      category: 'Основы',
    })[0].id,
    'q-a'
  );
});

test('findNextRecommendedQuest respects prerequisites', () => {
  const rec1 = findNextRecommendedQuest(sampleChapters, {});
  assert.equal(rec1?.quest.id, 'q-a');

  const rec2 = findNextRecommendedQuest(sampleChapters, { 'q-a': true });
  assert.equal(rec2?.quest.id, 'q-b');

  const rec3 = findNextRecommendedQuest(sampleChapters, { 'q-a': true, 'q-b': true });
  assert.equal(rec3, null);
});

test('countPrerequisiteStatus separates met and missing quests', () => {
  const byId = { 'q-a': sampleQuestA, 'q-b': sampleQuestB };
  const missing = countPrerequisiteStatus(sampleQuestB, byId, {});
  assert.equal(missing.met.length, 0);
  assert.equal(missing.missing[0].id, 'q-a');

  const met = countPrerequisiteStatus(sampleQuestB, byId, { 'q-a': true });
  assert.equal(met.met[0].id, 'q-a');
  assert.equal(met.missing.length, 0);
});

test('export/import roundtrip preserves valid booleans and rejects bad JSON', () => {
  const initial = createEmptyProgress();
  initial.completedQuests['q-a'] = true;
  initial.completedEyes['eye-1'] = true;

  const json = buildExportJson(initial);
  const parsed = parseImportJson(json);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.state.completedQuests['q-a'], true);
    assert.equal(parsed.state.completedEyes['eye-1'], true);
  }

  const bad = parseImportJson('{broken');
  assert.equal(bad.ok, false);

  const normalized = normalizeProgress({ completedQuests: { a: true, b: 'nope' } });
  assert.equal(normalized.completedQuests.a, true);
  assert.equal(normalized.completedQuests.b, undefined);
});

test('pluralSteps formats Russian plural forms accurately', () => {
  assert.equal(pluralSteps(1), '1 шаг');
  assert.equal(pluralSteps(2), '2 шага');
  assert.equal(pluralSteps(4), '4 шага');
  assert.equal(pluralSteps(5), '5 шагов');
  assert.equal(pluralSteps(11), '11 шагов');
  assert.equal(pluralSteps(14), '14 шагов');
  assert.equal(pluralSteps(21), '21 шаг');
});

test('packing kit counters and resetKitPacked track and clear items accurately', () => {
  const moonKit = PACKING_KITS.find((k) => k.id === 'kit-moon')!;
  const dragonKit = PACKING_KITS.find((k) => k.id === 'kit-dragon')!;
  assert.ok(moonKit && dragonKit);

  const initial = createEmptyProgress();
  const itemA = moonKit.sections[0].items[0].id;
  const itemB = moonKit.sections[0].items[1].id;
  const dragonItem = dragonKit.sections[0].items[0].id;

  const state = normalizeProgress({
    ...initial,
    packedItems: { [itemA]: true, [itemB]: true, [dragonItem]: true },
  });

  const moonProg = countKitPacked(moonKit, state.packedItems);
  assert.equal(moonProg.done, 2);
  assert.ok(moonProg.total >= 6);

  const reset = resetKitPacked(state, moonKit);
  assert.equal(countKitPacked(moonKit, reset.packedItems).done, 0);
  assert.equal(reset.packedItems[dragonItem], true);

  const fullPacked: Record<string, boolean> = {};
  for (const s of moonKit.sections) {
    for (const i of s.items) fullPacked[i.id] = true;
  }
  const summary = countCompletedKits(PACKING_KITS, fullPacked);
  assert.equal(summary.doneKits, 1);
  assert.equal(summary.totalKits, PACKING_KITS.length);
});

test('filterPackingKits and filterWikiArticles filter by group, category, and Russian queries', () => {
  const spaceKits = filterPackingKits(PACKING_KITS, 'Планеты Ad Astra', '');
  assert.equal(spaceKits.length, 3);

  const moonSearch = filterPackingKits(PACKING_KITS, 'all', 'Desh');
  assert.ok(moonSearch.some((k) => k.id === 'kit-moon'));

  const techWiki = filterWikiArticles(WIKI_ARTICLES, 'Техно и AE2', 'каналы');
  assert.equal(techWiki.length, 1);
  assert.equal(techWiki[0].id, 'wiki-ae2');

  const twilightWiki = filterWikiArticles(WIKI_ARTICLES, 'all', 'Minoshroom');
  assert.equal(twilightWiki.length, 1);
  assert.equal(twilightWiki[0].id, 'wiki-twilight');
});

test('normalizeProgress safely defaults missing packedItems for legacy saves', () => {
  const legacy = normalizeProgress({ completedQuests: { 'q-start-setup': true } });
  assert.deepEqual(legacy.packedItems, {});
  assert.equal(legacy.completedQuests['q-start-setup'], true);
});

