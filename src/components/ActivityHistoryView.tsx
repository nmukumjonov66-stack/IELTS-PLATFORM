import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Bookmark,
  BookOpen,
  CalendarCheck,
  CheckSquare,
  Clock,
  FileCheck2,
  Flame,
  Headphones,
  Library,
  Search,
  ShieldAlert,
  Target,
} from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import {
  ActivityFeedItem,
  buildUnifiedActivityFeed,
  formatShortDate,
  isDateInRange,
  todayISO,
} from '../lib/analytics';
import { DateRangeKey, NavSection } from '../types/ielts';

interface ActivityHistoryViewProps {
  store: IeltsStore;
  onNavigate: (section: NavSection) => void;
}

type CategoryFilter =
  | 'all'
  | 'ielts'
  | 'articles'
  | 'study'
  | 'focus'
  | 'habits'
  | 'tasks'
  | 'self-control'
  | 'goals';

function matchesCategory(item: ActivityFeedItem, cat: CategoryFilter): boolean {
  if (cat === 'all') return true;
  if (cat === 'ielts') {
    return (
      item.type === 'reading-mock' ||
      item.type === 'reading-passage' ||
      item.type === 'listening-mock' ||
      item.type === 'mock'
    );
  }
  if (cat === 'articles') return item.type === 'article-read' || item.type === 'vocab';
  if (cat === 'study') return item.type === 'study';
  if (cat === 'focus') return item.type === 'focus';
  if (cat === 'habits') return item.type === 'habit';
  if (cat === 'tasks') return item.type === 'task';
  if (cat === 'self-control') return item.type === 'distraction';
  if (cat === 'goals') return item.type === 'goal' || item.type === 'review';
  return true;
}

function getIcon(type: ActivityFeedItem['type']) {
  switch (type) {
    case 'reading-mock':
    case 'reading-passage':
      return FileCheck2;
    case 'listening-mock':
      return Headphones;
    case 'article-read':
      return Library;
    case 'vocab':
      return Bookmark;
    case 'mock':
      return Award;
    case 'study':
      return BookOpen;
    case 'focus':
      return Clock;
    case 'task':
      return CheckSquare;
    case 'habit':
      return Flame;
    case 'distraction':
      return ShieldAlert;
    case 'goal':
      return Target;
    case 'review':
      return CalendarCheck;
  }
}

export function ActivityHistoryView({ store, onNavigate }: ActivityHistoryViewProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [range, setRange] = useState<'today' | DateRangeKey>('30d');
  const [search, setSearch] = useState('');
  const today = todayISO();

  const fullFeed = useMemo(
    () =>
      buildUnifiedActivityFeed({
        studySessions: store.studySessions,
        mockTests: store.mockTests,
        readingMockAttempts: store.readingMockAttempts,
        readingAttempts: store.readingAttempts,
        listeningMockAttempts: store.listeningMockAttempts,
        focusSessions: store.focusSessions,
        tasks: store.tasks,
        habits: store.habits,
        distractions: store.distractions,
        goals: store.goals,
        weeklyReviews: store.weeklyReviews,
        articleLogs: store.articleLogs,
        vocabCards: store.vocabCards,
      }),
    [
      store.studySessions,
      store.mockTests,
      store.readingMockAttempts,
      store.readingAttempts,
      store.listeningMockAttempts,
      store.focusSessions,
      store.tasks,
      store.habits,
      store.distractions,
      store.goals,
      store.weeklyReviews,
      store.articleLogs,
      store.vocabCards,
    ]
  );

  const rangeFiltered = useMemo(
    () =>
      fullFeed.filter((item) => {
        if (range === 'today') return item.date === today;
        return isDateInRange(item.date, range, today);
      }),
    [fullFeed, range, today]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rangeFiltered
      .filter((item) => matchesCategory(item, category))
      .filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.date.includes(q)
      );
  }, [rangeFiltered, category, search]);

  const counts = useMemo(() => {
    return {
      all: rangeFiltered.length,
      ielts: rangeFiltered.filter((x) => matchesCategory(x, 'ielts')).length,
      articles: rangeFiltered.filter((x) => matchesCategory(x, 'articles')).length,
      study: rangeFiltered.filter((x) => matchesCategory(x, 'study')).length,
      focus: rangeFiltered.filter((x) => matchesCategory(x, 'focus')).length,
      habits: rangeFiltered.filter((x) => matchesCategory(x, 'habits')).length,
      tasks: rangeFiltered.filter((x) => matchesCategory(x, 'tasks')).length,
      selfControl: rangeFiltered.filter((x) => matchesCategory(x, 'self-control')).length,
    };
  }, [rangeFiltered]);

  const groupedByDate = useMemo(() => {
    const map = new Map<string, ActivityFeedItem[]>();
    for (const item of filtered) {
      const arr = map.get(item.date) ?? [];
      arr.push(item);
      map.set(item.date, arr);
    }
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  const categories: Array<{ id: CategoryFilter; label: string; count?: number }> = [
    { id: 'all', label: 'All Events', count: counts.all },
    { id: 'ielts', label: 'IELTS Tests', count: counts.ielts },
    { id: 'articles', label: 'Articles & Vocab', count: counts.articles },
    { id: 'study', label: 'Study', count: counts.study },
    { id: 'focus', label: 'Deep Focus', count: counts.focus },
    { id: 'habits', label: 'Habits', count: counts.habits },
    { id: 'tasks', label: 'Tasks', count: counts.tasks },
    { id: 'self-control', label: 'Self-Control', count: counts.selfControl },
    { id: 'goals', label: 'Goals & Reports' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Centralized Activity History
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Unified chronological ledger across Reading CDI, Listening CDI, Study, Focus, Habits, Tasks, Goals, and Self-Control.
          </p>
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] shrink-0">
          {(['today', '7d', '30d', '90d', 'all'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                range === r
                  ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {r === 'today' ? 'Today' : r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Events in Range</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {rangeFiltered.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Across {groupedByDate.length} active days
          </p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">IELTS Mocks &amp; Passages</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-400">
            {counts.ielts}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Reading CDI, Listening CDI &amp; Mocks</p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Study &amp; Focus Blocks</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
            {counts.study + counts.focus}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {counts.study} study · {counts.focus} focus
          </p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Discipline Actions</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {counts.habits + counts.tasks + counts.selfControl}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Habits, Tasks &amp; Self-Control
          </p>
        </div>
      </div>

      {/* Filters & Ledger */}
      <div className="rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-[#1e2638] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  category === cat.id
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {cat.label}
                {cat.count !== undefined ? ` (${cat.count})` : ''}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activity history..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        {groupedByDate.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No recorded events match this filter and time window.
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Complete a Reading CDI mock, Listening CDI mock, study block, habit check-in, or focus timer to see entries here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-[#1e2638]">
            {groupedByDate.map(([dateStr, dayItems]) => (
              <div key={dateStr} className="p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pb-1">
                  <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                    {dateStr === today ? `Today · ${formatShortDate(dateStr)}` : formatShortDate(dateStr)}
                  </span>
                  <span className="font-mono tabular-nums">
                    {dayItems.length} {dayItems.length === 1 ? 'event' : 'events'}
                  </span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-[#1e2638]/70">
                  {dayItems.map((item) => {
                    const Icon = getIcon(item.type);
                    return (
                      <div
                        key={item.id}
                        className="py-2.5 flex items-center justify-between gap-3 group"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="p-1.5 rounded-md bg-slate-100 dark:bg-[#131926] text-slate-600 dark:text-slate-300 shrink-0 mt-0.5">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                            {item.badgeText}
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate(item.section)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
                          >
                            Open
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
