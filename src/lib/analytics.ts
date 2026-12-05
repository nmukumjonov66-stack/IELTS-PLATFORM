import {
  ArticleReadingLog,
  DateRangeKey,
  DistractionLog,
  FocusSession,
  GoalItem,
  Habit,
  IeltsSkill,
  ListeningMockAttempt,
  MockTest,
  NavSection,
  ReadingAttempt,
  ReadingMockAttempt,
  StudySession,
  StudySkill,
  TaskItem,
  VocabCardItem,
  WeeklyReview,
} from '../types/ielts';

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function shiftDaysISO(baseIso: string, deltaDays: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return dt.toISOString().slice(0, 10);
}

export function getLastNDays(n: number, endIso = todayISO()): string[] {
  const arr: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    arr.push(shiftDaysISO(endIso, -i));
  }
  return arr;
}

export function getWeekBounds(referenceIso = todayISO()): { start: string; end: string; id: string } {
  const [y, m, d] = referenceIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const dayOfWeek = dt.getUTCDay(); // 0=Sun..6=Sat
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(dt);
  monday.setUTCDate(dt.getUTCDate() + diffToMonday);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);

  const start = monday.toISOString().slice(0, 10);
  const end = sunday.toISOString().slice(0, 10);

  // ISO week number for deterministic review document ID
  const jan1 = new Date(Date.UTC(monday.getUTCFullYear(), 0, 1));
  const days = Math.floor((monday.getTime() - jan1.getTime()) / 86400000);
  const weekNum = Math.ceil((days + jan1.getUTCDay() + 1) / 7);
  const id = `${monday.getUTCFullYear()}-W${String(weekNum).padStart(2, '0')}`;

  return { start, end, id };
}

export function getMonthBounds(ym = todayISO().slice(0, 7)): {
  ym: string;
  start: string;
  end: string;
  daysInMonth: number;
  dates: string[];
  label: string;
} {
  const [y, m] = ym.split('-').map(Number);
  const year = y || new Date().getFullYear();
  const month = m || new Date().getMonth() + 1;
  const startDt = new Date(Date.UTC(year, month - 1, 1));
  const endDt = new Date(Date.UTC(year, month, 0));
  const daysInMonth = endDt.getUTCDate();
  const normYm = `${year}-${String(month).padStart(2, '0')}`;
  const dates: string[] = [];
  for (let day = 1; day <= daysInMonth; day++) {
    dates.push(`${normYm}-${String(day).padStart(2, '0')}`);
  }
  const label = startDt.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return {
    ym: normYm,
    start: dates[0],
    end: dates[dates.length - 1],
    daysInMonth,
    dates,
    label,
  };
}

export function shiftMonthYM(ym: string, deltaMonths: number): string {
  const [y, m] = ym.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + deltaMonths, 1));
  return dt.toISOString().slice(0, 7);
}

export function daysUntil(targetIso: string, fromIso = todayISO()): number {
  const [ty, tm, td] = targetIso.split('-').map(Number);
  const [fy, fm, fd] = fromIso.split('-').map(Number);
  if (!ty || !fy) return 0;
  const target = Date.UTC(ty, tm - 1, td);
  const from = Date.UTC(fy, fm - 1, fd);
  return Math.ceil((target - from) / 86400000);
}

export function formatShortDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function formatMinutes(mins: number): string {
  const safe = Math.max(0, Math.round(mins));
  if (safe < 60) return `${safe}m`;
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function isDateInRange(dateStr: string, range: DateRangeKey, endIso = todayISO()): boolean {
  if (range === 'all') return true;
  const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
  const startIso = shiftDaysISO(endIso, -(days - 1));
  return dateStr >= startIso && dateStr <= endIso;
}

export function computeHabitStreak(completedDates: string[], today = todayISO()): number {
  if (!completedDates.length) return 0;
  const set = new Set(completedDates);
  let cursor = set.has(today) ? today : shiftDaysISO(today, -1);
  let streak = 0;
  while (set.has(cursor)) {
    streak++;
    cursor = shiftDaysISO(cursor, -1);
  }
  return streak;
}

export function computeLongestHabitStreak(completedDates: string[]): number {
  if (!completedDates.length) return 0;
  const sorted = [...new Set(completedDates)].sort();
  let best = 1;
  let current = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (shiftDaysISO(sorted[i - 1], 1) === sorted[i]) {
      current++;
      if (current > best) best = current;
    } else {
      current = 1;
    }
  }
  return best;
}

