import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ALL_DIFFICULTIES } from '../data/chapters';
import type { Chapter, ProgressState, Quest, QuestCategory, QuestDifficulty } from '../types/quest';
import {
  countChapterProgress,
  countPrerequisiteStatus,
  countQuestSteps,
  filterQuests,
} from '../utils/progress';

interface ChapterViewProps {
  chapter: Chapter;
  allQuestsById: Record<string, Quest>;
  chaptersById: Record<string, Chapter>;
  progress: ProgressState;
  globalSearch: string;
  focusedQuestId: string | null;
  onClearGlobalSearch: () => void;
  onToggleQuest: (quest: Quest) => void;
  onToggleStep: (quest: Quest, stepId: string) => void;
  onSaveNote: (questId: string, text: string) => void;
  onNavigateQuest: (chapterId: string, questId: string) => void;
  onSelectPrevNext: (chapterId: string) => void;
  onCopyCommand: (cmd: string) => void;
  prevChapter?: Chapter;
  nextChapter?: Chapter;
}

export function ChapterView({
  chapter,
  allQuestsById,
  chaptersById,
  progress,
  globalSearch,
  focusedQuestId,
  onClearGlobalSearch,
  onToggleQuest,
  onToggleStep,
  onSaveNote,
  onNavigateQuest,
  onSelectPrevNext,
  onCopyCommand,
  prevChapter,
  nextChapter,
}: ChapterViewProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | QuestDifficulty>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | QuestCategory>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [copiedCmdId, setCopiedCmdId] = useState<string | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);

  // Reset filters when switching chapters unless focused on a specific quest
  useEffect(() => {
    setStatusFilter('all');
    setDifficultyFilter('all');
    setCategoryFilter('all');
    if (focusedQuestId) {
      setExpandedIds({ [focusedQuestId]: true });
      setHighlightId(focusedQuestId);
      const scrollTimer = window.setTimeout(() => {
        const el = document.querySelector(`[data-testid="quest-card-${focusedQuestId}"]`);
        if (el instanceof HTMLElement) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 180);
      const clearTimer = window.setTimeout(() => setHighlightId(null), 1600);
      return () => {
        window.clearTimeout(scrollTimer);
        window.clearTimeout(clearTimer);
      };
    }
    if (chapter.quests[0]) {
      setExpandedIds({ [chapter.quests[0].id]: true });
    }
    return undefined;
  }, [chapter.id, focusedQuestId]);

  const chapterCategories = Array.from(new Set(chapter.quests.map((q) => q.category)));
  const chapterProg = countChapterProgress(chapter, progress.completedQuests);
  const filteredQuests = filterQuests(chapter.quests, progress.completedQuests, {
    query: globalSearch,
    status: statusFilter,
    difficulty: difficultyFilter,
    category: categoryFilter,
  });

  const allFilteredExpanded =
    filteredQuests.length > 0 && filteredQuests.every((q) => Boolean(expandedIds[q.id]));

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpandAll = () => {
    if (allFilteredExpanded) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const q of filteredQuests) next[q.id] = true;
      setExpandedIds(next);
    }
  };

  const resetFilters = () => {
    setStatusFilter('all');
    setDifficultyFilter('all');
    setCategoryFilter('all');
    onClearGlobalSearch();
  };

  const handleCopyCmd = (questId: string, cmd: string) => {
    onCopyCommand(cmd);
    setCopiedCmdId(questId);
    window.setTimeout(() => setCopiedCmdId((prev) => (prev === questId ? null : prev)), 1500);
  };

  return (
    <motion.div
      key={chapter.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 pb-16"
    >
      {/* Chapter header */}
      <section className="relative overflow-hidden rounded-xl border border-[#282D36] bg-[#171A1E] shadow-lg shadow-black/25">
        {chapter.banner && (
          <>
            <img
              src={chapter.banner}
              alt={chapter.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-58"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#101214]/96 via-[#101214]/78 to-[#101214]/25"
              aria-hidden="true"
            />
          </>
        )}
        <div className="relative z-10 p-6 sm:p-9 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="text-xs font-medium text-[#D49B42]">
              Глава {chapter.number} · {chapter.stage}
            </span>
            <span
              className={`font-mono text-sm tabular-nums ${
                chapterProg.percent === 100 ? 'text-[#3E9B6C]' : 'text-[#EDEBE6]'
              }`}
            >
              {chapterProg.done} / {chapterProg.total} · {chapterProg.percent}%
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#EDEBE6]">
            {chapter.title}
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#D0D3D8] max-w-3xl">
            {chapter.description}
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#242933]/90">
            <motion.div
              className={`h-full origin-left ${
                chapterProg.percent === 100 ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'
              }`}
              initial={false}
              animate={{ scaleX: chapterProg.percent / 100 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div className="text-xs text-[#989EA8] leading-relaxed">
            Ключевые моды: {chapter.mainMods.join(' · ')}
          </div>
        </div>
      </section>

      {/* Chapter 100% completion callout */}
      <AnimatePresence>
        {chapterProg.total > 0 && chapterProg.done === chapterProg.total && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-[#2D473A] bg-[#141A17] px-6 py-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3E9B6C]/20 text-[#3E9B6C]">
                <Check className="h-4.5 w-4.5 stroke-[2.5]" />
              </span>
              <div>
                <div className="text-sm font-semibold text-[#D8EDE1]">
                  Глава {chapter.number} полностью пройдена
                </div>
                <div className="text-xs text-[#8FA89B]">
                  Все {chapterProg.total} квестов выполнены и сохранены локально.
                </div>
              </div>
            </div>
            {nextChapter && (
              <button
                type="button"
                onClick={() => onSelectPrevNext(nextChapter.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#3E9B6C] text-[#101214] text-xs font-semibold hover:bg-[#49B07C] transition-colors cursor-pointer"
              >
                <span>К главе {nextChapter.number}: {nextChapter.shortTitle}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter toolbar */}
      <section aria-label="Фильтры квестов" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-md bg-[#171A1E] border border-[#282D36]">
            {(['all', 'todo', 'done'] as const).map((st) => {
              const label = st === 'all' ? 'Все' : st === 'todo' ? 'Осталось' : 'Готово';
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`relative px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#EDEBE6]' : 'text-[#989EA8] hover:text-[#EDEBE6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`chapter-status-${chapter.id}`}
                      className="absolute inset-0 rounded bg-[#262B34]"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          <label htmlFor="diff-select" className="sr-only">
            Фильтр по сложности
          </label>
          <select
            id="diff-select"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'all' | QuestDifficulty)}
            className="h-9 rounded-md border border-[#282D36] bg-[#171A1E] px-3 text-xs text-[#EDEBE6] focus:outline-none focus:border-[#D49B42] transition-colors"
          >
            <option value="all">Любая сложность</option>
            {ALL_DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          {chapterCategories.length > 1 && (
            <>
              <label htmlFor="cat-select" className="sr-only">
                Фильтр по категории
              </label>
              <select
                id="cat-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'all' | QuestCategory)}
                className="h-9 rounded-md border border-[#282D36] bg-[#171A1E] px-3 text-xs text-[#EDEBE6] focus:outline-none focus:border-[#D49B42] transition-colors"
              >
                <option value="all">Все темы</option>
                {chapterCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#989EA8] tabular-nums">
          {filteredQuests.length > 1 && (
            <button
              type="button"
              onClick={toggleExpandAll}
              className="hover:text-[#EDEBE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {allFilteredExpanded ? 'Свернуть все' : 'Развернуть все'}
            </button>
          )}
          <span className="text-[#6D737E]">·</span>
          <span>Показано: {filteredQuests.length}</span>
          {(statusFilter !== 'all' ||
            difficultyFilter !== 'all' ||
            categoryFilter !== 'all' ||
            globalSearch) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#D49B42] hover:text-[#E2AD58] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сбросить
            </button>
          )}
        </div>
      </section>

      {/* Quest list */}
      {filteredQuests.length === 0 ? (
        <div className="rounded-lg border border-[#282D36] bg-[#171A1E] p-10 text-center space-y-3">
          <div className="text-base font-semibold text-[#EDEBE6]">
            По текущим фильтрам квесты не найдены
          </div>
          <p className="text-sm text-[#989EA8]">
            Попробуйте сбросить фильтры или очистить поисковый запрос в верхней панели.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-4 py-2 rounded-md border border-[#363D4A] bg-[#1E2228] text-sm font-medium text-[#EDEBE6] hover:border-[#D49B42] transition-colors cursor-pointer"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuests.map((quest, index) => {
            const isDone = Boolean(progress.completedQuests[quest.id]);
            const isExpanded = Boolean(expandedIds[quest.id]);
            const isHighlighted = highlightId === quest.id;
            const stepProg = countQuestSteps(quest, progress.completedSteps);
            const stepPercent =
              stepProg.total > 0 ? Math.round((stepProg.done / stepProg.total) * 100) : 0;
            const prereqs = countPrerequisiteStatus(
              quest,
              allQuestsById,
              progress.completedQuests
            );
            const noteText = progress.notes[quest.id] ?? '';

            return (
              <motion.article
                key={quest.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: Math.min(index * 0.03, 0.18), ease: [0.16, 1, 0.3, 1] }}
                data-testid={`quest-card-${quest.id}`}
                className={`rounded-xl border transition-colors ${
                  isHighlighted
                    ? 'border-[#D49B42] bg-[#181C22] quest-highlight-pulse'
                    : isDone
                    ? 'border-[#2D473A] bg-[#141917]'
                    : 'border-[#282D36] bg-[#171A1E] hover:border-[#363D4A]'
                }`}
              >
                {/* Quest header row */}
                <div className="flex items-start gap-4 p-5 sm:p-6">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={() => onToggleQuest(quest)}
                    aria-label={`Отметить квест «${quest.title}» как ${
                      isDone ? 'невыполненный' : 'выполненный'
                    }`}
                    aria-pressed={isDone}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                      isDone
                        ? 'border-[#3E9B6C] bg-[#3E9B6C] text-[#101214]'
                        : 'border-[#434B59] bg-[#101214] text-transparent hover:border-[#D49B42]'
                    }`}
                  >
                    <motion.span
                      initial={false}
                      animate={{ scale: isDone ? 1 : 0.4, opacity: isDone ? 1 : 0 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                    >
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </motion.span>
                  </motion.button>

                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => toggleExpand(quest.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="text-xs text-[#989EA8]">
                          {quest.mod} · {quest.difficulty} · {quest.category}
                          {quest.estimatedTime ? ` · ~${quest.estimatedTime}` : ''}
                          {isDone ? ' · Выполнено' : ''}
                        </div>
                        <h2
                          className={`text-lg font-semibold leading-snug transition-colors ${
                            isDone
                              ? 'text-[#A9C2B5] line-through decoration-[#3E9B6C]/60'
                              : 'text-[#EDEBE6] group-hover:text-[#D49B42]'
                          }`}
                        >
                          {quest.title}
                        </h2>
                        <p className="text-sm text-[#989EA8] leading-relaxed">
                          {quest.summary}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 pt-1">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            stepProg.done === stepProg.total && stepProg.total > 0
                              ? 'text-[#3E9B6C]'
                              : 'text-[#6D737E]'
                          }`}
                        >
                          {stepProg.done}/{stepProg.total}
                        </span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="text-[#989EA8]"
                        >
                          <ChevronDown className="h-5 w-5" />
                        </motion.span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Animated expanded detailed guide */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#242933] px-5 py-6 sm:pl-[64px] sm:pr-6 space-y-6">
                        {/* Prerequisites */}
                        {(prereqs.met.length > 0 || prereqs.missing.length > 0) && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#989EA8]">
                            <span className="text-[#6D737E]">Рекомендуется до этого:</span>
                            {[...prereqs.missing, ...prereqs.met].map((pq) => {
                              const pqDone = Boolean(progress.completedQuests[pq.id]);
                              const ch = chaptersById[pq.chapterId];
                              return (
                                <button
                                  key={pq.id}
                                  type="button"
                                  onClick={() => onNavigateQuest(pq.chapterId, pq.id)}
                                  className={`hover:underline cursor-pointer ${
                                    pqDone ? 'text-[#3E9B6C]' : 'text-[#D49B42]'
                                  }`}
                                >
                                  {pqDone ? '✓ ' : ''}
                                  {pq.title.split(':')[0]} (Глава {ch?.number})
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Why it matters */}
                        <div className="space-y-1.5">
                          <div className="text-xs font-medium text-[#989EA8]">Зачем это нужно</div>
                          <p className="text-sm text-[#EDEBE6] leading-relaxed max-w-3xl">
                            {quest.whyItMatters}
                          </p>
                        </div>

                        {/* Visual Progression / Recipe Chain */}
                        {quest.recipeChain && quest.recipeChain.length > 0 && (
                          <div className="space-y-2">
                            <div className="text-xs font-medium text-[#989EA8]">
                              Цепочка развития и крафтов
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px]">
                              {quest.recipeChain.map((node, i) => (
                                <div key={`${quest.id}-chain-${i}`} className="flex items-center gap-2">
                                  <span className="rounded-md border border-[#2C333F] bg-[#121519] px-3 py-1.5 text-[#EDEBE6]">
                                    {node}
                                  </span>
                                  {i < quest.recipeChain!.length - 1 && (
                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D49B42]/75" />
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Interactive sub-steps with thin progress bar */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-xs font-medium text-[#989EA8]">
                              Пошаговый чек-лист ({stepProg.done}/{stepProg.total})
                            </div>
                            <span className="font-mono text-[11px] tabular-nums text-[#6D737E]">
                              {stepPercent}%
                            </span>
                          </div>
                          <div className="h-1 w-full overflow-hidden rounded-full bg-[#242933]">
                            <motion.div
                              className={`h-full origin-left ${
                                stepPercent === 100 ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'
                              }`}
                              initial={false}
                              animate={{ scaleX: stepPercent / 100 }}
                              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            />
                          </div>
                          <div className="divide-y divide-[#242933] rounded-lg border border-[#242933] bg-[#13161A]">
                            {quest.steps.map((step) => {
                              const sDone = Boolean(progress.completedSteps[step.id]);
                              return (
                                <button
                                  key={step.id}
                                  type="button"
                                  onClick={() => onToggleStep(quest, step.id)}
                                  aria-pressed={sDone}
                                  className="w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-[#1A1E24] transition-colors cursor-pointer"
                                >
                                  <span
                                    className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                                      sDone
                                        ? 'border-[#3E9B6C] bg-[#3E9B6C] text-[#101214]'
                                        : 'border-[#434B59] bg-[#101214] text-transparent'
                                    }`}
                                  >
                                    <Check className="h-3 w-3 stroke-[3]" />
                                  </span>
                                  <span
                                    className={`text-sm leading-relaxed transition-colors ${
                                      sDone ? 'text-[#7F8B85] line-through' : 'text-[#EDEBE6]'
                                    }`}
                                  >
                                    {step.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Hotkeys (if present) */}
                        {quest.keybinds && quest.keybinds.length > 0 && (
                          <div className="space-y-2">
                            <div className="text-xs font-medium text-[#989EA8]">
                              Полезные клавиши
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {quest.keybinds.map((kb, idx) => (
                                <div
                                  key={`${quest.id}-kb-${idx}`}
                                  className="flex items-center gap-3 rounded-md border border-[#242933] bg-[#13161A] px-3 py-2 text-xs"
                                >
                                  <kbd className="rounded border border-[#363D4A] bg-[#1E2228] px-2 py-0.5 font-mono text-[11px] font-medium text-[#D49B42] whitespace-nowrap shrink-0">
                                    {kb.key}
                                  </kbd>
                                  <span className="text-[#C6C9CF]">{kb.action}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Key items & Command */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-1.5">
                            <div className="text-xs font-medium text-[#989EA8]">
                              Ключевые предметы и ориентиры
                            </div>
                            <p className="text-sm text-[#EDEBE6] leading-relaxed">
                              {quest.keyItems.join(' · ')}
                            </p>
                          </div>
                          {quest.command && (
                            <div className="space-y-1.5">
                              <div className="text-xs font-medium text-[#989EA8]">
                                Полезная команда
                              </div>
                              <div className="flex items-center justify-between gap-2 rounded-md border border-[#282D36] bg-[#101214] px-3 py-2">
                                <code className="font-mono text-xs text-[#D49B42] truncate">
                                  {quest.command}
                                </code>
                                <button
                                  type="button"
                                  onClick={() => handleCopyCmd(quest.id, quest.command!)}
                                  aria-label="Скопировать команду"
                                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-[#989EA8] hover:bg-[#1E2228] hover:text-[#EDEBE6] transition-colors shrink-0 cursor-pointer"
                                >
                                  {copiedCmdId === quest.id ? (
                                    <>
                                      <Check className="h-3.5 w-3.5 text-[#3E9B6C]" />
                                      <span className="text-[#3E9B6C]">Ок</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3.5 w-3.5" />
                                      <span>Копировать</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          )}
                          {quest.rewardGoal && !quest.command && (
                            <div className="space-y-1.5">
                              <div className="text-xs font-medium text-[#989EA8]">Итог шага</div>
                              <p className="text-sm text-[#EDEBE6] leading-relaxed">
                                {quest.rewardGoal}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Nuances & Common mistakes side by side when both exist */}
                        <div
                          className={`grid grid-cols-1 gap-6 ${
                            quest.commonMistakes && quest.commonMistakes.length > 0
                              ? 'md:grid-cols-2'
                              : ''
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="text-xs font-medium text-[#989EA8]">
                              Нюансы и подводные камни
                            </div>
                            <ul className="space-y-1.5 text-sm text-[#C6C9CF] leading-relaxed list-disc pl-5">
                              {quest.nuances.map((n, idx) => (
                                <li key={idx}>{n}</li>
                              ))}
                            </ul>
                          </div>

                          {quest.commonMistakes && quest.commonMistakes.length > 0 && (
                            <div className="space-y-2">
                              <div className="text-xs font-medium text-[#D06652]">
                                Частые ошибки новичков
                              </div>
                              <ul className="space-y-1.5 text-sm text-[#E0BFB8] leading-relaxed list-disc pl-5">
                                {quest.commonMistakes.map((m, idx) => (
                                  <li key={idx}>{m}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* Tip / Warning */}
                        {(quest.tip || quest.warning) && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {quest.tip && (
                              <div className="flex items-start gap-2.5 rounded-lg border border-[#3B3322] bg-[#1A1711] px-4 py-3 text-sm text-[#E7CFA2]">
                                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D49B42]" />
                                <div>
                                  <span className="font-semibold text-[#D49B42]">Совет: </span>
                                  {quest.tip}
                                </div>
                              </div>
                            )}
                            {quest.warning && (
                              <div className="flex items-start gap-2.5 rounded-lg border border-[#492A25] bg-[#1B1312] px-4 py-3 text-sm text-[#E8B5AC]">
                                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D06652]" />
                                <div>
                                  <span className="font-semibold text-[#D06652]">Осторожно: </span>
                                  {quest.warning}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Personal note */}
                        <div className="space-y-1.5 pt-1">
                          <label
                            htmlFor={`note-${quest.id}`}
                            className="block text-xs font-medium text-[#989EA8]"
                          >
                            Личная заметка (координаты данжа, Waystone, что дособрать)
                          </label>
                          <textarea
                            id={`note-${quest.id}`}
                            rows={2}
                            value={noteText}
                            onChange={(e) => onSaveNote(quest.id, e.target.value)}
                            placeholder="Например: Waystone у портала X: 412, Z: -1080..."
                            className="w-full rounded-md border border-[#282D36] bg-[#101214] px-3 py-2 text-sm text-[#EDEBE6] placeholder:text-[#5B616C] focus:outline-none focus:border-[#D49B42] resize-y transition-colors"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Prev / Next Chapter navigation */}
      <nav
        aria-label="Переход между главами"
        className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#242933]"
      >
        <div>
          {prevChapter && (
            <button
              type="button"
              onClick={() => onSelectPrevNext(prevChapter.id)}
              className="px-4 py-2.5 rounded-md border border-[#282D36] bg-[#171A1E] text-sm text-[#EDEBE6] hover:border-[#D49B42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ← Глава {prevChapter.number}: {prevChapter.shortTitle}
            </button>
          )}
        </div>
        <div>
          {nextChapter && (
            <button
              type="button"
              onClick={() => onSelectPrevNext(nextChapter.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#1E2228] border border-[#363D4A] text-sm font-medium text-[#EDEBE6] hover:border-[#D49B42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                Глава {nextChapter.number}: {nextChapter.shortTitle}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </nav>
    </motion.div>
  );
}
