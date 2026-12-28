import {
  AlertCircle,
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarCheck,
  CheckSquare,
  FileCheck2,
  Flame,
  Headphones,
  History,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldAlert,
  X,
} from 'lucide-react';
import { daysUntil } from '../lib/analytics';
import { dedupeDisplayName } from '../lib/validation';
import { NavSection, UserProfile } from '../types/ielts';

interface SidebarProps {
  activeSection: NavSection;
  onSelect: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  profile: UserProfile | null;
  userEmail: string | null;
  onLogout: () => void;
}

const NAV_GROUPS: Array<{
  title: string;
  items: Array<{ id: NavSection; label: string; icon: typeof LayoutDashboard }>;
}> = [
  {
    title: 'Command & Practice',
    items: [
      { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'reading', label: 'IELTS Reading', icon: FileCheck2 },
      { id: 'listening', label: 'IELTS Listening', icon: Headphones },
      { id: 'mistakes', label: 'Mistake Tracker', icon: AlertCircle },
      { id: 'vocabulary', label: 'Vocabulary Bank', icon: BookMarked },
    ],
  },
  {
    title: 'Discipline & Execution',
    items: [
      { id: 'study', label: 'Study & Focus', icon: BookOpen },
      { id: 'tasks', label: 'Tasks, Goals & Badges', icon: CheckSquare },
      { id: 'habits', label: 'Habit Matrix', icon: Flame },
      { id: 'self-control', label: 'Self-Control', icon: ShieldAlert },
    ],
  },
  {
    title: 'Intelligence & Ledgers',
    items: [
      { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 },
      { id: 'weekly-review', label: 'Reports', icon: CalendarCheck },
      { id: 'activity', label: 'Test History', icon: History },
    ],
  },
];

export function Sidebar({
  activeSection,
  onSelect,
  mobileOpen,
  onCloseMobile,
  collapsed = false,
  onToggleCollapse,
  profile,
  userEmail,
  onLogout,
}: SidebarProps) {
  const examDays = profile?.examDate ? daysUntil(profile.examDate) : null;
  const cleanName = dedupeDisplayName(profile?.displayName, 'Nodirbek');
  const isElectron = typeof window !== 'undefined' && Boolean(window.desktopAPI?.isElectron);

  const renderContent = (isCompact: boolean) => (
    <div
      className={`flex flex-col h-full bg-white/88 dark:bg-[#0b0f1a]/92 backdrop-blur-2xl border-r border-slate-200/80 dark:border-white/[0.08] transition-[width] duration-200 ease-out ${
        isCompact ? 'w-[72px]' : 'w-64'
      }`}
    >
      <div
        className={`h-16 flex items-center border-b border-slate-200/80 dark:border-white/[0.08] shrink-0 ${
          isCompact ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={isElectron ? './app-icon.png' : '/app-icon.png'}
            alt="Nodirbek's IELTS"
            className="w-7 h-7 rounded-lg object-cover shrink-0 shadow-xs"
          />
          {!isCompact && (
            <span className="text-[15px] font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap truncate">
              Nodirbek&apos;s IELTS
            </span>
          )}
        </div>

        {!isCompact && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            title="Collapse sidebar (Ctrl+B)"
            aria-label="Collapse sidebar"
            className="hidden lg:inline-flex p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-md transition-colors"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 rounded-md"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {isCompact && onToggleCollapse && (
        <div className="px-2 pt-3 flex justify-center">
          <button
            type="button"
            onClick={onToggleCollapse}
            title="Expand sidebar (Ctrl+B)"
            aria-label="Expand sidebar"
            className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-lg transition-colors"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        </div>
      )}

      <nav
        className={`flex-1 py-4 space-y-5 overflow-y-auto ${isCompact ? 'px-2' : 'px-3'}`}
        aria-label="Primary Workspace Navigation"
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1">
            {!isCompact && (
              <p className="px-3 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                {group.title}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={isCompact ? item.label : undefined}
                    onClick={() => {
                      onSelect(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-center rounded-lg transition-all whitespace-nowrap relative ${
                      isCompact ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2 text-sm font-medium'
                    } ${
                      active
                        ? 'bg-gradient-to-r from-violet-600/14 to-blue-600/10 dark:from-violet-500/22 dark:to-blue-500/12 text-violet-700 dark:text-violet-200 border border-violet-500/25 dark:border-violet-400/25 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 border border-transparent hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-violet-500" />
                    )}
                    <Icon className="w-4 h-4 shrink-0" />
                    {!isCompact && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div
        className={`border-t border-slate-200/80 dark:border-white/[0.08] space-y-2.5 ${
          isCompact ? 'p-2' : 'p-3'
        }`}
      >
        {!isCompact && profile && examDays !== null && (
          <div className="px-3 py-2.5 rounded-lg bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07]">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Target Band</span>
              <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                {profile.targetBand.toFixed(1)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
              <span>Exam Countdown</span>
              <span className="font-mono tabular-nums font-medium text-blue-600 dark:text-blue-400">
                {examDays >= 0 ? `${examDays}d left` : 'Passed'}
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          title={isCompact ? 'Settings & Backup' : undefined}
          onClick={() => {
            onSelect('settings');
            onCloseMobile();
          }}
          className={`w-full flex items-center rounded-lg transition-all whitespace-nowrap ${
            isCompact ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2 text-sm font-medium'
          } ${
            activeSection === 'settings'
              ? 'bg-gradient-to-r from-violet-600/14 to-blue-600/10 dark:from-violet-500/22 dark:to-blue-500/12 text-violet-700 dark:text-violet-200 border border-violet-500/25 dark:border-violet-400/25'
              : 'text-slate-600 dark:text-slate-400 border border-transparent hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/[0.05]'
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" />
          {!isCompact && <span>Settings &amp; Backup</span>}
        </button>

        {!isCompact ? (
          <div className="px-3 pt-2 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                {cleanName}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {userEmail ?? ''}
              </p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              aria-label="Sign out"
              className="p-1.5 text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded-md transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="pt-1 flex justify-center">
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              aria-label="Sign out"
              className="p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-full">{renderContent(collapsed)}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{renderContent(false)}</div>
        </div>
      )}
    </>
  );
}