export function computeStudyStreak(
  sessions: StudySession[],
  focusSessions: FocusSession[],
  today = todayISO()
): number {
  const activeDates = new Set<string>();
  for (const s of sessions) activeDates.add(s.date);
  for (const f of focusSessions) {
    if (f.completed) activeDates.add(f.date);
  }
  if (activeDates.size === 0) return 0;
  let cursor = activeDates.has(today) ? today : shiftDaysISO(today, -1);
  let streak = 0;
  while (activeDates.has(cursor)) {
    streak++;
    cursor = shiftDaysISO(cursor, -1);
  }
  return streak;
}

export function computeHabitRateForWindow(habits: Habit[], dates: string[]): number {
  const active = habits.filter((h) => !h.archived);
  if (active.length === 0 || dates.length === 0) return 0;
  const dateSet = new Set(dates);
  let totalExpected = 0;
  let totalCompleted = 0;
  for (const habit of active) {
    const expectedForWindow =
      dates.length === 7
        ? habit.targetPerWeek
        : Math.max(1, Math.round((habit.targetPerWeek / 7) * dates.length));
    totalExpected += expectedForWindow;
    const hits = habit.completedDates.filter((d) => dateSet.has(d)).length;
    totalCompleted += Math.min(expectedForWindow, hits);
  }
  if (totalExpected === 0) return 0;
  return Math.min(100, Math.round((totalCompleted / totalExpected) * 100));
}

export function computeWeeklyAggregate(
  weekStart: string,
  weekEnd: string,
  studySessions: StudySession[],
  focusSessions: FocusSession[],
  tasks: TaskItem[],
  habits: Habit[],
  distractions: DistractionLog[],
  readingMockAttempts: ReadingMockAttempt[] = [],
  listeningMockAttempts: ListeningMockAttempt[] = [],
  readingAttempts: ReadingAttempt[] = [],
  mockTests: MockTest[] = []
) {
  const inWeek = (d: string) => d >= weekStart && d <= weekEnd;
  const weekStudy = studySessions.filter((s) => inWeek(s.date));
  const totalStudyMins = weekStudy.reduce((acc, s) => acc + s.durationMins, 0);
  const totalFocusMins = focusSessions
    .filter((f) => f.completed && inWeek(f.date))
    .reduce((acc, f) => acc + f.durationMins, 0);
  const tasksCompleted = tasks.filter(
    (t) => t.status === 'completed' && inWeek(t.dueDate)
  ).length;
  const weekDates = getLastNDays(7, weekEnd);
  const habitRate = computeHabitRateForWindow(habits, weekDates);
  const weekDistractions = distractions.filter((d) => inWeek(d.date));
  const distractionsCount = weekDistractions.filter((d) => !d.resisted).length;
  const resistedCount = weekDistractions.filter((d) => d.resisted).length;
  const minsLost = weekDistractions
    .filter((d) => !d.resisted)
    .reduce((acc, d) => acc + d.minutesLost, 0);

  const rMocks = readingMockAttempts.filter((a) => inWeek(a.date));
  const lMocks = listeningMockAttempts.filter((a) => inWeek(a.date));
  const rPassages = readingAttempts.filter((a) => inWeek(a.date));
  const manualMocks = mockTests.filter((m) => inWeek(m.date));

  const activeDays = new Set<string>();
  for (const s of weekStudy) activeDays.add(s.date);
  for (const f of focusSessions) {
    if (f.completed && inWeek(f.date)) activeDays.add(f.date);
  }

  return {
    totalStudyMins,
    totalFocusMins,
    tasksCompleted,
    habitRate,
    distractionsCount,
    resistedCount,
    minsLost,
    activeDaysCount: activeDays.size,
    readingMocksCount: rMocks.length,
    listeningMocksCount: lMocks.length,
    readingPassagesCount: rPassages.length,
    manualMocksCount: manualMocks.length,
    skillDist: computeSkillDistribution(weekStudy),
  };
}

