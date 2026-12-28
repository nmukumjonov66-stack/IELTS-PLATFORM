import { useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Clock,
  Eye,
  FileText,
  Layers,
  Lock,
  Maximize2,
  Play,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { READING_FULL_MOCKS, ReadingFullMock } from '../data/readingFullMocks';
import { READING_PASSAGES, ReadingPassageTest } from '../data/readingPassages';
import { IeltsStore } from '../hooks/useIeltsStore';
import { ReadingAttempt, ReadingMockAttempt, ReadingMode } from '../types/ielts';
import { CdiFullMockRunner } from './CdiFullMockRunner';
import { CdiReadingRunner } from './CdiReadingRunner';

interface ReadingLibraryViewProps {
  store: IeltsStore;
}

interface ActiveRunnerSession {
  key: string;
  passage: ReadingPassageTest;
  mode: ReadingMode;
  initialAttempt?: ReadingAttempt;
}

interface ActiveFullMockSession {
  key: string;
  mock: ReadingFullMock;
  mode: ReadingMode;
  initialAttempt?: ReadingMockAttempt;
}

function formatDurationSecs(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export function ReadingLibraryView({ store }: ReadingLibraryViewProps) {
  const [libraryTab, setLibraryTab] = useState<'full-mocks' | 'passages'>('full-mocks');
  const [partFilter, setPartFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mockSearchQuery, setMockSearchQuery] = useState('');
  const [activeSession, setActiveSession] = useState<ActiveRunnerSession | null>(null);
  const [activeFullMockSession, setActiveFullMockSession] = useState<ActiveFullMockSession | null>(null);

  const attemptsByPassage = useMemo(() => {
    const map = new Map<string, ReadingAttempt[]>();
    for (const att of store.readingAttempts) {
      const list = map.get(att.passageId) ?? [];
      list.push(att);
      map.set(att.passageId, list);
    }
    return map;
  }, [store.readingAttempts]);

  const attemptsByMock = useMemo(() => {
    const map = new Map<string, ReadingMockAttempt[]>();
    for (const att of store.readingMockAttempts) {
      const list = map.get(att.mockId) ?? [];
      list.push(att);
      map.set(att.mockId, list);
    }
    return map;
  }, [store.readingMockAttempts]);

  const passageSummary = useMemo(() => {
    const totalAttempts = store.readingAttempts.length;
    const uniqueCompleted = new Set(store.readingAttempts.map((a) => a.passageId)).size;
    const avgBand =
      totalAttempts > 0
        ? store.readingAttempts.reduce((acc, a) => acc + a.band, 0) / totalAttempts
        : null;
    const totalScore = store.readingAttempts.reduce((acc, a) => acc + a.score, 0);
    const totalQuestions = store.readingAttempts.reduce((acc, a) => acc + a.total, 0);
    const accuracyPct = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : null;

    return {
      totalAttempts,
      uniqueCompleted,
      avgBand,
      accuracyPct,
    };
  }, [store.readingAttempts]);

  const mockSummary = useMemo(() => {
    const totalAttempts = store.readingMockAttempts.length;
    const uniqueCompleted = new Set(store.readingMockAttempts.map((a) => a.mockId)).size;
    const bestBand =
      totalAttempts > 0
        ? store.readingMockAttempts.reduce((mx, a) => Math.max(mx, a.band), 0)
        : null;
    const totalScore = store.readingMockAttempts.reduce((acc, a) => acc + a.score, 0);
    const totalQuestions = store.readingMockAttempts.reduce((acc, a) => acc + a.total, 0);
    const accuracyPct = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : null;

    return {
      totalAttempts,
      uniqueCompleted,
      bestBand,
      accuracyPct,
    };
  }, [store.readingMockAttempts]);

  const filteredPassages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return READING_PASSAGES.filter((p) => {
      if (partFilter !== 'all' && p.partNumber !== partFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        (p.subtitle ?? '').toLowerCase().includes(q) ||
        p.questionTypesSummary.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [partFilter, searchQuery]);

  const filteredMocks = useMemo(() => {
    const q = mockSearchQuery.trim().toLowerCase();
    if (!q) return READING_FULL_MOCKS;
    return READING_FULL_MOCKS.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.sourceLabel.toLowerCase().includes(q) ||
        m.passages.some((p) => p.title.toLowerCase().includes(q))
    );
  }, [mockSearchQuery]);

  const launchTest = (passage: ReadingPassageTest, mode: ReadingMode) => {
    setActiveSession({
      key: `${passage.id}-${mode}-${Date.now()}`,
      passage,
      mode,
    });
  };

  const launchReview = (attempt: ReadingAttempt) => {
    const passage = READING_PASSAGES.find((p) => p.id === attempt.passageId);
    if (!passage) return;
    setActiveSession({
      key: `review-${attempt.id}-${Date.now()}`,
      passage,
      mode: attempt.mode,
      initialAttempt: attempt,
    });
  };

  const launchFullMock = (mock: ReadingFullMock, mode: ReadingMode) => {
    if (mode === 'exam' && typeof document !== 'undefined') {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
    setActiveFullMockSession({
      key: `${mock.id}-${mode}-${Date.now()}`,
      mock,
      mode,
    });
  };

  const launchFullMockReview = (attempt: ReadingMockAttempt) => {
    const mock = READING_FULL_MOCKS.find((m) => m.id === attempt.mockId);
    if (!mock) return;
    setActiveFullMockSession({
      key: `review-mock-${attempt.id}-${Date.now()}`,
      mock,
      mode: attempt.mode,
      initialAttempt: attempt,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + Library Mode Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            CDI IELTS Reading Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {READING_FULL_MOCKS.length} full 40-question CDI reading exams &amp; {READING_PASSAGES.length} standalone passages with Practice, Fullscreen Exam &amp; bilingual explanations.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setLibraryTab('full-mocks')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              libraryTab === 'full-mocks'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Full Reading Mocks ({READING_FULL_MOCKS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setLibraryTab('passages')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              libraryTab === 'passages'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Standalone Passages ({READING_PASSAGES.length})</span>
          </button>
        </div>
      </div>

      {libraryTab === 'full-mocks' ? (
        <>
          {/* Full Mocks Mode Legend & KPI Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-xs text-slate-600 dark:text-slate-300">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-500" />
                Practice Mode: 60:00 controllable timer (Pause/Reset) + Highlighting
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-rose-500" />
                Exam Mode: Auto-Fullscreen + locked 60:00 countdown + Official Band Score
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              3 Passages · 40 Questions · 1:1 CDI Interface
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Full Mocks Completed</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-50">
                {mockSummary.uniqueCompleted}/{READING_FULL_MOCKS.length}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Best Full Mock Band</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-violet-600 dark:text-violet-400">
                {mockSummary.bestBand !== null ? mockSummary.bestBand.toFixed(1) : '—'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Overall Accuracy</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-blue-600 dark:text-blue-400">
                {mockSummary.accuracyPct !== null ? `${mockSummary.accuracyPct}%` : '—'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Logged Full Mocks</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-50">
                {mockSummary.totalAttempts}
              </p>
            </div>
          </div>

          {/* Search Full Mocks */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-sm font-display font-semibold text-slate-800 dark:text-slate-200">
              Complete 60-Minute Academic Reading Tests ({filteredMocks.length})
            </h2>
            <div className="relative w-full sm:w-80">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={mockSearchQuery}
                onChange={(e) => setMockSearchQuery(e.target.value)}
                placeholder="Search mock or passage title..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          {/* 10 Full Mocks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMocks.map((mock) => {
              const pastAttempts = attemptsByMock.get(mock.id) ?? [];
              const bestAttempt = pastAttempts.reduce<ReadingMockAttempt | null>(
                (best, cur) => (!best || cur.score > best.score ? cur : best),
                null
              );
              const latestAttempt = pastAttempts[0] ?? null;

              return (
                <article
                  key={mock.id}
                  className="flex flex-col justify-between p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20">
                          {mock.sourceLabel}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          40 Qs · 60 mins
                        </span>
                      </div>
                      {bestAttempt && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/20 font-mono">
                          <Award className="w-3 h-3" />
                          Band {bestAttempt.band.toFixed(1)}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                      {mock.title}
                    </h3>

                    <div className="space-y-1.5 pt-1">
                      {mock.passages.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-baseline justify-between gap-2 text-xs px-2.5 py-1.5 rounded bg-slate-50 dark:bg-[#131926] border border-slate-100 dark:border-[#1e2638]"
                        >
                          <span className="truncate text-slate-700 dark:text-slate-200">
                            <strong className="text-slate-500 dark:text-slate-400 mr-1.5">
                              P{p.partNumber}:
                            </strong>
                            {p.title}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400 shrink-0">
                            Q{p.questionRangeLabel}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1e2638] space-y-2.5">
                    {bestAttempt ? (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400">
                          Best:{' '}
                          <strong className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                            {bestAttempt.score}/{bestAttempt.total} (Band {bestAttempt.band.toFixed(1)})
                          </strong>
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                          {pastAttempts.length} attempt{pastAttempts.length === 1 ? '' : 's'}
                        </span>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Full 3-Passage CDI Academic Mock · Not yet attempted</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => launchFullMock(mock, 'practice')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                        title="60:00 controllable timer (Pause/Resume/Reset) + highlighting"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Practice Mode</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => launchFullMock(mock, 'exam')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                        title="Fullscreen mode + locked 60:00 exam countdown + official Band score"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Exam Mode</span>
                      </button>
                    </div>

                    {latestAttempt && (
                      <button
                        type="button"
                        onClick={() => launchFullMockReview(latestAttempt)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#131926] transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>
                          {latestAttempt.wrongIds.length > 0
                            ? `Review ${latestAttempt.wrongIds.length} Mistake${
                                latestAttempt.wrongIds.length === 1 ? '' : 's'
                              } & Explanations`
                            : 'Review Band Report & Explanations'}
                        </span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Full Mock Attempt History Table */}
          <section className="rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#1e2638] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-violet-500" />
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Full Mock Band History &amp; Mistake Explanations
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {store.readingMockAttempts.length} saved
              </span>
            </div>

            {store.readingMockAttempts.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                Complete any Full Mock in Practice or Fullscreen Exam mode to calculate your official 40-question IELTS Band score and inspect bilingual mistake explanations.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-[#131926] text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-[#1e2638]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Date</th>
                      <th className="px-4 py-2.5 font-medium">Mock Test</th>
                      <th className="px-4 py-2.5 font-medium">Mode</th>
                      <th className="px-4 py-2.5 font-medium">Parts (P1 / P2 / P3)</th>
                      <th className="px-4 py-2.5 font-medium">Total</th>
                      <th className="px-4 py-2.5 font-medium">Band</th>
                      <th className="px-4 py-2.5 font-medium">Time</th>
                      <th className="px-4 py-2.5 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                    {store.readingMockAttempts.map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50/70 dark:hover:bg-[#131926]/60">
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {att.date}
                        </td>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                          {att.mockTitle}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                              att.mode === 'exam'
                                ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                                : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {att.mode === 'exam' ? 'Exam' : 'Practice'}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {att.p1Score} · {att.p2Score} · {att.p3Score}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                          {att.score}/{att.total}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums font-bold text-violet-600 dark:text-violet-400">
                          {att.band.toFixed(1)}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {formatDurationSecs(att.durationSecs)}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => launchFullMockReview(att)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1e2638] transition-colors"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Review</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => void store.deleteReadingMockAttempt(att.id)}
                              aria-label={`Delete attempt for ${att.mockTitle}`}
                              className="p-1.5 rounded text-slate-400 hover:text-rose-500 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      ) : (
        <>
          {/* Standalone Passages Legend & KPI Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-xs text-slate-600 dark:text-slate-300">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-500" />
                Practice: Pause/Reset + Highlighting
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-rose-500" />
                Exam: Locked 20m countdown + Highlighting
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {READING_PASSAGES.length} Standalone Passages
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Passages Completed</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-50">
                {passageSummary.uniqueCompleted}/{READING_PASSAGES.length}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Average Reading Band</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-violet-600 dark:text-violet-400">
                {passageSummary.avgBand !== null ? passageSummary.avgBand.toFixed(1) : '—'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy Rate</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-blue-600 dark:text-blue-400">
                {passageSummary.accuracyPct !== null ? `${passageSummary.accuracyPct}%` : '—'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Logged Attempts</p>
              <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-50">
                {passageSummary.totalAttempts}
              </p>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: 'all', label: `All Passages (${READING_PASSAGES.length})` },
                  { id: 1, label: `Part 1 (${READING_PASSAGES.filter((p) => p.partNumber === 1).length})` },
                  { id: 2, label: `Part 2 (${READING_PASSAGES.filter((p) => p.partNumber === 2).length})` },
                  { id: 3, label: `Part 3 (${READING_PASSAGES.filter((p) => p.partNumber === 3).length})` },
                ] as const
              ).map((f) => (
                <button
                  key={String(f.id)}
                  type="button"
                  onClick={() => setPartFilter(f.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                    partFilter === f.id
                      ? 'bg-violet-600 text-white border-violet-600'
                      : 'bg-white dark:bg-[#0d111c] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1e2638] hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter passages or question types..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          {/* Standalone Passages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredPassages.map((passage) => {
              const pastAttempts = attemptsByPassage.get(passage.id) ?? [];
              const bestAttempt = pastAttempts.reduce<ReadingAttempt | null>(
                (best, cur) => (!best || cur.score > best.score ? cur : best),
                null
              );
              const latestAttempt = pastAttempts[0] ?? null;

              return (
                <article
                  key={passage.id}
                  className="flex flex-col justify-between p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20">
                          {passage.difficulty}
                        </span>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                        Q{passage.questionRangeLabel} · {passage.questionIds.length} Qs
                      </span>
                    </div>

                    <div>
                      <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50 leading-snug">
                        {passage.title}
                      </h2>
                      {passage.subtitle && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {passage.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {passage.questionTypesSummary.map((qType) => (
                        <span
                          key={qType}
                          className="px-2 py-0.5 text-[11px] rounded bg-slate-100 dark:bg-[#131926] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#1e2638]"
                        >
                          {qType}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1e2638] space-y-3">
                    {bestAttempt ? (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400">
                          Best:{' '}
                          <strong className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                            {bestAttempt.score}/{bestAttempt.total} (Band {bestAttempt.band.toFixed(1)})
                          </strong>
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                          {pastAttempts.length} attempt{pastAttempts.length === 1 ? '' : 's'}
                        </span>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        <span>Standalone 20-minute CDI test · Not yet attempted</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => launchTest(passage, 'practice')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                        title="Controllable timer (Pause/Resume/Reset) + text highlighting"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Practice Mode</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => launchTest(passage, 'exam')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                        title="Locked 20:00 countdown + text highlighting"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Exam Mode</span>
                      </button>
                    </div>

                    {latestAttempt && (
                      <button
                        type="button"
                        onClick={() => launchReview(latestAttempt)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#131926] transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>
                          {latestAttempt.wrongIds.length > 0
                            ? `Review ${latestAttempt.wrongIds.length} Mistake${
                                latestAttempt.wrongIds.length === 1 ? '' : 's'
                              } & Explanations`
                            : 'Review Latest Explanations'}
                        </span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Standalone Attempt History Table */}
          <section className="rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#1e2638] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpenCheck className="w-4 h-4 text-violet-500" />
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Passage Attempt History &amp; Mistake Explanations
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {store.readingAttempts.length} saved
              </span>
            </div>

            {store.readingAttempts.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                Complete any passage in Practice or Exam mode to save your score, log Reading study time, and inspect line-by-line explanations.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-[#131926] text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-[#1e2638]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Date</th>
                      <th className="px-4 py-2.5 font-medium">Passage</th>
                      <th className="px-4 py-2.5 font-medium">Mode</th>
                      <th className="px-4 py-2.5 font-medium">Score</th>
                      <th className="px-4 py-2.5 font-medium">Band</th>
                      <th className="px-4 py-2.5 font-medium">Time</th>
                      <th className="px-4 py-2.5 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                    {store.readingAttempts.map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50/70 dark:hover:bg-[#131926]/60">
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {att.date}
                        </td>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                          <span className="text-slate-400 dark:text-slate-500 mr-1.5">P{att.passagePart}</span>
                          {att.passageTitle}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                              att.mode === 'exam'
                                ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                                : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {att.mode === 'exam' ? 'Exam' : 'Practice'}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                          {att.score}/{att.total}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums font-semibold text-violet-600 dark:text-violet-400">
                          {att.band.toFixed(1)}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {formatDurationSecs(att.durationSecs)}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => launchReview(att)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1e2638] transition-colors"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Review</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => void store.deleteReadingAttempt(att.id)}
                              aria-label={`Delete attempt for ${att.passageTitle}`}
                              className="p-1.5 rounded text-slate-400 hover:text-rose-500 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {/* Standalone Passage CDI Simulator Modal */}
      {activeSession && (
        <CdiReadingRunner
          key={activeSession.key}
          passage={activeSession.passage}
          mode={activeSession.mode}
          candidateName={store.profile?.displayName ?? store.user?.displayName ?? 'Nodirbek'}
          initialAttempt={activeSession.initialAttempt}
          onSaveAttempt={store.saveReadingAttempt}
          onClose={() => setActiveSession(null)}
          onStartFresh={(nextMode) => launchTest(activeSession.passage, nextMode)}
        />
      )}

      {/* Full Reading Mock CDI Simulator Modal */}
      {activeFullMockSession && (
        <CdiFullMockRunner
          key={activeFullMockSession.key}
          mock={activeFullMockSession.mock}
          mode={activeFullMockSession.mode}
          candidateName={store.profile?.displayName ?? store.user?.displayName ?? 'Nodirbek'}
          initialAttempt={activeFullMockSession.initialAttempt}
          onSaveAttempt={store.saveReadingMockAttempt}
          onClose={() => setActiveFullMockSession(null)}
          onStartFresh={(nextMode) => launchFullMock(activeFullMockSession.mock, nextMode)}
        />
      )}
    </div>
  );
}
