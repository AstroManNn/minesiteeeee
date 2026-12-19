import { motion } from 'framer-motion';
import { ArrowRight, Backpack, BookMarked, Check, Keyboard, Search } from 'lucide-react';
import type { Chapter, ProgressState, Quest } from '../types/quest';
import {
  countChapterProgress,
  countOverallProgress,
  findNextRecommendedQuest,
  pluralSteps,
} from '../utils/progress';

interface OverviewViewProps {
  chapters: Chapter[];
  progress: ProgressState;
  bossesDone: number;
  bossesTotal: number;
  eyesDone: number;
  eyesTotal: number;
  planetsDone: number;
  planetsTotal: number;
  cleanupDone: number;
  cleanupTotal: number;
  setupDone: number;
  setupTotal: number;
  kitsDone: number;
  kitsTotal: number;
  wikiCount: number;
  onOpenChapter: (chapterId: string, focusQuestId?: string) => void;
  onOpenBosses: (tab?: 'bosses' | 'eyes' | 'planets') => void;
  onOpenGuide: (tab: 'packing' | 'wiki') => void;
  onOpenPack: (tab?: 'cleanup' | 'install' | 'cheatsheet' | 'directory') => void;
  onOpenCommandPalette: () => void;
}

export function OverviewView({
  chapters,
  progress,
  bossesDone,
  bossesTotal,
  eyesDone,
  eyesTotal,
  planetsDone,
  planetsTotal,
  cleanupDone,
  cleanupTotal,
  setupDone,
  setupTotal,
  kitsDone,
  kitsTotal,
  wikiCount,
  onOpenChapter,
  onOpenBosses,
  onOpenGuide,
  onOpenPack,
  onOpenCommandPalette,
}: OverviewViewProps) {
  const overall = countOverallProgress(chapters, progress.completedQuests);
  const next = findNextRecommendedQuest(chapters, progress.completedQuests);

  const eyePct = Math.min(100, Math.round((eyesDone / 12) * 100));
  const bossPlanetTotal = bossesTotal + planetsTotal;
  const bossPlanetDone = bossesDone + planetsDone;
  const bossPlanetPct = bossPlanetTotal === 0 ? 0 : Math.round((bossPlanetDone / bossPlanetTotal) * 100);
  const prepTotal = cleanupTotal + setupTotal;
  const prepDone = cleanupDone + setupDone;
  const prepPct = prepTotal === 0 ? 0 : Math.round((prepDone / prepTotal) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-11 pb-16"
    >
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#2C333F] bg-[#171A1E] shadow-2xl shadow-black/35">
        <motion.img
          initial={{ scale: 1.04, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 0.74 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          src="/src/assets/images/hero_codex_banner_1797679054992.jpg"
          alt="Обсидиановая библиотека исследователя с открытым квест-буком при свете фонаря"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101214]/96 via-[#101214]/76 to-[#101214]/15"
          aria-hidden="true"
        />
        <div className="relative z-10 px-6 py-10 sm:px-11 sm:py-14 max-w-3xl">
          <div className="text-xs font-medium text-[#D49B42] mb-3">
            Minecraft 1.21.1 · Fabric · ~194 мода + 13 дополнений
          </div>
          <h1 className="text-3xl sm:text-[42px] font-bold tracking-tight text-[#EDEBE6] leading-[1.12] max-w-2xl">
            Полный квест-бук и гайд по вашей сборке
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#D0D3D8] max-w-xl">
            Пошаговый маршрут от первого топора FallingTree и рюкзака до 12 глаз End Remastered,
            боссов Twilight Forest, автокрафта AE2 и высадки на ледяную планету Glacio.
          </p>
          <div className="mt-8 flex flex-wrap sm:flex-nowrap items-center gap-3">
            {next ? (
              <button
                type="button"
                onClick={() => onOpenChapter(next.chapter.id, next.quest.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#D49B42] text-[#101214] text-sm font-semibold hover:bg-[#E2AD58] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Продолжить прохождение</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onOpenChapter(chapters[0].id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#3E9B6C] text-[#101214] text-sm font-semibold hover:bg-[#49B07C] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>Все квесты выполнены</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenPack('cleanup')}
              className="px-4 py-2.5 rounded-md border border-[#363D4A] bg-[#101214]/82 text-sm font-medium text-[#EDEBE6] hover:bg-[#1E2228] hover:border-[#4A5364] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Починить конфликты ({cleanupDone}/{cleanupTotal})
            </button>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#2C333F] bg-[#101214]/75 text-sm font-medium text-[#EDEBE6] hover:text-[#D49B42] hover:border-[#D49B42]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="h-4 w-4 text-[#D49B42]" />
              <span>Поиск</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-column Progress Summary Strip with animated bars */}
      <section aria-label="Сводка прогресса" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: 'Квесты пройдены',
            value: `${overall.done} / ${overall.total}`,
            sub: `${overall.percent}% от всего маршрута`,
            pct: overall.percent,
            done: overall.percent === 100,
            onClick: () => (next ? onOpenChapter(next.chapter.id, next.quest.id) : onOpenChapter(chapters[0].id)),
          },
          {
            title: 'Глаза End Remastered',
            value: `${eyesDone} / 12`,
            sub: `Всего видов в моде: ${eyesTotal}`,
            pct: eyePct,
            done: eyesDone >= 12,
            onClick: () => onOpenBosses('eyes'),
          },
          {
            title: 'Боссы и планеты',
            value: `${bossPlanetDone} / ${bossPlanetTotal}`,
            sub: `Боссы ${bossesDone}/${bossesTotal} · Планеты ${planetsDone}/${planetsTotal}`,
            pct: bossPlanetPct,
            done: bossPlanetPct === 100,
            onClick: () => onOpenBosses('bosses'),
          },
          {
            title: 'Подготовка сборки',
            value: `${prepDone} / ${prepTotal}`,
            sub: `Фиксы ${cleanupDone}/${cleanupTotal} · Новые ${setupDone}/${setupTotal}`,
            pct: prepPct,
            done: prepPct === 100,
            onClick: () => onOpenPack('cleanup'),
          },
        ].map((card, i) => (
          <motion.button
            key={card.title}
            type="button"
            onClick={card.onClick}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }}
            className="text-left rounded-xl border border-[#282D36] bg-[#171A1E] p-5 hover:border-[#3D4554] hover:bg-[#1A1E24] transition-colors flex flex-col justify-between gap-3 cursor-pointer"
          >
            <div>
              <div className="text-xs text-[#989EA8]">{card.title}</div>
              <div className="mt-2 font-mono text-2xl font-medium tabular-nums text-[#EDEBE6]">
                {card.value}
              </div>
              <div className="mt-1 text-xs text-[#6D737E] tabular-nums">{card.sub}</div>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#242933]">
              <motion.div
                className={`h-full origin-left ${card.done ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'}`}
                initial={false}
                animate={{ scaleX: card.pct / 100 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </motion.button>
        ))}
      </section>

      {/* Recommended Next Quest spotlight */}
      {next && (
        <section className="rounded-xl border border-[#353024] bg-gradient-to-r from-[#1A1712] via-[#171A1E] to-[#171A1E] p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="min-w-0 space-y-1.5">
              <div className="text-xs text-[#D49B42] font-medium">
                Рекомендуемый следующий шаг · Глава {next.chapter.number}
              </div>
              <h2 className="text-xl font-semibold text-[#EDEBE6]">{next.quest.title}</h2>
              <p className="text-sm text-[#A9AEB8] max-w-2xl leading-relaxed">
                {next.quest.summary}
              </p>
              <div className="text-xs text-[#7D8490] pt-0.5">
                {next.quest.mod} · {next.quest.difficulty} · {pluralSteps(next.quest.steps.length)}
                {next.quest.estimatedTime ? ` · ~${next.quest.estimatedTime}` : ''}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenChapter(next.chapter.id, next.quest.id)}
              className="self-start md:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#3B3322] bg-[#221D15] text-sm font-medium text-[#EDEBE6] hover:border-[#D49B42] hover:bg-[#2A2318] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Открыть квест
              <ArrowRight className="h-4 w-4 text-[#D49B42]" />
            </button>
          </div>
        </section>
      )}

      {/* Chapters Visual Progression Grid (Every chapter now has its own bespoke banner!) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-2xl font-bold text-[#EDEBE6]">Главы квест-бука</h2>
          <span className="text-sm text-[#989EA8] tabular-nums">
            {chapters.length} глав · {overall.total} подробных квестов
          </span>
        </div>

        {/* Horizontal mini roadmap stepper */}
        <div
          aria-label="Схема этапов прохождения"
          className="hidden sm:grid grid-cols-7 gap-1.5 rounded-xl border border-[#242933] bg-[#13161A] p-2"
        >
          {chapters.map((chapter) => {
            const prog = countChapterProgress(chapter, progress.completedQuests);
            const isComplete = prog.total > 0 && prog.done === prog.total;
            const isNextChapter = next?.chapter.id === chapter.id;
            return (
              <button
                key={`map-${chapter.id}`}
                type="button"
                onClick={() => onOpenChapter(chapter.id)}
                className={`rounded-lg px-2 py-2 text-left transition-colors cursor-pointer ${
                  isComplete
                    ? 'bg-[#141E19] text-[#A9C2B5]'
                    : isNextChapter
                    ? 'bg-[#1F1B13] text-[#EDEBE6]'
                    : 'hover:bg-[#191D23] text-[#989EA8]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className={isComplete ? 'text-[#3E9B6C]' : isNextChapter ? 'text-[#D49B42]' : 'text-[#6D737E]'}>
                    {chapter.number}
                  </span>
                  <span>{prog.percent}%</span>
                </div>
                <div className="mt-1 truncate text-[11px] font-medium">{chapter.shortTitle}</div>
                <div className="mt-1.5 h-0.5 w-full overflow-hidden rounded-full bg-[#242933]">
                  <motion.div
                    className={`h-full origin-left ${isComplete ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'}`}
                    initial={false}
                    animate={{ scaleX: prog.percent / 100 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Rich chapter cards with bespoke art headers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapters.map((chapter, idx) => {
            const prog = countChapterProgress(chapter, progress.completedQuests);
            const isComplete = prog.total > 0 && prog.done === prog.total;
            return (
              <motion.button
                key={chapter.id}
                type="button"
                onClick={() => onOpenChapter(chapter.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.035, 0.24), ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden text-left rounded-xl border border-[#282D36] bg-[#171A1E] hover:border-[#434B59] transition-all flex flex-col justify-between min-h-[192px] cursor-pointer"
              >
                {chapter.banner && (
                  <>
                    <img
                      src={chapter.banner}
                      alt={chapter.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover opacity-44 group-hover:opacity-60 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-[#101214]/95 via-[#101214]/80 to-[#101214]/35"
                      aria-hidden="true"
                    />
                  </>
                )}

                <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-[#C4C9D2]">
                        Глава {chapter.number} · {chapter.stage}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isComplete ? 'text-[#3E9B6C]' : 'text-[#EDEBE6]'
                        }`}
                      >
                        {prog.done}/{prog.total}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#EDEBE6] group-hover:text-[#D49B42] transition-colors">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-[#A9AEB8] line-clamp-2">{chapter.subtitle}</p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-[#242933]/90">
                      <motion.div
                        className={`h-full origin-left ${
                          isComplete ? 'bg-[#3E9B6C]' : 'bg-[#D49B42]'
                        }`}
                        initial={false}
                        animate={{ scaleX: prog.percent / 100 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-xs text-[#888F9B] truncate">
                        {chapter.mainMods.slice(0, 4).join(' · ')}
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#6D737E] group-hover:text-[#D49B42] group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Visual Quick-Access Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onOpenBosses('bosses')}
          className="group relative overflow-hidden rounded-xl border border-[#282D36] bg-[#171A1E] text-left h-48 cursor-pointer"
        >
          <img
            src="/src/assets/images/realm_combat_boss_1797679056437.jpg"
            alt="Лунная арена боссов с рыцарем и руническим мечом"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-65 group-hover:opacity-82 group-hover:scale-105 transition-all duration-500 ease-out"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/45 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-0 inset-x-0 p-5">
            <div className="text-xs text-[#D49B42] mb-1">
              {bossesDone}/{bossesTotal} побеждено
            </div>
            <div className="font-display text-base font-semibold text-[#EDEBE6]">
              Трекер боссов и TF
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenBosses('eyes')}
          className="group relative overflow-hidden rounded-xl border border-[#282D36] bg-[#171A1E] text-left h-48 cursor-pointer"
        >
          <img
            src="/src/assets/images/realm_dimensions_1797679055267.jpg"
            alt="Портал в измерения Twilight Forest, Eternal Starlight и Otherside"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-65 group-hover:opacity-82 group-hover:scale-105 transition-all duration-500 ease-out"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/45 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-0 inset-x-0 p-5">
            <div className="text-xs text-[#D49B42] mb-1">
              {eyesDone}/12 для входа в Энд
            </div>
            <div className="font-display text-base font-semibold text-[#EDEBE6]">
              16 глаз End Remastered
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenChapter('ch-tech')}
          className="group relative overflow-hidden rounded-xl border border-[#282D36] bg-[#171A1E] text-left h-48 cursor-pointer"
        >
          <img
            src="/src/assets/images/banner_tech_ae2_1797679692255.jpg"
            alt="Индустриальный зал технологий AE2 и Powah"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-62 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500 ease-out"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/50 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-0 inset-x-0 p-5">
            <div className="text-xs text-[#D49B42] mb-1">AE2 · Powah · Tech Reborn</div>
            <div className="font-display text-base font-semibold text-[#EDEBE6]">
              Технологии и автокрафт
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenPack('cheatsheet')}
          className="group relative overflow-hidden rounded-xl border border-[#282D36] bg-[#171A1E] text-left h-48 hover:border-[#D49B42]/60 transition-colors cursor-pointer"
        >
          <img
            src="/src/assets/images/realm_tech_space_1797679056494.jpg"
            alt="Орбитальная станция и космос Ad Astra"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-52 group-hover:opacity-68 group-hover:scale-105 transition-all duration-500 ease-out"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/55 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#D49B42]">
              <Keyboard className="h-3.5 w-3.5" />
              <span>Шпаргалка</span>
            </div>
            <div className="font-display text-base font-semibold text-[#EDEBE6]">
              Клавиши и команды
            </div>
          </div>
        </button>
      </section>

      {/* Expedition Bag & Mini-Wiki Quick Access */}
      <section aria-label="Полевой справочник" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onOpenGuide('packing')}
          className="group text-left rounded-xl border border-[#282D36] bg-[#15181D] p-5 hover:border-[#D49B42]/70 hover:bg-[#191D23] transition-colors flex items-center justify-between gap-4 cursor-pointer"
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3B3322] bg-[#1E1A13] text-[#D49B42]">
              <Backpack className="h-5 w-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-xs text-[#989EA8] tabular-nums">
                Чек-листы сборов · {kitsDone}/{kitsTotal} готово
              </div>
              <div className="text-base font-semibold text-[#EDEBE6] group-hover:text-[#D49B42] transition-colors">
                Сумка в поход
              </div>
              <p className="text-xs text-[#8D94A1] leading-relaxed">
                Что взять к боссам, в Otherside, Twilight Forest и на планеты Ad Astra
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#6D737E] group-hover:text-[#D49B42] group-hover:translate-x-0.5 transition-all" />
        </button>

        <button
          type="button"
          onClick={() => onOpenGuide('wiki')}
          className="group text-left rounded-xl border border-[#282D36] bg-[#15181D] p-5 hover:border-[#D49B42]/70 hover:bg-[#191D23] transition-colors flex items-center justify-between gap-4 cursor-pointer"
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2A3B33] bg-[#131C18] text-[#3E9B6C]">
              <BookMarked className="h-5 w-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-xs text-[#989EA8] tabular-nums">
                Разборы механик · {wikiCount} статей
              </div>
              <div className="text-base font-semibold text-[#EDEBE6] group-hover:text-[#D49B42] transition-colors">
                Мини-вики по сложным модам
              </div>
              <p className="text-xs text-[#8D94A1] leading-relaxed">
                Каналы AE2, реакторы Powah, кислород, барьеры TF, аффиксы и магия
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#6D737E] group-hover:text-[#D49B42] group-hover:translate-x-0.5 transition-all" />
        </button>
      </section>
    </motion.div>
  );
}

export type { Quest };
