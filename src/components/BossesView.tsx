import { AnimatePresence, motion } from 'framer-motion';
import { Check, Eye, Flame, Rocket, Shield, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AD_ASTRA_PLANETS, BOSS_LIST, END_REMASTERED_EYES } from '../data/bosses';
import type { ProgressState } from '../types/quest';
import { countRecordDone } from '../utils/progress';

export type BossTab = 'bosses' | 'eyes' | 'planets';

interface BossesViewProps {
  progress: ProgressState;
  globalSearch: string;
  initialTab?: BossTab;
  onToggleBoss: (id: string) => void;
  onToggleEye: (id: string) => void;
  onTogglePlanet: (id: string) => void;
}

export function BossesView({
  progress,
  globalSearch,
  initialTab = 'bosses',
  onToggleBoss,
  onToggleEye,
  onTogglePlanet,
}: BossesViewProps) {
  const [tab, setTab] = useState<BossTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const q = globalSearch.trim().toLowerCase();

  const bossProg = countRecordDone(
    BOSS_LIST.map((b) => b.id),
    progress.completedBosses
  );
  const eyeProg = countRecordDone(
    END_REMASTERED_EYES.map((e) => e.id),
    progress.completedEyes
  );
  const planetProg = countRecordDone(
    AD_ASTRA_PLANETS.map((p) => p.id),
    progress.completedPlanets
  );

  const twilightBosses = BOSS_LIST.filter((b) => b.mod === 'Twilight Forest').sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );
  const nextTwilightBoss = twilightBosses.find((b) => !progress.completedBosses[b.id]);

  const filteredBosses = BOSS_LIST.filter(
    (b) =>
      !q ||
      [b.name, b.mod, b.realm, b.howToFind, b.mechanics, b.drops].join(' ').toLowerCase().includes(q)
  );
  const filteredEyes = END_REMASTERED_EYES.filter(
    (e) =>
      !q || [e.name, e.englishName, e.location, e.howToGet, e.notes ?? ''].join(' ').toLowerCase().includes(q)
  );
  const filteredPlanets = AD_ASTRA_PLANETS.filter(
    (p) =>
      !q ||
      [p.name, p.tier, p.keyOre, p.structures, p.prep].join(' ').toLowerCase().includes(q)
  );

  const groupedMods = ['Bosses of Mass Destruction', 'True Ending', 'Twilight Forest', 'Eternal Starlight'];
  const portalLitCount = Math.min(12, eyeProg.done);
  const portalReady = eyeProg.done >= 12;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 pb-16"
    >
      {/* Header banner */}
      <section className="relative overflow-hidden rounded-xl border border-[#282D36] bg-[#171A1E] shadow-lg shadow-black/25">
        <img
          src="/src/assets/images/realm_combat_boss_1797679056437.jpg"
          alt="Арена боссов и измерений"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-58"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101214]/96 via-[#101214]/78 to-[#101214]/25"
          aria-hidden="true"
        />
        <div className="relative z-10 p-6 sm:p-9 space-y-3">
          <div className="text-xs font-medium text-[#D49B42]">Сводный трекер испытаний</div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#EDEBE6]">
            Боссы, глаза End Remastered и планеты
          </h1>
          <p className="text-sm sm:text-[15px] text-[#D0D3D8] max-w-2xl leading-relaxed">
            Отслеживайте строгую цепочку Twilight Forest (1 → 8), всех 4 титанов BOMD, рамку
            портала из 12 уникальных глаз в Энд и космическую экспансию Ad Astra.
          </p>
        </div>
      </section>

      {/* Animated segmented tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#171A1E] border border-[#282D36]">
        {[
          { key: 'bosses' as const, label: `Боссы · ${bossProg.done}/${bossProg.total}`, icon: Shield },
          { key: 'eyes' as const, label: `Глаза End Remastered · ${eyeProg.done}/12`, icon: Eye },
          { key: 'planets' as const, label: `Планеты Ad Astra · ${planetProg.done}/${planetProg.total}`, icon: Rocket },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              aria-pressed={active}
              className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'text-[#EDEBE6]' : 'text-[#989EA8] hover:text-[#EDEBE6]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="bosses-active-tab"
                  className="absolute inset-0 rounded-md bg-[#262B34] border border-[#363D4A]"
                  transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                  aria-hidden="true"
                />
              )}
              <Icon className={`relative z-10 h-4 w-4 ${active ? 'text-[#D49B42]' : 'text-[#6D737E]'}`} />
              <span className="relative z-10 tabular-nums">{t.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* Bosses tab */}
        {tab === 'bosses' && (
          <motion.div
            key="tab-bosses"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Interactive Twilight Forest 1 → 8 Chain Visualizer */}
            <section className="rounded-xl border border-[#282D36] bg-[#15181C] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="text-xs font-medium text-[#D49B42]">
                    Строгая цепочка Twilight Forest
                  </div>
                  <h2 className="text-base sm:text-lg font-semibold text-[#EDEBE6] mt-0.5">
                    {nextTwilightBoss
                      ? `Следующая цель: ${nextTwilightBoss.order}. ${nextTwilightBoss.name}`
                      : 'Все 8 боссов Сумеречного леса повержены!'}
                  </h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#989EA8]">
                  {twilightBosses.filter((b) => progress.completedBosses[b.id]).length} / {twilightBosses.length}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                {twilightBosses.map((boss) => {
                  const done = Boolean(progress.completedBosses[boss.id]);
                  const isNext = nextTwilightBoss?.id === boss.id;
                  return (
                    <button
                      key={`tf-step-${boss.id}`}
                      type="button"
                      onClick={() => onToggleBoss(boss.id)}
                      className={`group rounded-lg border px-2.5 py-2.5 text-left transition-all cursor-pointer ${
                        done
                          ? 'border-[#2D473A] bg-[#141A17] text-[#A9C2B5]'
                          : isNext
                          ? 'border-[#D49B42] bg-[#1D1911] text-[#EDEBE6]'
                          : 'border-[#242933] bg-[#121519] text-[#989EA8] hover:border-[#363D4A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            done ? 'text-[#3E9B6C]' : isNext ? 'text-[#D49B42]' : 'text-[#6D737E]'
                          }`}
                        >
                          0{boss.order}
                        </span>
                        {done && <Check className="h-3 w-3 text-[#3E9B6C]" />}
                      </div>
                      <div className="mt-1 text-xs font-medium truncate">{boss.name}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            {groupedMods.map((modName) => {
              const list = filteredBosses.filter((b) => b.mod === modName);
              if (list.length === 0) return null;
              return (
                <section key={modName} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-xl font-semibold text-[#EDEBE6]">{modName}</h2>
                    {modName === 'Twilight Forest' && (
                      <span className="text-xs text-[#D49B42]">
                        Проходите строго по порядку (1 → 8)
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {list.map((boss) => {
                      const done = Boolean(progress.completedBosses[boss.id]);
                      return (
                        <article
                          key={boss.id}
                          className={`rounded-xl border p-5 space-y-3 transition-colors ${
                            done
                              ? 'border-[#2D473A] bg-[#141917]'
                              : 'border-[#282D36] bg-[#171A1E] hover:border-[#363D4A]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="text-xs text-[#989EA8]">
                                {boss.order ? `Шаг ${boss.order} · ` : ''}
                                {boss.realm} · {boss.difficulty}
                              </div>
                              <h3
                                className={`text-lg font-semibold ${
                                  done ? 'text-[#A9C2B5] line-through' : 'text-[#EDEBE6]'
                                }`}
                              >
                                {boss.name}
                              </h3>
                            </div>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.88 }}
                              onClick={() => onToggleBoss(boss.id)}
                              aria-label={`Отметить босса «${boss.name}» как ${
                                done ? 'непобеждённого' : 'побеждённого'
                              }`}
                              aria-pressed={done}
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                                done
                                  ? 'border-[#3E9B6C] bg-[#3E9B6C] text-[#101214]'
                                  : 'border-[#434B59] bg-[#101214] text-transparent hover:border-[#D49B42]'
                              }`}
                            >
                              <Check className="h-4 w-4 stroke-[2.5]" />
                            </motion.button>
                          </div>
                          <dl className="space-y-1.5 text-sm leading-relaxed">
                            <div>
                              <dt className="inline text-[#989EA8]">Где найти: </dt>
                              <dd className="inline text-[#EDEBE6]">{boss.howToFind}</dd>
                            </div>
                            <div>
                              <dt className="inline text-[#989EA8]">Механика: </dt>
                              <dd className="inline text-[#C6C9CF]">{boss.mechanics}</dd>
                            </div>
                            <div>
                              <dt className="inline text-[#989EA8]">Подготовка: </dt>
                              <dd className="inline text-[#C6C9CF]">{boss.preparation}</dd>
                            </div>
                            <div>
                              <dt className="inline text-[#989EA8]">Награда: </dt>
                              <dd className="inline text-[#D49B42]">{boss.drops}</dd>
                            </div>
                          </dl>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </motion.div>
        )}

        {/* End Remastered Eyes tab */}
        {tab === 'eyes' && (
          <motion.section
            key="tab-eyes"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            {/* 12-Slot End Portal Frame Visualizer */}
            <div
              className={`rounded-xl border p-5 sm:p-6 space-y-4 transition-colors ${
                portalReady
                  ? 'border-[#3E9B6C]/60 bg-[#131B17]'
                  : 'border-[#3B3322] bg-[#181612]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div
                    className={`inline-flex items-center gap-2 text-xs font-medium ${
                      portalReady ? 'text-[#3E9B6C]' : 'text-[#D49B42]'
                    }`}
                  >
                    {portalReady ? (
                      <Sparkles className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                    {portalReady ? 'Рамка полностью заряжена!' : 'Визуальная рамка портала в Энд'}
                  </div>
                  <p className="text-sm text-[#EDEBE6]">
                    Для активации портала нужно <strong>12 РАЗНЫХ глаз</strong> (всего в моде 16 видов).
                    Повторные глаза в рамку не вставляются.
                  </p>
                </div>
                <div
                  className={`font-mono text-sm tabular-nums ${
                    portalReady ? 'text-[#3E9B6C]' : 'text-[#D49B42]'
                  }`}
                >
                  {portalReady ? 'Портал можно открывать!' : `Осталось найти: ${12 - eyeProg.done}`}
                </div>
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-12 gap-2" aria-label="12 ячеек рамки портала">
                {Array.from({ length: 12 }).map((_, i) => {
                  const lit = i < portalLitCount;
                  return (
                    <motion.div
                      key={`portal-slot-${i}`}
                      initial={false}
                      animate={{
                        scale: lit ? 1 : 0.96,
                        opacity: lit ? 1 : 0.55,
                      }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-9 rounded-md border flex items-center justify-center ${
                        lit
                          ? 'border-[#3E9B6C] bg-[#3E9B6C]/22 text-[#64D69D]'
                          : 'border-[#2C333F] bg-[#101214] text-[#4E5563]'
                      }`}
                    >
                      <Eye className="h-4 w-4" />
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#282D36] bg-[#171A1E]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#282D36] text-xs text-[#989EA8]">
                  <tr>
                    <th className="py-3 px-4 w-12">Есть</th>
                    <th className="py-3 px-4">Око</th>
                    <th className="py-3 px-4">Где искать</th>
                    <th className="py-3 px-4">Как получить</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242933]">
                  {filteredEyes.map((eye) => {
                    const done = Boolean(progress.completedEyes[eye.id]);
                    return (
                      <tr
                        key={eye.id}
                        className={`transition-colors ${
                          done ? 'bg-[#141917]' : 'hover:bg-[#1C2026]'
                        }`}
                      >
                        <td className="py-3.5 px-4">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.85 }}
                            onClick={() => onToggleEye(eye.id)}
                            aria-label={`Отметить ${eye.name}`}
                            aria-pressed={done}
                            className={`flex h-5 w-5 items-center justify-center rounded border cursor-pointer ${
                              done
                                ? 'border-[#3E9B6C] bg-[#3E9B6C] text-[#101214]'
                                : 'border-[#434B59] bg-[#101214] text-transparent hover:border-[#D49B42]'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </motion.button>
                        </td>
                        <td className="py-3.5 px-4">
                          <div
                            className={`font-medium ${
                              done ? 'text-[#A9C2B5] line-through' : 'text-[#EDEBE6]'
                            }`}
                          >
                            {eye.name}
                          </div>
                          <div className="text-xs text-[#6D737E] font-mono">{eye.englishName}</div>
                        </td>
                        <td className="py-3.5 px-4 text-[#C6C9CF]">{eye.location}</td>
                        <td className="py-3.5 px-4 text-[#989EA8]">
                          {eye.howToGet}
                          {eye.notes && (
                            <div className="text-xs text-[#D49B42] mt-1">{eye.notes}</div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.section>
        )}

        {/* Planets tab */}
        {tab === 'planets' && (
          <motion.div
            key="tab-planets"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Flight Tier Progression Strip */}
            <div className="rounded-xl border border-[#282D36] bg-[#15181C] p-5 space-y-3">
              <div className="text-xs font-medium text-[#D49B42]">Маршрут полётов Ad Astra</div>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {AD_ASTRA_PLANETS.map((planet) => {
                  const done = Boolean(progress.completedPlanets[planet.id]);
                  const hasAir = planet.id === 'planet-glacio';
                  const hot = planet.id === 'planet-venus' || planet.id === 'planet-mercury';
                  return (
                    <button
                      key={`orbit-${planet.id}`}
                      type="button"
                      onClick={() => onTogglePlanet(planet.id)}
                      className={`rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        done
                          ? 'border-[#2D473A] bg-[#141A17]'
                          : 'border-[#242933] bg-[#121519] hover:border-[#D49B42]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#6D737E]">
                        <span>{planet.tier.replace(' Rocket', '')}</span>
                        {done ? (
                          <Check className="h-3.5 w-3.5 text-[#3E9B6C]" />
                        ) : hot ? (
                          <Flame className="h-3.5 w-3.5 text-[#D06652]" />
                        ) : hasAir ? (
                          <Sparkles className="h-3.5 w-3.5 text-[#3E9B6C]" />
                        ) : (
                          <Rocket className="h-3.5 w-3.5 text-[#989EA8]" />
                        )}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#EDEBE6] truncate">
                        {planet.name.split(' (')[0]}
                      </div>
                      <div className="text-[11px] text-[#989EA8] truncate">{planet.keyOre.split(' ·')[0]}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPlanets.map((planet) => {
                const done = Boolean(progress.completedPlanets[planet.id]);
                return (
                  <article
                    key={planet.id}
                    className={`rounded-xl border p-5 space-y-3 transition-colors ${
                      done
                        ? 'border-[#2D473A] bg-[#141917]'
                        : 'border-[#282D36] bg-[#171A1E] hover:border-[#363D4A]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#D49B42] font-mono">{planet.tier}</div>
                        <h3
                          className={`text-lg font-semibold mt-0.5 ${
                            done ? 'text-[#A9C2B5] line-through' : 'text-[#EDEBE6]'
                          }`}
                        >
                          {planet.name}
                        </h3>
                      </div>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.88 }}
                        onClick={() => onTogglePlanet(planet.id)}
                        aria-label={`Отметить посадку на планету ${planet.name}`}
                        aria-pressed={done}
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border cursor-pointer ${
                          done
                            ? 'border-[#3E9B6C] bg-[#3E9B6C] text-[#101214]'
                            : 'border-[#434B59] bg-[#101214] text-transparent hover:border-[#D49B42]'
                        }`}
                      >
                        <Check className="h-4 w-4 stroke-[2.5]" />
                      </motion.button>
                    </div>
                    <dl className="space-y-1.5 text-sm leading-relaxed">
                      <div>
                        <dt className="inline text-[#989EA8]">Кислород: </dt>
                        <dd className="inline text-[#EDEBE6]">{planet.oxygen}</dd>
                      </div>
                      <div>
                        <dt className="inline text-[#989EA8]">Гравитация: </dt>
                        <dd className="inline text-[#C6C9CF]">{planet.gravity}</dd>
                      </div>
                      <div>
                        <dt className="inline text-[#989EA8]">Главная руда: </dt>
                        <dd className="inline text-[#D49B42]">{planet.keyOre}</dd>
                      </div>
                      <div>
                        <dt className="inline text-[#989EA8]">Особенности: </dt>
                        <dd className="inline text-[#C6C9CF]">{planet.structures}</dd>
                      </div>
                      <div>
                        <dt className="inline text-[#989EA8]">Взять с собой: </dt>
                        <dd className="inline text-[#989EA8]">{planet.prep}</dd>
                      </div>
                    </dl>
                  </article>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
