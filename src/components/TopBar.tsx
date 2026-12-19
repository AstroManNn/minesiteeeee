import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';

interface TopBarProps {
  breadcrumb: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCommandPalette: () => void;
  onOpenMobileMenu: () => void;
  onOpenProgressModal: () => void;
}

export function TopBar({
  breadcrumb,
  searchQuery,
  onSearchChange,
  onOpenCommandPalette,
  onOpenMobileMenu,
  onOpenProgressModal,
}: TopBarProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-30 surface-glass border-b border-[#242933]">
      <div className="flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 h-[60px]">
        {/* Zone 1: Menu toggle (mobile) + breadcrumb */}
        <div className="flex items-center gap-3 min-w-0 shrink">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Открыть навигацию"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-md border border-[#282D36] text-[#EDEBE6] hover:bg-[#1E2228] transition-colors shrink-0 cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="text-sm font-medium text-[#EDEBE6] truncate whitespace-nowrap">
            {breadcrumb}
          </div>
        </div>

        {/* Zone 2: Live global search + Ctrl K shortcut trigger */}
        <div className="hidden md:flex items-center flex-1 max-w-md relative">
          <label htmlFor="global-quest-search" className="sr-only">
            Поиск по квестам, модам и боссам
          </label>
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#6D737E]" />
          <input
            id="global-quest-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Найти мод, босса, предмет..."
            className="w-full h-9 rounded-md bg-[#171A1E]/90 border border-[#282D36] pl-9 pr-16 text-sm text-[#EDEBE6] placeholder:text-[#6D737E] focus:outline-none focus:border-[#D49B42] transition-colors"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Очистить поиск"
              className="absolute right-2 flex h-6 w-6 items-center justify-center rounded text-[#989EA8] hover:text-[#EDEBE6] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Открыть быстрый поиск (Ctrl+K)"
              className="absolute right-2 rounded border border-[#2F3642] bg-[#101214] px-1.5 py-0.5 font-mono text-[10px] text-[#989EA8] hover:border-[#D49B42] hover:text-[#EDEBE6] transition-colors cursor-pointer"
            >
              Ctrl K
            </button>
          )}
        </div>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onOpenProgressModal}
          className="px-4 py-2 rounded-md bg-[#D49B42] text-[#101214] text-sm font-semibold hover:bg-[#E2AD58] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D49B42]"
        >
          Прогресс
        </button>
      </div>

      {/* Subtle reading/scroll progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="h-[1.5px] w-full origin-left bg-[#D49B42]/70"
        aria-hidden="true"
      />
    </header>
  );
}
