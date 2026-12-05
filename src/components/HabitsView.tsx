import { useMemo, useState } from 'react';
import { Archive, Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import {
  computeHabitRateForWindow,
  computeHabitStreak,
  computeLongestHabitStreak,
  formatShortDate,
  getLastNDays,
  todayISO,
} from '../lib/analytics';
import { Habit } from '../types/ielts';
import { ConsistencyHeatmap } from './Charts';
import { ConfirmDialog } from './ConfirmDialog';

interface HabitsViewProps {
  store: IeltsStore;
}

export function HabitsView({ store }: HabitsViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | Habit['category']>('All');
  const [showArchived, setShowArchived] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Habit | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Habit['category']>('IELTS');
  const [targetPerWeek, setTargetPerWeek] = useState(6);
  const [deleteTarget, setDeleteTarget] = useState<Habit | null>(null);

  const today = todayISO();
  const [heatmapHabitId, setHeatmapHabitId] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>(today);

  const last7 = useMemo(() => getLastNDays(7, today), [today]);
  const last30 = useMemo(() => getLastNDays(30, today), [today]);
  const heatmapDates = useMemo(() => getLastNDays(112, today), [today]); // 16 weeks

  const activeHabits = useMemo(() => store.habits.filter((h) => !h.archived), [store.habits]);

  const visibleHabits = useMemo(
    () =>
      store.habits
        .filter((h) => (showArchived ? h.archived : !h.archived))
        .filter((h) => categoryFilter === 'All' || h.category === categoryFilter),
    [store.habits, showArchived, categoryFilter]
  );

  const overallRate7d = useMemo(
    () => computeHabitRateForWindow(store.habits, last7),
    [store.habits, last7]
  );

  const overallRate30d = useMemo(
    () => computeHabitRateForWindow(store.habits, last30),
    [store.habits, last30]
  );

  const todayDoneCount = useMemo(
    () => activeHabits.filter((h) => h.completedDates.includes(today)).length,
    [activeHabits, today]
  );

  const bestStreakAll = useMemo(
    () =>
      activeHabits.reduce(
        (max, h) => Math.max(max, computeLongestHabitStreak(h.completedDates)),
        0
      ),
    [activeHabits]
  );

  const selectedHeatmapHabit = useMemo(
    () => activeHabits.find((h) => h.id === heatmapHabitId) ?? null,
    [activeHabits, heatmapHabitId]
  );

  const heatmapCountsByDate = useMemo(() => {
    const map: Record<string, number> = {};
    const targetList = selectedHeatmapHabit ? [selectedHeatmapHabit] : activeHabits;
    for (const h of targetList) {
      for (const d of h.completedDates) {
        map[d] = (map[d] ?? 0) + 1;
      }
    }
    return map;
  }, [activeHabits, selectedHeatmapHabit]);

  const completedOnSelectedDate = useMemo(
    () => activeHabits.filter((h) => h.completedDates.includes(selectedDate)),
    [activeHabits, selectedDate]
  );

  const openNewForm = () => {
    setEditing(null);
    setTitle('');
    setCategory('IELTS');
    setTargetPerWeek(6);
    setFormOpen(true);
  };

  const openEditForm = (h: Habit) => {
    setEditing(h);
    setTitle(h.title);
    setCategory(h.category);
    setTargetPerWeek(h.targetPerWeek);
    setFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await store.updateHabit(editing.id, { title, category, targetPerWeek });
      setEditing(null);
      setTitle('');
      setFormOpen(false);
    } else {
      const ok = await store.addHabit({ title, category, targetPerWeek });
      if (ok) {
        setTitle('');
        setFormOpen(false);
      }
    }
  };

  const handleHeatmapClick = (dateIso: string) => {
    setSelectedDate(dateIso);
    if (selectedHeatmapHabit) {
      void store.toggleHabitDate(selectedHeatmapHabit, dateIso);
    }
  };

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Habit Discipline Matrix
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Streaks, 7-day execution grid, and 16-week calendar heatmap backed by real check-ins.
          </p>
        </div>
        <button
          type="button"
          onClick={openNewForm}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          New Habit
        </button>
      </div>

      {/* Habit Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Today&apos;s Check-ins</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {todayDoneCount}/{activeHabits.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Active habits done today</p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">7-Day Consistency</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-400">
            {overallRate7d}%
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Weekly target fulfillment</p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">30-Day Consistency</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
            {overallRate30d}%
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Rolling monthly rate</p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">All-Time Best Streak</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {bestStreakAll}d
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Longest unbroken run</p>
        </div>
      </div>

      {formOpen && (
        <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-violet-500/40 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-semibold">
              {editing ? 'Edit Discipline Habit' : 'Add Daily Discipline Habit'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setEditing(null);
              }}
              aria-label="Close habit form"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-6">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Habit Title
              </label>
              <input
                type="text"
                maxLength={100}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Listen to 30m BBC Radio / Academic Podcast"
                className={inputClass}
                required
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Habit['category'])}
                className={inputClass}
              >
                <option value="IELTS">IELTS</option>
                <option value="Discipline">Discipline</option>
                <option value="Mindset">Mindset</option>
                <option value="Health">Health</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Days / Week
              </label>
              <input
                type="number"
                min={1}
                max={7}
                value={targetPerWeek}
                onChange={(e) => setTargetPerWeek(Number(e.target.value))}
                className={`${inputClass} font-mono`}
                required
              />
            </div>
            <div className="sm:col-span-1">
              <button
                type="submit"
                className="w-full py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white"
              >
                {editing ? 'Save' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Weekly Grid */}
      <div className="rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-[#1e2638] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['All', 'IELTS', 'Discipline', 'Mindset', 'Health'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                  categoryFilter === cat
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setShowArchived((v) => !v)}
            className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          >
            {showArchived ? 'View Active Habits' : 'View Archived'}
          </button>
        </div>

        {visibleHabits.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {showArchived
                ? 'No archived habits.'
                : 'No habits tracked yet. Build daily discipline with 1–5 core IELTS habits.'}
            </p>
            {!showArchived && (
              <button
                type="button"
                onClick={openNewForm}
                className="px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white"
              >
                Create First Habit
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1e2638] text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-4">Habit</th>
                  {last7.map((d) => (
                    <th key={d} className="py-2.5 px-2 text-center font-mono whitespace-nowrap">
                      {formatShortDate(d)}
                    </th>
                  ))}
                  <th className="py-2.5 px-3 text-right">Current</th>
                  <th className="py-2.5 px-3 text-right">Best</th>
                  <th className="py-2.5 px-3 text-right">7D Hit</th>
                  <th className="py-2.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1e2638] text-sm">
                {visibleHabits.map((h) => {
                  const streak = computeHabitStreak(h.completedDates, today);
                  const best = computeLongestHabitStreak(h.completedDates);
                  const weekHits = last7.filter((d) => h.completedDates.includes(d)).length;
                  return (
                    <tr key={h.id} className="hover:bg-slate-50 dark:hover:bg-[#131926]/60">
                      <td className="py-3 px-4">
                        <p className="font-medium text-slate-900 dark:text-slate-100">{h.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {h.category} · Target {h.targetPerWeek}/wk · {h.completedDates.length} total logs
                        </p>
                      </td>
                      {last7.map((d) => {
                        const checked = h.completedDates.includes(d);
                        return (
                          <td key={d} className="py-3 px-2 text-center">
                            <button
                              type="button"
                              onClick={() => void store.toggleHabitDate(h, d)}
                              aria-label={`Toggle ${h.title} for ${d}`}
                              className={`w-6 h-6 rounded border inline-flex items-center justify-center transition-colors ${
                                checked
                                  ? 'bg-violet-600 border-violet-600 text-white'
                                  : 'border-slate-300 dark:border-slate-700 hover:border-violet-500'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </button>
                          </td>
                        );
                      })}
                      <td className="py-3 px-3 text-right font-mono text-xs tabular-nums">
                        {streak}d
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs tabular-nums text-emerald-600 dark:text-emerald-400">
                        {best}d
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-xs tabular-nums text-violet-600 dark:text-violet-400">
                        {weekHits}/{h.targetPerWeek}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditForm(h)}
                          aria-label={`Edit ${h.title}`}
                          className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void store.updateHabit(h.id, { archived: !h.archived })}
                          title={h.archived ? 'Restore habit' : 'Archive habit'}
                          aria-label={h.archived ? `Restore ${h.title}` : `Archive ${h.title}`}
                          className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                          <Archive className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(h)}
                          aria-label={`Delete ${h.title}`}
                          className="p-1.5 text-slate-400 hover:text-red-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Interactive 16-Week Habit Calendar Heatmap */}
      {activeHabits.length > 0 && (
        <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                16-Week Habit Calendar Heatmap
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {selectedHeatmapHabit
                  ? `Click any cell to toggle "${selectedHeatmapHabit.title}" for that day.`
                  : 'Select a specific habit to toggle historical check-ins, or click any date to inspect.'}
              </p>
            </div>
            <select
              value={heatmapHabitId}
              onChange={(e) => setHeatmapHabitId(e.target.value)}
              aria-label="Filter habit calendar heatmap"
              className="px-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Active Habits ({activeHabits.length})</option>
              {activeHabits.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.title}
                </option>
              ))}
            </select>
          </div>

          <ConsistencyHeatmap
            dates={heatmapDates}
            minutesByDate={heatmapCountsByDate}
            selectedDate={selectedDate}
            onSelectDate={handleHeatmapClick}
            title={
              selectedHeatmapHabit
                ? `16-Week Log · ${selectedHeatmapHabit.title}`
                : '16-Week Combined Habit Check-ins'
            }
            mode="count"
          />

          <div className="pt-3 border-t border-slate-200 dark:border-[#1e2638] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {selectedDate === today ? `Today (${formatShortDate(selectedDate)})` : formatShortDate(selectedDate)}
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              {completedOnSelectedDate.length > 0
                ? `Completed: ${completedOnSelectedDate.map((h) => h.title).join(', ')}`
                : 'No habits completed on this date.'}
            </span>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Habit"
        description={`Delete "${deleteTarget?.title ?? ''}" and all of its completion history?`}
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            void store.deleteHabit(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
