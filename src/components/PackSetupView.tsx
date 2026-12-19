import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Check, Copy, Download, ExternalLink, Keyboard, Terminal, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { COMMAND_REFERENCE, KEYBIND_REFERENCE } from '../data/cheatsheet';
import { CLEANUP_ACTIONS, MOD_DIRECTORY, NEW_MODS_TO_ADD } from '../data/packInfo';
import type { ModDirectoryItem, ProgressState } from '../types/quest';
import { countRecordDone } from '../utils/progress';

export type PackTab = 'cleanup' | 'install' | 'cheatsheet' | 'directory';

interface PackSetupViewProps {
  progress: ProgressState;
  globalSearch: string;
  initialTab?: PackTab;
  onToggleCleanup: (id: string) => void;
  onToggleSetup: (id: string) => void;
  onCopyCommand: (cmd: string) => void;
}

const GROUPS: Array<ModDirectoryItem['group'] | 'Все'> = [
  'Все',
  'RPG и боёвка',
  'Измерения и боссы',
  'Технологии и космос',
  'Мир и структуры',
  'Мобы и атмосфера',
  'Уют, еда и декор',
  'QoL и интерфейс',
  'Оптимизация и библиотеки',
];

export function PackSetupView({
  progress,
  globalSearch,
  initialTab = 'cleanup',
  onToggleCleanup,
  onToggleSetup,
  onCopyCommand,
}: PackSetupViewProps) {
  const [tab, setTab] = useState<PackTab>(initialTab);
  const [groupFilter, setGroupFilter] = useState<ModDirectoryItem['group'] | 'Все'>('Все');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const q = globalSearch.trim().toLowerCase();

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const cleanupProg = countRecordDone(
    CLEANUP_ACTIONS.map((c) => c.id),
    progress.completedCleanup
  );
  const installProg = countRecordDone(
    NEW_MODS_TO_ADD.map((m) => m.id),
    progress.completedSetup
  );

  const filteredDirectory = MOD_DIRECTORY.filter((item) => {
    if (groupFilter !== 'Все' && item.group !== groupFilter) return false;
    if (!q) return true;
    return [item.name, item.group, item.role].join(' ').toLowerCase().includes(q);
  });

  const filteredInstall = NEW_MODS_TO_ADD.filter(
    (m) => !q || [m.name, m.description, m.version].join(' ').toLowerCase().includes(q)
  );

  const filteredKeybinds = KEYBIND_REFERENCE.filter(
    (k) => !q || [k.mod, k.keys, k.action, k.group, k.conflictTip ?? ''].join(' ').toLowerCase().includes(q)
  );

  const filteredCommands = COMMAND_REFERENCE.filter(
    (c) => !q || [c.command, c.category, c.description, c.example ?? ''].join(' ').toLowerCase().includes(q)
  );

  const handleCopy = (id: string, text: string) => {
    onCopyCommand(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 pb-16"
    >
      <section className="space-y-2">
        <div className="text-xs font-medium text-[#D49B42]">Minecraft 1.21.1 · Fabric</div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#EDEBE6]">
          Сборка, фиксы конфликтов и справочник
        </h1>
        <p className="text-sm sm:text-[15px] text-[#989EA8] max-w-2xl leading-relaxed">
          Чек-лист очистки папки <code className="font-mono text-[#EDEBE6]">mods</code>, все
          13 выбранных дополнений (плюс опциональный EMI) с прямыми ссылками на Modrinth,
          шпаргалка по клавишам/командам и каталог модов.
        </p>
      </section>

      {/* Animated segmented tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#171A1E] border border-[#282D36]">
        {[
          { key: 'cleanup' as const, label: `Очистка · ${cleanupProg.done}/${cleanupProg.total}`, icon: Wrench },
          { key: 'install' as const, label: `Скачать моды · ${installProg.done}/${installProg.total}`, icon: Download },
          { key: 'cheatsheet' as const, label: 'Клавиши и команды', icon: Keyboard },
          { key: 'directory' as const, label: `Справочник · ${MOD_DIRECTORY.length}`, icon: BookOpen },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              aria-pressed={active}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'text-[#EDEBE6]' : 'text-[#989EA8] hover:text-[#EDEBE6]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="pack-active-tab"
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
        {/* Cleanup checklist */}
        {tab === 'cleanup' && (
          <motion.div
            key="pack-cleanup"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            {CLEANUP_ACTIONS.map((item) => {
              const done = Boolean(progress.completedCleanup[item.id]);
              const severityText =
                item.severity === 'critical'
                  ? 'Критично'
                  : item.severity === 'warning'
                  ? 'Рекомендуется'
                  : 'Порядок';
              const severityColor =
                item.severity === 'critical'
                  ? 'text-[#D06652]'
                  : item.severity === 'warning'
                  ? 'text-[#D49B42]'
                  : 'text-[#989EA8]';
              return (
                <article
                  key={item.id}
                  className={`rounded-xl border p-5 flex items-start gap-4 transition-colors ${
                    done
                      ? 'border-[#2D473A] bg-[#141917]'
                      : 'border-[#282D36] bg-[#171A1E] hover:border-[#363D4A]'
                  }`}
                >
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={() => onToggleCleanup(item.id)}
                    aria-label={`Отметить задачу «${item.title}»`}
                    aria-pressed={done}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border cursor-pointer ${
                      done
                        ? 'border-[#3E9B6C] bg-[#3E9B6C] text-[#101214]'
                        : 'border-[#434B59] bg-[#101214] text-transparent hover:border-[#D49B42]'
                    }`}
                  >
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  </motion.button>
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className={`text-xs font-medium ${done ? 'text-[#3E9B6C]' : severityColor}`}>
                      {done ? 'Исправлено' : severityText}
                    </div>
                    <h2
                      className={`text-lg font-semibold ${
                        done ? 'text-[#A9C2B5] line-through' : 'text-[#EDEBE6]'
                      }`}
                    >
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#EDEBE6]">{item.action}</p>
                    <p className="text-sm text-[#989EA8]">{item.reason}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.files.map((f) => (
                        <code
                          key={f}
                          className="rounded border border-[#282D36] bg-[#101214] px-2 py-0.5 font-mono text-xs text-[#C6C9CF]"
                        >
                          {f}
                        </code>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        )}

        {/* Download checklist */}
        {tab === 'install' && (
          <motion.div
            key="pack-install"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-x-auto rounded-xl border border-[#282D36] bg-[#171A1E]"
          >
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#282D36] text-xs text-[#989EA8]">
                <tr>
                  <th className="py-3 px-4 w-12">Ок</th>
                  <th className="py-3 px-4">Мод и версия</th>
                  <th className="py-3 px-4">Назначение</th>
                  <th className="py-3 px-4 w-36 text-right">Modrinth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242933]">
                {filteredInstall.map((mod) => {
                  const done = Boolean(progress.completedSetup[mod.id]);
                  return (
                    <tr
                      key={mod.id}
                      className={`transition-colors ${done ? 'bg-[#141917]' : 'hover:bg-[#1C2026]'}`}
                    >
                      <td className="py-4 px-4 align-top">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() => onToggleSetup(mod.id)}
                          aria-label={`Отметить мод «${mod.name}» как установленный`}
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
                      <td className="py-4 px-4 align-top">
                        <div
                          className={`font-medium ${
                            done ? 'text-[#A9C2B5] line-through' : 'text-[#EDEBE6]'
                          }`}
                        >
                          {mod.name}
                        </div>
                        <div className="font-mono text-xs text-[#989EA8] mt-0.5">{mod.version}</div>
                        {mod.dependencies && (
                          <div className="text-xs text-[#6D737E] mt-1">{mod.dependencies}</div>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top text-[#C6C9CF] leading-relaxed">
                        {mod.description}
                        {mod.note && (
                          <div className="text-xs text-[#D06652] mt-1">{mod.note}</div>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                        <a
                          href={mod.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D49B42] hover:text-[#E2AD58] transition-colors"
                        >
                          <span>Скачать</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* New Keybinds & Commands Cheat Sheet tab */}
        {tab === 'cheatsheet' && (
          <motion.div
            key="pack-cheatsheet"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            {/* Keybinds section */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Keyboard className="h-4.5 w-4.5 text-[#D49B42]" />
                <h2 className="text-xl font-semibold text-[#EDEBE6]">
                  Шпаргалка по клавишам сборки
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredKeybinds.map((kb) => (
                  <div
                    key={kb.id}
                    className="rounded-xl border border-[#282D36] bg-[#171A1E] p-4 space-y-2 hover:border-[#363D4A] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#989EA8]">
                        {kb.mod} · {kb.group}
                      </span>
                      <kbd className="rounded border border-[#363D4A] bg-[#101214] px-2.5 py-0.5 font-mono text-xs font-medium text-[#D49B42] whitespace-nowrap shrink-0">
                        {kb.keys}
                      </kbd>
                    </div>
                    <p className="text-sm text-[#EDEBE6] leading-relaxed">{kb.action}</p>
                    {kb.conflictTip && (
                      <p className="text-xs text-[#D06652] leading-relaxed">{kb.conflictTip}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Commands section */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4.5 w-4.5 text-[#D49B42]" />
                <h2 className="text-xl font-semibold text-[#EDEBE6]">
                  Полезные команды (копируются в 1 клик)
                </h2>
              </div>
              <div className="divide-y divide-[#242933] rounded-xl border border-[#282D36] bg-[#171A1E] overflow-hidden">
                {filteredCommands.map((cmd) => (
                  <div
                    key={cmd.id}
                    className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#1C2026] transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="font-mono text-sm text-[#D49B42]">{cmd.command}</code>
                        <span className="text-xs text-[#6D737E]">· {cmd.category}</span>
                      </div>
                      <p className="text-sm text-[#C6C9CF]">{cmd.description}</p>
                      {cmd.example && <p className="text-xs text-[#6D737E]">{cmd.example}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(cmd.id, cmd.command)}
                      className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-md border border-[#363D4A] bg-[#101214] px-3 py-1.5 text-xs font-medium text-[#EDEBE6] hover:border-[#D49B42] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === cmd.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#3E9B6C]" />
                          <span className="text-[#3E9B6C]">Скопировано</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Копировать</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {/* Searchable encyclopedia */}
        {tab === 'directory' && (
          <motion.div
            key="pack-directory"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroupFilter(g)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    groupFilter === g
                      ? 'border-[#D49B42] bg-[#1E2228] text-[#EDEBE6]'
                      : 'border-[#282D36] bg-[#171A1E] text-[#989EA8] hover:text-[#EDEBE6]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#282D36] bg-[#171A1E]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#282D36] text-xs text-[#989EA8]">
                  <tr>
                    <th className="py-3 px-4">Мод / связка</th>
                    <th className="py-3 px-4">Категория</th>
                    <th className="py-3 px-4">За что отвечает</th>
                    <th className="py-3 px-4 text-right">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242933]">
                  {filteredDirectory.map((item) => (
                    <tr key={item.id} className="hover:bg-[#1C2026] transition-colors">
                      <td className="py-3 px-4 font-medium text-[#EDEBE6]">{item.name}</td>
                      <td className="py-3 px-4 text-xs text-[#989EA8] whitespace-nowrap">
                        {item.group}
                      </td>
                      <td className="py-3 px-4 text-[#C6C9CF]">{item.role}</td>
                      <td className="py-3 px-4 text-right text-xs whitespace-nowrap">
                        {item.status === 'active' && (
                          <span className="text-[#989EA8]">В сборке</span>
                        )}
                        {item.status === 'added' && (
                          <span className="text-[#3E9B6C]">Добавить</span>
                        )}
                        {item.status === 'remove' && (
                          <span className="text-[#D06652]">Удалить</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
