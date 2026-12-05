import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  Check,
  Eye,
  EyeOff,
  History,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import { computeAchievements } from '../lib/achievements';
import {
  buildIeltsAssessments,
  buildRecentTimeline,
  computeCurrentBandOverview,
  computeHabitRateForWindow,
  computeHabitStreak,
  computeLongestHabitStreak,
  computeSkillComparison,
  computeStudyStreak,
  daysUntil,
  formatMinutes,
  formatShortDate,
  getLastNDays,
  shiftDaysISO,
  todayISO,
} from '../lib/analytics';
import { dedupeDisplayName, DEFAULT_WIDGET_ORDER } from '../lib/validation';
import { DashboardWidgetId, NavSection } from '../types/ielts';
import {
  ActivityComparisonChart,
  BandProgressionChart,
  SkillComparisonChart,
} from './Charts';
import { QuickLogTab } from './QuickLogModal';

interface DashboardViewProps {
  store: IeltsStore;
  onNavigate: (section: NavSection) => void;
  onOpenQuickLog: (tab: QuickLogTab) => void;
}

const WIDGET_LABELS: Record<DashboardWidgetId, string> = {
  'productivity-overview': "Today's Operating KPIs",
  'ielts-performance': 'IELTS Band & Skill Comparison',
  'weekly-chart': 'Daily / 30D / Weekly Study Volume',
  'upcoming-tasks': 'Execution Queue (Tasks)',
  'habit-pulse': 'Daily Habit Matrix',
  'focus-self-control': 'Deep Focus & Self-Control',
  'goal-progression': 'Goals & Achievements',
  'activity-timeline': 'Unified Activity Timeline',
};

