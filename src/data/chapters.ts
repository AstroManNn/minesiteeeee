import { EARLY_CHAPTERS } from './chaptersEarly';
import { LATE_CHAPTERS } from './chaptersLate';
import { QUEST_EXTRAS } from './questExtras';
import type { Chapter, Quest, QuestCategory, QuestDifficulty } from '../types/quest';

export const CHAPTERS: Chapter[] = [...EARLY_CHAPTERS, ...LATE_CHAPTERS].map((chapter) => ({
  ...chapter,
  quests: chapter.quests.map((quest) => {
    const extra = QUEST_EXTRAS[quest.id];
    return extra ? { ...quest, ...extra } : quest;
  }),
}));

export const ALL_QUESTS: Quest[] = CHAPTERS.flatMap((c) => c.quests);

export const QUESTS_BY_ID: Record<string, Quest> = Object.fromEntries(
  ALL_QUESTS.map((q) => [q.id, q])
);

export const CHAPTERS_BY_ID: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
);

export const ALL_CATEGORIES: QuestCategory[] = [
  'Основы',
  'Комфорт',
  'Бой и RPG',
  'Магия',
  'Лут и руды',
  'Исследование',
  'Измерения',
  'Боссы',
  'Техно',
  'Космос',
];

export const ALL_DIFFICULTIES: QuestDifficulty[] = [
  'Новичок',
  'Средний',
  'Продвинутый',
  'Эндгейм',
];
