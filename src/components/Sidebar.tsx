import { AnimatePresence, motion } from 'framer-motion';
import { Backpack, BookOpen, Compass, Shield, Wrench, X } from 'lucide-react';
import type { Chapter, ProgressState, WorkspaceView } from '../types/quest';
import { countChapterProgress, countOverallProgress } from '../utils/progress';

interface SidebarProps {
  chapters: Chapter[];
  progress: ProgressState;
  activeView: WorkspaceView;
  activeChapterId: string;
  bossesDone: number;
  bossesTotal: number;
  kitsDone: number;
  kitsTotal: number;
  packDone: number;
  packTotal: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onSelectOverview: () => void;
  onSelectChapter: (chapterId: string) => void;
  onSelectBosses: () => void;
  onSelectGuide: () => void;
  onSelectPack: () => void;
}

export function Sidebar({
  chapters,
  progress,
  activeView,
  activeChapterId,
  bossesDone,
  bossesTotal,
  kitsDone,
  kitsTotal,
  packDone,
  packTotal,
  isOpenMobile,
  onCloseMobile,
  onSelectOverview,
  onSelectChapter,
  onSelectBosses,
  onSelectGuide,
  onSelectPack,
}: SidebarProps) {
  const overall = countOverallProgress(chapters, progress.completedQuests);
  const ringRadius = 18;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - overall.percent / 100);

  const navContent = (
    <div className="flex h-full flex-col bg-[#121519] border-r border-[#242933]">
      {/* Wordmark */}
      <div className="flex items-center justify-between gap-3 px-5 border-b border-[#242933] h-[60px] shrink-0">
        <button
          type="button"
          onClick={() => {
            onSelectOverview();
            onCloseMobile();
          }}
          className="inline-flex items-center gap-2.5 font-display text-[15px] font-bold tracking-tight text-[#EDEBE6] whitespace-nowrap shrink-0 text-left hover:text-[#D49B42] transition-colors cursor-pointer"
        >
          <BookOpen className="h-4 w-4 text-[#D49B42] shrink-0" />
          <span>Квест-бук 1.21.1</span>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Закрыть меню"
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-md text-[#989EA8] hover:bg-[#1E2228] hover:text-[#EDEBE6] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Overall progress with crisp SVG ring */}
      <div className="px-5 py-4 border-b border-[#242933] shrink-0 flex items-center gap-3.5">
        <div className="relative h-11 w-11 shrink-0 flex items-center justify-center">
          <svg className="h-11 w-11 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
            <circle
              cx="22"
              cy="22"
              r={ringRadius}
              fill="none"
              stroke="#242933"
              strokeWidth="3.5"
            />
            <motion.circle
              cx="22"
              cy="22"
              r={ringRadius}
              fill="none"
              stroke={overall.percent === 100 ? '#3E9B6C' : '#D49B42'}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={ringCirc}
              initial={false}
              animate={{ strokeDashoffset: ringOffset }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <span className="absolute font-mono text-[10px] font-medium tabular-nums text-[#EDEBE6]">
            {overall.percent}%
          </span>
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="text-[#989EA8]">Прогресс квестов</span>
            <span className="font-mono tabular-nums text-[#EDEBE6]">
              {overall.done}/{overall.total}
            </span>
          </div>
          <div
            className="h-1 w-full overflow-hidden rounded-full bg-[#242933]"
            role="progressbar"
            aria-valuenow={overall.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Общий прогресс квест-бука"
          >
            <motion.div
              className={`h-full origin-left ${overall.percent === 100 ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'}`}
              initial={false}
              animate={{ scaleX: overall.percent / 100 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable navigation */}
      <nav aria-label="Разделы квест-бука" className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          <div className="px-2.5 pb-1.5 text-[11px] font-medium tracking-wide text-[#6D737E]">
            Разделы
          </div>

          {[
            {
              key: 'overview',
              label: 'Обзор и маршрут',
              icon: Compass,
              active: activeView === 'overview',
              count: undefined as string | undefined,
              onClick: onSelectOverview,
            },
            {
              key: 'bosses',
              label: 'Боссы, глаза и миры',
              icon: Shield,
              active: activeView === 'bosses',
              count: `${bossesDone}/${bossesTotal}`,
              onClick: onSelectBosses,
            },
            {
              key: 'guide',
              label: 'Сумка и мини-вики',
              icon: Backpack,
              active: activeView === 'guide',
              count: `${kitsDone}/${kitsTotal}`,
              onClick: onSelectGuide,
            },
            {
              key: 'pack',
              label: 'Сборка и фиксы',
              icon: Wrench,
              active: activeView === 'pack',
              count: `${packDone}/${packTotal}`,
              onClick: onSelectPack,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  item.onClick();
                  onCloseMobile();
                }}
                className={`relative w-full flex items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  item.active ? 'text-[#EDEBE6] font-medium' : 'text-[#989EA8] hover:text-[#EDEBE6]'
                }`}
              >
                {item.active && (
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    className="absolute inset-0 rounded-md bg-[#1F242C] border border-[#2F3642]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5 truncate">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${item.active ? 'text-[#D49B42]' : 'text-[#6D737E]'}`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.count && (
                  <span className="relative z-10 font-mono text-xs tabular-nums text-[#6D737E]">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-1">
          <div className="px-2.5 pb-1.5 text-[11px] font-medium tracking-wide text-[#6D737E]">
            Главы квест-бука
          </div>
          {chapters.map((chapter) => {
            const prog = countChapterProgress(chapter, progress.completedQuests);
            const isActive = activeView === 'chapter' && activeChapterId === chapter.id;
            const isComplete = prog.total > 0 && prog.done === prog.total;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => {
                  onSelectChapter(chapter.id);
                  onCloseMobile();
                }}
                className={`relative w-full rounded-md px-2.5 py-2 text-sm transition-colors text-left cursor-pointer ${
                  isActive ? 'text-[#EDEBE6] font-medium' : 'text-[#989EA8] hover:text-[#EDEBE6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    className="absolute inset-0 rounded-md bg-[#1F242C] border border-[#2F3642]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="flex items-baseline gap-2 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isComplete ? 'text-[#3E9B6C]' : isActive ? 'text-[#D49B42]' : 'text-[#6D737E]'
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <span className="truncate">{chapter.shortTitle}</span>
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isComplete ? 'text-[#3E9B6C]' : 'text-[#6D737E]'
                    }`}
                  >
                    {prog.done}/{prog.total}
                  </span>
                </div>
                {prog.done > 0 && (
                  <div className="relative z-10 mt-1.5 ml-6 h-0.5 overflow-hidden rounded-full bg-[#242933]">
                    <motion.div
                      className={`h-full origin-left ${isComplete ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]/80'}`}
                      initial={false}
                      animate={{ scaleX: prog.percent / 100 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Quiet metadata footer */}
      <div className="px-5 py-3.5 border-t border-[#242933] text-[12px] text-[#6D737E] whitespace-nowrap truncate shrink-0">
        1.21.1 · Fabric · автосохранение
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block lg:w-[276px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {navContent}
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {isOpenMobile && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-black/68 backdrop-blur-[2px]"
              aria-hidden="true"
              onClick={onCloseMobile}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[288px] max-w-[85vw] h-full shadow-2xl"
            >
              {navContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
