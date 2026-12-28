import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Headphones,
  Lightbulb,
  Search,
  Sparkles,
} from 'lucide-react';
import { LISTENING_MOCKS } from '../data/listeningMocks';
import { READING_FULL_MOCKS } from '../data/readingFullMocks';
import { READING_PASSAGES, ReadingSection } from '../data/readingPassages';
import { IeltsStore } from '../hooks/useIeltsStore';
import { createVocabItem, upsertVocabItem } from '../lib/vocabStore';

interface MistakeTrackerViewProps {
  store: IeltsStore;
}

interface MistakeRecord {
  key: string;
  skill: 'Reading' | 'Listening';
  sourceKind: 'Passage' | 'Full Mock';
  sourceTitle: string;
  date: string;
  qNum: number;
  questionTypeLabel: string;
  userAnswer: string;
  correctAnswer: string;
  evidence: string[];
  paraphrases: { q: string; p: string; uz?: string }[];
  explanationEn: string;
  explanationUz: string;
  distractorNote?: string;
  strategy: string;
}

const QUESTION_TYPE_LABELS: Record<string, string> = {
  tfng: 'TRUE / FALSE / NOT GIVEN',
  ynng: 'YES / NO / NOT GIVEN',
  mcq: 'Multiple Choice',
  'mcq-multi': 'Multiple Select',
  'matching-headings': 'Matching Headings',
  'matching-grid': 'Matching Information',
  'matching-list': 'Matching Features',
  summary: 'Summary Completion',
  wordbank: 'Summary Word Bank',
  'summary-drag': 'Summary Word Bank',
  notes: 'Note Completion',
  sentence: 'Sentence Completion',
  'short-answer': 'Short Answer',
  table: 'Table Completion',
  flowchart: 'Flowchart Completion',
  diagram: 'Diagram Labeling',
  'map-radio': 'Map / Plan Labeling',
  'drag-drop': 'Matching Drag & Drop',
};

const STRATEGY_BY_TYPE: Record<string, string> = {
  tfng: 'Check absolute qualifiers (all, only, never) and distinguish contradiction (FALSE) from missing details (NOT GIVEN).',
  ynng: "Focus strictly on the writer's claim or opinion rather than general factual assumptions.",
  mcq: 'Eliminate options that repeat exact passage words with a twisted relationship; match the meaning of the whole clause.',
  'mcq-multi': 'Verify each chosen option independently against the specific paragraph mentioned in the prompt.',
  'matching-headings': 'Read the first and last sentences of each paragraph to capture its main idea, not a minor example.',
  'matching-grid': 'Underline key nouns and synonyms, then scan paragraphs for the exact concept or paraphrase.',
  'matching-list': 'Locate the named person/theory first, then verify the exact verb describing their view or claim.',
  notes: 'Check the word limit carefully and copy the exact grammatical form directly from the passage.',
  sentence: 'Predict the part of speech (noun/verb/adjective) before scanning for paraphrased keywords.',
  summary: 'Read the full summary sentence to ensure your chosen word fits both meaning and grammar.',
  wordbank: 'Match both grammatical class and synonym relationship between the blank and the word list.',
  table: 'Use column headers as anchors to track exact facts, dates, or categories in the audio/passage.',
  flowchart: 'Follow the sequential order and watch for transition signposts (then, next, finally, after).',
  'map-radio': 'Track orientation cues (opposite, adjacent to, beyond, north-west) step by step from the starting point.',
  default: 'Re-read the supporting sentence closely, note the paraphrase pair, and review similar question types.',
};

function findSectionTypeForQ(sections: ReadingSection[], qNum: number): string {
  for (const s of sections) {
    if (s.tfItems?.some((x) => x.id === qNum)) return s.type;
    if (s.mcqItems?.some((x) => x.id === qNum)) return s.type;
    if (s.gridItems?.some((x) => x.id === qNum)) return s.type;
    if (s.textItems?.some((x) => x.id === qNum)) return s.type;
    if (s.headingSlots?.some((x) => x.qNum === qNum)) return s.type;
    if (s.multiItems?.some((x) => x.questionIds.includes(qNum))) return s.type;
    if (s.blankAnswers && s.blankAnswers[qNum]) return s.type;
  }
  return 'unknown';
}

