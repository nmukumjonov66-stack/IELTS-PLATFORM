import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  Layers,
  Plus,
  RotateCw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { ArticleItem, VocabCardItem, VocabMastery } from '../../types/ielts';

interface VocabularyBuilderProps {
  vocabCards: VocabCardItem[];
  articles: ArticleItem[];
  onAddVocab: (input: {
    articleId: string;
    articleTitle: string;
    word: string;
    partOfSpeech: string;
    phonetic: string;
    uzbekMeaning: string;
    englishDefinition: string;
    synonyms: string[];
    exampleSentence: string;
    mastery?: VocabMastery;
  }) => Promise<unknown>;
  onUpdateVocab: (
    id: string,
    patch: Partial<
      Pick<
        VocabCardItem,
        | 'articleId'
        | 'articleTitle'
        | 'word'
        | 'partOfSpeech'
        | 'phonetic'
        | 'uzbekMeaning'
        | 'englishDefinition'
        | 'synonyms'
        | 'exampleSentence'
        | 'mastery'
      >
    >
  ) => Promise<void>;
  onCycleMastery: (card: VocabCardItem, next?: VocabMastery) => Promise<void>;
  onDeleteVocab: (id: string) => Promise<void>;
  onOpenArticle: (articleId: string) => void;
}

