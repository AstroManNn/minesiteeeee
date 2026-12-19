import { MotionConfig } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BossesView, type BossTab } from './components/BossesView';
import { ChapterView } from './components/ChapterView';
import { CommandPalette, type PaletteTarget } from './components/CommandPalette';
import { GuideToolsView, type GuideTab } from './components/GuideToolsView';
import { OverviewView } from './components/OverviewView';
import { PackSetupView, type PackTab } from './components/PackSetupView';
import { ProgressModal } from './components/ProgressModal';
import { Sidebar } from './components/Sidebar';
import { ToastBanner, type ToastItem } from './components/ToastBanner';
import { TopBar } from './components/TopBar';
import { AD_ASTRA_PLANETS, BOSS_LIST, END_REMASTERED_EYES } from './data/bosses';
import { ALL_QUESTS, CHAPTERS, CHAPTERS_BY_ID, QUESTS_BY_ID } from './data/chapters';
import { PACKING_KITS, WIKI_ARTICLES } from './data/guideData';
import { CLEANUP_ACTIONS, NEW_MODS_TO_ADD } from './data/packInfo';
import type {
  PackingKit,
  ProgressState,
  Quest,
  WorkspaceView,
} from './types/quest';
import {
  countChapterProgress,
  countCompletedKits,
  countOverallProgress,
  countRecordDone,
  createEmptyProgress,
  filterQuests,
  loadProgress,
  resetKitPacked,
  saveProgress,
  toggleQuestWithSteps,
  toggleStepAndSyncQuest,
} from './utils/progress';

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [activeView, setActiveView] = useState<WorkspaceView>('overview');
  const [bossTab, setBossTab] = useState<BossTab>('bosses');
  const [guideTab, setGuideTab] = useState<GuideTab>('packing');
  const [focusedKitId, setFocusedKitId] = useState<string | null>(null);
  const [focusedWikiId, setFocusedWikiId] = useState<string | null>(null);
  const [packTab, setPackTab] = useState<PackTab>('cleanup');
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [focusedQuestId, setFocusedQuestId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [toast, setToast] = useState<ToastItem | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Global Ctrl+K / Cmd+K Command Palette shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'info') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const handleCopyCommand = useCallback(
    async (cmd: string) => {
      try {
        await navigator.clipboard.writeText(cmd);
        showToast(`Скопировано: ${cmd}`, 'success');
      } catch {
        showToast('Не удалось скопировать автоматически', 'info');
      }
    },
    [showToast]
  );

  const overall = useMemo(
    () => countOverallProgress(CHAPTERS, progress.completedQuests),
    [progress.completedQuests]
  );

  const bossProg = useMemo(
    () =>
      countRecordDone(
        BOSS_LIST.map((b) => b.id),
        progress.completedBosses
      ),
    [progress.completedBosses]
  );
  const eyeProg = useMemo(
    () =>
      countRecordDone(
        END_REMASTERED_EYES.map((e) => e.id),
        progress.completedEyes
      ),
    [progress.completedEyes]
  );
  const planetProg = useMemo(
    () =>
      countRecordDone(
        AD_ASTRA_PLANETS.map((p) => p.id),
        progress.completedPlanets
      ),
    [progress.completedPlanets]
  );
  const cleanupProg = useMemo(
    () =>
      countRecordDone(
        CLEANUP_ACTIONS.map((c) => c.id),
        progress.completedCleanup
      ),
    [progress.completedCleanup]
  );
  const setupProg = useMemo(
    () =>
      countRecordDone(
        NEW_MODS_TO_ADD.map((m) => m.id),
        progress.completedSetup
      ),
    [progress.completedSetup]
  );
  const kitSummary = useMemo(
    () => countCompletedKits(PACKING_KITS, progress.packedItems),
    [progress.packedItems]
  );

  const activeChapterIndex = CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const activeChapter = CHAPTERS[activeChapterIndex] ?? CHAPTERS[0];
  const prevChapter = activeChapterIndex > 0 ? CHAPTERS[activeChapterIndex - 1] : undefined;
  const nextChapter =
    activeChapterIndex >= 0 && activeChapterIndex < CHAPTERS.length - 1
      ? CHAPTERS[activeChapterIndex + 1]
      : undefined;

  const toggleBoolInRecord = (
    key:
      | 'completedBosses'
      | 'completedEyes'
      | 'completedPlanets'
      | 'completedSetup'
      | 'completedCleanup'
      | 'packedItems',
    id: string
  ) => {
    setProgress((prev) => {
      const nextMap = { ...prev[key] };
      if (nextMap[id]) delete nextMap[id];
      else nextMap[id] = true;
      return { ...prev, [key]: nextMap };
    });
  };

  const handleResetKit = (kit: PackingKit) => {
    setProgress((prev) => resetKitPacked(prev, kit));
    showToast(`Сборы сброшены: ${kit.title}`, 'info');
  };

  const handleToggleQuest = (quest: Quest) => {
    setProgress((prev) => {
      const next = toggleQuestWithSteps(prev, quest);
      const ch = CHAPTERS_BY_ID[quest.chapterId];
      if (ch && !prev.completedQuests[quest.id]) {
        const chProg = countChapterProgress(ch, next.completedQuests);
        if (chProg.done === chProg.total) {
          showToast(`Глава ${ch.number} полностью пройдена!`, 'success');
        }
      }
      return next;
    });
  };

  const handleToggleStep = (quest: Quest, stepId: string) => {
    setProgress((prev) => {
      const next = toggleStepAndSyncQuest(prev, quest, stepId);
      const ch = CHAPTERS_BY_ID[quest.chapterId];
      if (ch && !prev.completedQuests[quest.id] && next.completedQuests[quest.id]) {
        const chProg = countChapterProgress(ch, next.completedQuests);
        if (chProg.done === chProg.total) {
          showToast(`Глава ${ch.number} полностью пройдена!`, 'success');
        } else {
          showToast(`Квест выполнен: ${quest.title.split(':')[0]}`, 'success');
        }
      }
      return next;
    });
  };

  const handleSaveNote = (questId: string, text: string) => {
    setProgress((prev) => {
      const nextNotes = { ...prev.notes };
      if (text.trim().length === 0) delete nextNotes[questId];
      else nextNotes[questId] = text;
      return { ...prev, notes: nextNotes };
    });
  };

  const openChapter = (chapterId: string, focusQuestId?: string) => {
    setActiveChapterId(chapterId);
    setFocusedQuestId(focusQuestId ?? null);
    setActiveView('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaletteSelect = (target: PaletteTarget) => {
    if (target.kind === 'quest') {
      openChapter(target.chapterId, target.questId);
    } else if (target.kind === 'kit') {
      setGuideTab('packing');
      setFocusedKitId(target.kitId);
      setSearchQuery('');
      setActiveView('guide');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target.kind === 'wiki') {
      setGuideTab('wiki');
      setFocusedWikiId(target.wikiId);
      setSearchQuery('');
      setActiveView('guide');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target.kind === 'boss') {
      setBossTab('bosses');
      setSearchQuery('');
      setActiveView('bosses');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target.kind === 'eye') {
      setBossTab('eyes');
      setSearchQuery('');
      setActiveView('bosses');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target.kind === 'planet') {
      setBossTab('planets');
      setSearchQuery('');
      setActiveView('bosses');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target.kind === 'command') {
      void handleCopyCommand(target.command);
    } else if (target.kind === 'keybind') {
      setPackTab('cheatsheet');
      setSearchQuery(target.query);
      setActiveView('pack');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target.kind === 'mod') {
      setPackTab('directory');
      setSearchQuery(target.modName);
      setActiveView('pack');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const breadcrumb = useMemo(() => {
    if (activeView === 'overview') return 'Обзор и маршрут прохождения';
    if (activeView === 'bosses') return 'Боссы, глаза End Remastered и планеты';
    if (activeView === 'guide') {
      return guideTab === 'packing' ? 'Сумка в поход · Чек-листы сборов' : 'Мини-вики · Разборы механик';
    }
    if (activeView === 'pack') return 'Сборка, конфликты и справочник';
    return `Глава ${activeChapter.number} / ${activeChapter.title}`;
  }, [activeView, activeChapter, guideTab]);

  // Global search results overlay when on Overview with a search query
  const globalMatches = useMemo(() => {
    if (activeView !== 'overview' || !searchQuery.trim()) return [];
    return filterQuests(ALL_QUESTS, progress.completedQuests, {
      query: searchQuery,
      status: 'all',
      difficulty: 'all',
      category: 'all',
    });
  }, [activeView, searchQuery, progress.completedQuests]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex codex-bg text-[#EDEBE6]">
        <Sidebar
          chapters={CHAPTERS}
          progress={progress}
          activeView={activeView}
          activeChapterId={activeChapterId}
          bossesDone={bossProg.done}
          bossesTotal={bossProg.total}
          kitsDone={kitSummary.doneKits}
          kitsTotal={kitSummary.totalKits}
          packDone={cleanupProg.done + setupProg.done}
          packTotal={cleanupProg.total + setupProg.total}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          onSelectOverview={() => {
            setActiveView('overview');
            setFocusedQuestId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectChapter={(id) => openChapter(id)}
          onSelectBosses={() => {
            setActiveView('bosses');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectGuide={() => {
            setActiveView('guide');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectPack={() => {
            setActiveView('pack');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <TopBar
            breadcrumb={breadcrumb}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenCommandPalette={() => setIsPaletteOpen(true)}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            onOpenProgressModal={() => setIsProgressModalOpen(true)}
          />

          {/* Mobile search bar */}
          <div className="md:hidden px-4 pt-3">
            <div className="relative">
              <label htmlFor="mobile-quest-search" className="sr-only">
                Поиск по квестам и модам
              </label>
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#6D737E]" />
              <input
                id="mobile-quest-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Найти мод, босса, предмет..."
                className="w-full h-10 rounded-md bg-[#171A1E] border border-[#282D36] pl-9 pr-3 text-sm text-[#EDEBE6] placeholder:text-[#6D737E] focus:outline-none focus:border-[#D49B42]"
              />
            </div>
          </div>

          <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-8 pt-5 sm:pt-8">
            {/* Quick cross-chapter search results when searching from Overview */}
            {activeView === 'overview' && searchQuery.trim() ? (
              <section className="space-y-4 pb-12">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h1 className="text-2xl font-bold text-[#EDEBE6]">
                    Результаты поиска по квестам
                  </h1>
                  <div className="flex items-center gap-3 text-sm text-[#989EA8]">
                    <span className="tabular-nums">Найдено: {globalMatches.length}</span>
                    <button
                      type="button"
                      onClick={() => setIsPaletteOpen(true)}
                      className="text-xs text-[#D49B42] hover:underline cursor-pointer"
                    >
                      Искать также среди боссов и команд
                    </button>
                  </div>
                </div>
                {globalMatches.length === 0 ? (
                  <div className="rounded-xl border border-[#282D36] bg-[#171A1E] p-10 text-center space-y-2">
                    <div className="text-base font-medium text-[#EDEBE6]">
                      По запросу «{searchQuery}» ничего не найдено
                    </div>
                    <p className="text-sm text-[#989EA8]">
                      Попробуйте поискать по названию мода (AE2, Twilight, Powah, Ad Astra) или нажмите Ctrl+K.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {globalMatches.map((q) => {
                      const ch = CHAPTERS_BY_ID[q.chapterId];
                      const isDone = Boolean(progress.completedQuests[q.id]);
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => openChapter(q.chapterId, q.id)}
                          className="w-full text-left rounded-xl border border-[#282D36] bg-[#171A1E] p-5 hover:border-[#D49B42] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="text-xs text-[#989EA8]">
                              Глава {ch?.number} · {q.mod} · {isDone ? 'Выполнено' : q.difficulty}
                            </div>
                            <div className="text-base font-semibold text-[#EDEBE6]">{q.title}</div>
                            <div className="text-sm text-[#989EA8] line-clamp-1">{q.summary}</div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#D49B42]" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            ) : (
              <>
                {activeView === 'overview' && (
                  <OverviewView
                    chapters={CHAPTERS}
                    progress={progress}
                    bossesDone={bossProg.done}
                    bossesTotal={bossProg.total}
                    eyesDone={eyeProg.done}
                    eyesTotal={eyeProg.total}
                    planetsDone={planetProg.done}
                    planetsTotal={planetProg.total}
                    cleanupDone={cleanupProg.done}
                    cleanupTotal={cleanupProg.total}
                    setupDone={setupProg.done}
                    setupTotal={setupProg.total}
                    kitsDone={kitSummary.doneKits}
                    kitsTotal={kitSummary.totalKits}
                    wikiCount={WIKI_ARTICLES.length}
                    onOpenChapter={openChapter}
                    onOpenBosses={(tab) => {
                      setBossTab(tab ?? 'bosses');
                      setActiveView('bosses');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenGuide={(tab) => {
                      setGuideTab(tab);
                      setActiveView('guide');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenPack={(tab) => {
                      setPackTab(tab ?? 'cleanup');
                      setActiveView('pack');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenCommandPalette={() => setIsPaletteOpen(true)}
                  />
                )}

                {activeView === 'chapter' && (
                  <ChapterView
                    chapter={activeChapter}
                    allQuestsById={QUESTS_BY_ID}
                    chaptersById={CHAPTERS_BY_ID}
                    progress={progress}
                    globalSearch={searchQuery}
                    focusedQuestId={focusedQuestId}
                    onClearGlobalSearch={() => setSearchQuery('')}
                    onToggleQuest={handleToggleQuest}
                    onToggleStep={handleToggleStep}
                    onSaveNote={handleSaveNote}
                    onNavigateQuest={openChapter}
                    onSelectPrevNext={(id) => openChapter(id)}
                    onCopyCommand={handleCopyCommand}
                    prevChapter={prevChapter}
                    nextChapter={nextChapter}
                  />
                )}

                {activeView === 'bosses' && (
                  <BossesView
                    progress={progress}
                    globalSearch={searchQuery}
                    initialTab={bossTab}
                    onToggleBoss={(id) => toggleBoolInRecord('completedBosses', id)}
                    onToggleEye={(id) => toggleBoolInRecord('completedEyes', id)}
                    onTogglePlanet={(id) => toggleBoolInRecord('completedPlanets', id)}
                  />
                )}

                {activeView === 'guide' && (
                  <GuideToolsView
                    progress={progress}
                    globalSearch={searchQuery}
                    initialTab={guideTab}
                    focusedKitId={focusedKitId}
                    focusedWikiId={focusedWikiId}
                    onTabChange={setGuideTab}
                    onTogglePackedItem={(id) => toggleBoolInRecord('packedItems', id)}
                    onResetKit={handleResetKit}
                    onOpenChapter={openChapter}
                    onCopyCommand={handleCopyCommand}
                  />
                )}

                {activeView === 'pack' && (
                  <PackSetupView
                    progress={progress}
                    globalSearch={searchQuery}
                    initialTab={packTab}
                    onToggleCleanup={(id) => toggleBoolInRecord('completedCleanup', id)}
                    onToggleSetup={(id) => toggleBoolInRecord('completedSetup', id)}
                    onCopyCommand={handleCopyCommand}
                  />
                )}
              </>
            )}
          </main>
        </div>

        <CommandPalette
          isOpen={isPaletteOpen}
          progress={progress}
          onClose={() => setIsPaletteOpen(false)}
          onSelect={handlePaletteSelect}
        />

        <ProgressModal
          isOpen={isProgressModalOpen}
          progress={progress}
          overallSummary={{
            questsDone: overall.done,
            questsTotal: overall.total,
            bossesDone: bossProg.done,
            bossesTotal: bossProg.total,
            eyesDone: eyeProg.done,
            planetsDone: planetProg.done,
            planetsTotal: planetProg.total,
          }}
          onClose={() => setIsProgressModalOpen(false)}
          onImport={(next) => setProgress(next)}
          onReset={() => setProgress(createEmptyProgress())}
          onNotify={showToast}
        />

        <ToastBanner toast={toast} />
      </div>
    </MotionConfig>
  );
}
