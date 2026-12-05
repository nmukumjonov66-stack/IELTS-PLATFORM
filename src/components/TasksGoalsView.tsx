import { useEffect, useMemo, useState } from 'react';
import { Award, Check, Lock, Pencil, Plus, RefreshCw, Search, Trash2, X } from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import { AchievementCategory, computeAchievements } from '../lib/achievements';
import { formatShortDate, shiftDaysISO, todayISO } from '../lib/analytics';
import { GoalItem, TaskItem, TaskSkill } from '../types/ielts';
import { ConfirmDialog } from './ConfirmDialog';

interface TasksGoalsViewProps {
  store: IeltsStore;
}

type GoalMetricBinding =
  | 'manual'
  | 'study_hours'
  | 'focus_hours'
  | 'reading_mocks'
  | 'listening_mocks'
  | 'tasks_done'
  | 'urges_resisted';

const BINDING_LABELS: Record<GoalMetricBinding, string> = {
  manual: 'Manual Updates',
  study_hours: 'Auto-Sync: Study Hours',
  focus_hours: 'Auto-Sync: Deep Focus Hours',
  reading_mocks: 'Auto-Sync: Reading CDI Mocks',
  listening_mocks: 'Auto-Sync: Listening CDI Mocks',
  tasks_done: 'Auto-Sync: Tasks Completed',
  urges_resisted: 'Auto-Sync: Urges Resisted',
};

function readGoalBindings(uid: string | undefined): Record<string, GoalMetricBinding> {
  if (!uid) return {};
  try {
    const raw = window.localStorage.getItem(`ielts_os_goal_bindings_${uid}`);
    return raw ? (JSON.parse(raw) as Record<string, GoalMetricBinding>) : {};
  } catch {
    return {};
  }
}