export function computeMonthlyAggregate(
  ym: string,
  studySessions: StudySession[],
  focusSessions: FocusSession[],
  tasks: TaskItem[],
  habits: Habit[],
  distractions: DistractionLog[],
  readingMockAttempts: ReadingMockAttempt[],
  listeningMockAttempts: ListeningMockAttempt[],
  readingAttempts: ReadingAttempt[],
  mockTests: MockTest[]
) {
  const bounds = getMonthBounds(ym);
  const inMonth = (d: string) => d >= bounds.start && d <= bounds.end;

  const monthStudy = studySessions.filter((s) => inMonth(s.date));
  const totalStudyMins = monthStudy.reduce((acc, s) => acc + s.durationMins, 0);
  const monthFocus = focusSessions.filter((f) => f.completed && inMonth(f.date));
  const totalFocusMins = monthFocus.reduce((acc, f) => acc + f.durationMins, 0);
  const tasksCompleted = tasks.filter(
    (t) => t.status === 'completed' && inMonth(t.dueDate)
  ).length;
  const habitRate = computeHabitRateForWindow(habits, bounds.dates);

  const monthDist = distractions.filter((d) => inMonth(d.date));
  const resistedCount = monthDist.filter((d) => d.resisted).length;
  const succumbedCount = monthDist.filter((d) => !d.resisted).length;
  const minsLost = monthDist
    .filter((d) => !d.resisted)
    .reduce((acc, d) => acc + d.minutesLost, 0);

  const rMocks = readingMockAttempts.filter((a) => inMonth(a.date));
  const lMocks = listeningMockAttempts.filter((a) => inMonth(a.date));
  const rPassages = readingAttempts.filter((a) => inMonth(a.date));
  const manualMocks = mockTests.filter((m) => inMonth(m.date));

  const studyByDay: Record<string, number> = {};
  for (const s of monthStudy) {
    studyByDay[s.date] = (studyByDay[s.date] ?? 0) + s.durationMins;
  }
  const activeDates = Object.keys(studyByDay);
  for (const f of monthFocus) {
    if (!studyByDay[f.date]) activeDates.push(f.date);
  }
  const uniqueActiveDays = new Set(activeDates).size;
  const peakEntry = Object.entries(studyByDay).sort((a, b) => b[1] - a[1])[0] ?? null;

  const avgStudyPerActiveDay =
    uniqueActiveDays > 0 ? Math.round(totalStudyMins / uniqueActiveDays) : 0;

  const avgQuality =
    monthStudy.length > 0
      ? monthStudy.reduce((acc, s) => acc + s.quality, 0) / monthStudy.length
      : null;

  const allBands = [
    ...rMocks.map((a) => a.band),
    ...lMocks.map((a) => a.band),
    ...manualMocks.map((m) => m.overall),
  ];
  const avgBandInMonth =
    allBands.length > 0
      ? allBands.reduce((acc, b) => acc + b, 0) / allBands.length
      : null;

  return {
    ...bounds,
    totalStudyMins,
    totalFocusMins,
    tasksCompleted,
    habitRate,
    resistedCount,
    succumbedCount,
    resistanceRate:
      monthDist.length > 0 ? Math.round((resistedCount / monthDist.length) * 100) : null,
    minsLost,
    readingMocksCount: rMocks.length,
    listeningMocksCount: lMocks.length,
    readingPassagesCount: rPassages.length,
    manualMocksCount: manualMocks.length,
    uniqueActiveDays,
    peakDay: peakEntry ? { date: peakEntry[0], mins: peakEntry[1] } : null,
    avgStudyPerActiveDay,
    avgQuality,
    avgBandInMonth,
    skillDist: computeSkillDistribution(monthStudy),
  };
}

export function computeSkillDistribution(sessions: StudySession[]): Record<StudySkill, number> {
  const map: Record<StudySkill, number> = {
    Listening: 0,
    Reading: 0,
    Writing: 0,
    Speaking: 0,
    Vocabulary: 0,
    Grammar: 0,
  };
  for (const s of sessions) {
    if (map[s.skill] !== undefined) {
      map[s.skill] += s.durationMins;
    }
  }
  return map;
}