export function MistakeTrackerView({ store }: MistakeTrackerViewProps) {
  const [skillFilter, setSkillFilter] = useState<'all' | 'Reading' | 'Listening'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(() => new Set());
  const [lang, setLang] = useState<'both' | 'en' | 'uz'>('both');

  const mistakes = useMemo<MistakeRecord[]>(() => {
    const out: MistakeRecord[] = [];

    // 1. Standalone Reading Passages
    for (const att of store.readingAttempts) {
      const passage = READING_PASSAGES.find((p) => p.id === att.passageId);
      if (!passage) continue;
      for (const rawId of att.wrongIds) {
        const qNum = Number(rawId);
        const exp = passage.explanations[qNum];
        if (!exp) continue;
        const secType = findSectionTypeForQ(passage.sections, qNum);
        out.push({
          key: `rp-${att.id}-${qNum}`,
          skill: 'Reading',
          sourceKind: 'Passage',
          sourceTitle: passage.title,
          date: att.date,
          qNum,
          questionTypeLabel: QUESTION_TYPE_LABELS[secType] ?? 'Reading Question',
          userAnswer: att.answers[String(qNum)]?.trim() || '(Blank / Skipped)',
          correctAnswer: exp.correctAnswerDisplay,
          evidence: exp.highlights ?? [],
          paraphrases: exp.paraphraseMap ?? [],
          explanationEn: exp.en,
          explanationUz: exp.uz,
          strategy: STRATEGY_BY_TYPE[secType] ?? STRATEGY_BY_TYPE.default,
        });
      }
    }

    // 2. Full Reading Mocks
    for (const att of store.readingMockAttempts) {
      const mock = READING_FULL_MOCKS.find((m) => m.id === att.mockId);
      if (!mock) continue;
      const allSections = mock.passages.flatMap((p) => p.sections);
      for (const rawId of att.wrongIds) {
        const qNum = Number(rawId);
        const exp = mock.explanations[qNum];
        if (!exp) continue;
        const secType = findSectionTypeForQ(allSections, qNum);
        out.push({
          key: `rm-${att.id}-${qNum}`,
          skill: 'Reading',
          sourceKind: 'Full Mock',
          sourceTitle: mock.title,
          date: att.date,
          qNum,
          questionTypeLabel: QUESTION_TYPE_LABELS[secType] ?? 'Reading Question',
          userAnswer: att.answers[String(qNum)]?.trim() || '(Blank / Skipped)',
          correctAnswer: exp.correctAnswerDisplay,
          evidence: exp.highlights ?? [],
          paraphrases: exp.paraphraseMap ?? [],
          explanationEn: exp.en,
          explanationUz: exp.uz,
          strategy: STRATEGY_BY_TYPE[secType] ?? STRATEGY_BY_TYPE.default,
        });
      }
    }

    // 3. Listening Mocks
    for (const att of store.listeningMockAttempts) {
      const mock = LISTENING_MOCKS.find((m) => m.id === att.mockId);
      if (!mock) continue;
      for (const rawId of att.wrongIds) {
        const qNum = Number(rawId);
        const exp = mock.explanations[qNum];
        if (!exp) continue;
        const sec = mock.parts.flatMap((p) => p.sections).find((s) => s.questionIds.includes(qNum));
        const secType = sec?.type ?? 'unknown';
        out.push({
          key: `lm-${att.id}-${qNum}`,
          skill: 'Listening',
          sourceKind: 'Full Mock',
          sourceTitle: mock.title,
          date: att.date,
          qNum,
          questionTypeLabel: QUESTION_TYPE_LABELS[secType] ?? 'Listening Question',
          userAnswer: att.answers[String(qNum)]?.trim() || '(Blank / Skipped)',
          correctAnswer: exp.correctAnswerDisplay,
          evidence: exp.scriptQuote ? [exp.scriptQuote] : [],
          paraphrases: exp.paraphraseMap ?? [],
          explanationEn: exp.en,
          explanationUz: exp.uz,
          distractorNote: exp.distractorNote,
          strategy: STRATEGY_BY_TYPE[secType] ?? STRATEGY_BY_TYPE.default,
        });
      }
    }

    return out.sort((a, b) => b.date.localeCompare(a.date) || a.qNum - b.qNum);
  }, [store.readingAttempts, store.readingMockAttempts, store.listeningMockAttempts]);

  const typeCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of mistakes) {
      map.set(m.questionTypeLabel, (map.get(m.questionTypeLabel) ?? 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [mistakes]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mistakes.filter((m) => {
      if (skillFilter !== 'all' && m.skill !== skillFilter) return false;
      if (typeFilter !== 'all' && m.questionTypeLabel !== typeFilter) return false;
      if (!q) return true;
      return (
        m.sourceTitle.toLowerCase().includes(q) ||
        m.questionTypeLabel.toLowerCase().includes(q) ||
        m.correctAnswer.toLowerCase().includes(q) ||
        m.userAnswer.toLowerCase().includes(q) ||
        m.explanationEn.toLowerCase().includes(q) ||
        m.explanationUz.toLowerCase().includes(q)
      );
    });
  }, [mistakes, skillFilter, typeFilter, searchQuery]);

  const toggleExpand = (key: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleSaveToVocab = async (m: MistakeRecord, term: string, meaningUz?: string) => {
    const clean = term.trim();
    if (!clean) return;
    await upsertVocabItem(
      createVocabItem({
        term: clean,
        translationUz: meaningUz ?? '',
        definitionEn: m.paraphrases.find((p) => p.p === clean)?.q ?? '',
        example: m.evidence[0] ?? '',
        sourceTitle: `${m.sourceTitle} (Q${m.qNum})`,
        skill: m.skill,
      })
    );
    store.pushToast('success', 'Saved to Vocabulary Bank', `"${clean}" added for spaced review.`);
  };

  const readingCount = mistakes.filter((m) => m.skill === 'Reading').length;
  const listeningCount = mistakes.filter((m) => m.skill === 'Listening').length;
  const topWeakness = typeCounts[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Mistake Tracker &amp; Root-Cause Review
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Every incorrect answer across your completed Reading and Listening tests with verified passage/transcript evidence, paraphrases, and bilingual EN/UZ explanations.
          </p>
        </div>

        <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] self-start">
          {(['both', 'en', 'uz'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                lang === l
                  ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {l === 'both' ? 'EN + UZ' : l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Logged Mistakes</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {mistakes.length}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Reading Mistakes</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-400">
            {readingCount}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Listening Mistakes</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
            {listeningCount}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Top Weakness Area</p>
          <p className="mt-1.5 text-sm font-semibold text-amber-600 dark:text-amber-400 truncate">
            {topWeakness ? `${topWeakness[0]} (${topWeakness[1]})` : 'No mistakes yet'}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['all', 'Reading', 'Listening'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSkillFilter(s)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  skillFilter === s
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {s === 'all' ? 'All Skills' : s}
              </button>
            ))}
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by question type"
            className="px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-violet-500"
          >
            <option value="all">All Question Types ({mistakes.length})</option>
            {typeCounts.map(([label, cnt]) => (
              <option key={label} value={label}>
                {label} ({cnt})
              </option>
            ))}
          </select>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search passage, answer, or explanation..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* Mistakes List */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-2">
          <AlertCircle className="w-7 h-7 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {mistakes.length === 0
              ? 'No mistakes recorded yet.'
              : 'No mistakes match your current filters.'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Complete any Reading or Listening test to automatically populate verified explanations and weakness tracking here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((m) => {
            const expanded = expandedKeys.has(m.key);
            return (
              <article
                key={m.key}
                className="rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(m.key)}
                  className="w-full px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        m.skill === 'Reading'
                          ? 'bg-violet-500/10 text-violet-600 dark:text-violet-400'
                          : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                      }`}
                    >
                      {m.skill === 'Reading' ? (
                        <FileCheck2 className="w-4 h-4" />
                      ) : (
                        <Headphones className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                          Q{m.qNum}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#131926] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#1e2638]">
                          {m.questionTypeLabel}
                        </span>
                        <span className="text-slate-400 font-mono">{m.date}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1 truncate">
                        {m.sourceTitle}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right text-xs">
                      <p className="text-rose-600 dark:text-rose-400 line-through font-mono">
                        {m.userAnswer}
                      </p>
                      <p className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono">
                        {m.correctAnswer}
                      </p>
                    </div>
                    {expanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {expanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-[#1e2638] space-y-4 bg-slate-50/50 dark:bg-[#090d16]/60">
                    {/* Evidence */}
                    {m.evidence.length > 0 && (
                      <div className="p-3.5 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 space-y-1.5">
                        <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                          Supporting Evidence ({m.skill === 'Reading' ? 'Passage' : 'Transcript'})
                        </p>
                        {m.evidence.map((quote, idx) => (
                          <p key={idx} className="text-xs text-slate-800 dark:text-slate-200 italic leading-relaxed">
                            &ldquo;{quote}&rdquo;
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Paraphrasing Analysis */}
                    {m.paraphrases.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                          <span>Paraphrasing &amp; Keywords</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {m.paraphrases.map((pair, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <span className="text-slate-500 dark:text-slate-400">{pair.q}</span>
                                <span className="mx-1.5 text-violet-500">→</span>
                                <strong className="text-slate-900 dark:text-slate-100">{pair.p}</strong>
                                {pair.uz && (
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                    {pair.uz}
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => void handleSaveToVocab(m, pair.p, pair.uz)}
                                title="Save to Vocabulary Bank"
                                className="p-1.5 rounded-md text-violet-600 dark:text-violet-400 hover:bg-violet-500/10 shrink-0"
                              >
                                <BookMarked className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Explanation EN / UZ */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                      {(lang === 'both' || lang === 'en') && (
                        <div className="p-3.5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
                          <p className="text-[11px] font-semibold text-violet-600 dark:text-violet-400 mb-1">
                            Explanation (EN)
                          </p>
                          <p className="text-slate-700 dark:text-slate-300">{m.explanationEn}</p>
                        </div>
                      )}
                      {(lang === 'both' || lang === 'uz') && (
                        <div className="p-3.5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
                          <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mb-1">
                            Tushuntirish (UZ)
                          </p>
                          <p className="text-slate-700 dark:text-slate-300">{m.explanationUz}</p>
                        </div>
                      )}
                    </div>

                    {m.distractorNote && (
                      <div className="p-3 rounded-lg bg-rose-50/70 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-xs text-rose-800 dark:text-rose-200">
                        <strong>Distractor Alert:</strong> {m.distractorNote}
                      </div>
                    )}

                    {/* Strategy */}
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-200">
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong>Recommended Strategy:</strong> {m.strategy}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
