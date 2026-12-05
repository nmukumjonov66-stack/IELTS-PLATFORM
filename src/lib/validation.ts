import {
  ArticleItem,
  ArticleReadingLog,
  BackupPayload,
  DashboardWidgetId,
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
  VocabCardItem,
  WeeklyReview,
} from '../types/ielts';

export const DEFAULT_WIDGET_ORDER: DashboardWidgetId[] = [
  'productivity-overview',
  'ielts-performance',
  'weekly-chart',
  'upcoming-tasks',
  'habit-pulse',
  'focus-self-control',
  'goal-progression',
  'activity-timeline',
];

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  const raw = `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
  return raw.slice(0, 128);
}

export function isValidDateStr(val: unknown): val is string {
  return typeof val === 'string' && DATE_REGEX.test(val);
}

export function clampString(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

export function dedupeDisplayName(val: unknown, fallback = 'Nodirbek'): string {
  if (typeof val !== 'string') return fallback;
  const normalized = val.trim().replace(/\s+/g, ' ');
  if (!normalized) return fallback;

  const words = normalized.split(' ');
  // Collapse exact repeated halves (e.g. "Mr.Nodirbek Mr.Nodirbek" or "Nodirbek Ali Nodirbek Ali")
  let cleanedWords = words;
  if (cleanedWords.length >= 2 && cleanedWords.length % 2 === 0) {
    const half = cleanedWords.length / 2;
    const firstHalf = cleanedWords.slice(0, half).join(' ').toLowerCase();
    const secondHalf = cleanedWords.slice(half).join(' ').toLowerCase();
    if (firstHalf === secondHalf) {
      cleanedWords = cleanedWords.slice(0, half);
    }
  }

  // Collapse consecutive identical words (case-insensitive)
  const deduped: string[] = [];
  for (const w of cleanedWords) {
    if (deduped.length === 0 || deduped[deduped.length - 1].toLowerCase() !== w.toLowerCase()) {
      deduped.push(w);
    }
  }

  const joined = deduped.join(' ').trim();
  return (joined || fallback).slice(0, 80);
}

export function clampInt(val: unknown, min: number, max: number, fallback: number): number {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

export function clampBand(val: unknown, fallback = 6.0): number {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  const clamped = Math.max(0, Math.min(9, num));
  return Math.round(clamped * 2) / 2;
}

export function roundIeltsOverall(l: number, r: number, w: number, s: number): number {
  const avg = (l + r + w + s) / 4;
  return Math.round(avg * 2) / 2;
}

export function isValidRecordId(id: unknown): id is string {
  return typeof id === 'string' && ID_REGEX.test(id);
}

export function validateStudyInput(input: {
  topic: string;
  durationMins: number;
  date: string;
  quality: number;
}): string | null {
  if (!input.topic.trim()) return 'Topic is required.';
  if (input.topic.trim().length > 140) return 'Topic must be 140 characters or less.';
  if (!Number.isFinite(input.durationMins) || input.durationMins < 1 || input.durationMins > 600) {
    return 'Duration must be between 1 and 600 minutes.';
  }
  if (!isValidDateStr(input.date)) return 'Date must be YYYY-MM-DD.';
  if (input.quality < 1 || input.quality > 5) return 'Quality must be between 1 and 5.';
  return null;
}

export function validateMockInput(input: {
  title: string;
  date: string;
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
}): string | null {
  if (!input.title.trim()) return 'Mock test title is required.';
  if (!isValidDateStr(input.date)) return 'Valid test date is required.';
  const bands = [input.listening, input.reading, input.writing, input.speaking];
  if (bands.some((b) => !Number.isFinite(b) || b < 0 || b > 9)) {
    return 'All IELTS skill bands must be between 0.0 and 9.0.';
  }
  return null;
}

export function validateBackupJson(rawText: string): { valid: boolean; error?: string; data?: BackupPayload } {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') {
      return { valid: false, error: 'Backup file does not contain a JSON object.' };
    }
    const arrayKeys = [
      'studySessions',
      'mockTests',
      'habits',
      'tasks',
      'focusSessions',
      'distractions',
      'goals',
      'weeklyReviews',
      'readingAttempts',
      'readingMockAttempts',
      'listeningMockAttempts',
      'articles',
      'vocabCards',
      'articleLogs',
    ] as const;

    for (const key of arrayKeys) {
      if (parsed[key] !== undefined && !Array.isArray(parsed[key])) {
        return { valid: false, error: `Invalid backup format: "${key}" must be an array.` };
      }
    }

    const cleanArray = <T extends { id?: unknown }>(arr: unknown): T[] => {
      if (!Array.isArray(arr)) return [];
      const seen = new Set<string>();
      return arr.filter((item): item is T => {
        if (!item || typeof item !== 'object') return false;
        const id = (item as { id?: unknown }).id;
        if (!isValidRecordId(id) || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
    };

    const data: BackupPayload = {
      version: typeof parsed.version === 'string' ? parsed.version : '1.0',
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
      profile: (parsed.profile && typeof parsed.profile === 'object' ? parsed.profile : {}) as BackupPayload['profile'],
      studySessions: cleanArray<Omit<StudySession, 'createdAt' | 'updatedAt'>>(parsed.studySessions),
      mockTests: cleanArray<Omit<MockTest, 'createdAt' | 'updatedAt'>>(parsed.mockTests),
      habits: cleanArray<Omit<Habit, 'createdAt' | 'updatedAt'>>(parsed.habits),
      tasks: cleanArray<Omit<TaskItem, 'createdAt' | 'updatedAt'>>(parsed.tasks),
      focusSessions: cleanArray<Omit<FocusSession, 'createdAt' | 'updatedAt'>>(parsed.focusSessions),
      distractions: cleanArray<Omit<DistractionLog, 'createdAt' | 'updatedAt'>>(parsed.distractions),
      goals: cleanArray<Omit<GoalItem, 'createdAt' | 'updatedAt'>>(parsed.goals),
      weeklyReviews: cleanArray<Omit<WeeklyReview, 'createdAt' | 'updatedAt'>>(parsed.weeklyReviews),
      readingAttempts: cleanArray<Omit<ReadingAttempt, 'createdAt' | 'updatedAt'>>(parsed.readingAttempts),
      readingMockAttempts: cleanArray<Omit<ReadingMockAttempt, 'createdAt' | 'updatedAt'>>(parsed.readingMockAttempts),
      listeningMockAttempts: cleanArray<Omit<ListeningMockAttempt, 'createdAt' | 'updatedAt'>>(parsed.listeningMockAttempts),
      articles: cleanArray<Omit<ArticleItem, 'createdAt' | 'updatedAt'>>(parsed.articles),
      vocabCards: cleanArray<Omit<VocabCardItem, 'createdAt' | 'updatedAt'>>(parsed.vocabCards),
      articleLogs: cleanArray<Omit<ArticleReadingLog, 'createdAt' | 'updatedAt'>>(parsed.articleLogs),
    };

    return { valid: true, data };
  } catch {
    return { valid: false, error: 'Malformed JSON file. Please upload a valid Nodirbek\'s IELTS backup.' };
  }
}
