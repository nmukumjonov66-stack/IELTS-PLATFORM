import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { FileText, Loader2, Upload, X } from 'lucide-react';
import { parseUploadedArticleFile, splitIntoParagraphs } from '../../lib/documentParser';
import { ArticleItem, ArticleLevel, ArticleSourceType } from '../../types/ielts';

interface ArticleUploadModalProps {
  open: boolean;
  editingArticle?: ArticleItem | null;
  initialMode?: 'upload' | 'manual';
  onClose: () => void;
  onSaveNew: (input: {
    title: string;
    subtitle: string;
    category: string;
    level: ArticleLevel;
    sourceType: ArticleSourceType;
    paragraphs: string[];
  }) => Promise<unknown>;
  onSaveEdit: (
    id: string,
    patch: {
      title: string;
      subtitle: string;
      category: string;
      level: ArticleLevel;
      paragraphs: string[];
    }
  ) => Promise<void>;
}

const LEVEL_OPTIONS: ArticleLevel[] = ['B1', 'B2', 'B2–C1', 'C1', 'C2', 'IELTS'];

const CATEGORY_SUGGESTIONS = [
  'Lifestyle & Psychology',
  'Psychology & Creativity',
  'Psychology & Habits',
  'Psychology & Cognition',
  'Cognitive Science',
  'Neuroscience & Tech',
  'Culture & Memory',
  'IELTS Academic',
  'Science & Society',
];

export function ArticleUploadModal({
  open,
  editingArticle,
  initialMode = 'upload',
  onClose,
  onSaveNew,
  onSaveEdit,
}: ArticleUploadModalProps) {
  const [mode, setMode] = useState<'upload' | 'manual'>(initialMode);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('IELTS Academic');
  const [level, setLevel] = useState<ArticleLevel>('B2–C1');
  const [sourceType, setSourceType] = useState<ArticleSourceType>('manual');
  const [bodyText, setBodyText] = useState('');
  const [fileName, setFileName] = useState('');
  const [parsing, setParsing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    setErrorMsg('');
    setFileName('');
    setParsing(false);
    setSaving(false);

    if (editingArticle) {
      setMode('manual');
      setTitle(editingArticle.title);
      setSubtitle(editingArticle.subtitle);
      setCategory(editingArticle.category);
      setLevel(editingArticle.level);
      setSourceType(editingArticle.sourceType);
      setBodyText(editingArticle.paragraphs.join('\n\n'));
    } else {
      setMode(initialMode);
      setTitle('');
      setSubtitle('');
      setCategory('IELTS Academic');
      setLevel('B2–C1');
      setSourceType(initialMode === 'upload' ? 'pdf' : 'manual');
      setBodyText('');
    }
  }, [open, editingArticle, initialMode]);

  if (!open) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setParsing(true);
    setFileName(file.name);
    try {
      const parsed = await parseUploadedArticleFile(file);
      setTitle(parsed.title);
      setSourceType(parsed.sourceType);
      setBodyText(parsed.paragraphs.join('\n\n'));
      if (!subtitle) {
        setSubtitle(`Imported from ${file.name} · ${parsed.wordCount} words`);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to parse document.');
    } finally {
      setParsing(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const paragraphs = splitIntoParagraphs(bodyText);
    if (!title.trim()) {
      setErrorMsg('Please enter an article title.');
      return;
    }
    if (paragraphs.length === 0) {
      setErrorMsg('Please upload a document or paste at least one paragraph of text.');
      return;
    }

    setSaving(true);
    try {
      if (editingArticle) {
        await onSaveEdit(editingArticle.id, {
          title: title.trim(),
          subtitle: subtitle.trim(),
          category: category.trim() || 'General Reading',
          level,
          paragraphs,
        });
      } else {
        await onSaveNew({
          title: title.trim(),
          subtitle: subtitle.trim(),
          category: category.trim() || 'General Reading',
          level,
          sourceType,
          paragraphs,
        });
      }
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const wordPreviewCount = bodyText.trim() ? bodyText.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={editingArticle ? 'Edit Article' : 'Add Article'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#1e2638] flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-50">
              {editingArticle ? 'Edit Article' : 'Add Article to Library'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {editingArticle
                ? 'Update title, category, level, or article paragraphs.'
                : 'Import a PDF, DOCX, or TXT document, or create a custom reading passage.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          {!editingArticle && (
            <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
              <button
                type="button"
                onClick={() => setMode('upload')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'upload'
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Upload PDF / DOCX / TXT
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('manual');
                  setSourceType('manual');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'manual'
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Create Manually
              </button>
            </div>
          )}

          {!editingArticle && mode === 'upload' && (
            <label className="flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-dashed border-slate-300 dark:border-[#2a344b] bg-slate-50/70 dark:bg-[#131926]/60 hover:border-violet-500/60 cursor-pointer transition-colors">
              <input
                type="file"
                accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                onChange={(e) => void handleFileChange(e)}
                className="sr-only"
              />
              {parsing ? (
                <>
                  <Loader2 className="w-6 h-6 text-violet-500 animate-spin" />
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                    Extracting text from {fileName}...
                  </p>
                </>
              ) : (
                <>
                  <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    {fileName ? <FileText className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
                  </div>
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                    {fileName ? `Loaded: ${fileName} (click to replace)` : 'Choose a PDF, DOCX, or TXT file'}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Text is extracted cleanly into editable paragraphs inside your browser.
                  </p>
                </>
              )}
            </label>
          )}

          {errorMsg && (
            <div className="px-3 py-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-400">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Article Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., The Economics of Deep Attention"
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Subtitle / Summary Line
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Short description of the core thesis..."
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <input
                type="text"
                list="article-category-suggestions"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Psychology & Habits"
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              />
              <datalist id="article-category-suggestions">
                {CATEGORY_SUGGESTIONS.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Difficulty / Band Level
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as ArticleLevel)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              >
                {LEVEL_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Article Text (separate paragraphs with a blank line)
                </label>
                <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {wordPreviewCount} words
                </span>
              </div>
              <textarea
                rows={9}
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder="Paste or edit the full article paragraphs here..."
                className="w-full px-3 py-2.5 text-sm leading-relaxed rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-200 dark:border-[#1e2638]">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || parsing}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white disabled:opacity-50 whitespace-nowrap"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{editingArticle ? 'Save Changes' : 'Save Article'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
