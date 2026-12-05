import { useMemo, useState } from 'react';
import { BarChart3, Bookmark, BookOpen, LayoutGrid } from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import { ArticleItem } from '../types/ielts';
import { ArticleAnalytics } from './articles/ArticleAnalytics';
import { ArticleDashboard } from './articles/ArticleDashboard';
import { ArticleReader } from './articles/ArticleReader';
import { ArticleUploadModal } from './articles/ArticleUploadModal';
import { VocabularyBuilder } from './articles/VocabularyBuilder';

interface ArticleLibraryViewProps {
  store: IeltsStore;
}

type ArticleWorkspaceTab = 'dashboard' | 'reader' | 'vocabulary' | 'analytics';

export function ArticleLibraryView({ store }: ArticleLibraryViewProps) {
  const [activeTab, setActiveTab] = useState<ArticleWorkspaceTab>('dashboard');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'upload' | 'manual'>('upload');
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);

  const selectedArticle = useMemo(() => {
    if (selectedArticleId) {
      const found = store.articles.find((a) => a.id === selectedArticleId);
      if (found) return found;
    }
    return store.articles[0] ?? null;
  }, [selectedArticleId, store.articles]);

  const handleOpenArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveTab('reader');
  };

  const handleOpenUpload = (mode: 'upload' | 'manual') => {
    setEditingArticle(null);
    setUploadMode(mode);
    setModalOpen(true);
  };

  const handleEditArticle = (article: ArticleItem) => {
    setEditingArticle(article);
    setModalOpen(true);
  };

  const handleDeleteArticle = (article: ArticleItem) => {
    if (selectedArticleId === article.id) {
      setSelectedArticleId(null);
      if (activeTab === 'reader') setActiveTab('dashboard');
    }
    void store.deleteArticle(article.id);
  };

  const handleExportLibrary = (format: 'json' | 'markdown') => {
    const articles = store.articles;
    const vocab = store.vocabCards;
    let content = '';
    let mime = 'text/plain;charset=utf-8';
    let ext = 'txt';

    if (format === 'json') {
      content = JSON.stringify({ exportedAt: new Date().toISOString(), articles, vocabCards: vocab }, null, 2);
      mime = 'application/json;charset=utf-8';
      ext = 'json';
    } else {
      content = [
        `# Nodirbek's IELTS — Article Library Export (${articles.length} Articles · ${vocab.length} Words)\n`,
        ...articles.map((a) => {
          const linkedVocab = vocab.filter((v) => v.articleId === a.id);
          return [
            `## ${a.title}`,
            `${a.category} · ${a.level} · Progress: ${a.readingProgress}% · Understanding: ${
              a.comprehension.understanding > 0 ? `${a.comprehension.understanding}/5` : 'Unrated'
            }`,
            a.comprehension.summary ? `\n### Summary\n${a.comprehension.summary}` : '',
            a.comprehension.mainIdeas.length > 0
              ? `\n### Main Ideas\n${a.comprehension.mainIdeas.map((m) => `- ${m}`).join('\n')}`
              : '',
            a.highlights.length > 0
              ? `\n### Highlights\n${a.highlights.map((h) => `> "${h.text}"${h.note ? ` — *${h.note}*` : ''}`).join('\n')}`
              : '',
            linkedVocab.length > 0
              ? `\n### Vocabulary\n${linkedVocab.map((v) => `- **${v.word}** (${v.uzbekMeaning}): ${v.englishDefinition}`).join('\n')}`
              : '',
            `\n### Full Text\n${a.paragraphs.join('\n\n')}\n`,
          ]
            .filter(Boolean)
            .join('\n');
        }),
      ].join('\n---\n\n');
      mime = 'text/markdown;charset=utf-8';
      ext = 'md';
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nodirbek-ielts-article-library.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header + Sub-navigation */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Article Library &amp; Reading Studio
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Curated B2–C1 essays, document uploads (PDF, DOCX, TXT), Uzbek vocabulary builder, comprehension tracking, and real reading analytics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] shrink-0">
          {(
            [
              { id: 'dashboard', label: 'Library Dashboard', icon: LayoutGrid },
              { id: 'reader', label: 'Reading Studio', icon: BookOpen },
              { id: 'vocabulary', label: `Vocabulary (${store.vocabCards.length})`, icon: Bookmark },
              { id: 'analytics', label: 'Reading Analytics', icon: BarChart3 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <ArticleDashboard
          articles={store.articles}
          vocabCards={store.vocabCards}
          onOpenArticle={handleOpenArticle}
          onOpenUpload={handleOpenUpload}
          onEditArticle={handleEditArticle}
          onToggleFavorite={(art) => void store.updateArticleMeta(art.id, { favorite: !art.favorite })}
          onDeleteArticle={handleDeleteArticle}
          onRestoreCurated={() => void store.restoreCuratedArticles()}
          onExportLibrary={handleExportLibrary}
        />
      )}

      {activeTab === 'reader' &&
        (selectedArticle ? (
          <ArticleReader
            article={selectedArticle}
            vocabCards={store.vocabCards}
            onBack={() => setActiveTab('dashboard')}
            onSaveReaderState={store.saveArticleReaderState}
            onLogReadingSession={store.logArticleReadingSession}
            onAddVocab={store.addVocabCard}
            onCycleVocabMastery={store.cycleVocabMastery}
            onDeleteVocab={store.deleteVocabCard}
          />
        ) : (
          <div className="p-12 rounded-xl bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] text-center space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No article is currently loaded in the Reading Studio.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className="px-4 py-2 text-xs font-medium rounded-lg bg-violet-600 hover:bg-violet-500 text-white"
            >
              Browse Library Dashboard
            </button>
          </div>
        ))}

      {activeTab === 'vocabulary' && (
        <VocabularyBuilder
          vocabCards={store.vocabCards}
          articles={store.articles}
          onAddVocab={store.addVocabCard}
          onUpdateVocab={store.updateVocabCard}
          onCycleMastery={store.cycleVocabMastery}
          onDeleteVocab={store.deleteVocabCard}
          onOpenArticle={handleOpenArticle}
        />
      )}

      {activeTab === 'analytics' && (
        <ArticleAnalytics
          articles={store.articles}
          vocabCards={store.vocabCards}
          articleLogs={store.articleLogs}
          onOpenArticle={handleOpenArticle}
        />
      )}

      <ArticleUploadModal
        open={modalOpen}
        editingArticle={editingArticle}
        initialMode={uploadMode}
        onClose={() => {
          setModalOpen(false);
          setEditingArticle(null);
        }}
        onSaveNew={async (input) => {
          const created = await store.addArticle(input);
          if (created) {
            setSelectedArticleId(created.id);
          }
        }}
        onSaveEdit={async (id, patch) => {
          await store.updateArticleMeta(id, patch);
        }}
      />
    </div>
  );
}
