import { useState } from 'react';
import {
  formatMinutes,
  formatShortDate,
  SkillBandSummary,
  UnifiedAssessmentPoint,
} from '../lib/analytics';
import { MockTest, StudySkill } from '../types/ielts';

interface BandProgressionChartProps {
  points?: UnifiedAssessmentPoint[];
  tests?: MockTest[];
  targetBand: number;
}

export function BandProgressionChart({ points, tests = [], targetBand }: BandProgressionChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const normalized: UnifiedAssessmentPoint[] = points
    ? [...points].sort((a, b) => a.date.localeCompare(b.date))
    : [...tests]
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((t) => ({
          id: t.id,
          source: 'full-mock' as const,
          title: t.title,
          date: t.date,
          band: t.overall,
          listening: t.listening,
          reading: t.reading,
          writing: t.writing,
          speaking: t.speaking,
          detail: `L ${t.listening.toFixed(1)} · R ${t.reading.toFixed(1)} · W ${t.writing.toFixed(1)} · S ${t.speaking.toFixed(1)}`,
        }));

  if (normalized.length === 0) {
    return (
      <div className="h-56 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
        Complete a Reading CDI mock, Listening CDI mock, or log a full mock to plot Band progression.
      </div>
    );
  }

  const w = 640;
  const h = 220;
  const padL = 36;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const minBand = 4.0;
  const maxBand = 9.0;

  const xFor = (i: number) =>
    normalized.length === 1 ? padL + innerW / 2 : padL + (i / (normalized.length - 1)) * innerW;
  const yFor = (band: number) =>
    padT + ((maxBand - Math.max(minBand, Math.min(maxBand, band))) / (maxBand - minBand)) * innerH;

  const overallPts = normalized.map((t, i) => `${xFor(i)},${yFor(t.band)}`).join(' ');
  const areaPts =
    normalized.length > 1
      ? `${xFor(0)},${padT + innerH} ${overallPts} ${xFor(normalized.length - 1)},${padT + innerH}`
      : '';

  const targetY = yFor(targetBand);
  const ticks = [4.0, 5.5, 7.0, 8.0, 9.0];
  const active = hoveredIdx !== null && normalized[hoveredIdx] ? normalized[hoveredIdx] : normalized[normalized.length - 1];

  const dotFillClass = (source: UnifiedAssessmentPoint['source']) => {
    switch (source) {
      case 'reading-cdi':
        return 'fill-blue-600 dark:fill-blue-400 stroke-white dark:stroke-[#0d111c]';
      case 'listening-cdi':
        return 'fill-emerald-600 dark:fill-emerald-400 stroke-white dark:stroke-[#0d111c]';
      case 'reading-passage':
        return 'fill-indigo-500 dark:fill-indigo-400 stroke-white dark:stroke-[#0d111c]';
      default:
        return 'fill-violet-600 dark:fill-violet-400 stroke-white dark:stroke-[#0d111c]';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-medium text-slate-900 dark:text-slate-200 truncate">
          {active.title} · {formatShortDate(active.date)}
        </span>
        <div className="flex items-center gap-3 font-mono tabular-nums">
          <span className="text-violet-600 dark:text-violet-400 font-semibold">
            Band {active.band.toFixed(1)}
          </span>
          <span className="text-slate-500 dark:text-slate-400">{active.detail}</span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-52 overflow-visible"
        role="img"
        aria-label="IELTS Band Progression Chart"
      >
        <defs>
          <linearGradient id="bandAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {ticks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                className="stroke-slate-200 dark:stroke-[#1e2638]"
                strokeWidth={1}
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
              >
                {tick.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Target Band Line */}
        <line
          x1={padL}
          y1={targetY}
          x2={w - padR}
          y2={targetY}
          stroke="#3b82f6"
          strokeWidth={1.25}
          strokeDasharray="4 4"
        />
        <text
          x={w - padR}
          y={targetY - 5}
          textAnchor="end"
          className="fill-blue-600 dark:fill-blue-400 text-[10px] font-mono"
        >
          Target {targetBand.toFixed(1)}
        </text>

        {areaPts && <polygon points={areaPts} fill="url(#bandAreaGrad)" />}

        {normalized.length > 1 && (
          <polyline
            fill="none"
            stroke="#8b5cf6"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            points={overallPts}
          />
        )}

        {normalized.map((t, i) => {
          const cx = xFor(i);
          const cy = yFor(t.band);
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={t.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 6 : 4}
                className={dotFillClass(t.source)}
                strokeWidth={2}
              />
              {(normalized.length <= 8 || i === 0 || i === normalized.length - 1 || isHovered) && (
                <text
                  x={cx}
                  y={h - 8}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                >
                  {formatShortDate(t.date)}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-violet-500" />
          Full Mock
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          Reading CDI
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Listening CDI
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-400" />
          Passage
        </span>
      </div>
    </div>
  );
}

export function SkillComparisonChart({
  skills,
  targetBand,
}: {
  skills: SkillBandSummary[];
  targetBand: number;
}) {
  const hasAny = skills.some((s) => s.latestBand !== null);

  if (!hasAny) {
    return (
      <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
        Complete Reading CDI, Listening CDI, or log a full 4-skill mock to unlock IELTS skill comparison.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {skills.map((item) => {
        const pct = item.latestBand !== null ? Math.round((item.latestBand / 9.0) * 100) : 0;
        const targetPct = Math.round((targetBand / 9.0) * 100);
        const gap = item.latestBand !== null ? targetBand - item.latestBand : null;

        return (
          <div key={item.skill} className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-medium text-slate-900 dark:text-slate-100">{item.skill}</span>
                <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {item.assessmentsCount} {item.assessmentsCount === 1 ? 'score' : 'scores'} ·{' '}
                  {formatMinutes(item.studyMins)} studied
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono tabular-nums">
                {item.latestBand !== null ? (
                  <>
                    <span className="text-slate-900 dark:text-slate-100 font-semibold">
                      Latest {item.latestBand.toFixed(1)}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      Best {item.bestBand?.toFixed(1)} · Avg {item.avgBand?.toFixed(1)}
                    </span>
                    <span
                      className={
                        gap !== null && gap <= 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }
                    >
                      {gap !== null && gap <= 0 ? 'On target' : `-${gap?.toFixed(1)} gap`}
                    </span>
                  </>
                ) : (
                  <span className="text-slate-400 dark:text-slate-500">Not assessed yet</span>
                )}
              </div>
            </div>

            <div className="relative h-2.5 rounded-sm bg-slate-100 dark:bg-[#131926] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  item.latestBand !== null && item.latestBand >= targetBand
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-violet-600 to-blue-500'
                }`}
                style={{ width: `${pct}%` }}
              />
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-0.5 bg-slate-900/60 dark:bg-white/70"
                style={{ left: `${targetPct}%` }}
                title={`Target Band ${targetBand.toFixed(1)}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface BarDatum {
  label: string;
  studyMins: number;
  focusMins: number;
  distractionMins?: number;
}

export function ActivityComparisonChart({
  data,
  showDistraction = false,
}: {
  data: BarDatum[];
  showDistraction?: boolean;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="h-52 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
        No activity recorded in this period.
      </div>
    );
  }

  const maxVal = Math.max(
    60,
    ...data.map((d) => Math.max(d.studyMins, d.focusMins, showDistraction ? d.distractionMins ?? 0 : 0))
  );
  const w = 640;
  const h = 210;
  const padL = 38;
  const padR = 12;
  const padT = 14;
  const padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const slotW = innerW / data.length;
  const barCount = showDistraction ? 3 : 2;
  const barW = Math.min(18, Math.max(4, (slotW * 0.72) / barCount));

  const active = hovered !== null ? data[hovered] : null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-violet-500" />
            Study Time
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-blue-500" />
            Deep Focus
          </span>
          {showDistraction && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" />
              Time Lost
            </span>
          )}
        </div>
        <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
          {active
            ? `${active.label}: Study ${formatMinutes(active.studyMins)} · Focus ${formatMinutes(active.focusMins)}${
                showDistraction && active.distractionMins ? ` · Lost ${formatMinutes(active.distractionMins)}` : ''
              }`
            : `Peak day: ${formatMinutes(Math.max(...data.map((d) => d.studyMins)))}`}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-48 overflow-visible"
        role="img"
        aria-label="Study and Focus Bar Chart"
      >
        {[0, 0.5, 1].map((ratio) => {
          const val = Math.round(maxVal * ratio);
          const y = padT + innerH - ratio * innerH;
          return (
            <g key={ratio}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                className="stroke-slate-200 dark:stroke-[#1e2638]"
                strokeWidth={1}
              />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
              >
                {val}m
              </text>
            </g>
          );
        })}

        {data.map((d, i) => {
          const cx = padL + i * slotW + slotW / 2;
          const studyH = (d.studyMins / maxVal) * innerH;
          const focusH = (d.focusMins / maxVal) * innerH;
          const distH = ((d.distractionMins ?? 0) / maxVal) * innerH;
          const totalGroupW = barCount * barW + (barCount - 1) * 2;
          const startX = cx - totalGroupW / 2;
          const showLabel =
            data.length <= 10 || i === 0 || i === data.length - 1 || i % Math.ceil(data.length / 7) === 0;
          return (
            <g
              key={d.label}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                x={startX}
                y={padT + innerH - studyH}
                width={barW}
                height={Math.max(0, studyH)}
                rx={2}
                className={hovered === i ? 'fill-violet-400' : 'fill-violet-600 dark:fill-violet-500'}
              />
              <rect
                x={startX + barW + 2}
                y={padT + innerH - focusH}
                width={barW}
                height={Math.max(0, focusH)}
                rx={2}
                className={hovered === i ? 'fill-blue-400' : 'fill-blue-600 dark:fill-blue-500'}
              />
              {showDistraction && (
                <rect
                  x={startX + (barW + 2) * 2}
                  y={padT + innerH - distH}
                  width={barW}
                  height={Math.max(0, distH)}
                  rx={2}
                  className={hovered === i ? 'fill-amber-400' : 'fill-amber-500'}
                />
              )}
              {showLabel && (
                <text
                  x={cx}
                  y={h - 6}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SkillDistributionChart({ distribution }: { distribution: Record<StudySkill, number> }) {
  const entries = (Object.entries(distribution) as Array<[StudySkill, number]>).sort(
    (a, b) => b[1] - a[1]
  );
  const total = entries.reduce((acc, [, v]) => acc + v, 0);

  if (total === 0) {
    return (
      <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
        Log study sessions to view skill time distribution.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {entries.map(([skill, mins]) => {
        const pct = Math.round((mins / total) * 100);
        return (
          <div key={skill} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-800 dark:text-slate-200">{skill}</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {formatMinutes(mins)} · {pct}%
              </span>
            </div>
            <div className="h-2 rounded-sm bg-slate-100 dark:bg-[#131926] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-600 to-blue-500 transition-all duration-300"
                style={{ width: `${Math.max(mins > 0 ? 3 : 0, pct)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ConsistencyHeatmap({
  dates,
  minutesByDate,
  selectedDate,
  onSelectDate,
  title = '12-Week Study Consistency',
  mode = 'minutes',
}: {
  dates: string[];
  minutesByDate: Record<string, number>;
  selectedDate?: string | null;
  onSelectDate?: (date: string) => void;
  title?: string;
  mode?: 'minutes' | 'count';
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const weeks: string[][] = [];
  for (let i = 0; i < dates.length; i += 7) {
    weeks.push(dates.slice(i, i + 7));
  }

  const levelClass = (val: number) => {
    if (val === 0) return 'bg-slate-100 dark:bg-[#131926] border-slate-200 dark:border-[#1e2638]';
    if (mode === 'count') {
      if (val === 1) return 'bg-violet-200 dark:bg-violet-950/80 border-violet-300 dark:border-violet-800/60';
      if (val <= 3) return 'bg-violet-400 dark:bg-violet-700/80 border-violet-500 dark:border-violet-600';
      return 'bg-violet-600 dark:bg-violet-500 border-violet-700 dark:border-violet-400';
    }
    if (val < 45) return 'bg-violet-200 dark:bg-violet-950/80 border-violet-300 dark:border-violet-800/60';
    if (val < 120) return 'bg-violet-400 dark:bg-violet-700/80 border-violet-500 dark:border-violet-600';
    return 'bg-violet-600 dark:bg-violet-500 border-violet-700 dark:border-violet-400';
  };

  const activeDate = hovered ?? selectedDate ?? null;
  const activeVal = activeDate ? minutesByDate[activeDate] ?? 0 : 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <span>{title}</span>
        <span className="font-mono tabular-nums">
          {activeDate
            ? `${formatShortDate(activeDate)}: ${
                mode === 'count' ? `${activeVal} completed` : formatMinutes(activeVal)
              }`
            : onSelectDate
              ? 'Click any day to inspect or toggle'
              : 'Hover a day to inspect'}
        </span>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1.5 shrink-0">
            {week.map((date) => {
              const val = minutesByDate[date] ?? 0;
              const isSelected = selectedDate === date;
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() => onSelectDate?.(date)}
                  onMouseEnter={() => setHovered(date)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(date)}
                  title={`${date}: ${mode === 'count' ? `${val} check-ins` : `${val} mins`}`}
                  aria-label={`${date}: ${mode === 'count' ? `${val} check-ins` : `${val} minutes studied`}`}
                  className={`w-4 h-4 rounded-[3px] border transition-transform hover:scale-110 ${levelClass(val)} ${
                    isSelected ? 'ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-[#0d111c]' : ''
                  }`}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-end gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
        <span>Less</span>
        <span className="w-3 h-3 rounded-[2px] bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]" />
        <span className="w-3 h-3 rounded-[2px] bg-violet-200 dark:bg-violet-950/80" />
        <span className="w-3 h-3 rounded-[2px] bg-violet-400 dark:bg-violet-700/80" />
        <span className="w-3 h-3 rounded-[2px] bg-violet-600 dark:bg-violet-500" />
        <span>More</span>
      </div>
    </div>
  );
}

export function DistractionTrendChart({
  data,
}: {
  data: Array<{ label: string; resisted: number; succumbed: number; minutesLost: number }>;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="h-44 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
        Log distractions or resisted urges to track self-control trends.
      </div>
    );
  }

  const maxCount = Math.max(3, ...data.map((d) => d.resisted + d.succumbed));
  const w = 640;
  const h = 175;
  const padL = 30;
  const padR = 12;
  const padT = 12;
  const padB = 26;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const slotW = innerW / data.length;
  const barW = Math.min(20, Math.max(6, slotW * 0.48));
  const active = hovered !== null ? data[hovered] : null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500" />
            Resisted Urges
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" />
            Succumbed
          </span>
        </div>
        <span className="font-mono tabular-nums">
          {active
            ? `${active.label}: ${active.resisted} resisted · ${active.succumbed} lost (${active.minutesLost}m)`
            : 'Hover bar for self-control breakdown'}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-40 overflow-visible"
        role="img"
        aria-label="Self-Control Trend Chart"
      >
        {[0, 0.5, 1].map((ratio) => {
          const val = Math.round(maxCount * ratio);
          const y = padT + innerH - ratio * innerH;
          return (
            <g key={ratio}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                className="stroke-slate-200 dark:stroke-[#1e2638]"
                strokeWidth={1}
              />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
              >
                {val}
              </text>
            </g>
          );
        })}

        {data.map((d, i) => {
          const cx = padL + i * slotW + slotW / 2;
          const resH = (d.resisted / maxCount) * innerH;
          const sucH = (d.succumbed / maxCount) * innerH;
          const showLabel =
            data.length <= 10 || i === 0 || i === data.length - 1 || i % Math.ceil(data.length / 7) === 0;
          return (
            <g
              key={d.label}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                x={cx - barW / 2}
                y={padT + innerH - resH - sucH}
                width={barW}
                height={Math.max(0, sucH)}
                rx={1}
                className="fill-amber-500"
              />
              <rect
                x={cx - barW / 2}
                y={padT + innerH - resH}
                width={barW}
                height={Math.max(0, resH)}
                rx={1}
                className="fill-emerald-500"
              />
              {showLabel && (
                <text
                  x={cx}
                  y={h - 6}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function CategoryShareBars({
  items,
  emptyText,
  tone = 'amber',
}: {
  items: Array<{ label: string; value: number; detail: string }>;
  emptyText: string;
  tone?: 'amber' | 'violet' | 'emerald';
}) {
  if (items.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
        {emptyText}
      </div>
    );
  }
  const maxVal = Math.max(1, ...items.map((x) => x.value));
  const barClass =
    tone === 'emerald'
      ? 'bg-emerald-500'
      : tone === 'violet'
        ? 'bg-gradient-to-r from-violet-600 to-blue-500'
        : 'bg-amber-500';

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const pct = Math.round((item.value / maxVal) * 100);
        return (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-800 dark:text-slate-200">{item.label}</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {item.detail}
              </span>
            </div>
            <div className="h-2 rounded-sm bg-slate-100 dark:bg-[#131926] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${barClass}`}
                style={{ width: `${Math.max(item.value > 0 ? 4 : 0, pct)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
