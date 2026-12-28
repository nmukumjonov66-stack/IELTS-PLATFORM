import { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import {
  VocabItem,
  createVocabItem,
  deleteVocabItem,
  loadVocabAll,
  upsertVocabItem,
} from '../lib/vocabStore';

interface VocabularyBankViewProps {
  store: IeltsStore;
}

export function VocabularyBankView({ store }: VocabularyBankViewProps) {
  const [items, setItems] = useState<VocabItem[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | VocabItem['status']>('all');
  const [skillFilter, setSkillFilter] = useState<'all' | VocabItem['skill']>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  // Flashcard state
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Form fields
  const [term, setTerm] = useState('');
  const [translationUz, setTranslationUz] = useState('');
  const [definitionEn, setDefinitionEn] = useState('');
  const [synonyms, setSynonyms] = useState('');
  const [example, setExample] = useState('');
  const [sourceTitle, setSourceTitle] = useState('');
  const [skill, setSkill] = useState<VocabItem['skill']>('Reading');

  useEffect(() => {
    void loadVocabAll().then(setItems);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((it) => {
      if (statusFilter !== 'all' && it.status !== statusFilter) return false;
      if (skillFilter !== 'all' && it.skill !== skillFilter) return false;
      if (!q) return true;
      return (
        it.term.toLowerCase().includes(q) ||
        it.translationUz.toLowerCase().includes(q) ||
        it.definitionEn.toLowerCase().includes(q) ||
        it.synonyms.toLowerCase().includes(q) ||
        it.sourceTitle.toLowerCase().includes(q)
      );
    });
  }, [items, search, statusFilter, skillFilter]);

  const counts = useMemo(
    () => ({
      total: items.length,
      learning: items.filter((x) => x.status === 'learning').length,
      reviewing: items.filter((x) => x.status === 'reviewing').length,
      mastered: items.filter((x) => x.status === 'mastered').length,
    }),
    [items]
  );

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim()) return;
    const item = createVocabItem({
      term,
      translationUz,
      definitionEn,
      synonyms,
      example,
      sourceTitle,
      skill,
    });
    const next = await upsertVocabItem(item);
    setItems(next);
    setTerm('');
    setTranslationUz('');
    setDefinitionEn('');
    setSynonyms('');
    setExample('');
    setSourceTitle('');
    setShowAddForm(false);
    store.pushToast('success', 'Word added', `"${item.term}" saved to Vocabulary Bank.`);
  };

  const handleStatusChange = async (item: VocabItem, status: VocabItem['status']) => {
    const updated: VocabItem = { ...item, status, updatedAt: new Date().toISOString() };
    const next = await upsertVocabItem(updated);
    setItems(next);
  };

  const handleDelete = async (id: string) => {
    const next = await deleteVocabItem(id);
    setItems(next);
    store.pushToast('info', 'Removed from Vocabulary Bank');
  };

  const activeCard = filtered.length > 0 ? filtered[cardIndex % filtered.length] : null;
  const inputClass =
    'w-full px-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Vocabulary Bank
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Collect high-band paraphrases, synonyms, and academic words offline with flashcard review.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={() => {
              setFlashcardMode((v) => !v);
              setFlipped(false);
              setCardIndex(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#131926] disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {flashcardMode ? 'List View' : 'Flashcard Review'}
          </button>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Word
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ['Total Saved', counts.total, 'text-slate-900 dark:text-slate-50'],
          ['Learning', counts.learning, 'text-amber-600 dark:text-amber-400'],
          ['Reviewing', counts.reviewing, 'text-blue-600 dark:text-blue-400'],
          ['Mastered', counts.mastered, 'text-emerald-600 dark:text-emerald-400'],
        ].map(([label, val, cls]) => (
          <div
            key={label as string}
            className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{label as string}</p>
            <p className={`mt-1.5 text-2xl font-mono font-semibold tabular-nums ${cls as string}`}>
              {val as number}
            </p>
          </div>
        ))}
      </div>

      {/* Add Word Form */}
      {showAddForm && (
        <form
          onSubmit={(e) => void handleAdd(e)}
          className="p-5 rounded-xl bg-white dark:bg-[#0d111c] border border-violet-500/30 space-y-4"
        >
          <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
            Save New Vocabulary Item
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Word / Phrase *</label>
              <input
                type="text"
                required
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="e.g. ubiquitous"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Uzbek Translation</label>
              <input
                type="text"
                value={translationUz}
                onChange={(e) => setTranslationUz(e.target.value)}
                placeholder="e.g. hamma joyda uchraydigan"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Skill</label>
              <select
                value={skill}
                onChange={(e) => setSkill(e.target.value as VocabItem['skill'])}
                className={inputClass}
              >
                <option value="Reading">Reading</option>
                <option value="Listening">Listening</option>
                <option value="Writing">Writing</option>
                <option value="Speaking">Speaking</option>
                <option value="General">General</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">English Definition</label>
              <input
                type="text"
                value={definitionEn}
                onChange={(e) => setDefinitionEn(e.target.value)}
                placeholder="Present, appearing, or found everywhere"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Synonyms / Paraphrases</label>
              <input
                type="text"
                value={synonyms}
                onChange={(e) => setSynonyms(e.target.value)}
                placeholder="widespread, pervasive, universal"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">Source Passage / Test</label>
              <input
                type="text"
                value={sourceTitle}
                onChange={(e) => setSourceTitle(e.target.value)}
                placeholder="e.g. Lean Production"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Context Example Sentence</label>
            <input
              type="text"
              value={example}
              onChange={(e) => setExample(e.target.value)}
              placeholder="Paste the supporting sentence from the passage or transcript..."
              className={inputClass}
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white"
            >
              Save Word
            </button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['all', 'learning', 'reviewing', 'mastered'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setStatusFilter(s);
                  setCardIndex(0);
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize transition-colors ${
                  statusFilter === s
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value as 'all' | VocabItem['skill'])}
            aria-label="Filter by skill"
            className="px-2.5 py-1.5 text-xs rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200"
          >
            <option value="all">All Skills</option>
            <option value="Reading">Reading</option>
            <option value="Listening">Listening</option>
            <option value="Writing">Writing</option>
            <option value="Speaking">Speaking</option>
            <option value="General">General</option>
          </select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search words or meanings..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* Flashcard Mode */}
      {flashcardMode && activeCard ? (
        <div className="max-w-xl mx-auto space-y-4">
          <div
            onClick={() => setFlipped((v) => !v)}
            className="min-h-[260px] p-8 rounded-2xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] shadow-sm flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:border-violet-400/60"
          >
            <p className="text-[11px] font-mono text-slate-400 mb-3">
              Card {(cardIndex % filtered.length) + 1} / {filtered.length} · Click to {flipped ? 'hide' : 'reveal'}
            </p>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-slate-50">
              {activeCard.term}
            </h2>
            {flipped && (
              <div className="mt-5 space-y-2 text-sm">
                {activeCard.translationUz && (
                  <p className="text-violet-600 dark:text-violet-400 font-semibold">
                    {activeCard.translationUz}
                  </p>
                )}
                {activeCard.definitionEn && (
                  <p className="text-slate-600 dark:text-slate-300">{activeCard.definitionEn}</p>
                )}
                {activeCard.synonyms && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Synonyms: {activeCard.synonyms}
                  </p>
                )}
                {activeCard.example && (
                  <p className="text-xs italic text-slate-500 dark:text-slate-400 pt-2">
                    &ldquo;{activeCard.example}&rdquo;
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i - 1 + filtered.length) % filtered.length);
              }}
              className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-[#1e2638] bg-white dark:bg-[#0d111c] text-slate-700 dark:text-slate-200"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => {
                void handleStatusChange(activeCard, 'reviewing');
                setFlipped(false);
                setCardIndex((i) => (i + 1) % filtered.length);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-blue-600 text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Review Again
            </button>
            <button
              type="button"
              onClick={() => {
                void handleStatusChange(activeCard, 'mastered');
                setFlipped(false);
                setCardIndex((i) => (i + 1) % filtered.length);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-emerald-600 text-white"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
            </button>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-2">
          <BookMarked className="w-7 h-7 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Your Vocabulary Bank is empty.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Add words manually above or click the bookmark icon next to any paraphrase inside the Mistake Tracker.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((it) => (
            <article
              key={it.id}
              className="p-5 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
                      {it.term}
                    </h3>
                    {it.translationUz && (
                      <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                        {it.translationUz}
                      </p>
                    )}
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-medium rounded bg-slate-100 dark:bg-[#131926] text-slate-500 dark:text-slate-400">
                    {it.skill}
                  </span>
                </div>

                {it.definitionEn && (
                  <p className="text-xs text-slate-600 dark:text-slate-300">{it.definitionEn}</p>
                )}
                {it.synonyms && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    <strong>Synonyms:</strong> {it.synonyms}
                  </p>
                )}
                {it.example && (
                  <p className="text-[11px] italic text-slate-500 dark:text-slate-400 line-clamp-3">
                    &ldquo;{it.example}&rdquo;
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-[#1e2638] flex items-center justify-between gap-2">
                <select
                  value={it.status}
                  onChange={(e) => void handleStatusChange(it, e.target.value as VocabItem['status'])}
                  aria-label={`Status for ${it.term}`}
                  className="px-2 py-1 text-[11px] rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 capitalize"
                >
                  <option value="learning">Learning</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="mastered">Mastered</option>
                </select>

                <div className="flex items-center gap-2 min-w-0">
                  {it.sourceTitle && (
                    <span className="text-[10px] text-slate-400 truncate max-w-[120px]">
                      {it.sourceTitle}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleDelete(it.id)}
                    aria-label={`Delete ${it.term}`}
                    className="p-1 text-slate-400 hover:text-rose-500 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
