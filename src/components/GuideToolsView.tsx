import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Backpack,
  BookMarked,
  Check,
  Copy,
  Lightbulb,
  RotateCcw,
  Search,
  Terminal,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PACKING_KITS, WIKI_ARTICLES } from '../data/guideData';
import type {
  PackingGroup,
  PackingKit,
  ProgressState,
  WikiArticle,
  WikiCategory,
} from '../types/quest';
import {
  countCompletedKits,
  countKitPacked,
  filterPackingKits,
  filterWikiArticles,
} from '../utils/progress';

export type GuideTab = 'packing' | 'wiki';

interface GuideToolsViewProps {
  progress: ProgressState;
  globalSearch: string;
  initialTab: GuideTab;
  focusedKitId?: string | null;
  focusedWikiId?: string | null;
  onTabChange: (tab: GuideTab) => void;
  onTogglePackedItem: (itemId: string) => void;
  onResetKit: (kit: PackingKit) => void;
  onOpenChapter: (chapterId: string, questId?: string) => void;
  onCopyCommand: (command: string) => void;
}

const PACKING_GROUPS: Array<'all' | PackingGroup> = [
  'all',
  'Боссы',
  'Измерения',
  'Планеты Ad Astra',
];

const WIKI_CATEGORIES: Array<'all' | WikiCategory> = [
  'all',
  'Техно и AE2',
  'Космос и полёты',
  'Боёвка и магия',
  'Измерения и боссы',
  'База и комфорт',
];