export interface UnifiedAssessmentPoint {
  id: string;
  source: 'full-mock' | 'reading-cdi' | 'listening-cdi' | 'reading-passage';
  title: string;
  date: string;
  band: number;
  listening?: number;
  reading?: number;
  writing?: number;
  speaking?: number;
  detail: string;
}

export function buildIeltsAssessments(params: {
  mockTests: MockTest[];
  readingMockAttempts: ReadingMockAttempt[];
  listeningMockAttempts: ListeningMockAttempt[];
  readingAttempts: ReadingAttempt[];
}): UnifiedAssessmentPoint[] {
  const points: UnifiedAssessmentPoint[] = [];

  for (const m of params.mockTests) {
    points.push({
      id: `mock-${m.id}`,
      source: 'full-mock',
      title: m.title,
      date: m.date,
      band: m.overall,
      listening: m.listening,
      reading: m.reading,
      writing: m.writing,
      speaking: m.speaking,
      detail: `L ${m.listening.toFixed(1)} · R ${m.reading.toFixed(1)} · W ${m.writing.toFixed(1)} · S ${m.speaking.toFixed(1)}`,
    });
  }

  for (const r of params.readingMockAttempts) {
    points.push({
      id: `rcdi-${r.id}`,
      source: 'reading-cdi',
      title: r.mockTitle,
      date: r.date,
      band: r.band,
      reading: r.band,
      detail: `Reading CDI · ${r.score}/${r.total} (${r.mode})`,
    });
  }

  for (const l of params.listeningMockAttempts) {
    points.push({
      id: `lcdi-${l.id}`,
      source: 'listening-cdi',
      title: l.mockTitle,
      date: l.date,
      band: l.band,
      listening: l.band,
      detail: `Listening CDI · ${l.score}/${l.total} (${l.mode})`,
    });
  }

  for (const p of params.readingAttempts) {
    points.push({
      id: `rp-${p.id}`,
      source: 'reading-passage',
      title: p.passageTitle,
      date: p.date,
      band: p.band,
      reading: p.band,
      detail: `Passage Part ${p.passagePart} · ${p.score}/${p.total}`,
    });
  }

  return points.sort((a, b) => a.date.localeCompare(b.date));
}

export interface SkillBandSummary {
  skill: IeltsSkill;
  latestBand: number | null;
  bestBand: number | null;
  avgBand: number | null;
  assessmentsCount: number;
  studyMins: number;
}

export function computeSkillComparison(params: {
  mockTests: MockTest[];
  readingMockAttempts: ReadingMockAttempt[];
  listeningMockAttempts: ListeningMockAttempt[];
  studySessions: StudySession[];
}): SkillBandSummary[] {
  const sortedMocks = [...params.mockTests].sort((a, b) => b.date.localeCompare(a.date));
  const sortedReadingCdi = [...params.readingMockAttempts].sort((a, b) =>
    b.date.localeCompare(a.date)
  );
  const sortedListeningCdi = [...params.listeningMockAttempts].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const studyDist = computeSkillDistribution(params.studySessions);

  const buildForSkill = (
    skill: IeltsSkill,
    datedEntries: Array<{ date: string; band: number }>
  ): SkillBandSummary => {
    const ordered = [...datedEntries].sort((a, b) => b.date.localeCompare(a.date));
    if (ordered.length === 0) {
      return {
        skill,
        latestBand: null,
        bestBand: null,
        avgBand: null,
        assessmentsCount: 0,
        studyMins: studyDist[skill],
      };
    }
    const latestBand = ordered[0].band;
    const bestBand = Math.max(...ordered.map((x) => x.band));
    const avgBand =
      Math.round((ordered.reduce((acc, x) => acc + x.band, 0) / ordered.length) * 10) / 10;
    return {
      skill,
      latestBand,
      bestBand,
      avgBand,
      assessmentsCount: ordered.length,
      studyMins: studyDist[skill],
    };
  };

  return [
    buildForSkill('Listening', [
      ...sortedMocks.map((m) => ({ date: m.date, band: m.listening })),
      ...sortedListeningCdi.map((l) => ({ date: l.date, band: l.band })),
    ]),
    buildForSkill('Reading', [
      ...sortedMocks.map((m) => ({ date: m.date, band: m.reading })),
      ...sortedReadingCdi.map((r) => ({ date: r.date, band: r.band })),
    ]),
    buildForSkill(
      'Writing',
      sortedMocks.map((m) => ({ date: m.date, band: m.writing }))
    ),
    buildForSkill(
      'Speaking',
      sortedMocks.map((m) => ({ date: m.date, band: m.speaking }))
    ),
  ];
}

