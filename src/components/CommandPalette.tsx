import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Backpack,
  BookMarked,
  BookOpen,
  Compass,
  Eye,
  Keyboard,
  Package,
  Rocket,
  Search,
  Skull,
  Terminal,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AD_ASTRA_PLANETS, BOSS_LIST, END_REMASTERED_EYES } from '../data/bosses';
import { ALL_QUESTS, CHAPTERS_BY_ID } from '../data/chapters';
import { COMMAND_REFERENCE, KEYBIND_REFERENCE } from '../data/cheatsheet';
import { PACKING_KITS, WIKI_ARTICLES } from '../data/guideData';
import { MOD_DIRECTORY } from '../data/packInfo';
import type { ProgressState } from '../types/quest';

export type PaletteTarget =
  | { kind: 'quest'; chapterId: string; questId: string }
  | { kind: 'kit'; kitId: string }
  | { kind: 'wiki'; wikiId: string }
  | { kind: 'boss'; bossId: string }
  | { kind: 'eye'; eyeId: string }
  | { kind: 'planet'; planetId: string }
  | { kind: 'mod'; modName: string }
  | { kind: 'command'; command: string }
  | { kind: 'keybind'; query: string };

interface PaletteEntry {
  id: string;
  group:
    | 'Квесты'
    | 'Сумка в поход'
    | 'Мини-вики'
    | 'Боссы'
    | 'Глаза End Remastered'
    | 'Планеты Ad Astra'
    | 'Команды'
    | 'Клавиши'
    | 'Моды';
  title: string;
  subtitle: string;
  meta: string;
  done?: boolean;
  searchBlob: string;
  target: PaletteTarget;
}

interface CommandPaletteProps {
  isOpen: boolean;
  progress: ProgressState;
  onClose: () => void;
  onSelect: (target: PaletteTarget) => void;
}

function getGroupIcon(group: PaletteEntry['group']) {
  switch (group) {
    case 'Квесты':
      return BookOpen;
    case 'Сумка в поход':
      return Backpack;
    case 'Мини-вики':
      return BookMarked;
    case 'Боссы':
      return Skull;
    case 'Глаза End Remastered':
      return Eye;
    case 'Планеты Ad Astra':
      return Rocket;
    case 'Команды':
      return Terminal;
    case 'Клавиши':
      return Keyboard;
    case 'Моды':
      return Package;
    default:
      return Compass;
  }
}

