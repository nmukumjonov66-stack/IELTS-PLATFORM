import { useMemo, useState } from 'react';
import { formatMinutes, formatShortDate, getLastNDays, todayISO } from '../../lib/analytics';
import { ArticleItem, ArticleReadingLog, VocabCardItem } from '../../types/ielts';

interface ArticleAnalyticsProps {
  articles: ArticleItem[];
  vocabCards: VocabCardItem[];
  articleLogs: ArticleReadingLog[];
  onOpenArticle: (articleId: string) => void;
}

export function ArticleAnalytics({
  articles,
  vocabCards,
  articleLogs,
  onOpenArticle,
}: ArticleAnalyticsProps) {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const today = todayISO();

  const last14Days = useMemo(() => getLastNDays(14, today), [today]);

  const dailyReadingData = useMemo(() => {
    const map = new Map<string, { mins: number; sessions: number }>();
    for (const d of last14Days) map.set(d, { mins: 0, sessions: 0 });
    for (const log of articleLogs) {
      const entry = map.get(log.date);
      if (entry) {
        entry.mins += log.minutes;
        entry.sessions += 1;
      }
    }
    return last14Days.map((date) => ({
      date,
      label: formatShortDate(date),
      mins: map.get(date)?.mins ?? 0,
      sessions: map.get(date)?.sessions ?? 0,
    }));
  }, [last14Days, articleLogs]);

  const vocabGrowthData = useMemo(() => {
    const sorted = [...vocabCards].sort((a, b) => a.dateAdded.localeCompare(b.dateAdded));
    return last14Days.map((date) => {
      const addedOnDay = sorted.filter((v) => v.dateAdded === date).length;
      const cumulative = sorted.filter((v) => v.dateAdded <= date).length;
      return {
        date,
        label: formatShortDate(date),
        addedOnDay,
        cumulative,
      };
    });
  }, [last14Days, vocabCards]);

  const summaryStats = useMemo(() => {
    const totalReadingMins = articles.reduce((s, a) => s + a.timeSpentMins, 0);
    const completedCount = articles.filter((a) => a.completed).length;
    const newWords = vocabCards.filter((v) => v.mastery === 'new').length;
    const learningWords = vocabCards.filter((v) => v.mastery === 'learning').length;
    const masteredWords = vocabCards.filter((v) => v.mastery === 'mastered').length;
    const rated = articles.filter((a) => a.comprehension.understanding > 0);
    const avgUnderstanding =
      rated.length > 0
        ? rated.reduce((s, a) => s + a.comprehension.understanding, 0) / rated.length
        : null;
    const withSummaries = articles.filter((a) => a.comprehension.summary.trim().length > 0).length;
    return {
      totalReadingMins,
      completedCount,
      newWords,
      learningWords,
      masteredWords,
      ratedCount: rated.length,
      avgUnderstanding,
      withSummaries,
    };
  }, [articles, vocabCards]);

  const categoryBreakdown = useMemo(() => {
    const map = new Map<
      string,
      { total: number; completed: number; mins: number; avgProgress: number }
    >();
    for (const a of articles) {
      const prev = map.get(a.category) ?? { total: 0, completed: 0, mins: 0, avgProgress: 0 };
      prev.total += 1;
      if (a.completed) prev.completed += 1;
      prev.mins += a.timeSpentMins;
      prev.avgProgress += a.readingProgress;
      map.set(a.category, prev);
    }
    return [...map.entries()]
      .map(([cat, v]) => ({
        category: cat,
        total: v.total,
        completed: v.completed,
        mins: v.mins,
        avgProgress: Math.round(v.avgProgress / v.total),
      }))
      .sort((a, b) => b.total - a.total);
  }, [articles]);

  const maxDailyMins = Math.max(10, ...dailyReadingData.map((d) => d.mins));
  const total14dMins = dailyReadingData.reduce((s, d) => s + d.mins, 0);
  const maxCumVocab = Math.max(1, ...vocabGrowthData.map((d) => d.cumulative));
  const totalVocab = vocabCards.length || 1;

  const hoveredEntry = hoveredDay
    ? dailyReadingData.find((d) => d.date === hoveredDay)
    : null;

  return (
    <div className="space-y-6">
      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Reading Time</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
            {formatMinutes(summaryStats.totalReadingMins)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {articleLogs.length} logged sessions ({formatMinutes(total14dMins)} last 14d)
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Completed Articles</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {summaryStats.completedCount} / {articles.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {articles.length > 0
              ? `${Math.round((summaryStats.completedCount / articles.length) * 100)}% library completion`
              : '0%'}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Vocabulary Mastery</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-400">
            {summaryStats.masteredWords} / {vocabCards.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {summaryStats.learningWords} learning · {summaryStats.newWords} new
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Comprehension Score</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {summaryStats.avgUnderstanding !== null ? `${summaryStats.avgUnderstanding.toFixed(1)}/5` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {summaryStats.ratedCount} rated · {summaryStats.withSummaries} summaries written
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Daily Reading Time Bar Chart */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                Daily Reading Time (14 Days)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Minutes logged directly from Article Library sessions
              </p>
            </div>
            {hoveredEntry && (
              <span className="text-xs font-mono tabular-nums text-violet-600 dark:text-violet-400">
                {hoveredEntry.label}: {hoveredEntry.mins}m ({hoveredEntry.sessions})
              </span>
            )}
          </div>

          {total14dMins === 0 ? (
            <div className="h-44 flex items-center justify-center rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200/70 dark:border-[#1e2638] px-4 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No reading sessions logged in the past 14 days yet. Open any article and click &ldquo;Log Time&rdquo; or &ldquo;Mark Completed&rdquo; to record real reading progress.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <svg viewBox="0 0 560 170" className="w-full h-44 overflow-visible" role="img" aria-label="Daily reading minutes chart">
                {[0, 0.5, 1].map((ratio) => {
                  const y = 140 - ratio * 115;
                  return (
                    <g key={ratio}>
                      <line
                        x1={32}
                        y1={y}
                        x2={552}
                        y2={y}
                        className="stroke-slate-200 dark:stroke-[#1e2638]"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={26}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 text-[10px] font-mono"
                      >
                        {Math.round(maxDailyMins * ratio)}m
                      </text>
                    </g>
                  );
                })}
                {dailyReadingData.map((d, idx) => {
                  const barW = 24;
                  const gap = 12;
                  const x = 42 + idx * (barW + gap);
                  const h = d.mins > 0 ? Math.max(4, (d.mins / maxDailyMins) * 115) : 0;
                  const y = 140 - h;
                  return (
                    <g
                      key={d.date}
                      onMouseEnter={() => setHoveredDay(d.date)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x}
                        y={25}
                        width={barW}
                        height={115}
                        rx={4}
                        className="fill-transparent hover:fill-slate-100/60 dark:hover:fill-white/[0.03]"
                      />
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={h}
                        rx={4}
                        className={
                          hoveredDay === d.date
                            ? 'fill-violet-500'
                            : 'fill-violet-600/85 dark:fill-violet-500/80'
                        }
                      />
                      {idx % 2 === 0 && (
                        <text
                          x={x + barW / 2}
                          y={158}
                          textAnchor="middle"
                          className="fill-slate-400 text-[9px] font-mono"
                        >
                          {d.date.slice(5)}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        {/* Vocabulary Growth & Mastery Breakdown */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div>
            <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              Vocabulary Growth &amp; Mastery
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cumulative saved words over the last 14 days and current retention split
            </p>
          </div>

          {/* Mastery Stacked Distribution */}
          <div className="space-y-2">
            <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-[#131926] overflow-hidden flex">
              <div
                className="bg-emerald-500 transition-all"
                style={{ width: `${(summaryStats.masteredWords / totalVocab) * 100}%` }}
                title={`Mastered: ${summaryStats.masteredWords}`}
              />
              <div
                className="bg-amber-500 transition-all"
                style={{ width: `${(summaryStats.learningWords / totalVocab) * 100}%` }}
                title={`Learning: ${summaryStats.learningWords}`}
              />
              <div
                className="bg-slate-400 dark:bg-slate-600 transition-all"
                style={{ width: `${(summaryStats.newWords / totalVocab) * 100}%` }}
                title={`New: ${summaryStats.newWords}`}
              />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Mastered {summaryStats.masteredWords}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Learning {summaryStats.learningWords}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-600" />
                New {summaryStats.newWords}
              </span>
            </div>
          </div>

          {/* Cumulative 14-day SVG Polyline */}
          <svg viewBox="0 0 560 130" className="w-full h-32 overflow-visible" role="img" aria-label="Vocabulary growth chart">
            <line x1={32} y1={105} x2={550} y2={105} className="stroke-slate-200 dark:stroke-[#1e2638]" />
            <line
              x1={32}
              y1={20}
              x2={550}
              y2={20}
              className="stroke-slate-200 dark:stroke-[#1e2638]"
              strokeDasharray="3 3"
            />
            <text x={26} y={24} textAnchor="end" className="fill-slate-400 text-[10px] font-mono">
              {maxCumVocab}
            </text>
            <text x={26} y={108} textAnchor="end" className="fill-slate-400 text-[10px] font-mono">
              0
            </text>

            <polyline
              fill="none"
              strokeWidth={2.5}
              className="stroke-blue-500"
              points={vocabGrowthData
                .map((d, i) => {
                  const x = 42 + i * 38;
                  const y = 105 - (d.cumulative / maxCumVocab) * 85;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
            {vocabGrowthData.map((d, i) => {
              const x = 42 + i * 38;
              const y = 105 - (d.cumulative / maxCumVocab) * 85;
              return (
                <g key={d.date}>
                  <circle cx={x} cy={y} r={3.5} className="fill-blue-500" />
                  {i % 3 === 0 && (
                    <text
                      x={x}
                      y={122}
                      textAnchor="middle"
                      className="fill-slate-400 text-[9px] font-mono"
                    >
                      {d.date.slice(5)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Category Progress & Article Comprehension Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 p-5 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div>
            <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              Topic &amp; Category Progress
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Average completion across reading domains
            </p>
          </div>
          <div className="space-y-3">
            {categoryBreakdown.map((c) => (
              <div key={c.category} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                    {c.category}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {c.completed}/{c.total} done · {c.avgProgress}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#131926] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500"
                    style={{ width: `${c.avgProgress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 p-5 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div>
            <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              Comprehension &amp; Reading Matrix
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Saved progress, understanding scores, and study notes per article
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1e2638] text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-medium">Article</th>
                  <th className="py-2 px-2 font-medium">Progress</th>
                  <th className="py-2 px-2 font-medium">Time</th>
                  <th className="py-2 px-2 font-medium">Rating</th>
                  <th className="py-2 pl-2 font-medium">Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                {articles.map((art) => (
                  <tr key={art.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                    <td className="py-2.5 pr-3">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(art.id)}
                        className="font-medium text-slate-900 dark:text-slate-100 hover:text-violet-600 dark:hover:text-violet-400 text-left line-clamp-1"
                      >
                        {art.title}
                      </button>
                    </td>
                    <td className="py-2.5 px-2 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {art.readingProgress}%
                    </td>
                    <td className="py-2.5 px-2 font-mono tabular-nums text-slate-600 dark:text-slate-400">
                      {art.timeSpentMins}m
                    </td>
                    <td className="py-2.5 px-2 font-mono tabular-nums text-violet-600 dark:text-violet-400">
                      {art.comprehension.understanding > 0 ? `${art.comprehension.understanding}/5` : '—'}
                    </td>
                    <td className="py-2.5 pl-2 text-slate-500 dark:text-slate-400">
                      {art.comprehension.summary.trim()
                        ? 'Written'
                        : art.comprehension.mainIdeas.length > 0
                        ? `${art.comprehension.mainIdeas.length} ideas`
                        : 'Pending'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
