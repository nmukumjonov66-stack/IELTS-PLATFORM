import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  FileText,
  Highlighter,
  Layers,
  Minus,
  Pause,
  Play,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { todayISO } from '../../lib/analytics';
import { makeSafeId } from '../../lib/validation';
import {
  ArticleBookmark,
  ArticleComprehension,
  ArticleHighlight,
  ArticleItem,
  HighlightColor,
  VocabCardItem,
  VocabMastery,
} from '../../types/ielts';

interface ArticleReaderProps {
  article: ArticleItem;
  vocabCards: VocabCardItem[];
  onBack: () => void;
  onSaveReaderState: (
    id: string,
    patch: {
      highlights?: ArticleHighlight[];
      bookmarks?: ArticleBookmark[];
      comprehension?: ArticleComprehension;
      readingProgress?: number;
      favorite?: boolean;
      completed?: boolean;
      lastReadDate?: string;
      completedDate?: string;
    }
  ) => Promise<void>;
  onLogReadingSession: (input: {
    articleId: string;
    articleTitle: string;
    category: string;
    minutes: number;
    progressAfter: number;
    markCompleted?: boolean;
  }) => Promise<void>;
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
  onCycleVocabMastery: (card: VocabCardItem, next?: VocabMastery) => Promise<void>;
  onDeleteVocab: (id: string) => Promise<void>;
}

type ReaderFont = 'serif' | 'sans' | 'mono';
type ReaderTheme = 'light' | 'sepia' | 'dark';
type CompanionTab = 'vocab' | 'comprehension' | 'marks' | 'idioms';

interface ReaderPrefs {
  font: ReaderFont;
  fontSize: number;
  lineHeight: number;
  theme: ReaderTheme;
}

const DEFAULT_PREFS: ReaderPrefs = {
  font: 'serif',
  fontSize: 17,
  lineHeight: 1.75,
  theme: 'light',
};