export function DashboardView({ store, onNavigate, onOpenQuickLog }: DashboardViewProps) {
  const [customizing, setCustomizing] = useState(false);
  const [chartWindow, setChartWindow] = useState<'7d' | '30d' | '8w'>('7d');
  const [ieltsMode, setIeltsMode] = useState<'trend' | 'skills'>('trend');

  const today = todayISO();
  const profile = store.profile;
  const cleanName = dedupeDisplayName(profile?.displayName, 'Nodirbek');
  const widgetOrder = profile?.widgetOrder ?? DEFAULT_WIDGET_ORDER;
  const hiddenSet = new Set(profile?.hiddenWidgets ?? []);

  // Real computed metrics
  const todayStudyMins = useMemo(
    () =>
      store.studySessions
        .filter((s) => s.date === today)
        .reduce((acc, s) => acc + s.durationMins, 0),
    [store.studySessions, today]
  );

  const todayFocusMins = useMemo(
    () =>
      store.focusSessions
        .filter((f) => f.completed && f.date === today)
        .reduce((acc, f) => acc + f.durationMins, 0),
    [store.focusSessions, today]
  );

  const totalFocusMins = useMemo(
    () =>
      store.focusSessions
        .filter((f) => f.completed)
        .reduce((acc, f) => acc + f.durationMins, 0),
    [store.focusSessions]
  );

  const studyStreak = useMemo(
    () => computeStudyStreak(store.studySessions, store.focusSessions, today),
    [store.studySessions, store.focusSessions, today]
  );

  const activeHabits = useMemo(
    () => store.habits.filter((h) => !h.archived),
    [store.habits]
  );

  const habitsDoneToday = useMemo(
    () => activeHabits.filter((h) => h.completedDates.includes(today)).length,
    [activeHabits, today]
  );

  const habitRate7d = useMemo(
    () => computeHabitRateForWindow(activeHabits, getLastNDays(7, today)),
    [activeHabits, today]
  );

  const bandOverview = useMemo(
    () =>
      computeCurrentBandOverview({
        mockTests: store.mockTests,
        readingMockAttempts: store.readingMockAttempts,
        listeningMockAttempts: store.listeningMockAttempts,
      }),
    [store.mockTests, store.readingMockAttempts, store.listeningMockAttempts]
  );

  const unifiedAssessments = useMemo(
    () =>
      buildIeltsAssessments({
        mockTests: store.mockTests,
        readingMockAttempts: store.readingMockAttempts,
        listeningMockAttempts: store.listeningMockAttempts,
        readingAttempts: store.readingAttempts,
      }),
    [
      store.mockTests,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
    ]
  );

  const skillComparison = useMemo(
    () =>
      computeSkillComparison({
        mockTests: store.mockTests,
        readingMockAttempts: store.readingMockAttempts,
        listeningMockAttempts: store.listeningMockAttempts,
        studySessions: store.studySessions,
      }),
    [
      store.mockTests,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.studySessions,
    ]
  );

  const upcomingTasks = useMemo(
    () =>
      store.tasks
        .filter((t) => t.status !== 'completed')
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 5),
    [store.tasks]
  );

  const completedTasksToday = useMemo(
    () => store.tasks.filter((t) => t.status === 'completed' && t.dueDate === today).length,
    [store.tasks, today]
  );

  const chartData = useMemo(() => {
    if (chartWindow === '8w') {
      const buckets: Array<{ label: string; studyMins: number; focusMins: number }> = [];
      for (let w = 7; w >= 0; w--) {
        const endIso = shiftDaysISO(today, -w * 7);
        const startIso = shiftDaysISO(endIso, -6);
        buckets.push({
          label: formatShortDate(startIso),
          studyMins: store.studySessions
            .filter((s) => s.date >= startIso && s.date <= endIso)
            .reduce((acc, s) => acc + s.durationMins, 0),
          focusMins: store.focusSessions
            .filter((f) => f.completed && f.date >= startIso && f.date <= endIso)
            .reduce((acc, f) => acc + f.durationMins, 0),
        });
      }
      return buckets;
    }
    const days = getLastNDays(chartWindow === '7d' ? 7 : 30, today);
    return days.map((d) => ({
      label: formatShortDate(d),
      studyMins: store.studySessions
        .filter((s) => s.date === d)
        .reduce((acc, s) => acc + s.durationMins, 0),
      focusMins: store.focusSessions
        .filter((f) => f.completed && f.date === d)
        .reduce((acc, f) => acc + f.durationMins, 0),
    }));
  }, [chartWindow, store.studySessions, store.focusSessions, today]);

  const resistanceStats = useMemo(() => {
    const total = store.distractions.length;
    const resisted = store.distractions.filter((d) => d.resisted).length;
    const minsLost = store.distractions
      .filter((d) => !d.resisted)
      .reduce((acc, d) => acc + d.minutesLost, 0);
    return {
      total,
      resisted,
      rate: total > 0 ? Math.round((resisted / total) * 100) : 100,
      minsLost,
    };
  }, [store.distractions]);

  const achievements = useMemo(
    () =>
      computeAchievements({
        studySessions: store.studySessions,
        focusSessions: store.focusSessions,
        habits: store.habits,
        distractions: store.distractions,
        tasks: store.tasks,
        goals: store.goals,
        mockTests: store.mockTests,
        readingAttempts: store.readingAttempts,
        readingMockAttempts: store.readingMockAttempts,
        listeningMockAttempts: store.listeningMockAttempts,
        weeklyReviews: store.weeklyReviews,
        targetBand: profile?.targetBand ?? 8.0,
      }),
    [
      store.studySessions,
      store.focusSessions,
      store.habits,
      store.distractions,
      store.tasks,
      store.goals,
      store.mockTests,
      store.readingAttempts,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.weeklyReviews,
      profile?.targetBand,
    ]
  );

  const unlockedBadgesCount = useMemo(
    () => achievements.filter((a) => a.unlocked).length,
    [achievements]
  );

  const spotlightBadges = useMemo(() => {
    const unlocked = achievements.filter((a) => a.unlocked).slice(-2);
    const nextUp = achievements
      .filter((a) => !a.unlocked)
      .sort((a, b) => b.pct - a.pct)
      .slice(0, 2 - unlocked.length);
    return [...unlocked, ...nextUp];
  }, [achievements]);

  const timeline = useMemo(
    () =>
      buildRecentTimeline(
        store.studySessions,
        store.mockTests,
        store.focusSessions,
        store.tasks,
        store.distractions,
        store.goals,
        store.readingMockAttempts,
        store.listeningMockAttempts,
        store.readingAttempts,
        store.articleLogs
      ),
    [
      store.studySessions,
      store.mockTests,
      store.focusSessions,
      store.tasks,
      store.distractions,
      store.goals,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
      store.articleLogs,
    ]
  );

  const moveWidget = async (id: DashboardWidgetId, dir: -1 | 1) => {
    const idx = widgetOrder.indexOf(id);
    if (idx < 0) return;
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= widgetOrder.length) return;
    const copy = [...widgetOrder];
    const [removed] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, removed);
    await store.updateProfile({ widgetOrder: copy });
  };

  const toggleWidgetVisibility = async (id: DashboardWidgetId) => {
    const next = hiddenSet.has(id)
      ? [...hiddenSet].filter((x) => x !== id)
      : [...hiddenSet, id];
    await store.updateProfile({ hiddenWidgets: next });
  };

  const resetLayout = async () => {
    await store.updateProfile({ widgetOrder: DEFAULT_WIDGET_ORDER, hiddenWidgets: [] });
    store.pushToast('info', 'Dashboard layout reset');
  };

  const examDays = profile?.examDate ? daysUntil(profile.examDate, today) : null;
  const studyGoal = profile?.dailyStudyGoalMins ?? 180;
  const focusGoal = profile?.dailyFocusGoalMins ?? 120;
  const studyPct = Math.min(100, Math.round((todayStudyMins / Math.max(1, studyGoal)) * 100));
  const focusPct = Math.min(100, Math.round((todayFocusMins / Math.max(1, focusGoal)) * 100));
  const habitTodayPct =
    activeHabits.length > 0 ? Math.round((habitsDoneToday / activeHabits.length) * 100) : 0;

  const renderWidget = (id: DashboardWidgetId) => {
    switch (id) {
      case 'productivity-overview':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div className="glass-card glass-card-hover rounded-xl p-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"
              />
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Today&apos;s Study</span>
                <span className="font-mono tabular-nums">{studyPct}% of goal</span>
              </div>
              <p className="mt-2 text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {formatMinutes(todayStudyMins)}
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-slate-200/70 dark:bg-white/[0.07] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 dark:from-violet-500 dark:to-blue-400 transition-all duration-300"
                  style={{ width: `${studyPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Daily target: {formatMinutes(studyGoal)} · Streak{' '}
                <span className="font-mono tabular-nums">{studyStreak}d</span>
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-xl p-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
              />
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Current IELTS Band</span>
                <span className="font-mono tabular-nums">
                  Target {(profile?.targetBand ?? 8.0).toFixed(1)}
                </span>
              </div>
              <p className="mt-2 text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {bandOverview.displayBand !== null ? bandOverview.displayBand.toFixed(1) : '—'}
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 truncate">
                {bandOverview.sourceLabel}
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-xl p-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
              />
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Habit Consistency (7D)</span>
                <span className="font-mono tabular-nums">
                  {habitsDoneToday}/{activeHabits.length} today
                </span>
              </div>
              <p className="mt-2 text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {activeHabits.length > 0 ? `${habitRate7d}%` : '—'}
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                {activeHabits.length} active discipline habits
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-xl p-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"
              />
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Deep Focus Today</span>
                <span className="font-mono tabular-nums">{completedTasksToday} tasks done</span>
              </div>
              <p className="mt-2 text-2xl font-display font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {formatMinutes(todayFocusMins)}
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 truncate">
                {focusPct}% of {formatMinutes(focusGoal)} · Resistance {resistanceStats.rate}%
              </p>
            </div>
          </section>
        );

      case 'ielts-performance':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-6 glass-card glass-card-hover rounded-xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  IELTS Band Performance
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Unified across Reading CDI, Listening CDI &amp; Mocks · Target{' '}
                  {(profile?.targetBand ?? 8.0).toFixed(1)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100/80 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08]">
                  {(
                    [
                      ['trend', 'Trend'],
                      ['skills', '4 Skills'],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setIeltsMode(mode)}
                      className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                        ieltsMode === mode
                          ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('analytics')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Analytics
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            {ieltsMode === 'trend' ? (
              <BandProgressionChart
                points={unifiedAssessments}
                targetBand={profile?.targetBand ?? 8.0}
              />
            ) : (
              <SkillComparisonChart
                skills={skillComparison}
                targetBand={profile?.targetBand ?? 8.0}
              />
            )}
          </section>
        );

      case 'weekly-chart':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-6 glass-card glass-card-hover rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Study &amp; Focus Volume
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Daily, 30-day, and weekly logged minutes
                </p>
              </div>
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100/80 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08]">
                {(
                  [
                    ['7d', '7D'],
                    ['30d', '30D'],
                    ['8w', '8W'],
                  ] as const
                ).map(([win, label]) => (
                  <button
                    key={win}
                    type="button"
                    onClick={() => setChartWindow(win)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                      chartWindow === win
                        ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <ActivityComparisonChart data={chartData} />
          </section>
        );

      case 'upcoming-tasks':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-6 glass-card glass-card-hover rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Upcoming Tasks
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Next milestones in your preparation queue
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuickLog('task')}
                className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Task
              </button>
            </div>
            {upcomingTasks.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No pending tasks in your queue.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenQuickLog('task')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] hover:bg-slate-50 dark:hover:bg-[#131926]"
                >
                  Create First Task
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="py-2.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => void store.setTaskStatus(task.id, 'completed')}
                      className="flex items-start gap-3 text-left group min-w-0"
                      title="Mark completed"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded border border-slate-300 dark:border-slate-600 group-hover:border-violet-500 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 opacity-0 group-hover:opacity-60 text-violet-500" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {task.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {task.skill} · {task.priority} priority · Due {formatShortDate(task.dueDate)}
                        </p>
                      </div>
                    </button>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {task.estimatedMins}m
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('study')}
                        title="Open Deep Focus timer"
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400"
                      >
                        <Play className="w-2.5 h-2.5" />
                        Focus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        );

      case 'habit-pulse':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-6 glass-card glass-card-hover rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Today&apos;s Discipline Habits
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Toggle today&apos;s execution · {habitsDoneToday}/{activeHabits.length} done today
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('habits')}
                className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
              >
                Full Matrix
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {activeHabits.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No daily habits configured yet.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenQuickLog('habit')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] hover:bg-slate-50 dark:hover:bg-[#131926]"
                >
                  Add First Habit
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                {activeHabits.slice(0, 5).map((habit) => {
                  const doneToday = habit.completedDates.includes(today);
                  const streak = computeHabitStreak(habit.completedDates, today);
                  const best = computeLongestHabitStreak(habit.completedDates);
                  return (
                    <div key={habit.id} className="py-2.5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => void store.toggleHabitDate(habit, today)}
                        className="flex items-center gap-3 text-left min-w-0"
                      >
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            doneToday
                              ? 'bg-violet-600 border-violet-600 text-white'
                              : 'border-slate-300 dark:border-slate-600 hover:border-violet-500'
                          }`}
                        >
                          {doneToday && <Check className="w-3 h-3" />}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-medium truncate ${
                              doneToday
                                ? 'line-through text-slate-400 dark:text-slate-500'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {habit.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {habit.category} · Target {habit.targetPerWeek}d/wk · Best {best}d
                          </p>
                        </div>
                      </button>
                      <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
                        {streak}d streak
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        );

      case 'focus-self-control':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-6 glass-card glass-card-hover rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Focus &amp; Self-Control
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {formatMinutes(totalFocusMins)} cumulative deep work · Urge resistance telemetry
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('study')}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-xs transition-all whitespace-nowrap shrink-0"
              >
                Start Focus Timer
              </button>
            </div>
            <div className="grid grid-cols-3 divide-x divide-slate-200/80 dark:divide-white/[0.08] rounded-lg bg-slate-50/75 dark:bg-white/[0.025] border border-slate-200/75 dark:border-white/[0.07]">
              <div className="p-3.5">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Focus Blocks</p>
                <p className="mt-1 text-lg font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {store.focusSessions.filter((f) => f.completed).length}
                </p>
              </div>
              <div className="p-3.5">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Resistance Rate</p>
                <p className="mt-1 text-lg font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                  {resistanceStats.total > 0 ? `${resistanceStats.rate}%` : '—'}
                </p>
              </div>
              <div className="p-3.5">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Time Lost</p>
                <p className="mt-1 text-lg font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                  {formatMinutes(resistanceStats.minsLost)}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-500 dark:text-slate-400">
                {resistanceStats.resisted} urges resisted out of {resistanceStats.total} logged
              </span>
              <button
                type="button"
                onClick={() => onNavigate('self-control')}
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Self-Control Report
              </button>
            </div>
          </section>
        );

      case 'goal-progression':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-6 glass-card glass-card-hover rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Goals &amp; Achievements
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
                  {unlockedBadgesCount}/{achievements.length} badges unlocked
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
              >
                Goals &amp; Badges
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {store.goals.length === 0 ? (
              <div className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
                No goals set yet. Create measurable milestones inside Tasks, Goals &amp; Badges.
              </div>
            ) : (
              <div className="space-y-3">
                {store.goals.slice(0, 3).map((g) => {
                  const pct = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
                  return (
                    <div key={g.id} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                          {g.title}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                            {g.currentValue}/{g.targetValue} {g.unit}
                          </span>
                          {g.status !== 'completed' && (
                            <button
                              type="button"
                              onClick={() => void store.updateGoalProgress(g, g.currentValue + 1)}
                              className="px-1.5 py-0.5 text-[11px] font-mono rounded border border-slate-200 dark:border-[#1e2638] hover:border-violet-500 text-slate-700 dark:text-slate-300"
                              title="Increment progress"
                            >
                              +1
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="h-1.5 rounded-sm bg-slate-100 dark:bg-[#131926] overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            g.status === 'completed'
                              ? 'bg-emerald-500'
                              : 'bg-gradient-to-r from-violet-600 to-blue-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Spotlight Achievements */}
            <div className="pt-3 border-t border-slate-100 dark:border-[#1e2638] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {spotlightBadges.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onNavigate('tasks')}
                  className="p-2.5 rounded-lg bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/75 dark:border-white/[0.07] text-left hover:border-violet-400/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                      <Award
                        className={`w-3.5 h-3.5 shrink-0 ${
                          b.unlocked ? 'text-emerald-500' : 'text-slate-400'
                        }`}
                      />
                      {b.title}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                      {b.unlocked ? 'Unlocked' : `${b.pct}%`}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        );

      case 'activity-timeline':
        return (
          <section
            key={id}
            className="col-span-1 lg:col-span-12 glass-card glass-card-hover rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Recent Activity Timeline
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Unified ledger across Reading CDI, Listening CDI, Study, Focus, Tasks, and Self-Control
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('activity')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
              >
                Full History
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {timeline.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                Your activity timeline will populate automatically as you complete Reading/Listening CDI mocks, study blocks, focus sessions, and habits.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                {timeline.slice(0, 7).map((item) => (
                  <div
                    key={item.id}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs tabular-nums text-violet-600 dark:text-violet-400">
                        {item.badgeText}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {formatShortDate(item.date)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
    }
  };

  return (
    <div className="relative z-10 space-y-6">
      {/* Command Header */}
      <div className="glass-card rounded-2xl p-6 relative overflow-hidden space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent"
        />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
              Nodirbek&apos;s IELTS Operating System · Dashboard
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Welcome back, {cleanName}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {examDays !== null && examDays >= 0
                ? `${examDays} days until your target Band ${(profile?.targetBand ?? 8.0).toFixed(1)} exam date (${formatShortDate(profile?.examDate ?? today)}).`
                : 'Build Discipline. Track Progress. Achieve Excellence.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('activity')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200/80 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:border-violet-400/50 transition-all whitespace-nowrap shrink-0"
            >
              <History className="w-3.5 h-3.5" />
              <span>Activity History</span>
            </button>
            <button
              type="button"
              onClick={() => setCustomizing((v) => !v)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 ${
                customizing
                  ? 'bg-violet-600/15 border-violet-500/50 text-violet-700 dark:text-violet-200'
                  : 'bg-white/70 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/[0.09] text-slate-700 dark:text-slate-300 hover:border-violet-400/50'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize Widgets</span>
            </button>
          </div>
        </div>

        {/* Today's Operating Pulse */}
        <div className="pt-3 border-t border-slate-200/70 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-slate-600 dark:text-slate-400 font-mono tabular-nums">
            <span>
              Study Pulse: <strong className="text-slate-900 dark:text-slate-100">{studyPct}%</strong>
            </span>
            <span>
              Focus Pulse: <strong className="text-slate-900 dark:text-slate-100">{focusPct}%</strong>
            </span>
            <span>
              Habits Today:{' '}
              <strong className="text-slate-900 dark:text-slate-100">
                {activeHabits.length > 0 ? `${habitTodayPct}% (${habitsDoneToday}/${activeHabits.length})` : '—'}
              </strong>
            </span>
            <span>
              Badges:{' '}
              <strong className="text-violet-600 dark:text-violet-400">
                {unlockedBadgesCount}/{achievements.length}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('reading')}
              className="font-medium text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 whitespace-nowrap"
            >
              Reading CDI ({store.readingMockAttempts.length})
            </button>
            <button
              type="button"
              onClick={() => onNavigate('listening')}
              className="font-medium text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 whitespace-nowrap"
            >
              Listening CDI ({store.listeningMockAttempts.length})
            </button>
          </div>
        </div>
      </div>

      {/* Widget Customization Panel */}
      {customizing && (
        <div className="glass-card rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                Customize Dashboard Layout
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Reorder or hide widgets. Changes save automatically to your profile.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void resetLayout()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200/80 dark:border-white/[0.09] text-slate-700 dark:text-slate-300 hover:bg-slate-50/70 dark:hover:bg-white/[0.05] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Default
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {widgetOrder.map((id, idx) => {
              const hidden = hiddenSet.has(id);
              return (
                <div
                  key={id}
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/75 dark:border-white/[0.07] flex items-center justify-between gap-2"
                >
                  <span
                    className={`text-xs font-medium truncate ${
                      hidden ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {WIDGET_LABELS[id]}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => void moveWidget(id, -1)}
                      aria-label={`Move ${WIDGET_LABELS[id]} up`}
                      className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === widgetOrder.length - 1}
                      onClick={() => void moveWidget(id, 1)}
                      aria-label={`Move ${WIDGET_LABELS[id]} down`}
                      className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleWidgetVisibility(id)}
                      aria-label={hidden ? `Show ${WIDGET_LABELS[id]}` : `Hide ${WIDGET_LABELS[id]}`}
                      className="p-1 text-slate-500 hover:text-violet-600 dark:hover:text-violet-400"
                    >
                      {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Customizable Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {widgetOrder.filter((id) => !hiddenSet.has(id)).map((id) => renderWidget(id))}
      </div>
    </div>
  );
}