export function CommandPalette({ isOpen, progress, onClose, onSelect }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allEntries = useMemo<PaletteEntry[]>(() => {
    const entries: PaletteEntry[] = [];

    for (const q of ALL_QUESTS) {
      const ch = CHAPTERS_BY_ID[q.chapterId];
      entries.push({
        id: `q-${q.id}`,
        group: 'Квесты',
        title: q.title,
        subtitle: q.summary,
        meta: `Глава ${ch?.number ?? ''} · ${q.mod}`,
        done: Boolean(progress.completedQuests[q.id]),
        searchBlob: [q.title, q.mod, q.summary, q.category, ...q.keyItems, ...q.steps.map((s) => s.label)]
          .join(' ')
          .toLowerCase(),
        target: { kind: 'quest', chapterId: q.chapterId, questId: q.id },
      });
    }

    for (const b of BOSS_LIST) {
      entries.push({
        id: `b-${b.id}`,
        group: 'Боссы',
        title: b.name,
        subtitle: b.howToFind,
        meta: `${b.mod} · ${b.realm}`,
        done: Boolean(progress.completedBosses[b.id]),
        searchBlob: [b.name, b.mod, b.realm, b.howToFind, b.drops].join(' ').toLowerCase(),
        target: { kind: 'boss', bossId: b.id },
      });
    }

    for (const e of END_REMASTERED_EYES) {
      entries.push({
        id: `e-${e.id}`,
        group: 'Глаза End Remastered',
        title: `${e.name} (${e.englishName})`,
        subtitle: e.location,
        meta: e.howToGet,
        done: Boolean(progress.completedEyes[e.id]),
        searchBlob: [e.name, e.englishName, e.location, e.howToGet].join(' ').toLowerCase(),
        target: { kind: 'eye', eyeId: e.id },
      });
    }

    for (const p of AD_ASTRA_PLANETS) {
      entries.push({
        id: `p-${p.id}`,
        group: 'Планеты Ad Astra',
        title: p.name,
        subtitle: `${p.tier} · ${p.keyOre}`,
        meta: p.oxygen,
        done: Boolean(progress.completedPlanets[p.id]),
        searchBlob: [p.name, p.tier, p.keyOre, p.oxygen, p.structures].join(' ').toLowerCase(),
        target: { kind: 'planet', planetId: p.id },
      });
    }

    for (const c of COMMAND_REFERENCE) {
      entries.push({
        id: `c-${c.id}`,
        group: 'Команды',
        title: c.command,
        subtitle: c.description,
        meta: `${c.category} · Enter — скопировать`,
        searchBlob: [c.command, c.category, c.description].join(' ').toLowerCase(),
        target: { kind: 'command', command: c.command },
      });
    }

    for (const kb of KEYBIND_REFERENCE) {
      entries.push({
        id: `kb-${kb.id}`,
        group: 'Клавиши',
        title: `${kb.keys} — ${kb.mod}`,
        subtitle: kb.action,
        meta: kb.group,
        searchBlob: [kb.mod, kb.keys, kb.action, kb.group].join(' ').toLowerCase(),
        target: { kind: 'keybind', query: kb.mod },
      });
    }

    for (const m of MOD_DIRECTORY) {
      entries.push({
        id: `m-${m.id}`,
        group: 'Моды',
        title: m.name,
        subtitle: m.role,
        meta: m.group,
        searchBlob: [m.name, m.role, m.group].join(' ').toLowerCase(),
        target: { kind: 'mod', modName: m.name },
      });
    }

    for (const kit of PACKING_KITS) {
      entries.push({
        id: `kit-${kit.id}`,
        group: 'Сумка в поход',
        title: kit.title,
        subtitle: kit.summary,
        meta: `${kit.group} · ~${kit.estimatedPrep}`,
        searchBlob: [
          kit.title,
          kit.group,
          kit.summary,
          'сумка поход чек-лист сборы',
          ...kit.sections.flatMap((s) => s.items.map((i) => i.label)),
        ]
          .join(' ')
          .toLowerCase(),
        target: { kind: 'kit', kitId: kit.id },
      });
    }

    for (const article of WIKI_ARTICLES) {
      entries.push({
        id: `wiki-${article.id}`,
        group: 'Мини-вики',
        title: article.title,
        subtitle: article.summary,
        meta: `${article.category} · ${article.mod}`,
        searchBlob: [
          article.title,
          article.mod,
          article.category,
          article.summary,
          article.keyTakeaway,
          'вики гайд механика разбор',
        ]
          .join(' ')
          .toLowerCase(),
        target: { kind: 'wiki', wikiId: article.id },
      });
    }

    return entries;
  }, [progress.completedBosses, progress.completedEyes, progress.completedPlanets, progress.completedQuests]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Curated starter jump list
      return [
        ...allEntries.filter((e) => e.group === 'Квесты' && !e.done).slice(0, 4),
        ...allEntries.filter((e) => e.group === 'Боссы').slice(0, 3),
        ...allEntries.filter((e) => e.group === 'Команды').slice(0, 2),
      ];
    }
    return allEntries.filter((e) => e.searchBlob.includes(q)).slice(0, 24);
  }, [allEntries, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length === 0 ? 0 : (prev + 1) % results.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length === 0 ? 0 : (prev - 1 + results.length) % results.length));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        onSelect(results[selectedIndex].target);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, onSelect, results, selectedIndex]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector(`[data-palette-index="${selectedIndex}"]`);
    if (activeEl instanceof HTMLElement) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[10vh] pb-6"
          role="dialog"
          aria-modal="true"
          aria-label="Быстрый поиск по квест-буку"
        >
          <div className="fixed inset-0 bg-black/72 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-[#363D4A] bg-[#15181C] shadow-2xl"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-[#242933] px-4 h-14">
              <Search className="h-4.5 w-4.5 shrink-0 text-[#D49B42]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск: AE2, Hydra, Glacio, Black Eye, /chunky, клавиши..."
                className="flex-1 bg-transparent text-[15px] text-[#EDEBE6] placeholder:text-[#6D737E] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Очистить"
                  className="flex h-7 w-7 items-center justify-center rounded text-[#989EA8] hover:bg-[#1E2228] hover:text-[#EDEBE6] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded border border-[#282D36] bg-[#101214] px-2 py-1 font-mono text-[11px] text-[#989EA8] hover:text-[#EDEBE6] cursor-pointer"
              >
                Esc
              </button>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
              {!query.trim() && (
                <div className="px-3 pt-2 pb-1 text-[11px] font-medium text-[#6D737E]">
                  Быстрый переход к следующим шагам, боссам и командам
                </div>
              )}

              {results.length === 0 ? (
                <div className="px-4 py-12 text-center space-y-1.5">
                  <div className="text-sm font-medium text-[#EDEBE6]">Ничего не найдено</div>
                  <div className="text-xs text-[#989EA8]">
                    Попробуйте ввести название мода (Powah, Vinery, Twilight), босса или команду.
                  </div>
                </div>
              ) : (
                results.map((entry, idx) => {
                  const Icon = getGroupIcon(entry.group);
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      data-palette-index={idx}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        onSelect(entry.target);
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-4 rounded-lg px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active ? 'bg-[#1F242C] text-[#EDEBE6]' : 'text-[#C6C9CF] hover:bg-[#1A1E24]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <Icon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            entry.done ? 'text-[#3E9B6C]' : active ? 'text-[#D49B42]' : 'text-[#6D737E]'
                          }`}
                        />
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`truncate text-sm font-medium ${
                                entry.done ? 'text-[#A9C2B5] line-through' : 'text-[#EDEBE6]'
                              }`}
                            >
                              {entry.title}
                            </span>
                            <span className="hidden sm:inline shrink-0 text-[11px] text-[#6D737E]">
                              · {entry.group}
                            </span>
                          </div>
                          <div className="truncate text-xs text-[#989EA8]">{entry.subtitle}</div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          active ? 'translate-x-0.5 text-[#D49B42]' : 'text-transparent'
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>

            {/* Quiet footer hints */}
            <div className="flex items-center justify-between border-t border-[#242933] bg-[#111317] px-4 py-2.5 text-[11px] text-[#6D737E]">
              <div className="flex items-center gap-4">
                <span>↑ ↓ выбрать</span>
                <span>Enter открыть / скопировать</span>
                <span className="hidden sm:inline">Esc закрыть</span>
              </div>
              <span className="font-mono tabular-nums">
                {allEntries.length}{' '}
                {(() => {
                  const m100 = allEntries.length % 100;
                  const m10 = m100 % 10;
                  if (m100 >= 11 && m100 <= 14) return 'записей';
                  if (m10 === 1) return 'запись';
                  if (m10 >= 2 && m10 <= 4) return 'записи';
                  return 'записей';
                })()}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
