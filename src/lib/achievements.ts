import {
  DistractionLog,
  FocusSession,
  GoalItem,
  Habit,
  ListeningMockAttempt,
  MockTest,
  ReadingAttempt,
  ReadingMockAttempt,
  StudySession,
  TaskItem,
  WeeklyReview,
} from '../types/ielts';
import { computeHabitStreak, computeLongestHabitStreak, computeStudyStreak, todayISO } from './analytics';

export type AchievementCategory = 'Study' | 'Focus & Discipline' | 'IELTS Mastery' | 'Execution';

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  current: number;
  target: number;
  unit: string;
  pct: number;
  unlocked: boolean;
}

export function computeAchievements(params: {
  studySessions: StudySession[];
  focusSessions: FocusSession[];
  habits: Habit[];
  distractions: DistractionLog[];
  tasks: TaskItem[];
  goals: GoalItem[];
  mockTests: MockTest[];
  readingAttempts: ReadingAttempt[];
  readingMockAttempts: ReadingMockAttempt[];
  listeningMockAttempts: ListeningMockAttempt[];
  weeklyReviews: WeeklyReview[];
  targetBand: number;
}): AchievementBadge[] {
  const today = todayISO();
  const totalStudyMins = params.studySessions.reduce((acc, s) => acc + s.durationMins, 0);
  const completedFocus = params.focusSessions.filter((f) => f.completed);
  const unbrokenFocus = completedFocus.filter((f) => f.distractionCount === 0).length;
  const resistedUrges = params.distractions.filter((d) => d.resisted).length;
  const completedTasks = params.tasks.filter((t) => t.status === 'completed').length;
  const completedGoals = params.goals.filter((g) => g.status === 'completed').length;
  const studyStreak = computeStudyStreak(params.studySessions, params.focusSessions, today);

  const bestHabitStreak = params.habits.reduce((mx, h) => {
    const s = Math.max(computeHabitStreak(h.completedDates, today), computeLongestHabitStreak(h.completedDates));
    return Math.max(mx, s);
  }, 0);

  const totalFullMocks =
    params.readingMockAttempts.length +
    params.listeningMockAttempts.length +
    params.mockTests.length;

  const peakBand = Math.max(
    0,
    ...params.mockTests.map((m) => m.overall),
    ...params.readingMockAttempts.map((r) => r.band),
    ...params.listeningMockAttempts.map((l) => l.band)
  );

  const make = (
    id: string,
    title: string,
    description: string,
    category: AchievementCategory,
    current: number,
    target: number,
    unit: string
  ): AchievementBadge => {
    const clampedCurrent = Math.max(0, current);
    const pct = Math.min(100, Math.round((clampedCurrent / Math.max(1, target)) * 100));
    return {
      id,
      title,
      description,
      category,
      current: Math.min(clampedCurrent, target),
      target,
      unit,
      pct,
      unlocked: clampedCurrent >= target,
    };
  };

  return [
    // Study Volume
    make(
      'study-1h',
      'First Study Hour',
      'Log 60 cumulative minutes of deliberate IELTS study.',
      'Study',
      totalStudyMins,
      60,
      'mins'
    ),
    make(
      'study-10h',
      '10-Hour Foundation',
      'Accumulate 600 minutes across Reading, Listening, Writing, or Speaking.',
      'Study',
      totalStudyMins,
      600,
      'mins'
    ),
    make(
      'study-50h',
      '50-Hour Scholar',
      'Reach 3,000 logged study minutes across the platform.',
      'Study',
      totalStudyMins,
      3000,
      'mins'
    ),
    make(
      'streak-7d',
      '7-Day Study Streak',
      'Study or complete deep focus for 7 consecutive days.',
      'Study',
      studyStreak,
      7,
      'days'
    ),

    // Focus & Discipline
    make(
      'focus-first',
      'Deep Work Initiated',
      'Complete your first timed Deep Focus or Pomodoro block.',
      'Focus & Discipline',
      completedFocus.length,
      1,
      'blocks'
    ),
    make(
      'focus-unbroken-5',
      'Unbroken Focus (5x)',
      'Finish 5 focus blocks with zero logged interruptions.',
      'Focus & Discipline',
      unbrokenFocus,
      5,
      'blocks'
    ),
    make(
      'resist-10',
      'Iron Willpower',
      'Log 10 resisted distraction urges in Self-Control.',
      'Focus & Discipline',
      resistedUrges,
      10,
      'urges'
    ),
    make(
      'habit-streak-14',
      '14-Day Habit Discipline',
      'Maintain any discipline habit for 14 consecutive days.',
      'Focus & Discipline',
      bestHabitStreak,
      14,
      'days'
    ),

    // IELTS Mastery
    make(
      'cdi-reading-1',
      'Reading CDI Initiated',
      'Complete a standalone Reading passage or Full Reading Mock.',
      'IELTS Mastery',
      params.readingAttempts.length + params.readingMockAttempts.length,
      1,
      'tests'
    ),
    make(
      'cdi-listening-1',
      'Listening CDI Initiated',
      'Complete a full 4-part IELTS Listening CDI Mock test.',
      'IELTS Mastery',
      params.listeningMockAttempts.length,
      1,
      'mocks'
    ),
    make(
      'mocks-5',
      'Mock Veteran (5x)',
      'Complete 5 full IELTS mocks across Reading CDI, Listening CDI, or Manual Mocks.',
      'IELTS Mastery',
      totalFullMocks,
      5,
      'mocks'
    ),
    make(
      'band-75',
      'Band 7.5+ Benchmark',
      'Achieve a 7.5+ Band score on any full mock or CDI mock.',
      'IELTS Mastery',
      Math.round(peakBand * 10),
      75,
      'band x10'
    ),
    make(
      'band-target',
      `Target Band ${params.targetBand.toFixed(1)}`,
      `Reach or surpass your configured target Band ${params.targetBand.toFixed(1)}.`,
      'IELTS Mastery',
      Math.round(peakBand * 10),
      Math.round(params.targetBand * 10),
      'band x10'
    ),

    // Execution & Consistency
    make(
      'tasks-10',
      'Execution Engine',
      'Complete 10 preparation tasks in your queue.',
      'Execution',
      completedTasks,
      10,
      'tasks'
    ),
    make(
      'goal-1',
      'Milestone Achiever',
      'Complete at least 1 long-term study goal.',
      'Execution',
      completedGoals,
      1,
      'goals'
    ),
    make(
      'review-1',
      'Weekly Strategist',
      'Save your first Weekly Review retrospective.',
      'Execution',
      params.weeklyReviews.length,
      1,
      'reviews'
    ),
  ];
}