export function VocabularyBuilder({
  vocabCards,
  articles,
  onAddVocab,
  onUpdateVocab,
  onCycleMastery,
  onDeleteVocab,
  onOpenArticle,
}: VocabularyBuilderProps) {
  const [search, setSearch] = useState('');
  const [masteryFilter, setMasteryFilter] = useState<'all' | VocabMastery>('all');
  const [articleFilter, setArticleFilter] = useState('all');
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Add / Edit modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<VocabCardItem | null>(null);
  const [word, setWord] = useState('');
  const [pos, setPos] = useState('noun');
  const [phonetic, setPhonetic] = useState('');
  const [uzbekMeaning, setUzbekMeaning] = useState('');
  const [englishDefinition, setEnglishDefinition] = useState('');
  const [synonymsText, setSynonymsText] = useState('');
  const [exampleSentence, setExampleSentence] = useState('');
  const [linkedArticleId, setLinkedArticleId] = useState('');
  const [mastery, setMastery] = useState<VocabMastery>('new');

  const stats = useMemo(() => {
    const newCount = vocabCards.filter((v) => v.mastery === 'new').length;
    const learningCount = vocabCards.filter((v) => v.mastery === 'learning').length;
    const masteredCount = vocabCards.filter((v) => v.mastery === 'mastered').length;
    const totalReviews = vocabCards.reduce((sum, v) => sum + v.reviewCount, 0);
    return { newCount, learningCount, masteredCount, totalReviews };
  }, [vocabCards]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vocabCards.filter((v) => {
      if (masteryFilter !== 'all' && v.mastery !== masteryFilter) return false;
      if (articleFilter !== 'all' && v.articleId !== articleFilter) return false;
      if (!q) return true;
      return (
        v.word.toLowerCase().includes(q) ||
        v.uzbekMeaning.toLowerCase().includes(q) ||
        v.englishDefinition.toLowerCase().includes(q) ||
        v.synonyms.some((s) => s.toLowerCase().includes(q)) ||
        v.articleTitle.toLowerCase().includes(q)
      );
    });
  }, [vocabCards, masteryFilter, articleFilter, search]);

  const openAddModal = () => {
    setEditing(null);
    setWord('');
    setPos('noun');
    setPhonetic('');
    setUzbekMeaning('');
    setEnglishDefinition('');
    setSynonymsText('');
    setExampleSentence('');
    setLinkedArticleId(articles[0]?.id ?? '');
    setMastery('new');
    setModalOpen(true);
  };

  const openEditModal = (card: VocabCardItem) => {
    setEditing(card);
    setWord(card.word);
    setPos(card.partOfSpeech);
    setPhonetic(card.phonetic);
    setUzbekMeaning(card.uzbekMeaning);
    setEnglishDefinition(card.englishDefinition);
    setSynonymsText(card.synonyms.join(', '));
    setExampleSentence(card.exampleSentence);
    setLinkedArticleId(card.articleId);
    setMastery(card.mastery);
    setModalOpen(true);
  };

  const handleSaveModal = async (e: FormEvent) => {
    e.preventDefault();
    if (!word.trim() || !uzbekMeaning.trim()) return;
    const art = articles.find((a) => a.id === linkedArticleId);
    const syns = synonymsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editing) {
      await onUpdateVocab(editing.id, {
        articleId: linkedArticleId,
        articleTitle: art?.title ?? editing.articleTitle,
        word: word.trim(),
        partOfSpeech: pos.trim() || 'vocabulary',
        phonetic: phonetic.trim(),
        uzbekMeaning: uzbekMeaning.trim(),
        englishDefinition: englishDefinition.trim(),
        synonyms: syns,
        exampleSentence: exampleSentence.trim(),
        mastery,
      });
    } else {
      await onAddVocab({
        articleId: linkedArticleId,
        articleTitle: art?.title ?? 'Personal Vocabulary',
        word: word.trim(),
        partOfSpeech: pos.trim() || 'vocabulary',
        phonetic: phonetic.trim(),
        uzbekMeaning: uzbekMeaning.trim(),
        englishDefinition: englishDefinition.trim(),
        synonyms: syns,
        exampleSentence: exampleSentence.trim(),
        mastery,
      });
    }
    setModalOpen(false);
  };

  const exportVocab = (fmt: 'csv' | 'markdown' | 'json') => {
    let content = '';
    let mime = 'text/plain;charset=utf-8';
    let ext = 'txt';

    if (fmt === 'json') {
      content = JSON.stringify(filtered, null, 2);
      mime = 'application/json;charset=utf-8';
      ext = 'json';
    } else if (fmt === 'csv') {
      const esc = (s: string) => `"${String(s).replace(/"/g, '""')}"`;
      const header = ['Word', 'Part of Speech', 'Phonetic', 'Uzbek Meaning', 'English Definition', 'Synonyms', 'Example', 'Mastery', 'Article'].join(',');
      const rows = filtered.map((v) =>
        [
          esc(v.word),
          esc(v.partOfSpeech),
          esc(v.phonetic),
          esc(v.uzbekMeaning),
          esc(v.englishDefinition),
          esc(v.synonyms.join('; ')),
          esc(v.exampleSentence),
          esc(v.mastery),
          esc(v.articleTitle),
        ].join(',')
      );
      content = [header, ...rows].join('\n');
      mime = 'text/csv;charset=utf-8';
      ext = 'csv';
    } else {
      content = [
        `# Nodirbek's IELTS — Vocabulary Bank (${filtered.length} words)\n`,
        ...filtered.map(
          (v) =>
            `## ${v.word} (${v.partOfSpeech}${v.phonetic ? ` · ${v.phonetic}` : ''}) [${v.mastery}]\n- **Uzbek:** ${v.uzbekMeaning}\n- **Definition:** ${v.englishDefinition || '—'}\n- **Synonyms:** ${v.synonyms.join(', ') || '—'}\n- **Example:** ${v.exampleSentence || '—'}\n- **Source:** ${v.articleTitle || 'General'}\n`
        ),
      ].join('\n');
      mime = 'text/markdown;charset=utf-8';
      ext = 'md';
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nodirbek-ielts-vocab.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeFlashcard = filtered.length > 0 ? filtered[cardIndex % filtered.length] : null;

  return (
    <div className="space-y-5">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Saved Words</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {vocabCards.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {stats.totalReviews} flashcard reviews logged
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">New Words</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {stats.newCount}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Ready for initial review</p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">In Learning</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
            {stats.learningCount}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Active spaced repetition</p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Mastered</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {stats.masteredCount}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {vocabCards.length > 0 ? Math.round((stats.masteredCount / vocabCards.length) * 100) : 0}% mastery rate
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Vocabulary Word</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFlashcardMode((m) => !m);
                setCardIndex(0);
                setFlipped(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                flashcardMode
                  ? 'border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                  : 'border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{flashcardMode ? 'Exit Flashcard Mode' : 'Flashcard Review Mode'}</span>
            </button>
            <button
              type="button"
              onClick={() => exportVocab('csv')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
            <button
              type="button"
              onClick={() => exportVocab('markdown')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Markdown</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCardIndex(0);
                }}
                placeholder="Search English, Uzbek, or synonym..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>

            <select
              value={articleFilter}
              onChange={(e) => {
                setArticleFilter(e.target.value);
                setCardIndex(0);
              }}
              aria-label="Filter vocabulary by article"
              className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-800 dark:text-slate-200 max-w-[220px]"
            >
              <option value="all">All Articles</option>
              {articles.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['all', 'new', 'learning', 'mastered'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMasteryFilter(m);
                  setCardIndex(0);
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize whitespace-nowrap ${
                  masteryFilter === m
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Showing {filtered.length} words
          </span>
        </div>
      </div>

      {/* Flashcard Review Deck */}
      {flashcardMode && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0d111c] border border-violet-500/30 space-y-5">
          {!activeFlashcard ? (
            <p className="text-sm text-center text-slate-500 dark:text-slate-400 py-8">
              No vocabulary cards match your current filter.
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Card {(cardIndex % filtered.length) + 1} of {filtered.length} · {activeFlashcard.articleTitle || 'General'}
                </span>
                <span className="font-mono tabular-nums capitalize">
                  Status: {activeFlashcard.mastery} · {activeFlashcard.reviewCount} reviews
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="w-full min-h-[220px] p-8 rounded-2xl bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] hover:border-violet-500/40 text-center flex flex-col items-center justify-center gap-3 transition-all"
              >
                {!flipped ? (
                  <>
                    <span className="text-xs font-medium text-violet-600 dark:text-violet-400">
                      {activeFlashcard.partOfSpeech}
                      {activeFlashcard.phonetic ? ` · ${activeFlashcard.phonetic}` : ''}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-50">
                      {activeFlashcard.word}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                      <RotateCw className="w-3.5 h-3.5" />
                      Click card to reveal Uzbek meaning &amp; examples
                    </span>
                  </>
                ) : (
                  <div className="space-y-3 max-w-xl">
                    <p className="text-lg font-display font-semibold text-violet-700 dark:text-violet-300">
                      {activeFlashcard.uzbekMeaning}
                    </p>
                    {activeFlashcard.englishDefinition && (
                      <p className="text-sm text-slate-700 dark:text-slate-200">
                        {activeFlashcard.englishDefinition}
                      </p>
                    )}
                    {activeFlashcard.synonyms.length > 0 && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Synonyms: {activeFlashcard.synonyms.join(' · ')}
                      </p>
                    )}
                    {activeFlashcard.exampleSentence && (
                      <p className="text-xs italic text-slate-500 dark:text-slate-400 pt-1">
                        &ldquo;{activeFlashcard.exampleSentence}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIndex((i) => (i - 1 + filtered.length) % filtered.length);
                  }}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300"
                >
                  Previous
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { m: 'new', label: 'Needs Review (New)', cls: 'bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-slate-100' },
                      { m: 'learning', label: 'Still Learning', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300' },
                      { m: 'mastered', label: 'Mastered', cls: 'bg-emerald-600 text-white' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.m}
                      type="button"
                      onClick={() => {
                        void onCycleMastery(activeFlashcard, btn.m);
                        setFlipped(false);
                        setCardIndex((i) => (i + 1) % filtered.length);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap ${btn.cls}`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIndex((i) => (i + 1) % filtered.length);
                  }}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Vocabulary Grid */}
      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-center space-y-2">
          <Sparkles className="w-6 h-6 text-violet-500 mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-300">No vocabulary cards found.</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Adjust your filters or add a new IELTS vocabulary card with Uzbek translation.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((card) => (
            <div
              key={card.id}
              className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                        {card.word}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {card.partOfSpeech}
                        {card.phonetic ? ` · ${card.phonetic}` : ''}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
                      {card.uzbekMeaning}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void onCycleMastery(card)}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded capitalize whitespace-nowrap shrink-0 ${
                      card.mastery === 'mastered'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : card.mastery === 'learning'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {card.mastery === 'mastered' && <CheckCircle2 className="w-3 h-3" />}
                    <span>{card.mastery}</span>
                  </button>
                </div>

                {card.englishDefinition && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.englishDefinition}
                  </p>
                )}

                {card.synonyms.length > 0 && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Synonyms: {card.synonyms.join(' · ')}
                  </p>
                )}

                {card.exampleSentence && (
                  <p className="text-xs italic text-slate-500 dark:text-slate-400 leading-relaxed">
                    &ldquo;{card.exampleSentence}&rdquo;
                  </p>
                )}
              </div>

              <div className="pt-2.5 border-t border-slate-100 dark:border-[#1e2638] flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                {card.articleId ? (
                  <button
                    type="button"
                    onClick={() => onOpenArticle(card.articleId)}
                    className="truncate hover:text-violet-600 dark:hover:text-violet-400 text-left"
                  >
                    Source: {card.articleTitle || 'Article'}
                  </button>
                ) : (
                  <span>General Bank · {card.dateAdded}</span>
                )}

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(card)}
                    aria-label={`Edit ${card.word}`}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void onDeleteVocab(card.id)}
                    aria-label={`Delete ${card.word}`}
                    className="p-1 text-slate-400 hover:text-rose-500 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={editing ? 'Edit Vocabulary Word' : 'Add Vocabulary Word'}
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-[#1e2638] flex items-center justify-between">
              <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50">
                {editing ? 'Edit Vocabulary Card' : 'Add Vocabulary Card'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveModal} className="overflow-y-auto p-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Word or Phrase
                  </label>
                  <input
                    type="text"
                    required
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                    className="w-full px-3 py-1.5 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Part of Speech
                  </label>
                  <input
                    type="text"
                    value={pos}
                    onChange={(e) => setPos(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Phonetic IPA
                  </label>
                  <input
                    type="text"
                    value={phonetic}
                    onChange={(e) => setPhonetic(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Uzbek Meaning
                  </label>
                  <input
                    type="text"
                    required
                    value={uzbekMeaning}
                    onChange={(e) => setUzbekMeaning(e.target.value)}
                    className="w-full px-3 py-1.5 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    English Definition
                  </label>
                  <input
                    type="text"
                    value={englishDefinition}
                    onChange={(e) => setEnglishDefinition(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Synonyms (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={synonymsText}
                    onChange={(e) => setSynonymsText(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Example Sentence
                  </label>
                  <textarea
                    rows={2}
                    value={exampleSentence}
                    onChange={(e) => setExampleSentence(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Linked Article
                  </label>
                  <select
                    value={linkedArticleId}
                    onChange={(e) => setLinkedArticleId(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100"
                  >
                    <option value="">General Vocabulary</option>
                    {articles.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Mastery Level
                  </label>
                  <select
                    value={mastery}
                    onChange={(e) => setMastery(e.target.value as VocabMastery)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100"
                  >
                    <option value="new">New</option>
                    <option value="learning">Learning</option>
                    <option value="mastered">Mastered</option>
                  </select>
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white"
                >
                  {editing ? 'Update Word' : 'Save Word'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
