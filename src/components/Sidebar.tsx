import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  CheckSquare,
  FileCheck2,
  Flame,
  Headphones,
  History,
  LayoutDashboard,
  Library,
  LogOut,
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
      { id: 'articles', label: 'Article Library', icon: Library },
      { id: 'reading', label: 'Reading CDI', icon: FileCheck2 },
      { id: 'listening', label: 'Listening CDI', icon: Headphones },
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
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'weekly-review', label: 'Reports', icon: CalendarCheck },
      { id: 'activity', label: 'Activity History', icon: History },
    ],
  },
];

export function Sidebar({
  activeSection,
  onSelect,
  mobileOpen,
  onCloseMobile,
  profile,
  userEmail,
  onLogout,
}: SidebarProps) {
  const examDays = profile?.examDate ? daysUntil(profile.examDate) : null;
  const cleanName = dedupeDisplayName(profile?.displayName, 'Nodirbek');

  const content = (
    <div className="flex flex-col h-full bg-white/85 dark:bg-[#0b0f1a]/88 backdrop-blur-xl border-r border-slate-200/80 dark:border-white/[0.08] w-64">
      <div className="px-5 h-16 flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08]">
        <span className="text-base font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap">
          Nodirbek&apos;s IELTS
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 rounded-md"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto" aria-label="Primary Workspace Navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1">
            <p className="px-3 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelect(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${
                      active
                        ? 'bg-gradient-to-r from-violet-600/12 to-blue-600/8 dark:from-violet-500/20 dark:to-blue-500/10 text-violet-700 dark:text-violet-200 border border-violet-500/20 dark:border-violet-400/20 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 border border-transparent hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/75 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-200/80 dark:border-white/[0.08] space-y-3">
        {profile && examDays !== null && (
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
          onClick={() => {
            onSelect('settings');
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${
            activeSection === 'settings'
              ? 'bg-gradient-to-r from-violet-600/12 to-blue-600/8 dark:from-violet-500/20 dark:to-blue-500/10 text-violet-700 dark:text-violet-200 border border-violet-500/20 dark:border-violet-400/20'
              : 'text-slate-600 dark:text-slate-400 border border-transparent hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/75 dark:hover:bg-white/[0.05]'
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span>Settings &amp; Backup</span>
        </button>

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
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
