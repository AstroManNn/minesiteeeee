import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

export interface ToastItem {
  id: number;
  message: string;
  tone?: 'success' | 'info';
}

interface ToastBannerProps {
  toast: ToastItem | null;
}

export function ToastBanner({ toast }: ToastBannerProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 max-w-[90vw]"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm shadow-xl ${
              toast.tone === 'success'
                ? 'border-[#2D473A] bg-[#141A17]/95 text-[#D8EDE1]'
                : 'border-[#363D4A] bg-[#171A1E]/95 text-[#EDEBE6]'
            } backdrop-blur-md`}
          >
            {toast.tone === 'success' ? (
              <Check className="h-4 w-4 shrink-0 text-[#3E9B6C]" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-[#D49B42]" />
            )}
            <span className="truncate">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