export function computeCurrentBandOverview(params: {
  mockTests: MockTest[];
  readingMockAttempts: ReadingMockAttempt[];
  listeningMockAttempts: ListeningMockAttempt[];
}): {
  displayBand: number | null;
  sourceLabel: string;
  latestListening: number | null;
  latestReading: number | null;
  latestWriting: number | null;
  latestSpeaking: number | null;
} {
  const sortedMocks = [...params.mockTests].sort((a, b) => b.date.localeCompare(a.date));
  const sortedReadingCdi = [...params.readingMockAttempts].sort((a, b) =>
    b.date.localeCompare(a.date)
  );
  const sortedListeningCdi = [...params.listeningMockAttempts].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const latestMock = sortedMocks[0] ?? null;
  const latestR = sortedReadingCdi[0] ?? null;
  const latestL = sortedListeningCdi[0] ?? null;

  const latestListening =
    latestL && (!latestMock || latestL.date >= latestMock.date)
      ? latestL.band
      : latestMock?.listening ?? null;
  const latestReading =
    latestR && (!latestMock || latestR.date >= latestMock.date)
      ? latestR.band
      : latestMock?.reading ?? null;
  const latestWriting = latestMock?.writing ?? null;
  const latestSpeaking = latestMock?.speaking ?? null;

  if (latestMock && (!latestR || latestMock.date >= latestR.date) && (!latestL || latestMock.date >= latestL.date)) {
    return {
      displayBand: latestMock.overall,
      sourceLabel: `${latestMock.title} · ${formatShortDate(latestMock.date)}`,
      latestListening,
      latestReading,
      latestWriting,
      latestSpeaking,
    };
  }

  const available = [latestListening, latestReading, latestWriting, latestSpeaking].filter(
    (v): v is number => v !== null
  );
  if (available.length === 0) {
    return {
      displayBand: null,
      sourceLabel: 'No mock test or CDI mock logged yet',
      latestListening: null,
      latestReading: null,
      latestWriting: null,
      latestSpeaking: null,
    };
  }

  const avg = available.reduce((a, b) => a + b, 0) / available.length;
  const rounded = Math.round(avg * 2) / 2;
  const parts: string[] = [];
  if (latestL) parts.push(`L ${latestL.band.toFixed(1)}`);
  if (latestR) parts.push(`R ${latestR.band.toFixed(1)}`);
  if (latestMock) parts.push(`Mock ${latestMock.overall.toFixed(1)}`);
  return {
    displayBand: rounded,
    sourceLabel:
      available.length === 4
        ? `Combined L/R/W/S (${parts.join(' · ')})`
        : `Estimated from ${available.length}/4 skills (${parts.join(' · ')})`,
    latestListening,
    latestReading,
    latestWriting,
    latestSpeaking,
  };
}

export interface ActivityFeedItem {
  id: string;
  type:
    | 'study'
    | 'mock'
    | 'reading-mock'
    | 'reading-passage'
    | 'listening-mock'
    | 'article-read'
    | 'vocab'
    | 'focus'
    | 'task'
    | 'habit'
    | 'distraction'
    | 'goal'
    | 'review';
  title: string;
  subtitle: string;
  date: string;
  badgeText: string;
  section: NavSection;
}

