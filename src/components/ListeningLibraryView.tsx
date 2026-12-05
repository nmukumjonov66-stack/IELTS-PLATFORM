import { useMemo, useState } from 'react';
import {
  Award,
  Clock,
  Eye,
  Headphones,
  Lock,
  MapPin,
  Maximize2,
  Play,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { LISTENING_MOCKS, ListeningMockTest } from '../data/listeningMocks';
import { IeltsStore } from '../hooks/useIeltsStore';
import { ListeningMockAttempt, ReadingMode } from '../types/ielts';
import { CdiListeningRunner } from './CdiListeningRunner';

interface ListeningLibraryViewProps {
  store: IeltsStore;
}

interface ActiveListeningSession {
  key: string;
  mock: ListeningMockTest;
  mode: ReadingMode;
  initialAttempt?: ListeningMockAttempt;
}

function formatDurationSecs(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export function ListeningLibraryView({ store }: ListeningLibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSession, setActiveSession] = useState<ActiveListeningSession | null>(null);

  const attemptsByMock = useMemo(() => {
    const map = new Map<string, ListeningMockAttempt[]>();
    for (const att of store.listeningMockAttempts) {
      const list = map.get(att.mockId) ?? [];
      list.push(att);
      map.set(att.mockId, list);
    }
    return map;
  }, [store.listeningMockAttempts]);

  const summary = useMemo(() => {
    const totalAttempts = store.listeningMockAttempts.length;
    const uniqueCompleted = new Set(store.listeningMockAttempts.map((a) => a.mockId)).size;
    const bestBand =
      totalAttempts > 0
        ? store.listeningMockAttempts.reduce((mx, a) => Math.max(mx, a.band), 0)
        : null;
    const totalScore = store.listeningMockAttempts.reduce((acc, a) => acc + a.score, 0);
    const totalQuestions = store.listeningMockAttempts.reduce((acc, a) => acc + a.total, 0);
    const accuracyPct = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : null;

    return {
      totalAttempts,
      uniqueCompleted,
      bestBand,
      accuracyPct,
    };
  }, [store.listeningMockAttempts]);

  const filteredMocks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LISTENING_MOCKS;
    return LISTENING_MOCKS.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.topics.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const launchMock = (mock: ListeningMockTest, mode: ReadingMode) => {
    if (mode === 'exam' && typeof document !== 'undefined') {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
    setActiveSession({
      key: `${mock.id}-${mode}-${Date.now()}`,
      mock,
      mode,
    });
  };

  const launchReview = (attempt: ListeningMockAttempt) => {
    const mock = LISTENING_MOCKS.find((m) => m.id === attempt.mockId);
    if (!mock) return;
    setActiveSession({
      key: `review-listen-${attempt.id}-${Date.now()}`,
      mock,
      mode: attempt.mode,
      initialAttempt: attempt,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            CDI IELTS Listening Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {LISTENING_MOCKS.length} full Academic Listening mock tests with built-in audio, maps &amp; diagrams, interactive transcripts, and bilingual EN/UZ mistake explanations.
          </p>
        </div>
      </div>

      {/* Mode Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-xs text-slate-600 dark:text-slate-300">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-500" />
            Practice Mode: 30:00 controllable timer (Pause/Reset), seekable audio &amp; highlighting
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-rose-500" />
            Exam Mode: Auto-Fullscreen, locked 30:00 countdown &amp; uninterrupted test audio
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          4 Parts · 1:1 CDI Interface
        </span>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Mocks Completed</p>
          <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-50">
            {summary.uniqueCompleted}/{LISTENING_MOCKS.length}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Best Listening Band</p>
          <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-violet-600 dark:text-violet-400">
            {summary.bestBand !== null ? summary.bestBand.toFixed(1) : '—'}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Overall Accuracy</p>
          <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-blue-600 dark:text-blue-400">
            {summary.accuracyPct !== null ? `${summary.accuracyPct}%` : '—'}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Logged Listening Mocks</p>
          <p className="text-2xl font-display font-semibold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-50">
            {summary.totalAttempts}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-sm font-display font-semibold text-slate-800 dark:text-slate-200">
          Complete 30-Minute IELTS Listening Tests ({filteredMocks.length})
        </h2>
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search mock, map, or part topic..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* 6 Mocks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMocks.map((mock) => {
          const pastAttempts = attemptsByMock.get(mock.id) ?? [];
          const bestAttempt = pastAttempts.reduce<ListeningMockAttempt | null>(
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
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-violet-600 dark:text-violet-300">
                      Mock #{mock.number}
                    </span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">{mock.questionIds.length} Qs</span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">{mock.durationMins} mins</span>
                    {mock.hasMap && (
                      <>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                          <MapPin className="w-3 h-3" />
                          Map/Diagram
                        </span>
                      </>
                    )}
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

                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {mock.topics.map((topic, idx) => {
                    const partObj = mock.parts[idx];
                    const firstQ = partObj?.questionIds[0] ?? idx * 10 + 1;
                    const lastQ =
                      partObj?.questionIds[partObj.questionIds.length - 1] ?? (idx + 1) * 10;
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-1.5 text-xs px-2.5 py-1.5 rounded bg-slate-50 dark:bg-[#131926] border border-slate-100 dark:border-[#1e2638]"
                      >
                        <span className="truncate text-slate-700 dark:text-slate-200">
                          <strong className="text-slate-500 dark:text-slate-400 mr-1">
                            P{idx + 1}:
                          </strong>
                          {topic}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 shrink-0">
                          {firstQ}–{lastQ}
                        </span>
                      </div>
                    );
                  })}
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
                    <Headphones className="w-3.5 h-3.5" />
                    <span>Full 4-Part CDI Listening Mock · Script &amp; Explanations Included</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => launchMock(mock, 'practice')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                    title="30:00 controllable timer, seekable audio & highlighting"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Practice Mode</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => launchMock(mock, 'exam')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                    title="Fullscreen mode + locked 30:00 countdown + exam audio"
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
                          }, Explanations & Script`
                        : 'Review Band Report & Script'}
                    </span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Listening Mock Attempt History Table */}
      <section className="rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#1e2638] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-violet-500" />
            <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              Listening Mock Band History &amp; Transcript Review
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            {store.listeningMockAttempts.length} saved
          </span>
        </div>

        {store.listeningMockAttempts.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Complete any Listening Mock in Practice or Fullscreen Exam mode to calculate your official 40-question IELTS Band score and unlock the full interactive transcript &amp; bilingual explanations.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-[#131926] text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-[#1e2638]">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Date</th>
                  <th className="px-4 py-2.5 font-medium">Mock Test</th>
                  <th className="px-4 py-2.5 font-medium">Mode</th>
                  <th className="px-4 py-2.5 font-medium">Parts (P1 / P2 / P3 / P4)</th>
                  <th className="px-4 py-2.5 font-medium">Total</th>
                  <th className="px-4 py-2.5 font-medium">Band</th>
                  <th className="px-4 py-2.5 font-medium">Time</th>
                  <th className="px-4 py-2.5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1e2638]">
                {store.listeningMockAttempts.map((att) => (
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
                      {att.p1Score} · {att.p2Score} · {att.p3Score} · {att.p4Score}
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
                          onClick={() => launchReview(att)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1e2638] transition-colors"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Review</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void store.deleteListeningMockAttempt(att.id)}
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

      {/* CDI Listening Simulator Modal */}
      {activeSession && (
        <CdiListeningRunner
          key={activeSession.key}
          mock={activeSession.mock}
          mode={activeSession.mode}
          candidateName={store.profile?.displayName ?? store.user?.displayName ?? 'Nodirbek'}
          initialAttempt={activeSession.initialAttempt}
          onSaveAttempt={store.saveListeningMockAttempt}
          onClose={() => setActiveSession(null)}
          onStartFresh={(nextMode) => launchMock(activeSession.mock, nextMode)}
        />
      )}
    </div>
  );
}
