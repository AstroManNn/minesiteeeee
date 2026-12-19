export type WorkspaceView = 'overview' | 'chapter' | 'bosses' | 'guide' | 'pack';

export type QuestDifficulty = 'Новичок' | 'Средний' | 'Продвинутый' | 'Эндгейм';

export type QuestCategory =
  | 'Основы'
  | 'Комфорт'
  | 'Бой и RPG'
  | 'Магия'
  | 'Лут и руды'
  | 'Исследование'
  | 'Измерения'
  | 'Боссы'
  | 'Техно'
  | 'Космос';

export interface QuestStep {
  id: string;
  label: string;
}

export interface QuestKeybind {
  key: string;
  action: string;
}

export interface Quest {
  id: string;
  chapterId: string;
  title: string;
  mod: string;
  difficulty: QuestDifficulty;
  category: QuestCategory;
  summary: string;
  whyItMatters: string;
  steps: QuestStep[];
  keyItems: string[];
  nuances: string[];
  tip?: string;
  warning?: string;
  command?: string;
  prerequisites?: string[];
  rewardGoal?: string;
  estimatedTime?: string;
  recipeChain?: string[];
  commonMistakes?: string[];
  keybinds?: QuestKeybind[];
}

export interface Chapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  stage: string;
  banner?: string;
  mainMods: string[];
  quests: Quest[];
}

export interface BossEntry {
  id: string;
  name: string;
  mod: string;
  realm: string;
  order?: number;
  difficulty: QuestDifficulty;
  howToFind: string;
  mechanics: string;
  preparation: string;
  drops: string;
  nuance?: string;
}

export interface EyeEntry {
  id: string;
  name: string;
  englishName: string;
  location: string;
  howToGet: string;
  notes?: string;
}

export interface PlanetEntry {
  id: string;
  name: string;
  tier: string;
  oxygen: string;
  gravity: string;
  keyOre: string;
  structures: string;
  prep: string;
}

export interface PackModAction {
  id: string;
  name: string;
  version: string;
  description: string;
  dependencies?: string;
  url: string;
  note?: string;
}

export interface CleanupAction {
  id: string;
  severity: 'critical' | 'warning' | 'cleanup';
  title: string;
  files: string[];
  action: string;
  reason: string;
}

export interface ModDirectoryItem {
  id: string;
  name: string;
  group:
    | 'RPG и боёвка'
    | 'Измерения и боссы'
    | 'Технологии и космос'
    | 'Мир и структуры'
    | 'Мобы и атмосфера'
    | 'Уют, еда и декор'
    | 'QoL и интерфейс'
    | 'Оптимизация и библиотеки';
  role: string;
  status: 'active' | 'added' | 'remove';
  relatedChapterId?: string;
  relatedQuestId?: string;
}

export interface KeybindReferenceItem {
  id: string;
  mod: string;
  keys: string;
  action: string;
  conflictTip?: string;
  group: 'Навигация и UI' | 'Боёвка и магия' | 'Полёты и инструменты' | 'Инвентарь и базы';
}

export interface CommandReferenceItem {
  id: string;
  command: string;
  category: 'Оптимизация' | 'Поиск и мир' | 'Отладка' | 'Комфорт';
  description: string;
  example?: string;
}

export type PackingGroup = 'Боссы' | 'Измерения' | 'Планеты Ad Astra';

export interface PackingItem {
  id: string;
  label: string;
  qty?: string;
  critical?: boolean;
}

export interface PackingSection {
  title: string;
  items: PackingItem[];
}

export interface PackingKit {
  id: string;
  title: string;
  group: PackingGroup;
  difficulty: QuestDifficulty;
  estimatedPrep: string;
  summary: string;
  warning?: string;
  relatedChapterId?: string;
  relatedQuestId?: string;
  sections: PackingSection[];
}

export type WikiCategory =
  | 'Техно и AE2'
  | 'Космос и полёты'
  | 'Боёвка и магия'
  | 'Измерения и боссы'
  | 'База и комфорт';

export type WikiBlock =
  | { type: 'steps'; title: string; items: string[] }
  | { type: 'table'; title: string; headers: string[]; rows: string[][] }
  | { type: 'formula'; title: string; chain: string[] }
  | { type: 'warning'; title: string; text: string }
  | { type: 'tip'; title: string; text: string }
  | { type: 'command'; title: string; command: string; description: string };

export interface WikiArticle {
  id: string;
  title: string;
  mod: string;
  category: WikiCategory;
  summary: string;
  keyTakeaway: string;
  blocks: WikiBlock[];
  relatedChapterId?: string;
  relatedQuestId?: string;
}

export interface ProgressState {
  completedQuests: Record<string, boolean>;
  completedSteps: Record<string, boolean>;
  completedBosses: Record<string, boolean>;
  completedEyes: Record<string, boolean>;
  completedPlanets: Record<string, boolean>;
  completedSetup: Record<string, boolean>;
  completedCleanup: Record<string, boolean>;
  packedItems: Record<string, boolean>;
  notes: Record<string, string>;
}

export interface ExportPayload {
  schemaVersion: 1;
  exportedAt: string;
  state: ProgressState;
}
