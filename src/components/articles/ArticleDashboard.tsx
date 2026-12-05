import { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  FilePlus2,
  RotateCcw,
  Search,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { formatMinutes } from '../../lib/analytics';
import { ArticleItem, VocabCardItem } from '../../types/ielts';

interface ArticleDashboardProps {
  articles: ArticleItem[];
  vocabCards: VocabCardItem[];
  onOpenArticle: (articleId: string) => void;
  onOpenUpload: (mode: 'upload' | 'manual') => void;
  onEditArticle: (article: ArticleItem) => void;
  onToggleFavorite: (article: ArticleItem) => void;
  onDeleteArticle: (article: ArticleItem) => void;
  onRestoreCurated: () => void;
  onExportLibrary: (format: 'json' | 'markdown') => void;
}

type StatusFilter = 'all' | 'in_progress' | 'completed' | 'favorites' | 'unread';

function ArticleCard({
  article,
  vocabCount,
  onOpen,
  onToggleFavorite,
  onEdit,
  onDelete,
}: {
  article: ArticleItem;
  vocabCount: number;
  onOpen: () => void;
  onToggleFavorite: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <article className="group flex flex-col justify-between rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] hover:border-violet-400/60 dark:hover:border-violet-500/40 p-4 transition-all">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-violet-600 dark:text-violet-400 truncate">
              {article.category} · {article.level}
              {article.sourceType !== 'manual' ? ` · ${article.sourceType.toUpperCase()}` : ''}
            </p>
            <button
              type="button"
              onClick={onOpen}
              className="mt-1 text-left text-base font-display font-semibold text-slate-900 dark:text-slate-100 hover:text-violet-600 dark:hover:text-violet-400 transition-colors line-clamp-2"
            >
              {article.title}
            </button>
          </div>
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={article.favorite ? 'Remove from favorites' : 'Add to favorites'}
            className={`p-1.5 rounded-md transition-colors shrink-0 ${
              article.favorite
                ? 'text-amber-500 bg-amber-500/10'
                : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
            }`}
          >
            <Star className={`w-4 h-4 ${article.favorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {article.subtitle && (
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {article.subtitle}
          </p>
        )}

        <p className="mt-3 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
          {article.wordCount} words · ~{article.estimatedMins}m · {vocabCount} vocab · {article.highlights.length} highlights
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1e2638] space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mb-1">
            <span>
              {article.completed
                ? 'Completed'
                : article.readingProgress > 0
                ? 'In progress'
                : 'Unread'}
            </span>
            <span>
              {article.readingProgress}%
              {article.timeSpentMins > 0 ? ` · ${article.timeSpentMins}m logged` : ''}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#131926] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                article.completed
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-r from-violet-600 to-indigo-500'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, article.readingProgress))}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors whitespace-nowrap"
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>{article.readingProgress > 0 && !article.completed ? 'Continue' : 'Read Article'}</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onEdit}
              title="Edit article"
              aria-label={`Edit ${article.title}`}
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onDelete}
              title="Delete article"
              aria-label={`Delete ${article.title}`}
              className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ArticleDashboard({
  articles,
  vocabCards,
  onOpenArticle,
  onOpenUpload,
  onEditArticle,
  onToggleFavorite,
  onDeleteArticle,
  onRestoreCurated,
  onExportLibrary,
}: ArticleDashboardProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const vocabCountByArticle = useMemo(() => {
    const map = new Map<string, number>();
    for (const v of vocabCards) {
      map.set(v.articleId, (map.get(v.articleId) ?? 0) + 1);
    }
    return map;
  }, [vocabCards]);

  const categories = useMemo(() => {
    const set = new Set(articles.map((a) => a.category));
    return ['all', ...Array.from(set).sort()];
  }, [articles]);

  const stats = useMemo(() => {
    const completed = articles.filter((a) => a.completed).length;
    const totalMins = articles.reduce((sum, a) => sum + a.timeSpentMins, 0);
    const masteredVocab = vocabCards.filter((v) => v.mastery === 'mastered').length;
    const rated = articles.filter((a) => a.comprehension.understanding > 0);
    const avgUnderstanding =
      rated.length > 0
        ? rated.reduce((sum, a) => sum + a.comprehension.understanding, 0) / rated.length
        : null;
    const builtInCount = articles.filter((a) => a.isBuiltIn).length;
    return { completed, totalMins, masteredVocab, avgUnderstanding, builtInCount };
  }, [articles, vocabCards]);

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (categoryFilter !== 'all' && a.category !== categoryFilter) return false;
      if (statusFilter === 'completed' && !a.completed) return false;
      if (statusFilter === 'favorites' && !a.favorite) return false;
      if (statusFilter === 'in_progress' && (a.completed || a.readingProgress === 0)) return false;
      if (statusFilter === 'unread' && (a.completed || a.readingProgress > 0)) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.paragraphs.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [articles, categoryFilter, statusFilter, search]);

  const continueReading = useMemo(
    () =>
      articles
        .filter((a) => !a.completed && a.readingProgress > 0)
        .sort((a, b) => (b.lastReadDate || b.addedDate).localeCompare(a.lastReadDate || a.addedDate))
        .slice(0, 4),
    [articles]
  );

  const favorites = useMemo(() => articles.filter((a) => a.favorite).slice(0, 4), [articles]);
  const completedShelf = useMemo(
    () =>
      articles
        .filter((a) => a.completed)
        .sort((a, b) => (b.completedDate || b.addedDate).localeCompare(a.completedDate || a.addedDate))
        .slice(0, 4),
    [articles]
  );
  const recentlyAdded = useMemo(
    () => [...articles].sort((a, b) => b.addedDate.localeCompare(a.addedDate)).slice(0, 4),
    [articles]
  );

  const isFiltering = Boolean(search.trim() || categoryFilter !== 'all' || statusFilter !== 'all');

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Articles Completed</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {stats.completed} <span className="text-sm font-normal text-slate-400">/ {articles.length}</span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {continueReading.length} currently in progress
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Logged Reading Time</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
            {formatMinutes(stats.totalMins)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Synced directly to IELTS Reading hours
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Vocabulary Bank</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-400">
            {vocabCards.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {stats.masteredVocab} mastered · Uzbek meanings
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <p className="text-xs text-slate-500 dark:text-slate-400">Avg Understanding</p>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {stats.avgUnderstanding !== null ? `${stats.avgUnderstanding.toFixed(1)}/5` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Rated across comprehension logs
          </p>
        </div>
      </div>

      {/* Action & Filter Toolbar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenUpload('upload')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload PDF / DOCX / TXT</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenUpload('manual')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] bg-slate-50 dark:bg-[#131926] text-slate-700 dark:text-slate-200 hover:border-violet-400/50 whitespace-nowrap shrink-0"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              <span>Create Article</span>
            </button>
            <button
              type="button"
              onClick={() => onExportLibrary('markdown')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export MD</span>
            </button>
            <button
              type="button"
              onClick={() => onExportLibrary('json')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#1e2638] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            {stats.builtInCount < 10 && (
              <button
                type="button"
                onClick={onRestoreCurated}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Curated 10 PDFs</span>
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, topic, or text..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-800 dark:text-slate-200 focus:outline-none focus:border-violet-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] w-fit">
          {(
            [
              { id: 'all', label: 'All Articles' },
              { id: 'in_progress', label: 'Continue Reading' },
              { id: 'favorites', label: 'Favorites' },
              { id: 'completed', label: 'Completed' },
              { id: 'unread', label: 'Unread' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                statusFilter === tab.id
                  ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Curated Shelves when browsing unfiltered */}
      {!isFiltering && (
        <div className="space-y-6">
          {continueReading.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-violet-500" />
                  <span>Continue Reading</span>
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-400">{continueReading.length}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {continueReading.map((article) => (
                  <ArticleCard
                    key={`cont-${article.id}`}
                    article={article}
                    vocabCount={vocabCountByArticle.get(article.id) ?? 0}
                    onOpen={() => onOpenArticle(article.id)}
                    onToggleFavorite={() => onToggleFavorite(article)}
                    onEdit={() => onEditArticle(article)}
                    onDelete={() => onDeleteArticle(article)}
                  />
                ))}
              </div>
            </section>
          )}

          {favorites.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500" />
                  <span>Favorites</span>
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-400">{favorites.length}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {favorites.map((article) => (
                  <ArticleCard
                    key={`fav-${article.id}`}
                    article={article}
                    vocabCount={vocabCountByArticle.get(article.id) ?? 0}
                    onOpen={() => onOpenArticle(article.id)}
                    onToggleFavorite={() => onToggleFavorite(article)}
                    onEdit={() => onEditArticle(article)}
                    onDelete={() => onDeleteArticle(article)}
                  />
                ))}
              </div>
            </section>
          )}

          {completedShelf.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Completed Articles</span>
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-400">{completedShelf.length}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {completedShelf.map((article) => (
                  <ArticleCard
                    key={`done-${article.id}`}
                    article={article}
                    vocabCount={vocabCountByArticle.get(article.id) ?? 0}
                    onOpen={() => onOpenArticle(article.id)}
                    onToggleFavorite={() => onToggleFavorite(article)}
                    onEdit={() => onEditArticle(article)}
                    onDelete={() => onDeleteArticle(article)}
                  />
                ))}
              </div>
            </section>
          )}

          {recentlyAdded.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  Recently Added
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-400">{recentlyAdded.length}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recentlyAdded.map((article) => (
                  <ArticleCard
                    key={`recent-${article.id}`}
                    article={article}
                    vocabCount={vocabCountByArticle.get(article.id) ?? 0}
                    onOpen={() => onOpenArticle(article.id)}
                    onToggleFavorite={() => onToggleFavorite(article)}
                    onEdit={() => onEditArticle(article)}
                    onDelete={() => onDeleteArticle(article)}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Full Library Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
            {isFiltering ? 'Matching Articles' : 'Complete Article Library'}
          </h2>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
          </span>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="p-10 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-center space-y-2">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No articles match your current search or filter.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clear your filters or upload a new PDF, DOCX, or TXT file to begin reading.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                vocabCount={vocabCountByArticle.get(article.id) ?? 0}
                onOpen={() => onOpenArticle(article.id)}
                onToggleFavorite={() => onToggleFavorite(article)}
                onEdit={() => onEditArticle(article)}
                onDelete={() => onDeleteArticle(article)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