export function GuideToolsView({
  progress,
  globalSearch,
  initialTab,
  focusedKitId,
  focusedWikiId,
  onTabChange,
  onTogglePackedItem,
  onResetKit,
  onOpenChapter,
  onCopyCommand,
}: GuideToolsViewProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>(initialTab);
  const [localQuery, setLocalQuery] = useState('');
  const [packingGroup, setPackingGroup] = useState<'all' | PackingGroup>('all');
  const [wikiCategory, setWikiCategory] = useState<'all' | WikiCategory>('all');
  const [selectedKitId, setSelectedKitId] = useState<string>(focusedKitId ?? PACKING_KITS[0].id);
  const [selectedWikiId, setSelectedWikiId] = useState<string>(focusedWikiId ?? WIKI_ARTICLES[0].id);
  const [confirmResetKitId, setConfirmResetKitId] = useState<string | null>(null);

  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (focusedKitId) setSelectedKitId(focusedKitId);
  }, [focusedKitId]);

  useEffect(() => {
    if (focusedWikiId) setSelectedWikiId(focusedWikiId);
  }, [focusedWikiId]);

  const effectiveQuery = localQuery.trim() || globalSearch.trim();

  const packingSummary = useMemo(
    () => countCompletedKits(PACKING_KITS, progress.packedItems),
    [progress.packedItems]
  );

  const visibleKits = useMemo(
    () => filterPackingKits(PACKING_KITS, packingGroup, effectiveQuery),
    [packingGroup, effectiveQuery]
  );

  const visibleArticles = useMemo(
    () => filterWikiArticles(WIKI_ARTICLES, wikiCategory, effectiveQuery),
    [wikiCategory, effectiveQuery]
  );

  const activeKit: PackingKit | undefined =
    visibleKits.find((k) => k.id === selectedKitId) ?? visibleKits[0];
  const activeArticle: WikiArticle | undefined =
    visibleArticles.find((a) => a.id === selectedWikiId) ?? visibleArticles[0];

  const handleTabSwitch = (nextTab: GuideTab) => {
    setActiveTab(nextTab);
    onTabChange(nextTab);
    setConfirmResetKitId(null);
  };

  const handlePickKit = (kitId: string) => {
    setSelectedKitId(kitId);
    setConfirmResetKitId(null);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handlePickArticle = (articleId: string) => {
    setSelectedWikiId(articleId);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const totalPackedPct =
    packingSummary.totalItems === 0
      ? 0
      : Math.round((packingSummary.doneItems / packingSummary.totalItems) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-7 pb-16"
    >
      {/* Header */}
      <header className="space-y-4">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-[#D49B42]">
            Полевой справочник · Сборка 1.21.1 Fabric
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#EDEBE6]">
            {activeTab === 'packing' ? 'Сумка в поход' : 'Мини-вики по механикам'}
          </h1>
          <p className="text-sm text-[#A9AEB8] max-w-2xl leading-relaxed">
            {activeTab === 'packing'
              ? 'Готовые чек-листы сборов на каждого крупного босса, измерение и планету Ad Astra — чтобы не застрять на Луне без топлива или без щита у Наги.'
              : 'Короткие и понятные разборы самых запутанных модов сборки: каналы AE2, тиры Powah, барьеры Twilight Forest, кислород, аффиксы и магия.'}
          </p>
        </div>

        {/* Animated Segmented Switcher + Quick Local Search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div
            role="tablist"
            aria-label="Инструменты похода и справочника"
            className="inline-flex items-center gap-1 rounded-xl border border-[#282D36] bg-[#14171C] p-1 self-start"
          >
            {[
              {
                key: 'packing' as const,
                label: 'Сумка в поход',
                icon: Backpack,
                count: `${packingSummary.doneKits}/${packingSummary.totalKits}`,
              },
              {
                key: 'wiki' as const,
                label: 'Мини-вики',
                icon: BookMarked,
                count: String(WIKI_ARTICLES.length),
              },
            ].map((tab) => {
              const active = activeTab === tab.key;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabSwitch(tab.key)}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#EDEBE6]' : 'text-[#989EA8] hover:text-[#EDEBE6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="guide-main-tab"
                      className="absolute inset-0 rounded-lg bg-[#222731] border border-[#353C4A]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-4 w-4 shrink-0 ${active ? 'text-[#D49B42]' : 'text-[#6D737E]'}`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                  <span className="relative z-10 font-mono text-xs tabular-nums text-[#7C8390]">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="guide-local-search" className="sr-only">
              Поиск по сборам и мини-вики
            </label>
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#6D737E]" />
            <input
              id="guide-local-search"
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder={
                activeTab === 'packing' ? 'Найти босса, планету, вещь...' : 'Найти механику, мод, правило...'
              }
              className="w-full h-9 rounded-lg border border-[#282D36] bg-[#14171C] pl-9 pr-3 text-sm text-[#EDEBE6] placeholder:text-[#6D737E] focus:outline-none focus:border-[#D49B42] transition-colors"
            />
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === 'packing' ? (
          <motion.section
            key="packing-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            {/* Compact summary strip */}
            <div className="rounded-xl border border-[#282D36] bg-[#15181D] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-sm">
                <span className="text-[#989EA8]">
                  Полностью собрано:{' '}
                  <strong className="font-mono font-medium text-[#EDEBE6] tabular-nums">
                    {packingSummary.doneKits} / {packingSummary.totalKits}
                  </strong>
                </span>
                <span className="text-[#989EA8]">
                  Отмечено вещей:{' '}
                  <strong className="font-mono font-medium text-[#EDEBE6] tabular-nums">
                    {packingSummary.doneItems} / {packingSummary.totalItems}
                  </strong>
                </span>
              </div>
              <div className="w-full sm:w-52 h-1.5 rounded-full bg-[#242933] overflow-hidden">
                <motion.div
                  className={`h-full origin-left ${totalPackedPct === 100 ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'}`}
                  initial={false}
                  animate={{ scaleX: totalPackedPct / 100 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>

            {/* Category filter strip */}
            <div className="flex flex-wrap items-center gap-2">
              {PACKING_GROUPS.map((grp) => {
                const active = packingGroup === grp;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setPackingGroup(grp)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#D49B42] bg-[#221D15] text-[#EDEBE6]'
                        : 'border-[#282D36] bg-[#14171C] text-[#989EA8] hover:border-[#3D4554] hover:text-[#EDEBE6]'
                    }`}
                  >
                    {grp === 'all' ? 'Все комплекты' : grp}
                  </button>
                );
              })}
            </div>

            {visibleKits.length === 0 ? (
              <div className="rounded-xl border border-[#282D36] bg-[#15181D] p-10 text-center space-y-2">
                <div className="text-base font-medium text-[#EDEBE6]">Подходящих чек-листов не найдено</div>
                <p className="text-sm text-[#989EA8]">
                  Попробуйте сбросить фильтр категории или изменить поисковый запрос.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[336px_1fr] gap-5 items-start">
                {/* Left kit selector list */}
                <div className="space-y-2" role="listbox" aria-label="Комплекты сборов">
                  {visibleKits.map((kit) => {
                    const prog = countKitPacked(kit, progress.packedItems);
                    const isComplete = prog.total > 0 && prog.done === prog.total;
                    const isActive = activeKit?.id === kit.id;
                    return (
                      <button
                        key={kit.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-testid={`kit-card-${kit.id}`}
                        onClick={() => handlePickKit(kit.id)}
                        className={`w-full text-left rounded-xl border p-4 transition-colors space-y-2.5 cursor-pointer ${
                          isActive
                            ? 'border-[#D49B42] bg-[#1C1A15]'
                            : 'border-[#262B34] bg-[#15181D] hover:border-[#3B4352] hover:bg-[#191D24]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 space-y-1">
                            <div className="text-[11px] text-[#989EA8]">
                              {kit.group} · {kit.difficulty}
                            </div>
                            <div className="text-sm font-semibold text-[#EDEBE6] leading-snug">
                              {kit.title}
                            </div>
                          </div>
                          {isComplete ? (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3E9B6C] text-[#101214]">
                              <Check className="h-3 w-3 stroke-[3]" />
                            </span>
                          ) : (
                            <span className="font-mono text-xs tabular-nums text-[#989EA8] shrink-0">
                              {prog.done}/{prog.total}
                            </span>
                          )}
                        </div>
                        <div className="h-1 w-full rounded-full bg-[#242933] overflow-hidden">
                          <div
                            className={`h-full origin-left transition-transform duration-200 ${
                              isComplete ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'
                            }`}
                            style={{ transform: `scaleX(${prog.percent / 100})` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right active checklist detail */}
                {activeKit && (() => {
                  const prog = countKitPacked(activeKit, progress.packedItems);
                  const isComplete = prog.total > 0 && prog.done === prog.total;
                  return (
                    <div
                      ref={detailRef}
                      data-testid="packing-kit-detail"
                      className="rounded-2xl border border-[#2C333F] bg-[#15181D] p-5 sm:p-6 space-y-5 scroll-mt-20"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#242933] pb-4">
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="text-xs text-[#989EA8]">
                            {activeKit.group} · {activeKit.difficulty} · сборы ~{activeKit.estimatedPrep}
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-[#EDEBE6] leading-snug">
                            {activeKit.title}
                          </h2>
                          <p className="text-sm text-[#A9AEB8] leading-relaxed">
                            {activeKit.summary}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className={`font-mono text-xl font-semibold tabular-nums ${
                              isComplete ? 'text-[#3E9B6C]' : 'text-[#EDEBE6]'
                            }`}
                          >
                            {prog.done}/{prog.total}
                          </div>
                          <div className="text-[11px] text-[#7C8390]">
                            {isComplete ? 'Готово к походу' : 'вещей собрано'}
                          </div>
                        </div>
                      </div>

                      {activeKit.warning && (
                        <div className="flex items-start gap-3 rounded-xl border border-[#54322B] bg-[#211513] px-4 py-3 text-sm text-[#E8C5BE] leading-relaxed">
                          <AlertTriangle className="h-4 w-4 shrink-0 text-[#D06652] mt-0.5" />
                          <span>{activeKit.warning}</span>
                        </div>
                      )}

                      <div className="space-y-5">
                        {activeKit.sections.map((section) => (
                          <div key={section.title} className="space-y-2">
                            <h3 className="text-xs font-semibold tracking-wide text-[#989EA8]">
                              {section.title}
                            </h3>
                            <div className="divide-y divide-[#232832] rounded-xl border border-[#262B34] bg-[#101214]">
                              {section.items.map((item) => {
                                const checked = Boolean(progress.packedItems[item.id]);
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    data-testid={`pack-item-${item.id}`}
                                    aria-pressed={checked}
                                    onClick={() => onTogglePackedItem(item.id)}
                                    className="w-full flex items-start justify-between gap-3 px-4 py-3 text-left hover:bg-[#181B21] transition-colors cursor-pointer"
                                  >
                                    <span className="flex items-start gap-3 min-w-0">
                                      <span
                                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                                          checked
                                            ? 'border-[#3E9B6C] bg-[#3E9B6C] text-[#101214]'
                                            : item.critical
                                            ? 'border-[#9B7233] bg-[#1A1610] text-transparent'
                                            : 'border-[#434B59] bg-[#101214] text-transparent'
                                        }`}
                                      >
                                        <Check className="h-3 w-3 stroke-[3]" />
                                      </span>
                                      <span className="space-y-0.5 min-w-0">
                                        <span
                                          className={`block text-sm leading-snug ${
                                            checked ? 'text-[#77827C] line-through' : 'text-[#EDEBE6]'
                                          }`}
                                        >
                                          {item.label}
                                        </span>
                                        {item.critical && !checked && (
                                          <span className="block text-[11px] text-[#D49B42]">
                                            Обязательно
                                          </span>
                                        )}
                                      </span>
                                    </span>
                                    {item.qty && (
                                      <span className="font-mono text-xs tabular-nums text-[#8F96A3] whitespace-nowrap shrink-0 mt-0.5">
                                        {item.qty}
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Footer actions (no native window.confirm!) */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242933] pt-4">
                        <div className="flex items-center gap-2">
                          {confirmResetKitId === activeKit.id ? (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  onResetKit(activeKit);
                                  setConfirmResetKitId(null);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#6E3B33] bg-[#291714] px-3 py-2 text-xs font-medium text-[#F0BCB2] hover:bg-[#331D19] transition-colors cursor-pointer"
                              >
                                Точно сбросить
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmResetKitId(null)}
                                className="rounded-lg border border-[#2C333F] px-3 py-2 text-xs text-[#A9AEB8] hover:text-[#EDEBE6] transition-colors cursor-pointer"
                              >
                                Отмена
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              disabled={prog.done === 0}
                              onClick={() => setConfirmResetKitId(activeKit.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2C333F] bg-[#191D24] px-3 py-2 text-xs font-medium text-[#C6C9CF] hover:border-[#4A5364] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              <span>Сбросить сборы</span>
                            </button>
                          )}
                        </div>

                        {activeKit.relatedChapterId && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenChapter(activeKit.relatedChapterId!, activeKit.relatedQuestId)
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-[#3B3322] bg-[#221D15] px-4 py-2 text-xs font-medium text-[#EDEBE6] hover:border-[#D49B42] transition-colors cursor-pointer"
                          >
                            <span>Открыть подробный квест</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#D49B42]" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </motion.section>
        ) : (
          <motion.section
            key="wiki-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            {/* Category filter strip */}
            <div className="flex flex-wrap items-center gap-2">
              {WIKI_CATEGORIES.map((cat) => {
                const active = wikiCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setWikiCategory(cat)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#D49B42] bg-[#221D15] text-[#EDEBE6]'
                        : 'border-[#282D36] bg-[#14171C] text-[#989EA8] hover:border-[#3D4554] hover:text-[#EDEBE6]'
                    }`}
                  >
                    {cat === 'all' ? `Все механики (${WIKI_ARTICLES.length})` : cat}
                  </button>
                );
              })}
            </div>

            {visibleArticles.length === 0 ? (
              <div className="rounded-xl border border-[#282D36] bg-[#15181D] p-10 text-center space-y-2">
                <div className="text-base font-medium text-[#EDEBE6]">Статей по запросу не найдено</div>
                <p className="text-sm text-[#989EA8]">
                  Попробуйте поискать: AE2, каналы, Powah, кислород, Twilight, руны или перековка.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[316px_1fr] gap-5 items-start">
                {/* Left article index */}
                <div className="space-y-2" role="listbox" aria-label="Статьи мини-вики">
                  {visibleArticles.map((article) => {
                    const isActive = activeArticle?.id === article.id;
                    return (
                      <button
                        key={article.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-testid={`wiki-card-${article.id}`}
                        onClick={() => handlePickArticle(article.id)}
                        className={`w-full text-left rounded-xl border p-4 transition-colors space-y-1 cursor-pointer ${
                          isActive
                            ? 'border-[#D49B42] bg-[#1C1A15]'
                            : 'border-[#262B34] bg-[#15181D] hover:border-[#3B4352] hover:bg-[#191D24]'
                        }`}
                      >
                        <div className="text-[11px] text-[#989EA8] truncate">{article.category}</div>
                        <div className="text-sm font-semibold text-[#EDEBE6] leading-snug">
                          {article.title}
                        </div>
                        <div className="text-xs text-[#737A86] truncate">{article.mod}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Right editorial article reader */}
                {activeArticle && (
                  <article
                    ref={detailRef}
                    data-testid="wiki-article-detail"
                    className="rounded-2xl border border-[#2C333F] bg-[#15181D] p-5 sm:p-7 space-y-6 scroll-mt-20 min-w-0"
                  >
                    <header className="space-y-2 border-b border-[#242933] pb-5">
                      <div className="text-xs text-[#D49B42] font-medium">
                        {activeArticle.category} · {activeArticle.mod}
                      </div>
                      <h2 className="text-2xl font-bold text-[#EDEBE6] leading-snug">
                        {activeArticle.title}
                      </h2>
                      <p className="text-sm text-[#A9AEB8] leading-relaxed">
                        {activeArticle.summary}
                      </p>
                    </header>

                    {/* Key Takeaway highlight */}
                    <div className="rounded-xl border border-[#3B3322] bg-[#1B1711] px-4 py-3.5 space-y-1">
                      <div className="text-xs font-semibold text-[#D49B42]">Главное правило</div>
                      <p className="text-sm text-[#EDEBE6] leading-relaxed">
                        {activeArticle.keyTakeaway}
                      </p>
                    </div>

                    {/* Structured content blocks */}
                    <div className="space-y-5">
                      {activeArticle.blocks.map((block, idx) => {
                        if (block.type === 'formula') {
                          return (
                            <div key={`${block.title}-${idx}`} className="space-y-2">
                              <h3 className="text-sm font-semibold text-[#EDEBE6]">{block.title}</h3>
                              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#262B34] bg-[#101214] p-3.5">
                                {block.chain.map((step, sIdx) => (
                                  <span key={`${step}-${sIdx}`} className="inline-flex items-center gap-2">
                                    <span className="rounded-md border border-[#333A47] bg-[#181C22] px-2.5 py-1 text-xs font-medium text-[#E7CFA2]">
                                      {step}
                                    </span>
                                    {sIdx < block.chain.length - 1 && (
                                      <ArrowRight className="h-3.5 w-3.5 text-[#6D737E] shrink-0" />
                                    )}
                                  </span>
                                ))}
                              </div>
                            </div>
                          );
                        }

                        if (block.type === 'table') {
                          return (
                            <div key={`${block.title}-${idx}`} className="space-y-2">
                              <h3 className="text-sm font-semibold text-[#EDEBE6]">{block.title}</h3>
                              <div className="overflow-x-auto rounded-xl border border-[#262B34] bg-[#101214]">
                                <table className="w-full min-w-[460px] text-left text-xs">
                                  <thead className="border-b border-[#242933] bg-[#161A20] text-[#989EA8]">
                                    <tr>
                                      {block.headers.map((h) => (
                                        <th key={h} className="px-4 py-2.5 font-medium">
                                          {h}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-[#1E232B] text-[#D0D3D8]">
                                    {block.rows.map((row, rIdx) => (
                                      <tr key={rIdx} className="hover:bg-[#151920] transition-colors">
                                        {row.map((cell, cIdx) => (
                                          <td
                                            key={cIdx}
                                            className={`px-4 py-2.5 align-top leading-relaxed ${
                                              cIdx === 0 ? 'font-medium text-[#EDEBE6]' : ''
                                            }`}
                                          >
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          );
                        }

                        if (block.type === 'steps') {
                          return (
                            <div key={`${block.title}-${idx}`} className="space-y-2.5">
                              <h3 className="text-sm font-semibold text-[#EDEBE6]">{block.title}</h3>
                              <ol className="space-y-2">
                                {block.items.map((item, sIdx) => (
                                  <li
                                    key={sIdx}
                                    className="flex items-start gap-3 rounded-lg border border-[#222730] bg-[#101214] px-3.5 py-2.5 text-sm text-[#D0D3D8] leading-relaxed"
                                  >
                                    <span className="font-mono text-xs font-medium text-[#D49B42] tabular-nums mt-0.5 shrink-0">
                                      {String(sIdx + 1).padStart(2, '0')}
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          );
                        }

                        if (block.type === 'warning') {
                          return (
                            <div
                              key={`${block.title}-${idx}`}
                              className="flex items-start gap-3 rounded-xl border border-[#54322B] bg-[#211513] px-4 py-3.5"
                            >
                              <AlertTriangle className="h-4 w-4 shrink-0 text-[#D06652] mt-0.5" />
                              <div className="space-y-1 text-sm">
                                <div className="font-semibold text-[#F0C8C0]">{block.title}</div>
                                <p className="text-[#DFBBB3] leading-relaxed">{block.text}</p>
                              </div>
                            </div>
                          );
                        }

                        if (block.type === 'tip') {
                          return (
                            <div
                              key={`${block.title}-${idx}`}
                              className="flex items-start gap-3 rounded-xl border border-[#274034] bg-[#121B17] px-4 py-3.5"
                            >
                              <Lightbulb className="h-4 w-4 shrink-0 text-[#3E9B6C] mt-0.5" />
                              <div className="space-y-1 text-sm">
                                <div className="font-semibold text-[#C6E5D4]">{block.title}</div>
                                <p className="text-[#A8C9B7] leading-relaxed">{block.text}</p>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div key={`${block.title}-${idx}`} className="space-y-2">
                            <h3 className="text-sm font-semibold text-[#EDEBE6]">{block.title}</h3>
                            <div className="rounded-xl border border-[#262B34] bg-[#101214] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="space-y-1 min-w-0">
                                <div className="inline-flex items-center gap-2 font-mono text-sm text-[#E7CFA2]">
                                  <Terminal className="h-3.5 w-3.5 text-[#D49B42] shrink-0" />
                                  <span>{block.command}</span>
                                </div>
                                <p className="text-xs text-[#989EA8] leading-relaxed">
                                  {block.description}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onCopyCommand(block.command)}
                                className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg border border-[#333A47] bg-[#191D24] px-3 py-1.5 text-xs font-medium text-[#EDEBE6] hover:border-[#D49B42] transition-colors shrink-0 cursor-pointer"
                              >
                                <Copy className="h-3.5 w-3.5 text-[#D49B42]" />
                                <span>Копировать</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {activeArticle.relatedChapterId && (
                      <div className="border-t border-[#242933] pt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenChapter(activeArticle.relatedChapterId!, activeArticle.relatedQuestId)
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-[#3B3322] bg-[#221D15] px-4 py-2 text-xs font-medium text-[#EDEBE6] hover:border-[#D49B42] transition-colors cursor-pointer"
                        >
                          <span>Перейти к связанному квесту</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#D49B42]" />
                        </button>
                      </div>
                    )}
                  </article>
                )}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