export function buildUnifiedActivityFeed(params: {
  studySessions: StudySession[];
  mockTests: MockTest[];
  readingMockAttempts: ReadingMockAttempt[];
  readingAttempts: ReadingAttempt[];
  listeningMockAttempts: ListeningMockAttempt[];
  focusSessions: FocusSession[];
  tasks: TaskItem[];
  habits: Habit[];
  distractions: DistractionLog[];
  goals: GoalItem[];
  weeklyReviews: WeeklyReview[];
  articleLogs?: ArticleReadingLog[];
  vocabCards?: VocabCardItem[];
}): ActivityFeedItem[] {
  const items: ActivityFeedItem[] = [];

  for (const r of params.readingMockAttempts) {
    items.push({
      id: `rmock-${r.id}`,
      type: 'reading-mock',
      title: `Full Reading Mock: ${r.mockTitle}`,
      subtitle: `Band ${r.band.toFixed(1)} · ${r.score}/${r.total} (P1:${r.p1Score} P2:${r.p2Score} P3:${r.p3Score}) · ${r.mode}`,
      date: r.date,
      badgeText: `Band ${r.band.toFixed(1)}`,
      section: 'reading',
    });
  }

  for (const p of params.readingAttempts) {
    items.push({
      id: `rpass-${p.id}`,
      type: 'reading-passage',
      title: `Reading Passage: ${p.passageTitle}`,
      subtitle: `Part ${p.passagePart} · Band ${p.band.toFixed(1)} · ${p.score}/${p.total} (${p.mode})`,
      date: p.date,
      badgeText: `Band ${p.band.toFixed(1)}`,
      section: 'reading',
    });
  }

  for (const l of params.listeningMockAttempts) {
    items.push({
      id: `lmock-${l.id}`,
      type: 'listening-mock',
      title: `Listening Mock: ${l.mockTitle}`,
      subtitle: `Band ${l.band.toFixed(1)} · ${l.score}/${l.total} (P1:${l.p1Score} P2:${l.p2Score} P3:${l.p3Score} P4:${l.p4Score})`,
      date: l.date,
      badgeText: `Band ${l.band.toFixed(1)}`,
      section: 'listening',
    });
  }

  for (const m of params.mockTests) {
    items.push({
      id: `mock-${m.id}`,
      type: 'mock',
      title: `IELTS Mock: ${m.title}`,
      subtitle: `Overall ${m.overall.toFixed(1)} · L ${m.listening} / R ${m.reading} / W ${m.writing} / S ${m.speaking}`,
      date: m.date,
      badgeText: `Band ${m.overall.toFixed(1)}`,
      section: 'analytics',
    });
  }

  for (const s of params.studySessions) {
    items.push({
      id: `study-${s.id}`,
      type: 'study',
      title: `${s.skill}: ${s.topic}`,
      subtitle: `${formatMinutes(s.durationMins)} · Quality ${s.quality}/5${s.notes ? ` · ${s.notes}` : ''}`,
      date: s.date,
      badgeText: formatMinutes(s.durationMins),
      section: 'study',
    });
  }

  for (const f of params.focusSessions) {
    if (f.completed) {
      items.push({
        id: `focus-${f.id}`,
        type: 'focus',
        title: `Focus Block: ${f.label}`,
        subtitle: `${f.skill} · ${f.durationMins}m · ${f.distractionCount} interruptions`,
        date: f.date,
        badgeText: `${f.durationMins}m focus`,
        section: 'study',
      });
    }
  }

  for (const t of params.tasks) {
    if (t.status === 'completed') {
      items.push({
        id: `task-${t.id}`,
        type: 'task',
        title: `Task Completed: ${t.title}`,
        subtitle: `${t.skill} · ${t.priority} priority · Est. ${t.estimatedMins}m`,
        date: t.dueDate,
        badgeText: 'Done',
        section: 'tasks',
      });
    }
  }

  for (const h of params.habits) {
    for (const d of h.completedDates) {
      items.push({
        id: `habit-${h.id}-${d}`,
        type: 'habit',
        title: `Habit Logged: ${h.title}`,
        subtitle: `${h.category} · Target ${h.targetPerWeek}d/week`,
        date: d,
        badgeText: 'Checked',
        section: 'habits',
      });
    }
  }

  for (const d of params.distractions) {
    items.push({
      id: `dist-${d.id}`,
      type: 'distraction',
      title: d.resisted ? `Resisted Urge: ${d.trigger}` : `Distraction: ${d.trigger}`,
      subtitle: d.resisted
        ? `${d.category} · ${d.severity} severity${d.actionTaken ? ` · ${d.actionTaken}` : ''}`
        : `${d.category} · ${d.minutesLost}m lost${d.actionTaken ? ` · ${d.actionTaken}` : ''}`,
      date: d.date,
      badgeText: d.resisted ? 'Resisted' : `-${d.minutesLost}m`,
      section: 'self-control',
    });
  }

  for (const g of params.goals) {
    if (g.status === 'completed') {
      items.push({
        id: `goal-${g.id}`,
        type: 'goal',
        title: `Goal Completed: ${g.title}`,
        subtitle: `${g.currentValue}/${g.targetValue} ${g.unit} · ${g.category}`,
        date: g.deadline,
        badgeText: '100%',
        section: 'tasks',
      });
    }
  }

  for (const w of params.weeklyReviews) {
    items.push({
      id: `rev-${w.id}`,
      type: 'review',
      title: `Weekly Review Saved (${w.id})`,
      subtitle: `Study ${formatMinutes(w.totalStudyMins)} · Focus ${formatMinutes(w.totalFocusMins)} · Rating ${w.rating}/5`,
      date: w.weekEnd,
      badgeText: `${w.rating}/5`,
      section: 'weekly-review',
    });
  }

  for (const al of params.articleLogs ?? []) {
    items.push({
      id: `artlog-${al.id}`,
      type: 'article-read',
      title: `Article Read: ${al.articleTitle}`,
      subtitle: `${al.category} · Progress ${al.progressAfter}%${al.completed ? ' · Completed' : ''}`,
      date: al.date,
      badgeText: `${al.minutes}m`,
      section: 'articles',
    });
  }

  for (const vc of params.vocabCards ?? []) {
    if (!vc.id.startsWith('voc_')) {
      items.push({
        id: `vocab-${vc.id}`,
        type: 'vocab',
        title: `Vocabulary Saved: ${vc.word}`,
        subtitle: `${vc.uzbekMeaning}${vc.articleTitle ? ` · ${vc.articleTitle}` : ''}`,
        date: vc.dateAdded,
        badgeText: vc.mastery,
        section: 'articles',
      });
    }
  }

  return items.sort((a, b) => b.date.localeCompare(a.date));
}

