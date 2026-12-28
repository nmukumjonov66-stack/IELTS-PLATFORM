import { useMemo, useState } from 'react';
import { IeltsStore } from '../hooks/useIeltsStore';
import {
  buildIeltsAssessments,
  computeHabitRateForWindow,
  computeMonthlyAggregate,
  computeSkillComparison,
  computeSkillDistribution,
  deriveGroundedInsights,
  formatMinutes,
  formatShortDate,
  getLastNDays,
  getMonthBounds,
  isDateInRange,
  shiftDaysISO,
  shiftMonthYM,
  todayISO,
  UnifiedAssessmentPoint,
} from '../lib/analytics';
import { DateRangeKey } from '../types/ielts';
import {
  ActivityComparisonChart,
  BandProgressionChart,
  CategoryShareBars,
  ConsistencyHeatmap,
  DistractionTrendChart,
  SkillComparisonChart,
  SkillDistributionChart,
} from './Charts';

interface AnalyticsViewProps {
  store: IeltsStore;
}

type BandSourceFilter = 'all' | UnifiedAssessmentPoint['source'];
type StudyCadence = 'daily' | 'weekly' | 'monthly';

export function AnalyticsView({ store }: AnalyticsViewProps) {
  const [range, setRange] = useState<DateRangeKey>('30d');
  const [comparisonMode, setComparisonMode] = useState<'weekly' | 'monthly'>('weekly');
  const [studyCadence, setStudyCadence] = useState<StudyCadence>('daily');
  const [bandSource, setBandSource] = useState<BandSourceFilter>('all');
  const [showDistractionSeries, setShowDistractionSeries] = useState(false);
  const today = todayISO();
  const [inspectedDate, setInspectedDate] = useState<string>(today);

  const filteredStudy = useMemo(
    () => store.studySessions.filter((s) => isDateInRange(s.date, range, today)),
    [store.studySessions, range, today]
  );

  const filteredFocus = useMemo(
    () => store.focusSessions.filter((f) => f.completed && isDateInRange(f.date, range, today)),
    [store.focusSessions, range, today]
  );

  const filteredDistractions = useMemo(
    () => store.distractions.filter((d) => isDateInRange(d.date, range, today)),
    [store.distractions, range, today]
  );

  const filteredMocks = useMemo(
    () => store.mockTests.filter((m) => isDateInRange(m.date, range, today)),
    [store.mockTests, range, today]
  );

  const filteredReadingCdi = useMemo(
    () => store.readingMockAttempts.filter((a) => isDateInRange(a.date, range, today)),
    [store.readingMockAttempts, range, today]
  );

  const filteredListeningCdi = useMemo(
    () => store.listeningMockAttempts.filter((a) => isDateInRange(a.date, range, today)),
    [store.listeningMockAttempts, range, today]
  );

  const filteredPassages = useMemo(
    () => store.readingAttempts.filter((a) => isDateInRange(a.date, range, today)),
    [store.readingAttempts, range, today]
  );

  // Daily / Weekly / Monthly summary KPIs
  const cadenceSummary = useMemo(() => {
    const todayStudy = store.studySessions
      .filter((s) => s.date === today)
      .reduce((a, b) => a + b.durationMins, 0);
    const todayFocus = store.focusSessions
      .filter((f) => f.completed && f.date === today)
      .reduce((a, b) => a + b.durationMins, 0);

    const last7 = getLastNDays(7, today);
    const weekStart = last7[0];
    const weekStudy = store.studySessions
      .filter((s) => s.date >= weekStart && s.date <= today)
      .reduce((a, b) => a + b.durationMins, 0);
    const weekFocus = store.focusSessions
      .filter((f) => f.completed && f.date >= weekStart && f.date <= today)
      .reduce((a, b) => a + b.durationMins, 0);

    const curMonth = today.slice(0, 7);
    const monthAgg = computeMonthlyAggregate(
      curMonth,
      store.studySessions,
      store.focusSessions,
      store.tasks,
      store.habits,
      store.distractions,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
      store.mockTests
    );

    return { todayStudy, todayFocus, weekStudy, weekFocus, monthAgg };
  }, [
    today,
    store.studySessions,
    store.focusSessions,
    store.tasks,
    store.habits,
    store.distractions,
    store.readingMockAttempts,
    store.listeningMockAttempts,
    store.readingAttempts,
    store.mockTests,
  ]);

  // Period-over-Period Comparison (Current 7d vs Previous 7d OR Current 30d vs Previous 30d)
  const periodComparison = useMemo(() => {
    const windowDays = comparisonMode === 'weekly' ? 7 : 30;
    const curStart = shiftDaysISO(today, -(windowDays - 1));
    const prevEnd = shiftDaysISO(curStart, -1);
    const prevStart = shiftDaysISO(prevEnd, -(windowDays - 1));

    const sumRange = (start: string, end: string) => {
      const study = store.studySessions
        .filter((s) => s.date >= start && s.date <= end)
        .reduce((acc, s) => acc + s.durationMins, 0);
      const focus = store.focusSessions
        .filter((f) => f.completed && f.date >= start && f.date <= end)
        .reduce((acc, f) => acc + f.durationMins, 0);
      const habitRate = computeHabitRateForWindow(store.habits, getLastNDays(windowDays, end));
      return { study, focus, habitRate };
    };

    const current = sumRange(curStart, today);
    const previous = sumRange(prevStart, prevEnd);
    return {
      label: comparisonMode === 'weekly' ? '7-Day' : '30-Day',
      current,
      previous,
      studyDelta: current.study - previous.study,
      focusDelta: current.focus - previous.focus,
      habitDelta: current.habitRate - previous.habitRate,
    };
  }, [comparisonMode, store.studySessions, store.focusSessions, store.habits, today]);

  // Daily / Weekly / Monthly study & focus chart series
  const activitySeries = useMemo(() => {
    if (studyCadence === 'daily') {
      const count = range === '7d' ? 7 : 30;
      const days = getLastNDays(count, today);
      return days.map((d) => ({
        label: formatShortDate(d),
        studyMins: store.studySessions
          .filter((s) => s.date === d)
          .reduce((acc, s) => acc + s.durationMins, 0),
        focusMins: store.focusSessions
          .filter((f) => f.completed && f.date === d)
          .reduce((acc, f) => acc + f.durationMins, 0),
        distractionMins: store.distractions
          .filter((x) => !x.resisted && x.date === d)
          .reduce((acc, x) => acc + x.minutesLost, 0),
      }));
    }

    if (studyCadence === 'weekly') {
      const buckets: Array<{ label: string; studyMins: number; focusMins: number; distractionMins: number }> = [];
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
          distractionMins: store.distractions
            .filter((x) => !x.resisted && x.date >= startIso && x.date <= endIso)
            .reduce((acc, x) => acc + x.minutesLost, 0),
        });
      }
      return buckets;
    }

    // Monthly cadence: last 6 calendar months
    const curYm = today.slice(0, 7);
    const months: Array<{ label: string; studyMins: number; focusMins: number; distractionMins: number }> = [];
    for (let m = 5; m >= 0; m--) {
      const ym = shiftMonthYM(curYm, -m);
      const b = getMonthBounds(ym);
      months.push({
        label: b.label.split(' ')[0].slice(0, 3),
        studyMins: store.studySessions
          .filter((s) => s.date >= b.start && s.date <= b.end)
          .reduce((acc, s) => acc + s.durationMins, 0),
        focusMins: store.focusSessions
          .filter((f) => f.completed && f.date >= b.start && f.date <= b.end)
          .reduce((acc, f) => acc + f.durationMins, 0),
        distractionMins: store.distractions
          .filter((x) => !x.resisted && x.date >= b.start && x.date <= b.end)
          .reduce((acc, x) => acc + x.minutesLost, 0),
      });
    }
    return months;
  }, [studyCadence, range, today, store.studySessions, store.focusSessions, store.distractions]);

  // Unified IELTS assessments across Manual Mocks + Reading CDI + Listening CDI + Passages
  const unifiedBandPoints = useMemo(() => {
    const all = buildIeltsAssessments({
      mockTests: filteredMocks,
      readingMockAttempts: filteredReadingCdi,
      listeningMockAttempts: filteredListeningCdi,
      readingAttempts: filteredPassages,
    });
    return bandSource === 'all' ? all : all.filter((p) => p.source === bandSource);
  }, [filteredMocks, filteredReadingCdi, filteredListeningCdi, filteredPassages, bandSource]);

  const skillComparison = useMemo(
    () =>
      computeSkillComparison({
        mockTests: store.mockTests,
        readingMockAttempts: store.readingMockAttempts,
        listeningMockAttempts: store.listeningMockAttempts,
        studySessions: filteredStudy,
      }),
    [store.mockTests, store.readingMockAttempts, store.listeningMockAttempts, filteredStudy]
  );

  // CDI Section Breakdown (Reading P1-P3, Listening P1-P4)
  const cdiSectionStats = useMemo(() => {
    const rCount = store.readingMockAttempts.length;
    const lCount = store.listeningMockAttempts.length;
    const rParts =
      rCount > 0
        ? [
            {
              label: 'Reading Passage 1 (Avg)',
              value: Math.round((store.readingMockAttempts.reduce((a, b) => a + b.p1Score, 0) / rCount) * 10) / 10,
              detail: `${(store.readingMockAttempts.reduce((a, b) => a + b.p1Score, 0) / rCount).toFixed(1)} / 13 (${rCount} mocks)`,
            },
            {
              label: 'Reading Passage 2 (Avg)',
              value: Math.round((store.readingMockAttempts.reduce((a, b) => a + b.p2Score, 0) / rCount) * 10) / 10,
              detail: `${(store.readingMockAttempts.reduce((a, b) => a + b.p2Score, 0) / rCount).toFixed(1)} / 13 (${rCount} mocks)`,
            },
            {
              label: 'Reading Passage 3 (Avg)',
              value: Math.round((store.readingMockAttempts.reduce((a, b) => a + b.p3Score, 0) / rCount) * 10) / 10,
              detail: `${(store.readingMockAttempts.reduce((a, b) => a + b.p3Score, 0) / rCount).toFixed(1)} / 14 (${rCount} mocks)`,
            },
          ]
        : [];

    const lParts =
      lCount > 0
        ? [
            {
              label: 'Listening Part 1 (Avg)',
              value: Math.round((store.listeningMockAttempts.reduce((a, b) => a + b.p1Score, 0) / lCount) * 10) / 10,
              detail: `${(store.listeningMockAttempts.reduce((a, b) => a + b.p1Score, 0) / lCount).toFixed(1)} / 10 (${lCount} mocks)`,
            },
            {
              label: 'Listening Part 2 (Avg)',
              value: Math.round((store.listeningMockAttempts.reduce((a, b) => a + b.p2Score, 0) / lCount) * 10) / 10,
              detail: `${(store.listeningMockAttempts.reduce((a, b) => a + b.p2Score, 0) / lCount).toFixed(1)} / 10 (${lCount} mocks)`,
            },
            {
              label: 'Listening Part 3 (Avg)',
              value: Math.round((store.listeningMockAttempts.reduce((a, b) => a + b.p3Score, 0) / lCount) * 10) / 10,
              detail: `${(store.listeningMockAttempts.reduce((a, b) => a + b.p3Score, 0) / lCount).toFixed(1)} / 10 (${lCount} mocks)`,
            },
            {
              label: 'Listening Part 4 (Avg)',
              value: Math.round((store.listeningMockAttempts.reduce((a, b) => a + b.p4Score, 0) / lCount) * 10) / 10,
              detail: `${(store.listeningMockAttempts.reduce((a, b) => a + b.p4Score, 0) / lCount).toFixed(1)} / 10 (${lCount} mocks)`,
            },
          ]
        : [];

    return [...rParts, ...lParts];
  }, [store.readingMockAttempts, store.listeningMockAttempts]);

  const skillDist = useMemo(() => computeSkillDistribution(filteredStudy), [filteredStudy]);

  const heatmapDates = useMemo(() => getLastNDays(84, today), [today]);
  const minutesByDate = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of store.studySessions) {
      map[s.date] = (map[s.date] ?? 0) + s.durationMins;
    }
    return map;
  }, [store.studySessions]);

  const inspectedDetails = useMemo(() => {
    const studies = store.studySessions.filter((s) => s.date === inspectedDate);
    const focuses = store.focusSessions.filter((f) => f.completed && f.date === inspectedDate);
    const habitsDone = store.habits.filter((h) => h.completedDates.includes(inspectedDate));
    const rMocks = store.readingMockAttempts.filter((r) => r.date === inspectedDate);
    const lMocks = store.listeningMockAttempts.filter((l) => l.date === inspectedDate);
    const totalMins = studies.reduce((a, b) => a + b.durationMins, 0);
    return { studies, focuses, habitsDone, rMocks, lMocks, totalMins };
  }, [
    inspectedDate,
    store.studySessions,
    store.focusSessions,
    store.habits,
    store.readingMockAttempts,
    store.listeningMockAttempts,
  ]);

  const distractionSeries = useMemo(() => {
    const count = range === '7d' ? 7 : 14;
    const days = getLastNDays(count, today);
    return days.map((d) => {
      const items = filteredDistractions.filter((x) => x.date === d);
      return {
        label: formatShortDate(d),
        resisted: items.filter((x) => x.resisted).length,
        succumbed: items.filter((x) => !x.resisted).length,
        minutesLost: items.filter((x) => !x.resisted).reduce((acc, x) => acc + x.minutesLost, 0),
      };
    });
  }, [range, filteredDistractions, today]);

  const distractionBreakdown = useMemo(() => {
    const map = new Map<string, { mins: number; resisted: number; lost: number }>();
    for (const d of filteredDistractions) {
      const prev = map.get(d.category) ?? { mins: 0, resisted: 0, lost: 0 };
      map.set(d.category, {
        mins: prev.mins + (d.resisted ? 0 : d.minutesLost),
        resisted: prev.resisted + (d.resisted ? 1 : 0),
        lost: prev.lost + (d.resisted ? 0 : 1),
      });
    }
    return [...map.entries()]
      .sort((a, b) => b[1].mins - a[1].mins || b[1].lost - a[1].lost)
      .map(([cat, stat]) => ({
        label: cat,
        value: Math.max(stat.mins, stat.lost + stat.resisted),
        detail: `${formatMinutes(stat.mins)} lost · ${stat.lost} lost / ${stat.resisted} resisted`,
      }));
  }, [filteredDistractions]);

  const insights = useMemo(
    () =>
      deriveGroundedInsights({
        studySessions: filteredStudy,
        mockTests: store.mockTests,
        readingMockAttempts: store.readingMockAttempts,
        listeningMockAttempts: store.listeningMockAttempts,
        habits: store.habits,
        distractions: filteredDistractions,
        targetBand: store.profile?.targetBand ?? 8.0,
      }),
    [
      filteredStudy,
      store.mockTests,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.habits,
      filteredDistractions,
      store.profile,
    ]
  );

  const totalStudyMins = filteredStudy.reduce((acc, s) => acc + s.durationMins, 0);
  const totalFocusMins = filteredFocus.reduce((acc, f) => acc + f.durationMins, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Performance Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Unified real-data telemetry across Reading CDI, Listening CDI, Study, Deep Work, and Self-Control.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['7d', '30d', '90d', 'all'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  range === r
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {r.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['weekly', 'monthly'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setComparisonMode(m)}
                className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors whitespace-nowrap ${
                  comparisonMode === m
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {m} Compare
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Personal Best Records */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          [
            'Best Reading Mock',
            store.readingMockAttempts.length > 0
              ? `Band ${Math.max(...store.readingMockAttempts.map((r) => r.band)).toFixed(1)}`
              : '—',
            'text-violet-600 dark:text-violet-400',
            store.readingMockAttempts.length > 0
              ? `${Math.max(...store.readingMockAttempts.map((r) => r.score))}/40 top score`
              : 'No mock yet',
          ],
          [
            'Best Listening Mock',
            store.listeningMockAttempts.length > 0
              ? `Band ${Math.max(...store.listeningMockAttempts.map((l) => l.band)).toFixed(1)}`
              : '—',
            'text-blue-600 dark:text-blue-400',
            store.listeningMockAttempts.length > 0
              ? `${Math.max(...store.listeningMockAttempts.map((l) => l.score))}/40 top score`
              : 'No mock yet',
          ],
          [
            'Best Reading Passage',
            store.readingAttempts.length > 0
              ? `Band ${Math.max(...store.readingAttempts.map((p) => p.band)).toFixed(1)}`
              : '—',
            'text-emerald-600 dark:text-emerald-400',
            store.readingAttempts.length > 0
              ? `${store.readingAttempts.length} passages logged`
              : 'No passage yet',
          ],
          [
            'Best Overall Mock',
            store.mockTests.length > 0
              ? `Band ${Math.max(...store.mockTests.map((m) => m.overall)).toFixed(1)}`
              : '—',
            'text-amber-600 dark:text-amber-400',
            store.mockTests.length > 0
              ? `${store.mockTests.length} full logs`
              : 'No overall log yet',
          ],
        ].map(([title, value, colorCls, sub]) => (
          <div
            key={title}
            className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{title}</p>
            <p className={`mt-1 text-xl font-mono font-semibold tabular-nums ${colorCls}`}>{value}</p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{sub}</p>
          </div>
        ))}
      </div>

      {/* Daily / Weekly / Monthly Cadence Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Today&apos;s Study &amp; Focus</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(cadenceSummary.todayStudy)}
          </p>
          <p className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Deep focus: {formatMinutes(cadenceSummary.todayFocus)} · Daily goal{' '}
            {formatMinutes(store.profile?.dailyStudyGoalMins ?? 180)}
          </p>
        </div>

        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">7-Day Rolling Volume</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(cadenceSummary.weekStudy)}
          </p>
          <p className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Deep focus: {formatMinutes(cadenceSummary.weekFocus)} · Avg{' '}
            {formatMinutes(Math.round(cadenceSummary.weekStudy / 7))}/day
          </p>
        </div>

        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {cadenceSummary.monthAgg.label} Total
          </p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(cadenceSummary.monthAgg.totalStudyMins)}
          </p>
          <p className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {cadenceSummary.monthAgg.uniqueActiveDays} active days · Focus{' '}
            {formatMinutes(cadenceSummary.monthAgg.totalFocusMins)}
          </p>
        </div>
      </div>

      {/* Period-over-Period Comparison Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {periodComparison.label} Study vs Prior
          </p>
          <p className="mt-1.5 text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(periodComparison.current.study)}
          </p>
          <p className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Delta: {periodComparison.studyDelta >= 0 ? '+' : '-'}
            {formatMinutes(Math.abs(periodComparison.studyDelta))} (Prior:{' '}
            {formatMinutes(periodComparison.previous.study)})
          </p>
        </div>

        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {periodComparison.label} Deep Focus vs Prior
          </p>
          <p className="mt-1.5 text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(periodComparison.current.focus)}
          </p>
          <p className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Delta: {periodComparison.focusDelta >= 0 ? '+' : '-'}
            {formatMinutes(Math.abs(periodComparison.focusDelta))} (Prior:{' '}
            {formatMinutes(periodComparison.previous.focus)})
          </p>
        </div>

        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {periodComparison.label} Habit Consistency vs Prior
          </p>
          <p className="mt-1.5 text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {periodComparison.current.habitRate}%
          </p>
          <p className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Delta: {periodComparison.habitDelta >= 0 ? '+' : ''}
            {periodComparison.habitDelta}% (Prior: {periodComparison.previous.habitRate}%)
          </p>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-display font-semibold">Study &amp; Focus Tracking</h2>
              <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {formatMinutes(totalStudyMins)} study · {formatMinutes(totalFocusMins)} focus in range
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowDistractionSeries((v) => !v)}
                className={`px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap ${
                  showDistractionSeries
                    ? 'border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    : 'border-slate-200 dark:border-[#1e2638] text-slate-500 dark:text-slate-400'
                }`}
              >
                + Distraction Loss
              </button>
              <div className="flex items-center gap-0.5 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                {(['daily', 'weekly', 'monthly'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setStudyCadence(c)}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded capitalize ${
                      studyCadence === c
                        ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <ActivityComparisonChart data={activitySeries} showDistraction={showDistractionSeries} />
        </div>

        <div className="lg:col-span-6 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-display font-semibold">IELTS Band Progression</h2>
              <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {unifiedBandPoints.length} assessments plotted
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
              {(
                [
                  ['all', 'All'],
                  ['full-mock', 'Mocks'],
                  ['reading-cdi', 'Reading CDI'],
                  ['listening-cdi', 'Listening CDI'],
                  ['reading-passage', 'Passages'],
                ] as const
              ).map(([src, label]) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setBandSource(src)}
                  className={`px-2 py-0.5 text-[11px] font-medium rounded whitespace-nowrap ${
                    bandSource === src
                      ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <BandProgressionChart
            points={unifiedBandPoints}
            targetBand={store.profile?.targetBand ?? 8.0}
          />
        </div>

        {/* 4-Skill Comparison + CDI Part Breakdown */}
        <div className="lg:col-span-7 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-semibold">IELTS 4-Skill Comparison</h2>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              Target {(store.profile?.targetBand ?? 8.0).toFixed(1)}
            </span>
          </div>
          <SkillComparisonChart
            skills={skillComparison}
            targetBand={store.profile?.targetBand ?? 8.0}
          />
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-semibold">CDI Section Accuracy</h2>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              R {store.readingMockAttempts.length} · L {store.listeningMockAttempts.length}
            </span>
          </div>
          <CategoryShareBars
            items={cdiSectionStats}
            tone="violet"
            emptyText="Complete Reading CDI or Listening CDI full mocks to analyze part-by-part accuracy."
          />
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <h2 className="text-sm font-display font-semibold">Skill Time Allocation</h2>
          <SkillDistributionChart distribution={skillDist} />
        </div>

        <div className="lg:col-span-7 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <h2 className="text-sm font-display font-semibold">Self-Control &amp; Distraction Trend</h2>
          <DistractionTrendChart data={distractionSeries} />
        </div>

        <div className="lg:col-span-5 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <h2 className="text-sm font-display font-semibold">Distraction Triggers Breakdown</h2>
          <CategoryShareBars
            items={distractionBreakdown}
            tone="amber"
            emptyText="No distraction records logged in this date range."
          />
        </div>

        {/* Interactive Consistency Heatmap + Selected Day Inspector */}
        <div className="lg:col-span-7 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <ConsistencyHeatmap
            dates={heatmapDates}
            minutesByDate={minutesByDate}
            selectedDate={inspectedDate}
            onSelectDate={setInspectedDate}
          />
          <div className="pt-3 border-t border-slate-200 dark:border-[#1e2638] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-slate-900 dark:text-slate-100">
                Day Inspector · {inspectedDate === today ? `Today (${formatShortDate(inspectedDate)})` : formatShortDate(inspectedDate)}
              </span>
              <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {formatMinutes(inspectedDetails.totalMins)} studied · {inspectedDetails.focuses.length} focus ·{' '}
                {inspectedDetails.habitsDone.length} habits ·{' '}
                {inspectedDetails.rMocks.length + inspectedDetails.lMocks.length} CDI mocks
              </span>
            </div>
            {inspectedDetails.studies.length === 0 &&
            inspectedDetails.focuses.length === 0 &&
            inspectedDetails.habitsDone.length === 0 &&
            inspectedDetails.rMocks.length === 0 &&
            inspectedDetails.lMocks.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No study sessions, focus blocks, CDI mocks, or habit check-ins recorded on this date.
              </p>
            ) : (
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {inspectedDetails.rMocks.map((r) => (
                  <p key={r.id}>
                    Reading CDI: {r.mockTitle} · Band {r.band.toFixed(1)} ({r.score}/{r.total})
                  </p>
                ))}
                {inspectedDetails.lMocks.map((l) => (
                  <p key={l.id}>
                    Listening CDI: {l.mockTitle} · Band {l.band.toFixed(1)} ({l.score}/{l.total})
                  </p>
                ))}
                {inspectedDetails.studies.map((s) => (
                  <p key={s.id}>
                    {s.skill}: {s.topic} · {formatMinutes(s.durationMins)} (Q{s.quality}/5)
                  </p>
                ))}
                {inspectedDetails.habitsDone.length > 0 && (
                  <p className="text-slate-500 dark:text-slate-400">
                    Habits completed: {inspectedDetails.habitsDone.map((h) => h.title).join(', ')}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Data-Grounded Observations */}
      <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
        <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
          Observed Data Diagnostics
        </h2>
        {insights.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Log study sessions, CDI mocks, habits, or self-control events to generate data-backed diagnostics.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {insights.map((ins) => (
              <div
                key={ins.id}
                className="p-4 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
              >
                <p
                  className={`text-xs font-semibold ${
                    ins.tone === 'positive'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : ins.tone === 'caution'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {ins.label}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ins.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
