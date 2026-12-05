import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckSquare,
  FileCheck2,
  Flame,
  Headphones,
  Library,
  Plus,
  Search,
  ShieldAlert,
  SunMoon,
  X,
} from 'lucide-react';
import { LISTENING_MOCKS } from '../data/listeningMocks';
import { READING_FULL_MOCKS } from '../data/readingFullMocks';
import { READING_PASSAGES } from '../data/readingPassages';
import { IeltsStore } from '../hooks/useIeltsStore';
import { formatMinutes } from '../lib/analytics';
import { NavSection } from '../types/ielts';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  store: IeltsStore;
  onNavigate: (section: NavSection) => void;
  onOpenQuickLog: (tab?: 'study' | 'task' | 'mock' | 'habit' | 'distraction') => void;
}

export function CommandPalette({
  open,
  onClose,
  store,
  onNavigate,
  onOpenQuickLog,
}: CommandPaletteProps) {
  const [queryText, setQueryText] = useState('');

  useEffect(() => {
    if (!open) {
      setQueryText('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo(
    () => [
      {
        id: 'act-study',
        label: 'Log Study Session',
        hint: 'Record IELTS practice time',
        icon: Plus,
        run: () => onOpenQuickLog('study'),
      },
      {
        id: 'act-mock',
        label: 'Record Mock Test',
        hint: 'Add L/R/W/S band scores',
        icon: Award,
        run: () => onOpenQuickLog('mock'),
      },
      {
        id: 'act-task',
        label: 'Create Task',
        hint: 'Add to IELTS study queue',
        icon: CheckSquare,
        run: () => onOpenQuickLog('task'),
      },
      {
        id: 'act-distraction',
        label: 'Log Distraction / Resisted Urge',
        hint: 'Track self-control trigger',
        icon: ShieldAlert,
        run: () => onOpenQuickLog('distraction'),
      },
      {
        id: 'act-theme',
        label: `Switch to ${store.theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Appearance preference',
        icon: SunMoon,
        run: () => void store.toggleTheme(),
      },
    ],
    [onOpenQuickLog, store]
  );

  const navShortcuts: Array<{ id: NavSection; label: string }> = [
    { id: 'overview', label: 'Go to Dashboard' },
    { id: 'articles', label: 'Go to Article Library & Vocabulary' },
    { id: 'reading', label: 'Go to Reading CDI Mocks & Passages' },
    { id: 'listening', label: 'Go to Listening CDI Mocks' },
    { id: 'study', label: 'Go to Study & Deep Focus' },
    { id: 'tasks', label: 'Go to Tasks, Goals & Achievements' },
    { id: 'habits', label: 'Go to Habit Matrix' },
    { id: 'self-control', label: 'Go to Self-Control' },
    { id: 'analytics', label: 'Go to Analytics' },
    { id: 'weekly-review', label: 'Go to Weekly & Monthly Reports' },
    { id: 'activity', label: 'Go to Centralized Activity History' },
    { id: 'settings', label: 'Go to Settings & Backup' },
  ];

  const searchResults = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ id: string; title: string; meta: string; section: NavSection; icon: typeof BookOpen }> = [];

    for (const s of store.studySessions) {
      if (s.topic.toLowerCase().includes(q) || s.skill.toLowerCase().includes(q)) {
        results.push({
          id: `s-${s.id}`,
          title: s.topic,
          meta: `Study · ${s.skill} · ${formatMinutes(s.durationMins)} · ${s.date}`,
          section: 'study',
          icon: BookOpen,
        });
      }
    }
    for (const m of store.mockTests) {
      if (m.title.toLowerCase().includes(q)) {
        results.push({
          id: `m-${m.id}`,
          title: m.title,
          meta: `Mock Test · Band ${m.overall.toFixed(1)} · ${m.date}`,
          section: 'analytics',
          icon: Award,
        });
      }
    }
    for (const t of store.tasks) {
      if (t.title.toLowerCase().includes(q) || t.skill.toLowerCase().includes(q)) {
        results.push({
          id: `t-${t.id}`,
          title: t.title,
          meta: `Task · ${t.status} · Due ${t.dueDate}`,
          section: 'tasks',
          icon: CheckSquare,
        });
      }
    }
    for (const h of store.habits) {
      if (h.title.toLowerCase().includes(q)) {
        results.push({
          id: `h-${h.id}`,
          title: h.title,
          meta: `Habit · ${h.category}`,
          section: 'habits',
          icon: Flame,
        });
      }
    }
    for (const d of store.distractions) {
      if (d.trigger.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)) {
        results.push({
          id: `d-${d.id}`,
          title: d.trigger,
          meta: `Self-Control · ${d.resisted ? 'Resisted' : `${d.minutesLost}m lost`} · ${d.date}`,
          section: 'self-control',
          icon: ShieldAlert,
        });
      }
    }
    for (const g of store.goals) {
      if (g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)) {
        results.push({
          id: `g-${g.id}`,
          title: g.title,
          meta: `Goal · ${g.currentValue}/${g.targetValue} ${g.unit} · Due ${g.deadline}`,
          section: 'tasks',
          icon: Award,
        });
      }
    }
    for (const rm of READING_FULL_MOCKS) {
      if (rm.title.toLowerCase().includes(q) || rm.sourceLabel.toLowerCase().includes(q)) {
        results.push({
          id: `rm-${rm.id}`,
          title: rm.title,
          meta: `Reading CDI Full Mock · 40 Qs · 60 mins`,
          section: 'reading',
          icon: FileCheck2,
        });
      }
    }
    for (const p of READING_PASSAGES) {
      if (
        p.title.toLowerCase().includes(q) ||
        p.questionTypesSummary.some((t) => t.toLowerCase().includes(q))
      ) {
        results.push({
          id: `rp-${p.id}`,
          title: p.title,
          meta: `Reading CDI · Part ${p.partNumber} · Q${p.questionRangeLabel}`,
          section: 'reading',
          icon: FileCheck2,
        });
      }
    }
    for (const r of store.readingAttempts) {
      if (r.passageTitle.toLowerCase().includes(q)) {
        results.push({
          id: `ra-${r.id}`,
          title: `${r.passageTitle} (${r.mode})`,
          meta: `Reading Attempt · ${r.score}/${r.total} (Band ${r.band.toFixed(1)}) · ${r.date}`,
          section: 'reading',
          icon: FileCheck2,
        });
      }
    }
    for (const rma of store.readingMockAttempts) {
      if (rma.mockTitle.toLowerCase().includes(q)) {
        results.push({
          id: `rma-${rma.id}`,
          title: `${rma.mockTitle} (${rma.mode})`,
          meta: `Full Reading Mock Attempt · ${rma.score}/${rma.total} (Band ${rma.band.toFixed(1)}) · ${rma.date}`,
          section: 'reading',
          icon: FileCheck2,
        });
      }
    }
    for (const lm of LISTENING_MOCKS) {
      if (
        lm.title.toLowerCase().includes(q) ||
        lm.topics.some((t) => t.toLowerCase().includes(q))
      ) {
        results.push({
          id: `lm-${lm.id}`,
          title: lm.title,
          meta: `Listening CDI · ${lm.topics.join(' · ')}`,
          section: 'listening',
          icon: Headphones,
        });
      }
    }
    for (const la of store.listeningMockAttempts) {
      if (la.mockTitle.toLowerCase().includes(q)) {
        results.push({
          id: `la-${la.id}`,
          title: `${la.mockTitle} (${la.mode})`,
          meta: `Listening Attempt · ${la.score}/${la.total} (Band ${la.band.toFixed(1)}) · ${la.date}`,
          section: 'listening',
          icon: Headphones,
        });
      }
    }

    for (const art of store.articles) {
      if (
        art.title.toLowerCase().includes(q) ||
        art.subtitle.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q)
      ) {
        results.push({
          id: `art-${art.id}`,
          title: art.title,
          meta: `Article · ${art.category} · ${art.readingProgress}% read · ${art.estimatedMins}m`,
          section: 'articles',
          icon: Library,
        });
      }
    }
    for (const vc of store.vocabCards) {
      if (
        vc.word.toLowerCase().includes(q) ||
        vc.uzbekMeaning.toLowerCase().includes(q) ||
        vc.englishDefinition.toLowerCase().includes(q)
      ) {
        results.push({
          id: `vc-${vc.id}`,
          title: `${vc.word} — ${vc.uzbekMeaning}`,
          meta: `Vocabulary (${vc.mastery}) · ${vc.articleTitle || 'General'}`,
          section: 'articles',
          icon: Bookmark,
        });
      }
    }

    return results.slice(0, 12);
  }, [
    queryText,
    store.studySessions,
    store.mockTests,
    store.tasks,
    store.habits,
    store.distractions,
    store.goals,
    store.readingAttempts,
    store.readingMockAttempts,
    store.listeningMockAttempts,
    store.articles,
    store.vocabCards,
  ]);

  if (!open) return null;

  const q = queryText.trim().toLowerCase();
  const filteredActions = q
    ? actions.filter((a) => a.label.toLowerCase().includes(q))
    : actions;
  const filteredNav = q
    ? navShortcuts.filter((n) => n.label.toLowerCase().includes(q))
    : navShortcuts;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search and Quick Actions"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl glass-card rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200/80 dark:border-white/[0.08]">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Search study logs, mocks, tasks, habits, or run an action..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search modal"
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-[#1e2638]">
          {searchResults.length > 0 && (
            <div className="p-2">
              <p className="px-2.5 py-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Matching Personal Records
              </p>
              {searchResults.map((res) => {
                const Icon = res.icon;
                return (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      onNavigate(res.section);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-2.5 py-2 text-left rounded-md hover:bg-slate-100 dark:hover:bg-[#131926] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 text-violet-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {res.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {res.meta}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </button>
                );
              })}
            </div>
          )}

          {filteredActions.length > 0 && (
            <div className="p-2">
              <p className="px-2.5 py-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Quick Actions
              </p>
              {filteredActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      act.run();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-2.5 py-2 text-left rounded-md hover:bg-slate-100 dark:hover:bg-[#131926] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 text-blue-500 shrink-0" />
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {act.label}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                      {act.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {filteredNav.length > 0 && (
            <div className="p-2">
              <p className="px-2.5 py-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Navigation
              </p>
              {filteredNav.map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => {
                    onNavigate(nav.id);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 text-left text-sm text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-100 dark:hover:bg-[#131926] transition-colors"
                >
                  <span>{nav.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          )}

          {q && searchResults.length === 0 && filteredActions.length === 0 && filteredNav.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching records or commands found for &ldquo;{queryText}&rdquo;.
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#131926] border-t border-slate-200 dark:border-[#1e2638] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>Shortcuts: Ctrl+K Search · Esc Close</span>
          <span>Nodirbek&apos;s IELTS</span>
        </div>
      </div>
    </div>
  );
}