export function buildRecentTimeline(
  studySessions: StudySession[],
  mockTests: MockTest[],
  focusSessions: FocusSession[],
  tasks: TaskItem[],
  distractions: DistractionLog[],
  goals: GoalItem[],
  readingMockAttempts: ReadingMockAttempt[] = [],
  listeningMockAttempts: ListeningMockAttempt[] = [],
  readingAttempts: ReadingAttempt[] = [],
  articleLogs: ArticleReadingLog[] = []
): ActivityFeedItem[] {
  return buildUnifiedActivityFeed({
    studySessions,
    mockTests,
    readingMockAttempts,
    readingAttempts,
    listeningMockAttempts,
    focusSessions,
    tasks,
    habits: [],
    distractions,
    goals,
    weeklyReviews: [],
    articleLogs,
  }).slice(0, 12);
}

export interface DataInsight {
  id: string;
  label: string;
  detail: string;
  tone: 'neutral' | 'positive' | 'caution';
}

export function deriveGroundedInsights(params: {
  studySessions: StudySession[];
  mockTests: MockTest[];
  readingMockAttempts?: ReadingMockAttempt[];
  listeningMockAttempts?: ListeningMockAttempt[];
  habits: Habit[];
  distractions: DistractionLog[];
  targetBand: number;
}): DataInsight[] {
  const {
    studySessions,
    mockTests,
    readingMockAttempts = [],
    listeningMockAttempts = [],
    habits,
    distractions,
    targetBand,
  } = params;
  const insights: DataInsight[] = [];

  const skillComparison = computeSkillComparison({
    mockTests,
    readingMockAttempts,
    listeningMockAttempts,
    studySessions,
  }).filter((s) => s.latestBand !== null);

  if (skillComparison.length > 0) {
    const weakest = skillComparison.reduce((min, cur) =>
      (cur.latestBand ?? 9) < (min.latestBand ?? 9) ? cur : min
    );
    const strongest = skillComparison.reduce((max, cur) =>
      (cur.latestBand ?? 0) > (max.latestBand ?? 0) ? cur : max
    );
    const weakBand = weakest.latestBand ?? 0;
    const gap = Math.max(0, targetBand - weakBand);

    insights.push({
      id: 'weakest-skill',
      label: `Priority Skill Gap: ${weakest.skill} (${weakBand.toFixed(1)})`,
      detail:
        gap > 0
          ? `${weakest.skill} trails your ${targetBand.toFixed(1)} target by ${gap.toFixed(1)} bands (${formatMinutes(weakest.studyMins)} study logged). Strongest section: ${strongest.skill} at ${(strongest.latestBand ?? 0).toFixed(1)}.`
          : `All assessed skills meet or exceed Band ${targetBand.toFixed(1)}. Highest section: ${strongest.skill} (${(strongest.latestBand ?? 0).toFixed(1)}).`,
      tone: gap > 0 ? 'caution' : 'positive',
    });
  }

  if (readingMockAttempts.length > 0 || listeningMockAttempts.length > 0) {
    const avgR =
      readingMockAttempts.length > 0
        ? readingMockAttempts.reduce((a, b) => a + b.band, 0) / readingMockAttempts.length
        : null;
    const avgL =
      listeningMockAttempts.length > 0
        ? listeningMockAttempts.reduce((a, b) => a + b.band, 0) / listeningMockAttempts.length
        : null;
    const parts: string[] = [];
    if (avgR !== null) parts.push(`Reading CDI avg ${avgR.toFixed(1)} (${readingMockAttempts.length} mocks)`);
    if (avgL !== null) parts.push(`Listening CDI avg ${avgL.toFixed(1)} (${listeningMockAttempts.length} mocks)`);
    insights.push({
      id: 'cdi-readiness',
      label: 'CDI Full Mock Readiness',
      detail: parts.join(' · '),
      tone: 'positive',
    });
  }

  if (distractions.length > 0) {
    const resisted = distractions.filter((d) => d.resisted).length;
    const rate = Math.round((resisted / distractions.length) * 100);
    const byCategory = new Map<string, number>();
    for (const d of distractions) {
      if (!d.resisted) {
        byCategory.set(d.category, (byCategory.get(d.category) ?? 0) + d.minutesLost);
      }
    }
    const topCategory = [...byCategory.entries()].sort((a, b) => b[1] - a[1])[0];
    insights.push({
      id: 'self-control-rate',
      label: `Urge Resistance Rate: ${rate}%`,
      detail: topCategory
        ? `Top unresisted time drain: ${topCategory[0]} (${topCategory[1]}m lost across ${distractions.length} logs).`
        : `You resisted ${resisted} of ${distractions.length} logged distractions.`,
      tone: rate >= 70 ? 'positive' : 'caution',
    });
  }

  const activeHabits = habits.filter((h) => !h.archived);
  if (activeHabits.length > 0) {
    const weekDates = getLastNDays(7);
    const rate = computeHabitRateForWindow(activeHabits, weekDates);
    insights.push({
      id: 'habit-consistency',
      label: `7-Day Habit Completion: ${rate}%`,
      detail: `Measured across ${activeHabits.length} active discipline habits over the past 7 days.`,
      tone: rate >= 75 ? 'positive' : 'neutral',
    });
  }

  if (studySessions.length > 0) {
    const avgQuality =
      studySessions.reduce((acc, s) => acc + s.quality, 0) / studySessions.length;
    insights.push({
      id: 'study-quality',
      label: `Average Study Quality: ${avgQuality.toFixed(1)} / 5.0`,
      detail: `Calculated from ${studySessions.length} saved study sessions totaling ${formatMinutes(studySessions.reduce((a, b) => a + b.durationMins, 0))}.`,
      tone: avgQuality >= 4 ? 'positive' : 'neutral',
    });
  }

  return insights;
}
