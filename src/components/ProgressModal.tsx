import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, RotateCcw, Upload, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProgressState } from '../types/quest';
import { buildExportJson, parseImportJson } from '../utils/progress';

interface ProgressModalProps {
  isOpen: boolean;
  progress: ProgressState;
  overallSummary: {
    questsDone: number;
    questsTotal: number;
    bossesDone: number;
    bossesTotal: number;
    eyesDone: number;
    planetsDone: number;
    planetsTotal: number;
  };
  onClose: () => void;
  onImport: (next: ProgressState) => void;
  onReset: () => void;
  onNotify?: (message: string, tone?: 'success' | 'info') => void;
}

export function ProgressModal({
  isOpen,
  progress,
  overallSummary,
  onClose,
  onImport,
  onReset,
  onNotify,
}: ProgressModalProps) {
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    setErrorMsg(null);
    const json = buildExportJson(progress);
    try {
      await navigator.clipboard.writeText(json);
      setStatusMsg('Резервная копия скопирована в буфер обмена.');
      onNotify?.('JSON-копия прогресса скопирована', 'success');
    } catch {
      setImportText(json);
      setStatusMsg('JSON вставлен в поле ниже — скопируйте вручную.');
    }
  };

  const handleDownload = () => {
    const json = buildExportJson(progress);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `questbook-1-21-1-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Файл резервной копии сохранён.');
    onNotify?.('Файл резервной копии скачан', 'success');
  };

  const handleImport = () => {
    setStatusMsg(null);
    const result = parseImportJson(importText);
    if (!result.ok) {
      setErrorMsg(result.error);
      return;
    }
    setErrorMsg(null);
    onImport(result.state);
    setImportText('');
    setStatusMsg('Прогресс успешно восстановлен.');
    onNotify?.('Прогресс успешно восстановлен из JSON', 'success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="progress-modal-title"
        >
          <div className="fixed inset-0 bg-black/72 backdrop-blur-[2px]" aria-hidden="true" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-xl border border-[#363D4A] bg-[#171A1E] p-6 space-y-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="progress-modal-title" className="text-xl font-bold text-[#EDEBE6]">
                  Управление прогрессом
                </h2>
                <p className="text-xs text-[#989EA8] mt-1">
                  Всё сохраняется автоматически в браузере (localStorage).
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть окно"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#989EA8] hover:bg-[#1E2228] hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Summary numbers */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              {[
                { label: 'Квесты', value: `${overallSummary.questsDone}/${overallSummary.questsTotal}` },
                { label: 'Боссы', value: `${overallSummary.bossesDone}/${overallSummary.bossesTotal}` },
                { label: 'Глаза', value: `${overallSummary.eyesDone}/12` },
                { label: 'Планеты', value: `${overallSummary.planetsDone}/${overallSummary.planetsTotal}` },
              ].map((s) => (
                <div key={s.label} className="rounded-md border border-[#242933] bg-[#13161A] py-3 px-2">
                  <div className="font-mono text-base font-medium tabular-nums text-[#EDEBE6]">{s.value}</div>
                  <div className="text-[11px] text-[#989EA8]">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Backup buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#363D4A] bg-[#1E2228] text-sm font-medium text-[#EDEBE6] hover:border-[#D49B42] active:scale-[0.98] transition-all cursor-pointer"
              >
                <Copy className="h-4 w-4" />
                Скопировать JSON
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#363D4A] bg-[#1E2228] text-sm font-medium text-[#EDEBE6] hover:border-[#D49B42] active:scale-[0.98] transition-all cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Скачать файл
              </button>
            </div>

            {/* Import */}
            <div className="space-y-2">
              <label htmlFor="import-json-field" className="block text-xs font-medium text-[#989EA8]">
                Восстановить из резервной копии (JSON)
              </label>
              <textarea
                id="import-json-field"
                rows={4}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder='{"schemaVersion": 1, "state": { ... }}'
                className="w-full rounded-md border border-[#282D36] bg-[#101214] p-3 font-mono text-xs text-[#EDEBE6] placeholder:text-[#5B616C] focus:outline-none focus:border-[#D49B42] transition-colors"
              />
              <button
                type="button"
                onClick={handleImport}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#D49B42] text-[#101214] text-sm font-semibold hover:bg-[#E2AD58] active:scale-[0.98] transition-all cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                Загрузить прогресс
              </button>
            </div>

            {statusMsg && (
              <div className="inline-flex items-center gap-2 text-xs text-[#3E9B6C]">
                <Check className="h-4 w-4" />
                {statusMsg}
              </div>
            )}
            {errorMsg && <div className="text-xs text-[#D06652]">{errorMsg}</div>}

            {/* Reset with inline confirmation */}
            <div className="pt-4 border-t border-[#242933] flex flex-wrap items-center justify-between gap-3">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-2 text-xs text-[#D06652] hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Сбросить весь прогресс
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs text-[#E8B5AC]">Точно удалить все отметки и заметки?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirmReset(false);
                      setStatusMsg('Прогресс сброшен.');
                      onNotify?.('Весь прогресс сброшен', 'info');
                    }}
                    className="px-3 py-1.5 rounded bg-[#D06652] text-[#101214] text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    Да, сбросить
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded border border-[#363D4A] text-xs text-[#EDEBE6] hover:bg-[#1E2228] cursor-pointer"
                  >
                    Отмена
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
