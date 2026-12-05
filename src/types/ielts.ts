export type IeltsSkill = 'Listening' | 'Reading' | 'Writing' | 'Speaking';
export type StudySkill = IeltsSkill | 'Vocabulary' | 'Grammar';
export type TaskSkill = IeltsSkill | 'General';

export type NavSection =
  | 'overview'
  | 'articles'
  | 'reading'
  | 'listening'
  | 'study'
  | 'tasks'
  | 'habits'
  | 'self-control'
  | 'analytics'
  | 'weekly-review'
  | 'activity'
  | 'settings';

export type ReadingMode = 'practice' | 'exam';

export type DashboardWidgetId =
  | 'productivity-overview'
  | 'ielts-performance'
  | 'weekly-chart'
  | 'upcoming-tasks'
  | 'habit-pulse'
  | 'focus-self-control'
  | 'goal-progression'
  | 'activity-timeline';

export type DateRangeKey = '7d' | '30d' | '90d' | 'all';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  targetBand: number;
  examDate: string; // YYYY-MM-DD
  dailyStudyGoalMins: number;
  dailyFocusGoalMins: number;
  theme: 'dark' | 'light';
  widgetOrder: DashboardWidgetId[];
  hiddenWidgets: DashboardWidgetId[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudySession {
  id: string;
  userId: string;
  skill: StudySkill;
  topic: string;
  durationMins: number;
  date: string; // YYYY-MM-DD
  quality: number; // 1..5
  notes: string;
  sourceFocusId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MockTest {
  id: string;
  userId: string;
  title: string;
  date: string; // YYYY-MM-DD
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  overall: number;
  notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Habit {
  id: string;
  userId: string;
  title: string;
  category: 'IELTS' | 'Mindset' | 'Health' | 'Discipline';
  targetPerWeek: number;
  completedDates: string[];
  archived: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TaskItem {
  id: string;
  userId: string;
  title: string;
  skill: TaskSkill;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  status: 'todo' | 'in_progress' | 'completed';
  estimatedMins: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FocusSession {
  id: string;
  userId: string;
  label: string;
  skill: TaskSkill;
  durationMins: number;
  date: string;
  completed: boolean;
  distractionCount: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DistractionLog {
  id: string;
  userId: string;
  trigger: string;
  category: 'Social Media' | 'Notifications' | 'Procrastination' | 'Environment' | 'Fatigue';
  severity: 'low' | 'medium' | 'high';
  minutesLost: number;
  resisted: boolean;
  date: string;
  actionTaken: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GoalItem {
  id: string;
  userId: string;
  title: string;
  category: 'Band Target' | 'Vocabulary' | 'Practice Volume' | 'Discipline';
  currentValue: number;
  targetValue: number;
  unit: string;
  deadline: string;
  status: 'active' | 'completed';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface WeeklyReview {
  id: string;
  userId: string;
  weekStart: string;
  weekEnd: string;
  totalStudyMins: number;
  totalFocusMins: number;
  tasksCompleted: number;
  habitRate: number;
  distractionsCount: number;
  wins: string;
  bottlenecks: string;
  nextWeekFocus: string;
  rating: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ReadingAttempt {
  id: string;
  userId: string;
  passageId: string;
  passageTitle: string;
  passagePart: 1 | 2 | 3;
  mode: ReadingMode;
  score: number;
  total: number;
  band: number;
  durationSecs: number;
  date: string; // YYYY-MM-DD
  answers: Record<string, string>;
  wrongIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ReadingMockAttempt {
  id: string;
  userId: string;
  mockId: string;
  mockTitle: string;
  mode: ReadingMode;
  score: number;
  total: number;
  p1Score: number;
  p2Score: number;
  p3Score: number;
  band: number;
  durationSecs: number;
  date: string; // YYYY-MM-DD
  answers: Record<string, string>;
  wrongIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ListeningMockAttempt {
  id: string;
  userId: string;
  mockId: string;
  mockTitle: string;
  mode: ReadingMode;
  score: number;
  total: number;
  p1Score: number;
  p2Score: number;
  p3Score: number;
  p4Score: number;
  band: number;
  durationSecs: number;
  date: string; // YYYY-MM-DD
  answers: Record<string, string>;
  wrongIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type HighlightColor = 'amber' | 'violet' | 'emerald' | 'blue';
export type ArticleLevel = 'B1' | 'B2' | 'B2–C1' | 'C1' | 'C2' | 'IELTS';
export type ArticleSourceType = 'pdf' | 'docx' | 'txt' | 'manual';
export type VocabMastery = 'new' | 'learning' | 'mastered';

export interface ArticleHighlight {
  id: string;
  paragraphIndex: number;
  text: string;
  color: HighlightColor;
  note: string;
  createdDate: string;
}

export interface ArticleBookmark {
  id: string;
  paragraphIndex: number;
  excerpt: string;
  label: string;
  createdDate: string;
}

export interface ArticleCollocation {
  phrase: string;
  meaning: string;
}

export interface ArticlePrompt {
  type: 'speaking' | 'writing';
  label: string;
  question: string;
}

export interface ArticleComprehension {
  summary: string;
  mainIdeas: string[];
  notes: string;
  promptResponses: Record<string, string>;
  understanding: number; // 0 (unrated) .. 5
}

export interface ArticleItem {
  id: string;
  userId: string;
  title: string;
  subtitle: string;
  category: string;
  level: ArticleLevel;
  sourceType: ArticleSourceType;
  pdfUrl: string;
  paragraphs: string[];
  collocations: ArticleCollocation[];
  prompts: ArticlePrompt[];
  highlights: ArticleHighlight[];
  bookmarks: ArticleBookmark[];
  comprehension: ArticleComprehension;
  wordCount: number;
  estimatedMins: number;
  readingProgress: number; // 0..100
  timeSpentMins: number;
  favorite: boolean;
  completed: boolean;
  isBuiltIn: boolean;
  addedDate: string; // YYYY-MM-DD
  lastReadDate: string; // '' or YYYY-MM-DD
  completedDate: string; // '' or YYYY-MM-DD
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface VocabCardItem {
  id: string;
  userId: string;
  articleId: string;
  articleTitle: string;
  word: string;
  partOfSpeech: string;
  phonetic: string;
  uzbekMeaning: string;
  englishDefinition: string;
  synonyms: string[];
  exampleSentence: string;
  mastery: VocabMastery;
  reviewCount: number;
  dateAdded: string; // YYYY-MM-DD
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ArticleReadingLog {
  id: string;
  userId: string;
  articleId: string;
  articleTitle: string;
  category: string;
  minutes: number;
  progressAfter: number;
  completed: boolean;
  date: string; // YYYY-MM-DD
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

export interface BackupPayload {
  version: string;
  exportedAt: string;
  profile: Partial<UserProfile>;
  studySessions: Omit<StudySession, 'createdAt' | 'updatedAt'>[];
  mockTests: Omit<MockTest, 'createdAt' | 'updatedAt'>[];
  habits: Omit<Habit, 'createdAt' | 'updatedAt'>[];
  tasks: Omit<TaskItem, 'createdAt' | 'updatedAt'>[];
  focusSessions: Omit<FocusSession, 'createdAt' | 'updatedAt'>[];
  distractions: Omit<DistractionLog, 'createdAt' | 'updatedAt'>[];
  goals: Omit<GoalItem, 'createdAt' | 'updatedAt'>[];
  weeklyReviews: Omit<WeeklyReview, 'createdAt' | 'updatedAt'>[];
  readingAttempts?: Omit<ReadingAttempt, 'createdAt' | 'updatedAt'>[];
  readingMockAttempts?: Omit<ReadingMockAttempt, 'createdAt' | 'updatedAt'>[];
  listeningMockAttempts?: Omit<ListeningMockAttempt, 'createdAt' | 'updatedAt'>[];
  articles?: Omit<ArticleItem, 'createdAt' | 'updatedAt'>[];
  vocabCards?: Omit<VocabCardItem, 'createdAt' | 'updatedAt'>[];
  articleLogs?: Omit<ArticleReadingLog, 'createdAt' | 'updatedAt'>[];
}
