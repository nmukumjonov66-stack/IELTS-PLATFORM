import { useMemo, useState } from 'react';
import { Check, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import { formatMinutes, formatShortDate, getLastNDays, todayISO } from '../lib/analytics';
import { DistractionLog } from '../types/ielts';
import { CategoryShareBars, DistractionTrendChart } from './Charts';
import { ConfirmDialog } from './ConfirmDialog';

interface SelfControlViewProps {
  store: IeltsStore;
}

export function SelfControlView({ store }: SelfControlViewProps) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<'All' | DistractionLog['category']>('All');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<DistractionLog | null>(null);

  const [trigger, setTrigger] = useState('');
  const [category, setCategory] = useState<DistractionLog['category']>('Social Media');
  const [severity, setSeverity] = useState<DistractionLog['severity']>('medium');
  const [resisted, setResisted] = useState(true);
  const [minutesLost, setMinutesLost] = useState(15);
  const [date, setDate] = useState(todayISO());
  const [actionTaken, setActionTaken] = useState('');

  const [deleteTarget, setDeleteTarget] = useState<DistractionLog | null>(null);

  const stats = useMemo(() => {
    const total = store.distractions.length;
    const resistedCount = store.distractions.filter((d) => d.resisted).length;
    const lostCount = total - resistedCount;
    const totalMinsLost = store.distractions
      .filter((d) => !d.resisted)
      .reduce((acc, d) => acc + d.minutesLost, 0);
    const rate = total > 0 ? Math.round((resistedCount / total) * 100) : 100;

    const byCat = new Map<string, { count: number; resisted: number; lost: number; mins: number }>();
    for (const d of store.distractions) {
      const prev = byCat.get(d.category) ?? { count: 0, resisted: 0, lost: 0, mins: 0 };
      byCat.set(d.category, {
        count: prev.count + 1,
        resisted: prev.resisted + (d.resisted ? 1 : 0),
        lost: prev.lost + (d.resisted ? 0 : 1),
        mins: prev.mins + (d.resisted ? 0 : d.minutesLost),
      });
    }
    const topCategory = [...byCat.entries()].sort((a, b) => b[1].count - a[1].count)[0];
    const categoryBars = [...byCat.entries()]
      .sort((a, b) => b[1].mins - a[1].mins || b[1].count - a[1].count)
      .map(([cat, s]) => ({
        label: cat,
        value: Math.max(s.mins, s.count),
        detail: `${formatMinutes(s.mins)} lost · ${s.resisted} resisted / ${s.lost} lost`,
      }));

    return { total, resistedCount, lostCount, totalMinsLost, rate, topCategory, categoryBars };
  }, [store.distractions]);

  const trendData = useMemo(() => {
    const days = getLastNDays(14);
    return days.map((d) => {
      const dayItems = store.distractions.filter((item) => item.date === d);
      return {
        label: formatShortDate(d),
        resisted: dayItems.filter((item) => item.resisted).length,
        succumbed: dayItems.filter((item) => !item.resisted).length,
        minutesLost: dayItems
          .filter((item) => !item.resisted)
          .reduce((acc, item) => acc + item.minutesLost, 0),
      };
    });
  }, [store.distractions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return store.distractions
      .filter((d) => catFilter === 'All' || d.category === catFilter)
      .filter(
        (d) =>
          !q ||
          d.trigger.toLowerCase().includes(q) ||
          d.actionTaken.toLowerCase().includes(q)
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [store.distractions, catFilter, search]);

  const openNew = () => {
    setEditing(null);
    setTrigger('');
    setCategory('Social Media');
    setSeverity('medium');
    setResisted(true);
    setMinutesLost(15);
    setDate(todayISO());
    setActionTaken('');
    setFormOpen(true);
  };

  const openEdit = (d: DistractionLog) => {
    setEditing(d);
    setTrigger(d.trigger);
    setCategory(d.category);
    setSeverity(d.severity);
    setResisted(d.resisted);
    setMinutesLost(d.minutesLost || 10);
    setDate(d.date);
    setActionTaken(d.actionTaken);
    setFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await store.updateDistraction(editing.id, {
        trigger,
        category,
        severity,
        minutesLost,
        resisted,
        date,
        actionTaken,
      });
      setEditing(null);
      setTrigger('');
      setActionTaken('');
      setFormOpen(false);
    } else {
      const ok = await store.addDistraction({
        trigger,
        category,
        severity,
        minutesLost,
        resisted,
        date,
        actionTaken,
      });
      if (ok) {
        setTrigger('');
        setActionTaken('');
        setFormOpen(false);
      }
    }
  };

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Self-Control &amp; Distraction Lab
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Measure urge resistance, audit category time leaks, and reinforce deep-work discipline.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Log Self-Control Event
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Urge Resistance Rate</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {stats.total > 0 ? `${stats.rate}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {stats.resistedCount} resisted · {stats.lostCount} succumbed
          </p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Time Lost</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
            {formatMinutes(stats.totalMinsLost)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Across unresisted events</p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Logged Events</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {stats.total}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Saved self-control records</p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Primary Trigger</p>
          <p className="mt-1.5 text-lg font-display font-semibold text-slate-900 dark:text-slate-100 truncate">
            {stats.topCategory ? stats.topCategory[0] : 'None yet'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {stats.topCategory ? `${stats.topCategory[1].count} occurrences` : 'Log events to analyze'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
          <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
            14-Day Resistance vs. Distraction Trend
          </h2>
          <DistractionTrendChart data={trendData} />
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
          <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
            Category Time-Drain Breakdown
          </h2>
          <CategoryShareBars
            items={stats.categoryBars}
            tone="amber"
            emptyText="Log distractions or resisted urges to see trigger categories."
          />
        </div>
      </div>

      {formOpen && (
        <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-violet-500/40 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-semibold">
              {editing ? 'Edit Self-Control Event' : 'Record Self-Control Event'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setEditing(null);
              }}
              aria-label="Close form"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Trigger / Impulse
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  placeholder="Wanted to open YouTube during Reading review"
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as DistractionLog['category'])}
                  className={inputClass}
                >
                  <option value="Social Media">Social Media</option>
                  <option value="Notifications">Notifications</option>
                  <option value="Procrastination">Procrastination</option>
                  <option value="Environment">Environment</option>
                  <option value="Fatigue">Fatigue</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Severity
                </label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as DistractionLog['severity'])}
                  className={inputClass}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resisted}
                  onChange={(e) => setResisted(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-700 text-violet-600"
                />
                <span>Resisted urge</span>
              </label>
              {!resisted && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Minutes Lost
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={300}
                    value={minutesLost}
                    onChange={(e) => setMinutesLost(Number(e.target.value))}
                    className={`${inputClass} font-mono`}
                    required
                  />
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Corrective Action / Response
              </label>
              <input
                type="text"
                maxLength={300}
                value={actionTaken}
                onChange={(e) => setActionTaken(e.target.value)}
                placeholder="Enabled Do Not Disturb and finished paragraph"
                className={inputClass}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white"
              >
                {editing ? 'Update Log' : 'Save Log'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-[#1e2638] flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
            Self-Control Ledger
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search triggers..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value as 'All' | DistractionLog['category'])}
              className="px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
            >
              <option value="All">All Categories</option>
              <option value="Social Media">Social Media</option>
              <option value="Notifications">Notifications</option>
              <option value="Procrastination">Procrastination</option>
              <option value="Environment">Environment</option>
              <option value="Fatigue">Fatigue</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No self-control records logged yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-[#1e2638]">
            {filtered.map((d) => (
              <div key={d.id} className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {d.trigger}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {d.category} · {d.severity} severity ·{' '}
                    <span
                      className={
                        d.resisted
                          ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                          : 'text-amber-600 dark:text-amber-400 font-medium'
                      }
                    >
                      {d.resisted ? 'Resisted urge' : `${d.minutesLost}m lost`}
                    </span>
                    {d.actionTaken ? ` · ${d.actionTaken}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {formatShortDate(d.date)}
                  </span>
                  {!d.resisted && (
                    <button
                      type="button"
                      onClick={() =>
                        void store.updateDistraction(d.id, { resisted: true, minutesLost: 0 })
                      }
                      title="Mark as resisted"
                      aria-label={`Mark ${d.trigger} as resisted`}
                      className="p-1 text-slate-400 hover:text-emerald-500"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openEdit(d)}
                    aria-label={`Edit ${d.trigger}`}
                    className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(d)}
                    aria-label={`Delete ${d.trigger}`}
                    className="p-1 text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Self-Control Log"
        description={`Remove "${deleteTarget?.trigger ?? ''}"?`}
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            void store.deleteDistraction(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
