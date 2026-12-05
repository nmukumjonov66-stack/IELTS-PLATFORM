import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, Download, Save } from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import {
  computeMonthlyAggregate,
  computeWeeklyAggregate,
  formatMinutes,
  formatShortDate,
  getWeekBounds,
  shiftDaysISO,
  shiftMonthYM,
  todayISO,
} from '../lib/analytics';
import { SkillDistributionChart } from './Charts';

interface WeeklyReviewViewProps {
  store: IeltsStore;
}

function formatDeltaMins(delta: number) {
  if (delta === 0) return '±0m vs prior';
  return `${delta > 0 ? '+' : '-'}${formatMinutes(Math.abs(delta))} vs prior`;
}

function formatDeltaNum(delta: number, suffix = '') {
  if (delta === 0) return `±0${suffix} vs prior`;
  return `${delta > 0 ? '+' : ''}${delta}${suffix} vs prior`;
}

export function WeeklyReviewView({ store }: WeeklyReviewViewProps) {
  const [reportTab, setReportTab] = useState<'weekly' | 'monthly'>('weekly');
  const today = todayISO();

  // Weekly State
  const [weekOffset, setWeekOffset] = useState(0);
  const referenceIso = useMemo(() => shiftDaysISO(today, weekOffset * 7), [today, weekOffset]);
  const prevReferenceIso = useMemo(
    () => shiftDaysISO(today, (weekOffset - 1) * 7),
    [today, weekOffset]
  );
  const bounds = useMemo(() => getWeekBounds(referenceIso), [referenceIso]);
  const prevBounds = useMemo(() => getWeekBounds(prevReferenceIso), [prevReferenceIso]);

  const agg = useMemo(
    () =>
      computeWeeklyAggregate(
        bounds.start,
        bounds.end,
        store.studySessions,
        store.focusSessions,
        store.tasks,
        store.habits,
        store.distractions,
        store.readingMockAttempts,
        store.listeningMockAttempts,
        store.readingAttempts,
        store.mockTests
      ),
    [
      bounds.start,
      bounds.end,
      store.studySessions,
      store.focusSessions,
      store.tasks,
      store.habits,
      store.distractions,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
      store.mockTests,
    ]
  );

  const prevAgg = useMemo(
    () =>
      computeWeeklyAggregate(
        prevBounds.start,
        prevBounds.end,
        store.studySessions,
        store.focusSessions,
        store.tasks,
        store.habits,
        store.distractions,
        store.readingMockAttempts,
        store.listeningMockAttempts,
        store.readingAttempts,
        store.mockTests
      ),
    [
      prevBounds.start,
      prevBounds.end,
      store.studySessions,
      store.focusSessions,
      store.tasks,
      store.habits,
      store.distractions,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
      store.mockTests,
    ]
  );

  // Monthly State
  const currentYm = today.slice(0, 7);
  const [selectedYm, setSelectedYm] = useState(currentYm);
  const prevYm = useMemo(() => shiftMonthYM(selectedYm, -1), [selectedYm]);

  const monthAgg = useMemo(
    () =>
      computeMonthlyAggregate(
        selectedYm,
        store.studySessions,
        store.focusSessions,
        store.tasks,
        store.habits,
        store.distractions,
        store.readingMockAttempts,
        store.listeningMockAttempts,
        store.readingAttempts,
        store.mockTests
      ),
    [
      selectedYm,
      store.studySessions,
      store.focusSessions,
      store.tasks,
      store.habits,
      store.distractions,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
      store.mockTests,
    ]
  );

  const prevMonthAgg = useMemo(
    () =>
      computeMonthlyAggregate(
        prevYm,
        store.studySessions,
        store.focusSessions,
        store.tasks,
        store.habits,
        store.distractions,
        store.readingMockAttempts,
        store.listeningMockAttempts,
        store.readingAttempts,
        store.mockTests
      ),
    [
      prevYm,
      store.studySessions,
      store.focusSessions,
      store.tasks,
      store.habits,
      store.distractions,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
      store.mockTests,
    ]
  );

  const savedReview = useMemo(
    () => store.weeklyReviews.find((r) => r.id === bounds.id),
    [store.weeklyReviews, bounds.id]
  );

  const [wins, setWins] = useState('');
  const [bottlenecks, setBottlenecks] = useState('');
  const [nextWeekFocus, setNextWeekFocus] = useState('');
  const [rating, setRating] = useState(4);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setWins(savedReview?.wins ?? '');
    setBottlenecks(savedReview?.bottlenecks ?? '');
    setNextWeekFocus(savedReview?.nextWeekFocus ?? '');
    setRating(savedReview?.rating ?? 4);
  }, [savedReview, bounds.id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await store.saveWeeklyReview({
      id: bounds.id,
      weekStart: bounds.start,
      weekEnd: bounds.end,
      totalStudyMins: agg.totalStudyMins,
      totalFocusMins: agg.totalFocusMins,
      tasksCompleted: agg.tasksCompleted,
      habitRate: agg.habitRate,
      distractionsCount: agg.distractionsCount,
      wins,
      bottlenecks,
      nextWeekFocus,
      rating,
    });
    setSaving(false);
  };

  const buildWeeklyMarkdown = () => {
    const skillLines = Object.entries(agg.skillDist)
      .filter(([, mins]) => mins > 0)
      .map(([k, mins]) => `- **${k}**: ${formatMinutes(mins)}`)
      .join('\n');

    return [
      `# IELTS Weekly Performance Report · ${bounds.id}`,
      `Period: ${bounds.start} to ${bounds.end}`,
      '',
      '## Key Metrics',
      `- **Study Volume**: ${formatMinutes(agg.totalStudyMins)} (${formatDeltaMins(agg.totalStudyMins - prevAgg.totalStudyMins)})`,
      `- **Deep Focus**: ${formatMinutes(agg.totalFocusMins)} (${formatDeltaMins(agg.totalFocusMins - prevAgg.totalFocusMins)})`,
      `- **Active Days**: ${agg.activeDaysCount}/7`,
      `- **Habit Consistency**: ${agg.habitRate}% (${formatDeltaNum(agg.habitRate - prevAgg.habitRate, '%')})`,
      `- **Tasks Completed**: ${agg.tasksCompleted} (${formatDeltaNum(agg.tasksCompleted - prevAgg.tasksCompleted)})`,
      `- **CDI & Mock Tests**: ${agg.readingMocksCount} Reading CDI · ${agg.listeningMocksCount} Listening CDI · ${agg.readingPassagesCount} Passages · ${agg.manualMocksCount} Manual Mocks`,
      `- **Self-Control**: ${agg.resistedCount} urges resisted · ${agg.distractionsCount} distractions (${formatMinutes(agg.minsLost)} lost)`,
      '',
      '## Skill Breakdown',
      skillLines || '- No study sessions logged this week.',
      '',
      '## Reflection',
      `- **Execution Rating**: ${rating}/5`,
      `- **Wins**: ${wins || '—'}`,
      `- **Bottlenecks**: ${bottlenecks || '—'}`,
      `- **Next Week Priorities**: ${nextWeekFocus || '—'}`,
    ].join('\n');
  };

  const buildMonthlyMarkdown = () => {
    const skillLines = Object.entries(monthAgg.skillDist)
      .filter(([, mins]) => mins > 0)
      .map(([k, mins]) => `- **${k}**: ${formatMinutes(mins)}`)
      .join('\n');

    return [
      `# IELTS Monthly Performance Report · ${monthAgg.label}`,
      `Period: ${monthAgg.start} to ${monthAgg.end}`,
      '',
      '## Executive Summary',
      `- **Study Volume**: ${formatMinutes(monthAgg.totalStudyMins)} (${formatDeltaMins(monthAgg.totalStudyMins - prevMonthAgg.totalStudyMins)})`,
      `- **Deep Focus**: ${formatMinutes(monthAgg.totalFocusMins)} (${formatDeltaMins(monthAgg.totalFocusMins - prevMonthAgg.totalFocusMins)})`,
      `- **Active Study Days**: ${monthAgg.uniqueActiveDays}/${monthAgg.daysInMonth}`,
      `- **Avg Study / Active Day**: ${formatMinutes(monthAgg.avgStudyPerActiveDay)}`,
      `- **Peak Day**: ${monthAgg.peakDay ? `${monthAgg.peakDay.date} (${formatMinutes(monthAgg.peakDay.mins)})` : '—'}`,
      `- **Habit Consistency**: ${monthAgg.habitRate}% (${formatDeltaNum(monthAgg.habitRate - prevMonthAgg.habitRate, '%')})`,
      `- **Average Mock Band**: ${monthAgg.avgBandInMonth !== null ? monthAgg.avgBandInMonth.toFixed(1) : '—'}`,
      `- **CDI & Mock Tests**: ${monthAgg.readingMocksCount} Reading CDI · ${monthAgg.listeningMocksCount} Listening CDI · ${monthAgg.readingPassagesCount} Passages · ${monthAgg.manualMocksCount} Manual Mocks`,
      `- **Self-Control**: ${monthAgg.resistedCount} urges resisted · ${monthAgg.succumbedCount} distractions (${formatMinutes(monthAgg.minsLost)} lost)`,
      '',
      '## Skill Time Allocation',
      skillLines || '- No study sessions recorded in this month.',
    ].join('\n');
  };

  const copyMarkdown = async () => {
    const md = reportTab === 'weekly' ? buildWeeklyMarkdown() : buildMonthlyMarkdown();
    try {
      await navigator.clipboard.writeText(md);
      store.pushToast('success', 'Markdown report copied');
    } catch {
      store.pushToast('error', 'Clipboard write blocked');
    }
  };

  const downloadMarkdown = () => {
    const md = reportTab === 'weekly' ? buildWeeklyMarkdown() : buildMonthlyMarkdown();
    const filename =
      reportTab === 'weekly'
        ? `ielts-weekly-report-${bounds.id}.md`
        : `ielts-monthly-report-${monthAgg.ym}.md`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    store.pushToast('success', 'Report downloaded', filename);
  };

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Performance Reports &amp; Reviews
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Automated weekly and monthly performance rollups across study, CDI mocks, habits, and focus.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-0.5 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            <button
              type="button"
              onClick={() => setReportTab('weekly')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                reportTab === 'weekly'
                  ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Weekly Report
            </button>
            <button
              type="button"
              onClick={() => setReportTab('monthly')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                reportTab === 'monthly'
                  ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Monthly Report
            </button>
          </div>

          <button
            type="button"
            onClick={() => void copyMarkdown()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] text-slate-700 dark:text-slate-300 hover:border-violet-500 whitespace-nowrap"
          >
            <Copy className="w-3.5 h-3.5" />
            Copy MD
          </button>
          <button
            type="button"
            onClick={downloadMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] text-slate-700 dark:text-slate-300 hover:border-violet-500 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export .md
          </button>
        </div>
      </div>

      {reportTab === 'weekly' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              Week ID: {bounds.id} · {agg.activeDaysCount}/7 active days ·{' '}
              {agg.readingMocksCount + agg.listeningMocksCount + agg.manualMocksCount} full mocks ·{' '}
              {agg.readingPassagesCount} passages
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setWeekOffset((o) => o - 1)}
                aria-label="Previous week"
                className="p-2 rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] hover:bg-slate-50 dark:hover:bg-[#131926]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3 py-1.5 text-xs font-mono tabular-nums rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c]">
                {formatShortDate(bounds.start)} – {formatShortDate(bounds.end)}
              </span>
              <button
                type="button"
                disabled={weekOffset >= 0}
                onClick={() => setWeekOffset((o) => Math.min(0, o + 1))}
                aria-label="Next week"
                className="p-2 rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] hover:bg-slate-50 dark:hover:bg-[#131926] disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Aggregated Weekly Metrics with Deltas */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              [
                'Study Volume',
                formatMinutes(agg.totalStudyMins),
                formatDeltaMins(agg.totalStudyMins - prevAgg.totalStudyMins),
              ],
              [
                'Deep Focus',
                formatMinutes(agg.totalFocusMins),
                formatDeltaMins(agg.totalFocusMins - prevAgg.totalFocusMins),
              ],
              [
                'Tasks Done',
                String(agg.tasksCompleted),
                formatDeltaNum(agg.tasksCompleted - prevAgg.tasksCompleted),
              ],
              [
                'Habit Rate',
                `${agg.habitRate}%`,
                formatDeltaNum(agg.habitRate - prevAgg.habitRate, '%'),
              ],
              [
                'Self-Control',
                `${agg.resistedCount} won / ${agg.distractionsCount} lost`,
                `${formatMinutes(agg.minsLost)} lost`,
              ],
            ].map(([label, val, sub]) => (
              <div
                key={label}
                className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-1.5 text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {val}
                </p>
                <p className="mt-1 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {sub}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Weekly Skill Breakdown
                </h2>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  R CDI {agg.readingMocksCount} · L CDI {agg.listeningMocksCount}
                </span>
              </div>
              <SkillDistributionChart distribution={agg.skillDist} />
            </div>

            <form
              onSubmit={handleSave}
              className="lg:col-span-7 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Weekly Reflection · {bounds.id}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Execution Rating:</span>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      className={`w-7 h-7 text-xs font-mono rounded border transition-colors ${
                        rating === n
                          ? 'bg-violet-600 border-violet-600 text-white'
                          : 'border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Key Wins &amp; Breakthroughs
                  </label>
                  <textarea
                    rows={2}
                    maxLength={1000}
                    value={wins}
                    onChange={(e) => setWins(e.target.value)}
                    placeholder="What went well in Reading, Listening, Writing, or Speaking?"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Bottlenecks &amp; Distraction Patterns
                  </label>
                  <textarea
                    rows={2}
                    maxLength={1000}
                    value={bottlenecks}
                    onChange={(e) => setBottlenecks(e.target.value)}
                    placeholder="Where did you lose focus or score lower than expected?"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Next Week Priorities
                  </label>
                  <textarea
                    rows={2}
                    maxLength={1000}
                    value={nextWeekFocus}
                    onChange={(e) => setNextWeekFocus(e.target.value)}
                    placeholder="Top 2 adjustments for the upcoming week..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#1e2638]">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {savedReview ? 'Saved snapshot exists for this week.' : 'Not saved yet for this week.'}
                </span>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white"
                >
                  <Save className="w-3.5 h-3.5" />
                  {saving ? 'Saving...' : 'Save Weekly Review'}
                </button>
              </div>
            </form>
          </div>

          {/* Past Saved Reviews */}
          {store.weeklyReviews.length > 0 && (
            <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
              <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                Saved Review Archive
              </h2>
              <div className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                {store.weeklyReviews.map((r) => (
                  <div key={r.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {r.id} · {formatShortDate(r.weekStart)} – {formatShortDate(r.weekEnd)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Study {formatMinutes(r.totalStudyMins)} · Focus {formatMinutes(r.totalFocusMins)} ·{' '}
                        Habits {r.habitRate}% · Rating {r.rating}/5
                      </p>
                    </div>
                    {r.nextWeekFocus && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md truncate">
                        Focus: {r.nextWeekFocus}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        /* Automated Monthly Performance Report */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {monthAgg.start} to {monthAgg.end} · {monthAgg.uniqueActiveDays}/{monthAgg.daysInMonth} active study days
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedYm((ym) => shiftMonthYM(ym, -1))}
                aria-label="Previous month"
                className="p-2 rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] hover:bg-slate-50 dark:hover:bg-[#131926]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3 py-1.5 text-xs font-mono tabular-nums rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c]">
                {monthAgg.label}
              </span>
              <button
                type="button"
                disabled={selectedYm >= currentYm}
                onClick={() =>
                  setSelectedYm((ym) => {
                    const next = shiftMonthYM(ym, 1);
                    return next > currentYm ? currentYm : next;
                  })
                }
                aria-label="Next month"
                className="p-2 rounded-md border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] hover:bg-slate-50 dark:hover:bg-[#131926] disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              [
                'Monthly Study',
                formatMinutes(monthAgg.totalStudyMins),
                formatDeltaMins(monthAgg.totalStudyMins - prevMonthAgg.totalStudyMins),
              ],
              [
                'Monthly Focus',
                formatMinutes(monthAgg.totalFocusMins),
                formatDeltaMins(monthAgg.totalFocusMins - prevMonthAgg.totalFocusMins),
              ],
              [
                'Active Days',
                `${monthAgg.uniqueActiveDays}/${monthAgg.daysInMonth}`,
                `Avg ${formatMinutes(monthAgg.avgStudyPerActiveDay)}/day`,
              ],
              [
                'Habit Consistency',
                `${monthAgg.habitRate}%`,
                formatDeltaNum(monthAgg.habitRate - prevMonthAgg.habitRate, '%'),
              ],
              [
                'Avg Mock Band',
                monthAgg.avgBandInMonth !== null ? monthAgg.avgBandInMonth.toFixed(1) : '—',
                `${monthAgg.readingMocksCount} R · ${monthAgg.listeningMocksCount} L · ${monthAgg.manualMocksCount} M`,
              ],
              [
                'Urge Resistance',
                monthAgg.resistanceRate !== null ? `${monthAgg.resistanceRate}%` : '—',
                `${monthAgg.resistedCount} won · ${formatMinutes(monthAgg.minsLost)} lost`,
              ],
            ].map(([label, val, sub]) => (
              <div
                key={label}
                className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-1.5 text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {val}
                </p>
                <p className="mt-1 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {sub}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
              <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                Monthly Skill Time Allocation
              </h2>
              <SkillDistributionChart distribution={monthAgg.skillDist} />
            </div>

            <div className="lg:col-span-6 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
              <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                Automated Monthly Summary ({monthAgg.label})
              </h2>
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                <div className="p-3.5 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Peak Output Day
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {monthAgg.peakDay
                      ? `${formatShortDate(monthAgg.peakDay.date)} · ${formatMinutes(monthAgg.peakDay.mins)}`
                      : 'No sessions recorded this month'}
                  </p>
                </div>
                <div className="p-3.5 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    IELTS Assessments Completed
                  </p>
                  <p className="mt-1 font-mono text-sm text-slate-900 dark:text-slate-100">
                    {monthAgg.readingMocksCount} Reading CDI Mocks · {monthAgg.listeningMocksCount}{' '}
                    Listening CDI Mocks · {monthAgg.readingPassagesCount} Passages ·{' '}
                    {monthAgg.manualMocksCount} Full Mocks
                  </p>
                </div>
                <div className="p-3.5 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Execution &amp; Quality
                  </p>
                  <p className="mt-1 font-mono text-sm text-slate-900 dark:text-slate-100">
                    {monthAgg.tasksCompleted} tasks completed · Avg study quality{' '}
                    {monthAgg.avgQuality !== null ? `${monthAgg.avgQuality.toFixed(1)}/5` : '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
