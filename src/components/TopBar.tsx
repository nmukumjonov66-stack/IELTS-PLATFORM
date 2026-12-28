import { Download, Menu, Moon, Plus, Search, Sun } from 'lucide-react';
import { NavSection } from '../types/ielts';

interface TopBarProps {
  activeSection: NavSection;
  theme: 'dark' | 'light';
  downloadingPlatform?: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onOpenCommandPalette: () => void;
  onOpenQuickLog: () => void;
  onDownloadPlatformHtml: () => void;
}

const SECTION_LABELS: Record<NavSection, string> = {
  overview: 'Dashboard',
  reading: 'IELTS Reading',
  listening: 'IELTS Listening',
  mistakes: 'Mistake Tracker',
  vocabulary: 'Vocabulary Bank',
  study: 'Study & Focus',
  tasks: 'Tasks, Goals & Badges',
  habits: 'Habit Matrix',
  'self-control': 'Self-Control',
  analytics: 'Performance Analytics',
  'weekly-review': 'Weekly & Monthly Reports',
  activity: 'Test & Activity History',
  settings: 'Settings & Backup',
};

export function TopBar({
  activeSection,
  theme,
  downloadingPlatform,
  onToggleTheme,
  onOpenMobileMenu,
  onOpenCommandPalette,
  onOpenQuickLog,
  onDownloadPlatformHtml,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 bg-white/75 dark:bg-[#07090f]/75 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-4 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-white/[0.06] rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="text-slate-500 dark:text-slate-400 hidden sm:inline whitespace-nowrap">
            Workspace
          </span>
          <span className="text-slate-400 dark:text-slate-600 hidden sm:inline">/</span>
          <span className="font-display font-semibold text-slate-900 dark:text-slate-100 truncate">
            {SECTION_LABELS[activeSection]}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200/90 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:border-violet-400/50 dark:hover:border-violet-400/35 hover:text-slate-900 dark:hover:text-white transition-all whitespace-nowrap shrink-0"
          title="Search & Quick Actions (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search &amp; Actions</span>
          <kbd className="hidden md:inline font-mono text-[10px] text-slate-400 dark:text-slate-500">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          disabled={downloadingPlatform}
          onClick={onDownloadPlatformHtml}
          title="Download entire platform as standalone offline HTML file"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-violet-500/35 bg-violet-500/10 text-violet-700 dark:text-violet-300 hover:bg-violet-500/15 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden md:inline">
            {downloadingPlatform ? 'Preparing...' : 'Download HTML'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          className="p-2 rounded-lg border border-slate-200/90 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-white/[0.08] transition-colors shrink-0"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onOpenQuickLog}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-sm shadow-violet-600/20 transition-all whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Quick Log</span>
        </button>
      </div>
    </header>
  );
}
