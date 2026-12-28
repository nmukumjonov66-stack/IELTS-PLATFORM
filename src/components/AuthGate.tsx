import { ArrowRight, BarChart3, CheckSquare, Clock, Download, ShieldCheck } from 'lucide-react';
import { FloatingBandBackdrop } from './FloatingBandBackdrop';

interface AuthGateProps {
  onSignIn: () => void;
  onDownloadPlatform?: () => void;
  downloadingPlatform?: boolean;
}

export function AuthGate({ onSignIn, onDownloadPlatform, downloadingPlatform }: AuthGateProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-[#07090f] text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <FloatingBandBackdrop variant="intro" />

      <header className="relative z-10 w-full bg-white/70 dark:bg-[#07090f]/70 backdrop-blur-xl border-b border-slate-200/75 dark:border-white/[0.08]">
        <div className="w-full max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-lg font-display font-semibold tracking-tight whitespace-nowrap shrink-0">
            Nodirbek&apos;s IELTS
          </span>
          <button
            type="button"
            onClick={onSignIn}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-sm shadow-violet-600/20 transition-all whitespace-nowrap shrink-0"
          >
            Sign in with Google
          </button>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-medium tracking-wider uppercase text-violet-600 dark:text-violet-400">
            Personal IELTS Operating System
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-semibold tracking-tight leading-[1.1] text-slate-900 dark:text-slate-50 max-w-xl">
            Build Discipline. Track Progress.{' '}
            <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 dark:from-violet-400 dark:via-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
              Achieve Excellence.
            </span>
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300/90 max-w-xl leading-relaxed">
            A unified workspace engineered for serious IELTS candidates. Connect daily study
            sessions, mock band analytics, deep-work focus blocks, habit consistency, and
            self-control logs in one persistent cloud database.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 hover:from-violet-500 hover:via-purple-500 hover:to-blue-500 text-white shadow-lg shadow-violet-600/25 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
            >
              Continue with Google
              <ArrowRight className="w-4 h-4" />
            </button>
            {onDownloadPlatform && (
              <button
                type="button"
                disabled={downloadingPlatform}
                onClick={onDownloadPlatform}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-violet-500/35 bg-white/75 dark:bg-white/[0.04] text-violet-700 dark:text-violet-300 hover:bg-violet-500/10 disabled:opacity-60 transition-all whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>{downloadingPlatform ? 'Preparing HTML...' : 'Download Platform (.HTML)'}</span>
              </button>
            )}
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Private owner-scoped cloud persistence · Standalone HTML export
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 glass-card rounded-2xl relative overflow-hidden divide-y divide-slate-200/75 dark:divide-white/[0.07]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
          />
          <div className="p-5 flex items-start gap-3.5 transition-colors hover:bg-white/40 dark:hover:bg-white/[0.02]">
            <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 shrink-0">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                IELTS Band &amp; Skill Analytics
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Track Listening, Reading, Writing, and Speaking scores with automatic 0.5-band rounding and trend visualization.
              </p>
            </div>
          </div>
          <div className="p-5 flex items-start gap-3.5 transition-colors hover:bg-white/40 dark:hover:bg-white/[0.02]">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Interconnected Focus &amp; Study Engine
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Completed deep-work timers automatically update your study hours, weekly reviews, and goal progression.
              </p>
            </div>
          </div>
          <div className="p-5 flex items-start gap-3.5 transition-colors hover:bg-white/40 dark:hover:bg-white/[0.02]">
            <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Self-Control &amp; Habit Matrix
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Measure urge resistance rates, identify distraction triggers, and lock in daily IELTS discipline streaks.
              </p>
            </div>
          </div>
          <div className="p-5 flex items-start gap-3.5 transition-colors hover:bg-white/40 dark:hover:bg-white/[0.02]">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 shrink-0">
              <CheckSquare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Automated Weekly Reviews
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Every week aggregates real study volume, focus duration, tasks completed, and habit rates automatically.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 w-full bg-white/50 dark:bg-[#07090f]/60 backdrop-blur-md border-t border-slate-200/75 dark:border-white/[0.08]">
        <div className="w-full max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>Nodirbek&apos;s IELTS</span>
          <span>Build Discipline · Track Progress · Achieve Excellence</span>
        </div>
      </footer>
    </div>
  );
}