function saveGoalBindings(uid: string | undefined, map: Record<string, GoalMetricBinding>) {
  if (!uid) return;
  try {
    window.localStorage.setItem(`ielts_os_goal_bindings_${uid}`, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function TasksGoalsView({ store }: TasksGoalsViewProps) {
  const [activeTab, setActiveTab] = useState<'workspace' | 'achievements'>('workspace');
  const [badgeCategory, setBadgeCategory] = useState<'All' | AchievementCategory>('All');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('active');
  const [skillFilter, setSkillFilter] = useState<'All' | TaskSkill>('All');

  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [tTitle, setTTitle] = useState('');
  const [tSkill, setTSkill] = useState<TaskSkill>('Writing');
  const [tPriority, setTPriority] = useState<TaskItem['priority']>('medium');
  const [tDue, setTDue] = useState(todayISO());
  const [tMins, setTMins] = useState(40);

  const [goalFormOpen, setGoalFormOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<GoalItem | null>(null);
  const [gTitle, setGTitle] = useState('');
  const [gCat, setGCat] = useState<GoalItem['category']>('Band Target');
  const [gCurr, setGCurr] = useState(0);
  const [gTarget, setGTarget] = useState(10);
  const [gUnit, setGUnit] = useState('essays');
  const [gDeadline, setGDeadline] = useState(shiftDaysISO(todayISO(), 30));

  const [goalBindings, setGoalBindings] = useState<Record<string, GoalMetricBinding>>(() =>
    readGoalBindings(store.user?.uid)
  );

  useEffect(() => {
    setGoalBindings(readGoalBindings(store.user?.uid));
  }, [store.user?.uid]);

  const [deleteTask, setDeleteTask] = useState<TaskItem | null>(null);
  const [deleteGoal, setDeleteGoal] = useState<GoalItem | null>(null);

  const liveOsMetrics = useMemo<Record<Exclude<GoalMetricBinding, 'manual'>, number>>(() => {
    const studyHours = Math.round(
      (store.studySessions.reduce((a, b) => a + b.durationMins, 0) / 60) * 10
    ) / 10;
    const focusHours = Math.round(
      (store.focusSessions.filter((f) => f.completed).reduce((a, b) => a + b.durationMins, 0) /
        60) *
        10
    ) / 10;
    return {
      study_hours: studyHours,
      focus_hours: focusHours,
      reading_mocks: store.readingMockAttempts.length,
      listening_mocks: store.listeningMockAttempts.length,
      tasks_done: store.tasks.filter((t) => t.status === 'completed').length,
      urges_resisted: store.distractions.filter((d) => d.resisted).length,
    };
  }, [
    store.studySessions,
    store.focusSessions,
    store.readingMockAttempts.length,
    store.listeningMockAttempts.length,
    store.tasks,
    store.distractions,
  ]);

  // Automatic Smart OS Goal Sync whenever bound metric changes
  useEffect(() => {
    for (const g of store.goals) {
      const binding = goalBindings[g.id];
      if (!binding || binding === 'manual') continue;
      const liveVal = liveOsMetrics[binding];
      if (Math.abs(g.currentValue - liveVal) > 0.05) {
        void store.updateGoalProgress(g, liveVal);
      }
    }
  }, [store.goals, goalBindings, liveOsMetrics]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSetBinding = (goal: GoalItem, binding: GoalMetricBinding) => {
    const next = { ...goalBindings, [goal.id]: binding };
    setGoalBindings(next);
    saveGoalBindings(store.user?.uid, next);
    if (binding !== 'manual') {
      const liveVal = liveOsMetrics[binding];
      void store.updateGoalProgress(goal, liveVal);
    }
  };

  const syncAllBoundGoals = async () => {
    let updated = 0;
    for (const g of store.goals) {
      const binding = goalBindings[g.id];
      if (!binding || binding === 'manual') continue;
      const liveVal = liveOsMetrics[binding];
      if (Math.abs(g.currentValue - liveVal) > 0.05) {
        await store.updateGoalProgress(g, liveVal);
        updated++;
      }
    }
    store.pushToast(
      'info',
      updated > 0 ? `Synced ${updated} live OS goals` : 'All bound goals are up to date'
    );
  };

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
        targetBand: store.profile?.targetBand ?? 8.0,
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
      store.profile?.targetBand,
    ]
  );

  const unlockedCount = useMemo(
    () => achievements.filter((a) => a.unlocked).length,
    [achievements]
  );

  const filteredBadges = useMemo(
    () =>
      achievements.filter(
        (b) => badgeCategory === 'All' || b.category === badgeCategory
      ),
    [achievements, badgeCategory]
  );

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return store.tasks
      .filter((t) => {
        if (statusFilter === 'active') return t.status !== 'completed';
        if (statusFilter === 'completed') return t.status === 'completed';
        return true;
      })
      .filter((t) => skillFilter === 'All' || t.skill === skillFilter)
      .filter((t) => !q || t.title.toLowerCase().includes(q))
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [store.tasks, statusFilter, skillFilter, search]);

  const openNewTask = () => {
    setEditingTask(null);
    setTTitle('');
    setTSkill('Writing');
    setTPriority('medium');
    setTDue(todayISO());
    setTMins(40);
    setTaskFormOpen(true);
  };

  const openEditTask = (t: TaskItem) => {
    setEditingTask(t);
    setTTitle(t.title);
    setTSkill(t.skill);
    setTPriority(t.priority);
    setTDue(t.dueDate);
    setTMins(t.estimatedMins);
    setTaskFormOpen(true);
  };

  const handleSaveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      await store.updateTask(editingTask.id, {
        title: tTitle,
        skill: tSkill,
        priority: tPriority,
        dueDate: tDue,
        estimatedMins: tMins,
      });
      setEditingTask(null);
      setTTitle('');
      setTaskFormOpen(false);
    } else {
      const ok = await store.addTask({
        title: tTitle,
        skill: tSkill,
        priority: tPriority,
        dueDate: tDue,
        estimatedMins: tMins,
      });
      if (ok) {
        setTTitle('');
        setTaskFormOpen(false);
      }
    }
  };

  const openNewGoal = () => {
    setEditingGoal(null);
    setGTitle('');
    setGCat('Band Target');
    setGCurr(0);
    setGTarget(10);
    setGUnit('mocks');
    setGDeadline(shiftDaysISO(todayISO(), 30));
    setGoalFormOpen(true);
  };

  const openEditGoal = (g: GoalItem) => {
    setEditingGoal(g);
    setGTitle(g.title);
    setGCat(g.category);
    setGCurr(g.currentValue);
    setGTarget(g.targetValue);
    setGUnit(g.unit);
    setGDeadline(g.deadline);
    setGoalFormOpen(true);
  };

  const handleSaveGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingGoal) {
      await store.updateGoal(editingGoal.id, {
        title: gTitle,
        category: gCat,
        currentValue: gCurr,
        targetValue: gTarget,
        unit: gUnit,
        deadline: gDeadline,
      });
      setEditingGoal(null);
      setGTitle('');
      setGoalFormOpen(false);
    } else {
      const ok = await store.addGoal({
        title: gTitle,
        category: gCat,
        currentValue: gCurr,
        targetValue: gTarget,
        unit: gUnit,
        deadline: gDeadline,
      });
      if (ok) {
        setGTitle('');
        setGoalFormOpen(false);
      }
    }
  };

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';

  const boundCount = Object.values(goalBindings).filter((b) => b && b !== 'manual').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Tasks, Goals &amp; Achievements
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Manage preparation assignments, smart OS-synced goals, and real-data mastery badges.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-0.5 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            <button
              type="button"
              onClick={() => setActiveTab('workspace')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeTab === 'workspace'
                  ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Tasks &amp; Goals
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('achievements')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                activeTab === 'achievements'
                  ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Achievements ({unlockedCount}/{achievements.length})
            </button>
          </div>

          {activeTab === 'workspace' && (
            <>
              <button
                type="button"
                onClick={openNewGoal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#131926] whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                New Goal
              </button>
              <button
                type="button"
                onClick={openNewTask}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                New Task
              </button>
            </>
          )}
        </div>
      </div>

      {activeTab === 'achievements' ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Unlocked Badges</p>
              <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                {unlockedCount} / {achievements.length}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {Math.round((unlockedCount / Math.max(1, achievements.length)) * 100)}% mastery
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Study Hours</p>
              <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {liveOsMetrics.study_hours}h
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Live study total</p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">CDI Full Mocks</p>
              <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-400">
                {liveOsMetrics.reading_mocks + liveOsMetrics.listening_mocks}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {liveOsMetrics.reading_mocks} Reading · {liveOsMetrics.listening_mocks} Listening
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Urges Resisted</p>
              <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
                {liveOsMetrics.urges_resisted}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Self-control wins</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] w-fit">
            {(['All', 'Study', 'Focus & Discipline', 'IELTS Mastery', 'Execution'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBadgeCategory(cat)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    badgeCategory === cat
                      ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredBadges.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-lg border space-y-3 ${
                  b.unlocked
                    ? 'bg-white dark:bg-[#0d111c] border-emerald-500/40'
                    : 'bg-slate-50/70 dark:bg-[#0d111c]/60 border-slate-200 dark:border-[#1e2638]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {b.category}
                    </p>
                    <h3 className="mt-0.5 text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                      {b.title}
                    </h3>
                  </div>
                  {b.unlocked ? (
                    <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {b.description}
                </p>

                <div className="space-y-1.5">
                  <div className="h-1.5 rounded-sm bg-slate-200 dark:bg-[#1e2638] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        b.unlocked
                          ? 'bg-emerald-500'
                          : 'bg-gradient-to-r from-violet-600 to-blue-500'
                      }`}
                      style={{ width: `${b.pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    <span>
                      {b.unit === 'band x10'
                        ? `${(b.current / 10).toFixed(1)} / ${(b.target / 10).toFixed(1)} band`
                        : `${b.current} / ${b.target} ${b.unit}`}
                    </span>
                    <span className={b.unlocked ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : ''}>
                      {b.unlocked ? 'Unlocked' : `${b.pct}%`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {taskFormOpen && (
            <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-violet-500/40 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-display font-semibold">
                  {editingTask ? 'Edit Task' : 'Create Task'}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setTaskFormOpen(false);
                    setEditingTask(null);
                  }}
                  aria-label="Close task form"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <form onSubmit={handleSaveTask} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-5">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Task Title
                  </label>
                  <input
                    type="text"
                    maxLength={140}
                    value={tTitle}
                    onChange={(e) => setTTitle(e.target.value)}
                    placeholder="Complete Speaking Part 2 Cue Cards 1–5"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Skill
                  </label>
                  <select
                    value={tSkill}
                    onChange={(e) => setTSkill(e.target.value as TaskSkill)}
                    className={inputClass}
                  >
                    <option value="Listening">Listening</option>
                    <option value="Reading">Reading</option>
                    <option value="Writing">Writing</option>
                    <option value="Speaking">Speaking</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Priority
                  </label>
                  <select
                    value={tPriority}
                    onChange={(e) => setTPriority(e.target.value as TaskItem['priority'])}
                    className={inputClass}
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={tDue}
                    onChange={(e) => setTDue(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Mins
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={480}
                    value={tMins}
                    onChange={(e) => setTMins(Number(e.target.value))}
                    className={`${inputClass} font-mono`}
                    required
                  />
                </div>
                <div className="sm:col-span-12 flex justify-end gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white"
                  >
                    {editingTask ? 'Update Task' : 'Save Task'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {goalFormOpen && (
            <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-blue-500/40 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-display font-semibold">
                  {editingGoal ? 'Edit Measurable Goal' : 'Create Measurable Goal'}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setGoalFormOpen(false);
                    setEditingGoal(null);
                  }}
                  aria-label="Close goal form"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <form onSubmit={handleSaveGoal} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-4">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Goal Title
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={gTitle}
                    onChange={(e) => setGTitle(e.target.value)}
                    placeholder="Complete 10 Full Reading CDI Mocks"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Category
                  </label>
                  <select
                    value={gCat}
                    onChange={(e) => setGCat(e.target.value as GoalItem['category'])}
                    className={inputClass}
                  >
                    <option value="Band Target">Band Target</option>
                    <option value="Vocabulary">Vocabulary</option>
                    <option value="Practice Volume">Practice Volume</option>
                    <option value="Discipline">Discipline</option>
                  </select>
                </div>
                <div className="sm:col-span-1">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Start
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={gCurr}
                    onChange={(e) => setGCurr(Number(e.target.value))}
                    className={`${inputClass} font-mono`}
                    required
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Target
                  </label>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    value={gTarget}
                    onChange={(e) => setGTarget(Number(e.target.value))}
                    className={`${inputClass} font-mono`}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Unit
                  </label>
                  <input
                    type="text"
                    maxLength={30}
                    value={gUnit}
                    onChange={(e) => setGUnit(e.target.value)}
                    placeholder="mocks"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={gDeadline}
                    onChange={(e) => setGDeadline(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
                <div className="sm:col-span-12 flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium rounded-md bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    {editingGoal ? 'Update Goal' : 'Save Goal'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Task Queue */}
            <div className="lg:col-span-7 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
              <div className="p-4 border-b border-slate-200 dark:border-[#1e2638] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                  {(['active', 'completed', 'all'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatusFilter(s)}
                      className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors ${
                        statusFilter === s
                          ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search tasks..."
                      className="pl-8 pr-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
                    />
                  </div>
                  <select
                    value={skillFilter}
                    onChange={(e) => setSkillFilter(e.target.value as 'All' | TaskSkill)}
                    className="px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
                  >
                    <option value="All">All Skills</option>
                    <option value="Listening">Listening</option>
                    <option value="Reading">Reading</option>
                    <option value="Writing">Writing</option>
                    <option value="Speaking">Speaking</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              {filteredTasks.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No tasks in this view.
                  </p>
                  <button
                    type="button"
                    onClick={openNewTask}
                    className="px-3.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] hover:bg-slate-50 dark:hover:bg-[#131926]"
                  >
                    Create Task
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                  {filteredTasks.map((t) => {
                    const done = t.status === 'completed';
                    return (
                      <div key={t.id} className="px-4 py-3 flex items-center justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              void store.setTaskStatus(t.id, done ? 'todo' : 'completed')
                            }
                            aria-label={done ? `Mark ${t.title} incomplete` : `Complete ${t.title}`}
                            className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              done
                                ? 'bg-violet-600 border-violet-600 text-white'
                                : 'border-slate-300 dark:border-slate-600 hover:border-violet-500'
                            }`}
                          >
                            {done && <Check className="w-3 h-3" />}
                          </button>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-medium truncate ${
                                done
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {t.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {t.skill} ·{' '}
                              <span
                                className={
                                  t.priority === 'high'
                                    ? 'text-red-600 dark:text-red-400 font-medium'
                                    : t.priority === 'medium'
                                      ? 'text-amber-600 dark:text-amber-400'
                                      : ''
                                }
                              >
                                {t.priority}
                              </span>{' '}
                              · Due {formatShortDate(t.dueDate)} · {t.estimatedMins}m
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {!done && (
                            <select
                              value={t.status}
                              onChange={(e) =>
                                void store.setTaskStatus(
                                  t.id,
                                  e.target.value as TaskItem['status']
                                )
                              }
                              aria-label={`Status for ${t.title}`}
                              className="px-2 py-1 text-[11px] rounded bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
                            >
                              <option value="todo">To Do</option>
                              <option value="in_progress">In Progress</option>
                              <option value="completed">Completed</option>
                            </select>
                          )}
                          <button
                            type="button"
                            onClick={() => openEditTask(t)}
                            aria-label={`Edit ${t.title}`}
                            className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTask(t)}
                            aria-label={`Delete ${t.title}`}
                            className="p-1 text-slate-400 hover:text-red-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Goals Column with Smart OS Sync */}
            <div className="lg:col-span-5 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                    Active Milestones
                  </h2>
                  <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {store.goals.filter((g) => g.status === 'completed').length}/
                    {store.goals.length} completed
                  </p>
                </div>
                {boundCount > 0 && (
                  <button
                    type="button"
                    onClick={() => void syncAllBoundGoals()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:border-violet-500 whitespace-nowrap"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Sync OS ({boundCount})
                  </button>
                )}
              </div>

              {store.goals.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No goals defined yet.
                  </p>
                  <button
                    type="button"
                    onClick={openNewGoal}
                    className="px-3.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638]"
                  >
                    Add First Goal
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {store.goals.map((g) => {
                    const pct = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
                    const binding = goalBindings[g.id] ?? 'manual';
                    return (
                      <div
                        key={g.id}
                        className="p-3.5 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                              {g.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {g.category} · Deadline {formatShortDate(g.deadline)}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => openEditGoal(g)}
                              aria-label={`Edit goal ${g.title}`}
                              className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteGoal(g)}
                              aria-label={`Delete goal ${g.title}`}
                              className="p-1 text-slate-400 hover:text-red-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="h-1.5 rounded-sm bg-slate-200 dark:bg-[#1e2638] overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              g.status === 'completed'
                                ? 'bg-emerald-500'
                                : 'bg-gradient-to-r from-violet-600 to-blue-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                            {g.currentValue} / {g.targetValue} {g.unit} ({pct}%)
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                void store.updateGoalProgress(g, Math.max(0, g.currentValue - 1))
                              }
                              className="px-2 py-0.5 font-mono rounded border border-slate-200 dark:border-[#1e2638] hover:bg-white dark:hover:bg-[#0d111c]"
                            >
                              -1
                            </button>
                            <button
                              type="button"
                              onClick={() => void store.updateGoalProgress(g, g.currentValue + 1)}
                              className="px-2 py-0.5 font-mono rounded border border-slate-200 dark:border-[#1e2638] hover:bg-white dark:hover:bg-[#0d111c]"
                            >
                              +1
                            </button>
                          </div>
                        </div>

                        <div className="pt-1 border-t border-slate-200/70 dark:border-[#1e2638]">
                          <select
                            value={binding}
                            onChange={(e) =>
                              handleSetBinding(g, e.target.value as GoalMetricBinding)
                            }
                            aria-label={`Live OS binding for ${g.title}`}
                            className="w-full px-2 py-1 text-[11px] rounded bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300"
                          >
                            {(Object.entries(BINDING_LABELS) as Array<[GoalMetricBinding, string]>).map(
                              ([key, lbl]) => (
                                <option key={key} value={key}>
                                  {lbl}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <ConfirmDialog
        open={deleteTask !== null}
        title="Delete Task"
        description={`Delete task "${deleteTask?.title ?? ''}"?`}
        confirmLabel="Delete"
        onCancel={() => setDeleteTask(null)}
        onConfirm={() => {
          if (deleteTask) {
            void store.deleteTask(deleteTask.id);
            setDeleteTask(null);
          }
        }}
      />

      <ConfirmDialog
        open={deleteGoal !== null}
        title="Delete Goal"
        description={`Delete goal "${deleteGoal?.title ?? ''}"?`}
        confirmLabel="Delete"
        onCancel={() => setDeleteGoal(null)}
        onConfirm={() => {
          if (deleteGoal) {
            void store.deleteGoal(deleteGoal.id);
            setDeleteGoal(null);
          }
        }}
      />
    </div>
  );
}
