/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ActivityHistoryView } from './components/ActivityHistoryView';
import { AnalyticsView } from './components/AnalyticsView';
import { AuthGate } from './components/AuthGate';
import { CommandPalette } from './components/CommandPalette';
import { DashboardView } from './components/DashboardView';
import { DesktopTitleBar } from './components/DesktopTitleBar';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingBandBackdrop } from './components/FloatingBandBackdrop';
import { HabitsView } from './components/HabitsView';
import { ListeningLibraryView } from './components/ListeningLibraryView';
import { MistakeTrackerView } from './components/MistakeTrackerView';
import { QuickLogModal, QuickLogTab } from './components/QuickLogModal';
import { ReadingLibraryView } from './components/ReadingLibraryView';
import { SelfControlView } from './components/SelfControlView';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { StudyFocusView } from './components/StudyFocusView';
import { TasksGoalsView } from './components/TasksGoalsView';
import { ToastContainer } from './components/ToastContainer';
import { TopBar } from './components/TopBar';
import { VocabularyBankView } from './components/VocabularyBankView';
import { WeeklyReviewView } from './components/WeeklyReviewView';
import { useIeltsStore } from './hooks/useIeltsStore';
import { downloadFullPlatformHtml } from './lib/htmlExport';
import { NavSection } from './types/ielts';

function WorkspaceShell() {
  const store = useIeltsStore();
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('nodirbek_sidebar_collapsed') === '1';
    } catch {
      return false;
    }
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [quickLogOpen, setQuickLogOpen] = useState(false);
  const [quickLogTab, setQuickLogTab] = useState<QuickLogTab>('study');
  const [downloadingPlatform, setDownloadingPlatform] = useState(false);

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('nodirbek_sidebar_collapsed', next ? '1' : '0');
      } catch {
        // ignore storage failures
      }
      return next;
    });
  };

  const handleDownloadPlatformHtml = async (withStoreData: boolean) => {
    setDownloadingPlatform(true);
    const ok = await downloadFullPlatformHtml(withStoreData ? store : undefined);
    setDownloadingPlatform(false);
    if (ok) {
      store.pushToast(
        'success',
        'Platform HTML Downloaded',
        'Open nodirbeks-ielts-platform.html in any browser to run the full platform offline.'
      );
    } else {
      store.pushToast(
        'error',
        'Platform HTML unavailable',
        'Could not fetch the compiled standalone HTML bundle.'
      );
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebarCollapse();
      } else if (e.key === 'F11') {
        e.preventDefault();
        if (window.desktopAPI) {
          void window.desktopAPI.toggleFullscreen();
        } else if (document.fullscreenElement) {
          void document.exitFullscreen?.();
        } else {
          void document.documentElement.requestFullscreen?.().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openQuickLog = (tab: QuickLogTab = 'study') => {
    setQuickLogTab(tab);
    setQuickLogOpen(true);
  };

  if (!store.authReady) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#07090f] flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-3">
          <div className="h-5 w-36 bg-slate-200 dark:bg-[#131926] rounded animate-pulse" />
          <div className="h-24 w-full bg-slate-200 dark:bg-[#131926] rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!store.user) {
    return (
      <>
        <AuthGate
          onSignIn={() => void store.signInWithGoogle()}
          downloadingPlatform={downloadingPlatform}
          onDownloadPlatform={() => void handleDownloadPlatformHtml(false)}
        />
        <ToastContainer toasts={store.toasts} onDismiss={store.dismissToast} />
      </>
    );
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-slate-50 dark:bg-[#07090f] text-slate-900 dark:text-slate-100 flex flex-col">
      <DesktopTitleBar />
      <div className="flex-1 min-h-0 flex">
        <Sidebar
          activeSection={activeSection}
          onSelect={setActiveSection}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          collapsed={sidebarCollapsed}
          onToggleCollapse={toggleSidebarCollapse}
          profile={store.profile}
          userEmail={store.user.email}
          onLogout={() => void store.logout()}
        />

        <div className={`flex-1 min-w-0 flex flex-col overflow-y-auto ${activeSection === 'overview' ? 'relative overflow-x-clip' : ''}`}>
        {activeSection === 'overview' && <FloatingBandBackdrop variant="dashboard" />}

        <TopBar
          activeSection={activeSection}
          theme={store.theme}
          downloadingPlatform={downloadingPlatform}
          onToggleTheme={() => void store.toggleTheme()}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onOpenQuickLog={() => openQuickLog('study')}
          onDownloadPlatformHtml={() => void handleDownloadPlatformHtml(true)}
        />

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {store.loadingData ? (
            <div className="space-y-6">
              <div className="h-14 w-72 bg-slate-200 dark:bg-[#0d111c] rounded animate-pulse" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-28 rounded-lg bg-slate-200 dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] animate-pulse"
                  />
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="h-64 rounded-lg bg-slate-200 dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] animate-pulse" />
                <div className="h-64 rounded-lg bg-slate-200 dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] animate-pulse" />
              </div>
            </div>
          ) : (
            <>
              {activeSection === 'overview' && (
                <DashboardView
                  store={store}
                  onNavigate={setActiveSection}
                  onOpenQuickLog={openQuickLog}
                />
              )}
              {activeSection === 'reading' && <ReadingLibraryView store={store} />}
              {activeSection === 'listening' && <ListeningLibraryView store={store} />}
              {activeSection === 'mistakes' && <MistakeTrackerView store={store} />}
              {activeSection === 'vocabulary' && <VocabularyBankView store={store} />}
              {activeSection === 'study' && <StudyFocusView store={store} />}
              {activeSection === 'tasks' && <TasksGoalsView store={store} />}
              {activeSection === 'habits' && <HabitsView store={store} />}
              {activeSection === 'self-control' && <SelfControlView store={store} />}
              {activeSection === 'analytics' && <AnalyticsView store={store} />}
              {activeSection === 'activity' && (
                <ActivityHistoryView store={store} onNavigate={setActiveSection} />
              )}
              {activeSection === 'weekly-review' && <WeeklyReviewView store={store} />}
              {activeSection === 'settings' && <SettingsView store={store} />}
            </>
          )}
        </main>
      </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        store={store}
        onNavigate={setActiveSection}
        onOpenQuickLog={openQuickLog}
      />

      <QuickLogModal
        open={quickLogOpen}
        initialTab={quickLogTab}
        onClose={() => setQuickLogOpen(false)}
        store={store}
      />

      <ToastContainer toasts={store.toasts} onDismiss={store.dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <WorkspaceShell />
    </ErrorBoundary>
  );
}