function loadReaderPrefs(): ReaderPrefs {
  try {
    const raw = localStorage.getItem('nodirbek_reader_prefs');
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<ReaderPrefs>;
    return {
      font: parsed.font === 'sans' || parsed.font === 'mono' || parsed.font === 'serif' ? parsed.font : 'serif',
      fontSize: typeof parsed.fontSize === 'number' ? Math.max(15, Math.min(22, parsed.fontSize)) : 17,
      lineHeight:
        typeof parsed.lineHeight === 'number' ? Math.max(1.5, Math.min(2.0, parsed.lineHeight)) : 1.75,
      theme: parsed.theme === 'dark' || parsed.theme === 'sepia' || parsed.theme === 'light' ? parsed.theme : 'light',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

const HIGHLIGHT_CLASSES: Record<HighlightColor, string> = {
  amber: 'bg-amber-200/80 dark:bg-amber-500/30 text-inherit rounded px-0.5 cursor-pointer',
  violet: 'bg-violet-200/80 dark:bg-violet-500/30 text-inherit rounded px-0.5 cursor-pointer',
  emerald: 'bg-emerald-200/80 dark:bg-emerald-500/30 text-inherit rounded px-0.5 cursor-pointer',
  blue: 'bg-sky-200/80 dark:bg-sky-500/30 text-inherit rounded px-0.5 cursor-pointer',
};

function renderParagraphWithHighlights(
  text: string,
  highlights: ArticleHighlight[],
  onSelectHighlight: (hl: ArticleHighlight) => void
): ReactNode {
  if (highlights.length === 0) return text;

  const ranges: Array<{ start: number; end: number; hl: ArticleHighlight }> = [];
  for (const hl of highlights) {
    const needle = hl.text.trim();
    if (!needle) continue;
    const idx = text.indexOf(needle);
    if (idx === -1) continue;
    const start = idx;
    const end = idx + needle.length;
    const overlaps = ranges.some((r) => !(end <= r.start || start >= r.end));
    if (!overlaps) {
      ranges.push({ start, end, hl });
    }
  }

  if (ranges.length === 0) return text;
  ranges.sort((a, b) => a.start - b.start);

  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const r of ranges) {
    if (r.start > cursor) {
      nodes.push(text.slice(cursor, r.start));
    }
    nodes.push(
      <mark
        key={r.hl.id}
        title={r.hl.note || 'Click to view or remove highlight'}
        onClick={(e) => {
          e.stopPropagation();
          onSelectHighlight(r.hl);
        }}
        className={HIGHLIGHT_CLASSES[r.hl.color]}
      >
        {text.slice(r.start, r.end)}
      </mark>
    );
    cursor = r.end;
  }
  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }
  return nodes;
}

export function ArticleReader({
  article,
  vocabCards,
  onBack,
  onSaveReaderState,
  onLogReadingSession,
  onAddVocab,
  onCycleVocabMastery,
  onDeleteVocab,
}: ArticleReaderProps) {
  const [prefs, setPrefs] = useState<ReaderPrefs>(loadReaderPrefs);
  const [showPdfView, setShowPdfView] = useState(false);
  const [companionTab, setCompanionTab] = useState<CompanionTab>('vocab');

  // Timer state
  const [timerRunning, setTimerRunning] = useState(true);
  const [elapsedSecs, setElapsedSecs] = useState(0);

  // Scroll & reading progress
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const paragraphRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const lastSavedProgressRef = useRef<number>(article.readingProgress);
  const [localProgress, setLocalProgress] = useState<number>(article.readingProgress);

  // Selection popover state
  const [selectionState, setSelectionState] = useState<{
    paragraphIndex: number;
    text: string;
    noteDraft: string;
  } | null>(null);
  const [activeHighlight, setActiveHighlight] = useState<ArticleHighlight | null>(null);

  // Comprehension draft state
  const [summary, setSummary] = useState(article.comprehension.summary);
  const [mainIdeas, setMainIdeas] = useState<string[]>(article.comprehension.mainIdeas);
  const [newIdea, setNewIdea] = useState('');
  const [notes, setNotes] = useState(article.comprehension.notes);
  const [promptResponses, setPromptResponses] = useState<Record<string, string>>(
    article.comprehension.promptResponses
  );
  const [understanding, setUnderstanding] = useState<number>(article.comprehension.understanding);
  const [compDirty, setCompDirty] = useState(false);
  const [savingComp, setSavingComp] = useState(false);

  // Quick Add Vocab modal state
  const [vocabModalOpen, setVocabModalOpen] = useState(false);
  const [vWord, setVWord] = useState('');
  const [vPos, setVPos] = useState('noun');
  const [vPhonetic, setVPhonetic] = useState('');
  const [vUzbek, setVUzbek] = useState('');
  const [vDef, setVDef] = useState('');
  const [vSyns, setVSyns] = useState('');
  const [vExample, setVExample] = useState('');

  useEffect(() => {
    localStorage.setItem('nodirbek_reader_prefs', JSON.stringify(prefs));
  }, [prefs]);

  // Sync draft when switching articles
  useEffect(() => {
    setLocalProgress(article.readingProgress);
    lastSavedProgressRef.current = article.readingProgress;
    setSummary(article.comprehension.summary);
    setMainIdeas(article.comprehension.mainIdeas);
    setNotes(article.comprehension.notes);
    setPromptResponses(article.comprehension.promptResponses);
    setUnderstanding(article.comprehension.understanding);
    setCompDirty(false);
    setSelectionState(null);
    setActiveHighlight(null);
    setShowPdfView(false);
    setElapsedSecs(0);
  }, [article.id]);

  // Keep progress updated if parent Firestore doc updates externally
  useEffect(() => {
    setLocalProgress(article.readingProgress);
    lastSavedProgressRef.current = article.readingProgress;
  }, [article.readingProgress]);

  useEffect(() => {
    if (!timerRunning) return;
    const timer = window.setInterval(() => {
      setElapsedSecs((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerRunning]);

  const articleVocab = useMemo(
    () => vocabCards.filter((v) => v.articleId === article.id),
    [vocabCards, article.id]
  );

  const handleParagraphSelection = (paragraphIndex: number) => {
    const sel = window.getSelection();
    const raw = sel ? sel.toString().trim() : '';
    if (!raw || raw.length < 2) {
      return;
    }
    setActiveHighlight(null);
    setSelectionState({
      paragraphIndex,
      text: raw.slice(0, 580),
      noteDraft: '',
    });
  };

  const handleAddHighlight = async (color: HighlightColor) => {
    if (!selectionState) return;
    const nextHl: ArticleHighlight = {
      id: makeSafeId('hl'),
      paragraphIndex: selectionState.paragraphIndex,
      text: selectionState.text,
      color,
      note: selectionState.noteDraft.trim(),
      createdDate: todayISO(),
    };
    const nextList = [...article.highlights, nextHl];
    setSelectionState(null);
    window.getSelection()?.removeAllRanges();
    await onSaveReaderState(article.id, {
      highlights: nextList,
      lastReadDate: todayISO(),
    });
  };

  const handleRemoveHighlight = async (hlId: string) => {
    const nextList = article.highlights.filter((h) => h.id !== hlId);
    setActiveHighlight(null);
    await onSaveReaderState(article.id, { highlights: nextList });
  };

  const handleToggleBookmarkParagraph = async (paragraphIndex: number) => {
    const existing = article.bookmarks.find((b) => b.paragraphIndex === paragraphIndex);
    if (existing) {
      await onSaveReaderState(article.id, {
        bookmarks: article.bookmarks.filter((b) => b.id !== existing.id),
      });
      return;
    }
    const paraText = article.paragraphs[paragraphIndex] ?? '';
    const nextBm: ArticleBookmark = {
      id: makeSafeId('bm'),
      paragraphIndex,
      excerpt: paraText.slice(0, 140),
      label: `Paragraph ${paragraphIndex + 1}`,
      createdDate: todayISO(),
    };
    await onSaveReaderState(article.id, {
      bookmarks: [...article.bookmarks, nextBm],
      lastReadDate: todayISO(),
    });
  };

  const handleRemoveBookmark = async (bmId: string) => {
    await onSaveReaderState(article.id, {
      bookmarks: article.bookmarks.filter((b) => b.id !== bmId),
    });
  };

  const jumpToParagraph = (idx: number) => {
    const el = paragraphRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const openQuickVocabModal = (prefillWord = '', prefillSentence = '') => {
    setVWord(prefillWord);
    setVPos(prefillWord.includes(' ') ? 'phrase' : 'vocabulary');
    setVPhonetic('');
    setVUzbek('');
    setVDef('');
    setVSyns('');
    setVExample(prefillSentence);
    setVocabModalOpen(true);
  };

  const handleSubmitVocab = async (e: FormEvent) => {
    e.preventDefault();
    if (!vWord.trim()) return;
    await onAddVocab({
      articleId: article.id,
      articleTitle: article.title,
      word: vWord.trim(),
      partOfSpeech: vPos.trim() || 'vocabulary',
      phonetic: vPhonetic.trim(),
      uzbekMeaning: vUzbek.trim() || vDef.trim() || vWord.trim(),
      englishDefinition: vDef.trim(),
      synonyms: vSyns
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      exampleSentence: vExample.trim(),
      mastery: 'new',
    });
    setVocabModalOpen(false);
    setCompanionTab('vocab');
  };

  const handleSaveComprehension = async () => {
    setSavingComp(true);
    try {
      await onSaveReaderState(article.id, {
        comprehension: {
          summary,
          mainIdeas,
          notes,
          promptResponses,
          understanding,
        },
        lastReadDate: todayISO(),
      });
      setCompDirty(false);
    } finally {
      setSavingComp(false);
    }
  };

  const handleAddIdea = () => {
    const trimmed = newIdea.trim();
    if (!trimmed) return;
    setMainIdeas((prev) => [...prev, trimmed]);
    setNewIdea('');
    setCompDirty(true);
  };

  const handleScrollProgress = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 20) return;
    const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
    if (pct > localProgress) {
      setLocalProgress(pct);
      if (pct - lastSavedProgressRef.current >= 10 || pct === 100) {
        lastSavedProgressRef.current = pct;
        void onSaveReaderState(article.id, {
          readingProgress: pct,
          lastReadDate: todayISO(),
          completed: pct >= 100 ? true : article.completed,
          completedDate: pct >= 100 ? article.completedDate || todayISO() : article.completedDate,
        });
      }
    }
  };

  const handleLogCurrentSession = async (markCompleted = false) => {
    const mins = Math.max(1, Math.round(elapsedSecs / 60) || 1);
    const nextProgress = markCompleted ? 100 : Math.max(localProgress, 10);
    await onLogReadingSession({
      articleId: article.id,
      articleTitle: article.title,
      category: article.category,
      minutes: mins,
      progressAfter: nextProgress,
      markCompleted,
    });
    setElapsedSecs(0);
  };

  const surfaceStyles: Record<ReaderTheme, string> = {
    light: 'bg-white text-slate-900 border-slate-200',
    sepia: 'bg-[#f8f1e3] text-[#2c251b] border-[#e4d7be]',
    dark: 'bg-[#0b0f1a] text-slate-100 border-[#1e2638]',
  };

  const mutedTextStyles: Record<ReaderTheme, string> = {
    light: 'text-slate-500',
    sepia: 'text-[#6e604b]',
    dark: 'text-slate-400',
  };

  const fontClass =
    prefs.font === 'serif' ? 'font-serif' : prefs.font === 'mono' ? 'font-mono' : 'font-sans';

  const minsDisplay = String(Math.floor(elapsedSecs / 60)).padStart(2, '0');
  const secsDisplay = String(elapsedSecs % 60).padStart(2, '0');

  return (
    <div className="space-y-4">
      {/* Top Reader Controls Bar */}
      <div className="p-3.5 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05] whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Library</span>
          </button>
          <button
            type="button"
            onClick={() => void onSaveReaderState(article.id, { favorite: !article.favorite })}
            aria-label="Toggle favorite"
            className={`p-1.5 rounded-lg border transition-colors ${
              article.favorite
                ? 'border-amber-400/50 bg-amber-500/10 text-amber-500'
                : 'border-slate-200 dark:border-[#1e2638] text-slate-400 hover:text-amber-500'
            }`}
          >
            <Star className={`w-4 h-4 ${article.favorite ? 'fill-current' : ''}`} />
          </button>
          {article.pdfUrl && (
            <button
              type="button"
              onClick={() => setShowPdfView((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                showPdfView
                  ? 'border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                  : 'border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{showPdfView ? 'Interactive View' : 'Original PDF'}</span>
            </button>
          )}
        </div>

        {/* Typography & Theme Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['serif', 'sans', 'mono'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setPrefs((p) => ({ ...p, font: f }))}
                className={`px-2 py-1 text-[11px] font-medium rounded capitalize whitespace-nowrap ${
                  prefs.font === f
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, fontSize: Math.max(15, p.fontSize - 1) }))}
              aria-label="Decrease font size"
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-[11px] font-mono tabular-nums text-slate-700 dark:text-slate-200 px-1">
              {prefs.fontSize}px
            </span>
            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, fontSize: Math.min(22, p.fontSize + 1) }))}
              aria-label="Increase font size"
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {([1.55, 1.75, 1.95] as const).map((lh, idx) => (
              <button
                key={lh}
                type="button"
                onClick={() => setPrefs((p) => ({ ...p, lineHeight: lh }))}
                title={`Line spacing ${lh}`}
                className={`px-2 py-1 text-[11px] font-medium rounded whitespace-nowrap ${
                  Math.abs(prefs.lineHeight - lh) < 0.08
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {idx === 0 ? 'Tight' : idx === 1 ? 'Balanced' : 'Airy'}
              </button>
            ))}
          </div>

          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            {(['light', 'sepia', 'dark'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setPrefs((p) => ({ ...p, theme: t }))}
                className={`px-2 py-1 text-[11px] font-medium rounded capitalize whitespace-nowrap ${
                  prefs.theme === t
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Reading Timer & Log Controls */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
            <Clock className="w-3.5 h-3.5 text-violet-500" />
            <span className="font-mono text-xs tabular-nums text-slate-800 dark:text-slate-100">
              {minsDisplay}:{secsDisplay}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pause timer' : 'Resume timer'}
              className="p-0.5 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
            >
              {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => void handleLogCurrentSession(false)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:border-violet-500/50 whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Log Time</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (article.completed) {
                void onSaveReaderState(article.id, { completed: false, completedDate: '' });
              } else {
                void handleLogCurrentSession(true);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
              article.completed
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{article.completed ? 'Completed' : 'Mark Completed'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Reader + Study Companion */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Article Reading Canvas */}
        <div className={`lg:col-span-7 xl:col-span-8 rounded-2xl border overflow-hidden ${surfaceStyles[prefs.theme]}`}>
          {/* Progress header inside reader */}
          <div className="px-6 py-4 border-b border-black/10 dark:border-white/10 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className={`text-xs font-medium ${mutedTextStyles[prefs.theme]}`}>
                {article.category} · {article.level} · {article.wordCount} words · ~{article.estimatedMins}m read
              </p>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-mono tabular-nums ${mutedTextStyles[prefs.theme]}`}>
                  Progress {localProgress}%
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={localProgress}
                  aria-label="Reading progress percentage"
                  onChange={(e) => setLocalProgress(Number(e.target.value))}
                  onMouseUp={() =>
                    void onSaveReaderState(article.id, {
                      readingProgress: localProgress,
                      lastReadDate: todayISO(),
                      completed: localProgress >= 100 ? true : article.completed,
                      completedDate:
                        localProgress >= 100 ? article.completedDate || todayISO() : article.completedDate,
                    })
                  }
                  onTouchEnd={() =>
                    void onSaveReaderState(article.id, {
                      readingProgress: localProgress,
                      lastReadDate: todayISO(),
                      completed: localProgress >= 100 ? true : article.completed,
                      completedDate:
                        localProgress >= 100 ? article.completedDate || todayISO() : article.completedDate,
                    })
                  }
                  className="w-24 accent-violet-600 cursor-pointer"
                />
              </div>
            </div>
            <div className="h-1 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-violet-600 transition-all"
                style={{ width: `${localProgress}%` }}
              />
            </div>
          </div>

          {showPdfView && article.pdfUrl ? (
            <div className="p-4">
              <iframe
                src={article.pdfUrl}
                title={article.title}
                className="w-full h-[680px] rounded-xl border border-slate-200 dark:border-[#1e2638] bg-white"
              />
            </div>
          ) : (
            <div
              ref={scrollContainerRef}
              onScroll={handleScrollProgress}
              className="max-h-[72vh] overflow-y-auto px-6 sm:px-10 py-8 space-y-6"
            >
              <header className="space-y-2 pb-4 border-b border-black/10 dark:border-white/10">
                <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight leading-tight">
                  {article.title}
                </h1>
                {article.subtitle && (
                  <p className={`text-sm sm:text-base leading-relaxed ${mutedTextStyles[prefs.theme]}`}>
                    {article.subtitle}
                  </p>
                )}
                <p className={`text-[11px] pt-1 ${mutedTextStyles[prefs.theme]}`}>
                  Tip: Select any phrase in a paragraph to highlight it or save it directly to your Uzbek Vocabulary Builder.
                </p>
              </header>

              {/* Inline selection toolbar */}
              {selectionState && (
                <div className="sticky top-2 z-20 p-3 rounded-xl bg-slate-900 text-white shadow-xl border border-white/10 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs text-slate-300 line-clamp-2">
                      Selected: <span className="font-semibold text-white">&ldquo;{selectionState.text}&rdquo;</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectionState(null)}
                      className="p-0.5 text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={selectionState.noteDraft}
                    onChange={(e) =>
                      setSelectionState((prev) => (prev ? { ...prev, noteDraft: e.target.value } : null))
                    }
                    placeholder="Optional highlight note..."
                    className="w-full px-2.5 py-1.5 text-xs rounded-md bg-white/10 border border-white/15 text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-slate-300 mr-1">Highlight:</span>
                      {(
                        [
                          { color: 'amber', cls: 'bg-amber-400' },
                          { color: 'violet', cls: 'bg-violet-400' },
                          { color: 'emerald', cls: 'bg-emerald-400' },
                          { color: 'blue', cls: 'bg-sky-400' },
                        ] as const
                      ).map((swatch) => (
                        <button
                          key={swatch.color}
                          type="button"
                          onClick={() => void handleAddHighlight(swatch.color)}
                          aria-label={`Highlight ${swatch.color}`}
                          className={`w-5 h-5 rounded-full ${swatch.cls} ring-2 ring-white/20 hover:scale-110 transition-transform`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const sentence = article.paragraphs[selectionState.paragraphIndex] ?? '';
                        openQuickVocabModal(selectionState.text, sentence);
                        setSelectionState(null);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Save to Vocab</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Active highlight inspection bar */}
              {activeHighlight && (
                <div className="p-3 rounded-xl bg-slate-900 text-white shadow-lg border border-white/10 flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs font-medium text-amber-300">
                      Saved Highlight · Paragraph {activeHighlight.paragraphIndex + 1}
                    </p>
                    <p className="text-xs text-white/90">&ldquo;{activeHighlight.text}&rdquo;</p>
                    {activeHighlight.note && (
                      <p className="text-xs text-slate-300">Note: {activeHighlight.note}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleRemoveHighlight(activeHighlight.id)}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded bg-rose-600/80 hover:bg-rose-600 text-white"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveHighlight(null)}
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Paragraphs */}
              <div className="space-y-5">
                {article.paragraphs.map((para, idx) => {
                  const isBookmarked = article.bookmarks.some((b) => b.paragraphIndex === idx);
                  const paraHighlights = article.highlights.filter((h) => h.paragraphIndex === idx);
                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        paragraphRefs.current[idx] = el;
                      }}
                      onMouseUp={() => handleParagraphSelection(idx)}
                      className="group relative pl-8 sm:pl-10"
                    >
                      <div className="absolute left-0 top-1 flex flex-col items-center gap-1">
                        <span className={`text-[11px] font-mono tabular-nums ${mutedTextStyles[prefs.theme]}`}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleToggleBookmarkParagraph(idx)}
                          title={isBookmarked ? 'Remove bookmark' : 'Bookmark paragraph'}
                          aria-label={isBookmarked ? `Remove bookmark ${idx + 1}` : `Bookmark paragraph ${idx + 1}`}
                          className={`p-1 rounded transition-opacity ${
                            isBookmarked
                              ? 'text-violet-500 opacity-100'
                              : 'text-slate-400 opacity-0 group-hover:opacity-100 hover:text-violet-500'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <p
                        className={`${fontClass} antialiased selection:bg-violet-500/25`}
                        style={{
                          fontSize: `${prefs.fontSize}px`,
                          lineHeight: prefs.lineHeight,
                        }}
                      >
                        {renderParagraphWithHighlights(para, paraHighlights, setActiveHighlight)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Study Companion Drawer */}
        <aside className="lg:col-span-5 xl:col-span-4 rounded-2xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
          <div className="p-2 border-b border-slate-200 dark:border-[#1e2638] flex flex-wrap gap-1 bg-slate-50/70 dark:bg-[#131926]/60">
            {(
              [
                { id: 'vocab', label: `Vocab (${articleVocab.length})` },
                { id: 'comprehension', label: 'Comprehension' },
                { id: 'marks', label: `Marks (${article.bookmarks.length + article.highlights.length})` },
                { id: 'idioms', label: `Idioms (${article.collocations.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCompanionTab(tab.id)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  companionTab === tab.id
                    ? 'bg-white dark:bg-[#0d111c] text-violet-700 dark:text-violet-300 shadow-xs border border-slate-200/70 dark:border-[#1e2638]'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-h-[70vh] overflow-y-auto p-4 space-y-4">
            {/* TAB 1: Vocabulary */}
            {companionTab === 'vocab' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Article vocabulary with Uzbek translations
                  </p>
                  <button
                    type="button"
                    onClick={() => openQuickVocabModal()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Word</span>
                  </button>
                </div>

                {articleVocab.length === 0 ? (
                  <div className="p-6 rounded-xl bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-center space-y-1.5">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      No vocabulary cards linked yet.
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Select any phrase inside the article or click &ldquo;Add Word&rdquo;.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {articleVocab.map((card) => (
                      <div
                        key={card.id}
                        className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                                {card.word}
                              </span>
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                {card.partOfSpeech}
                                {card.phonetic ? ` · ${card.phonetic}` : ''}
                              </span>
                            </div>
                            <p className="mt-1 text-xs font-medium text-violet-700 dark:text-violet-300">
                              UZ: {card.uzbekMeaning}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => void onCycleVocabMastery(card)}
                              className={`px-2 py-0.5 text-[11px] font-medium rounded capitalize whitespace-nowrap ${
                                card.mastery === 'mastered'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : card.mastery === 'learning'
                                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                  : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {card.mastery}
                            </button>
                            <button
                              type="button"
                              onClick={() => void onDeleteVocab(card.id)}
                              aria-label={`Delete ${card.word}`}
                              className="p-1 text-slate-400 hover:text-rose-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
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
                          <p className="text-[11px] italic text-slate-500 dark:text-slate-400 leading-relaxed">
                            &ldquo;{card.exampleSentence}&rdquo;
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Comprehension Tracker */}
            {companionTab === 'comprehension' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                      Understanding Rating
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Rate how deeply you grasped this article
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => {
                          setUnderstanding(rating);
                          setCompDirty(true);
                        }}
                        className={`w-7 h-7 rounded-md font-mono text-xs font-semibold transition-colors ${
                          understanding >= rating
                            ? 'bg-violet-600 text-white'
                            : 'bg-slate-100 dark:bg-[#131926] text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Written Summary
                  </label>
                  <textarea
                    rows={4}
                    value={summary}
                    onChange={(e) => {
                      setSummary(e.target.value);
                      setCompDirty(true);
                    }}
                    placeholder="Summarize the central argument in 3–4 clear sentences..."
                    className="w-full px-3 py-2 text-xs leading-relaxed rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Key Main Ideas
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newIdea}
                      onChange={(e) => setNewIdea(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddIdea();
                        }
                      }}
                      placeholder="Add a main idea..."
                      className="flex-1 px-2.5 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                    />
                    <button
                      type="button"
                      onClick={handleAddIdea}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-slate-100 hover:bg-violet-600 hover:text-white transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  {mainIdeas.length > 0 && (
                    <ul className="space-y-1.5">
                      {mainIdeas.map((idea, idx) => (
                        <li
                          key={idx}
                          className="flex items-start justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-xs text-slate-700 dark:text-slate-200"
                        >
                          <span>
                            {idx + 1}. {idea}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setMainIdeas((prev) => prev.filter((_, i) => i !== idx));
                              setCompDirty(true);
                            }}
                            className="text-slate-400 hover:text-rose-500 shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Personal Study Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      setCompDirty(true);
                    }}
                    placeholder="Grammar structures, IELTS essay ideas, or personal reflections..."
                    className="w-full px-3 py-2 text-xs leading-relaxed rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>

                {article.prompts.length > 0 && (
                  <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-[#1e2638]">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                      <span>IELTS Speaking &amp; Writing Prompts</span>
                    </p>
                    {article.prompts.map((p, idx) => {
                      const key = `prompt_${idx}`;
                      return (
                        <div key={key} className="space-y-1">
                          <p className="text-[11px] font-medium text-violet-600 dark:text-violet-400">
                            {p.label}
                          </p>
                          <p className="text-xs text-slate-700 dark:text-slate-300">{p.question}</p>
                          <textarea
                            rows={2}
                            value={promptResponses[key] ?? ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setPromptResponses((prev) => ({ ...prev, [key]: val }));
                              setCompDirty(true);
                            }}
                            placeholder="Draft your IELTS response..."
                            className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                          />
                        </div>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  disabled={savingComp}
                  onClick={() => void handleSaveComprehension()}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingComp ? 'Saving...' : compDirty ? 'Save Comprehension & Notes *' : 'Saved to Cloud'}</span>
                </button>
              </div>
            )}

            {/* TAB 3: Bookmarks & Highlights */}
            {companionTab === 'marks' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-violet-500" />
                    <span>Paragraph Bookmarks ({article.bookmarks.length})</span>
                  </p>
                  {article.bookmarks.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Hover any paragraph number and click the bookmark icon to save it here.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {article.bookmarks.map((bm) => (
                        <div
                          key={bm.id}
                          className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] flex items-start justify-between gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => jumpToParagraph(bm.paragraphIndex)}
                            className="text-left min-w-0"
                          >
                            <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                              {bm.label}
                            </p>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                              {bm.excerpt}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleRemoveBookmark(bm.id)}
                            className="p-1 text-slate-400 hover:text-rose-500 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1e2638]">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Highlighter className="w-3.5 h-3.5 text-amber-500" />
                    <span>Highlights &amp; Notes ({article.highlights.length})</span>
                  </p>
                  {article.highlights.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Select text inside the reading canvas to highlight key arguments.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {article.highlights.map((hl) => (
                        <div
                          key={hl.id}
                          className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] flex items-start justify-between gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => jumpToParagraph(hl.paragraphIndex)}
                            className="text-left min-w-0 space-y-1"
                          >
                            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              Paragraph {hl.paragraphIndex + 1} · {hl.color}
                            </p>
                            <p className="text-xs text-slate-800 dark:text-slate-200 line-clamp-2">
                              &ldquo;{hl.text}&rdquo;
                            </p>
                            {hl.note && (
                              <p className="text-[11px] text-violet-600 dark:text-violet-400">
                                Note: {hl.note}
                              </p>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleRemoveHighlight(hl.id)}
                            className="p-1 text-slate-400 hover:text-rose-500 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: Collocations & Idioms */}
            {companionTab === 'idioms' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-violet-500" />
                  <span>Academic Collocations &amp; Natural Phrasing</span>
                </p>
                {article.collocations.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                    No curated collocations attached to this custom article. Highlight phrases directly while reading to add them to your Vocabulary Builder.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {article.collocations.map((col, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {col.phrase}
                          </p>
                          <p className="mt-1 text-xs text-violet-700 dark:text-violet-300">
                            {col.meaning}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setVWord(col.phrase);
                            setVPos('collocation');
                            setVPhonetic('');
                            setVUzbek(col.meaning);
                            setVDef('');
                            setVSyns('');
                            setVExample('');
                            setVocabModalOpen(true);
                          }}
                          title="Save collocation to Vocabulary Builder"
                          className="p-1.5 rounded-md text-violet-600 dark:text-violet-400 hover:bg-violet-500/10 shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Quick Save Vocabulary Modal */}
      {vocabModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Save Word to Vocabulary Builder"
          onClick={() => setVocabModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-[#1e2638] flex items-center justify-between">
              <h3 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50">
                Save to Vocabulary Builder
              </h3>
              <button
                type="button"
                onClick={() => setVocabModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmitVocab} className="p-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Word or Phrase
                  </label>
                  <input
                    type="text"
                    required
                    value={vWord}
                    onChange={(e) => setVWord(e.target.value)}
                    className="w-full px-3 py-1.5 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Part of Speech
                  </label>
                  <input
                    type="text"
                    value={vPos}
                    onChange={(e) => setVPos(e.target.value)}
                    placeholder="noun / verb / adjective"
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Phonetic (optional)
                  </label>
                  <input
                    type="text"
                    value={vPhonetic}
                    onChange={(e) => setVPhonetic(e.target.value)}
                    placeholder="/kəˈθɑːsɪs/"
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
                    value={vUzbek}
                    onChange={(e) => setVUzbek(e.target.value)}
                    placeholder="O‘zbekcha ma’nosi..."
                    className="w-full px-3 py-1.5 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    English Definition
                  </label>
                  <input
                    type="text"
                    value={vDef}
                    onChange={(e) => setVDef(e.target.value)}
                    placeholder="Clear academic explanation..."
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Synonyms (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={vSyns}
                    onChange={(e) => setVSyns(e.target.value)}
                    placeholder="e.g., drain, exhaust, diminish"
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Example Sentence
                  </label>
                  <textarea
                    rows={2}
                    value={vExample}
                    onChange={(e) => setVExample(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setVocabModalOpen(false)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300"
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
          </div>
        </div>
      )}
    </div>
  );
}
