import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import {
  computeMonthlyAggregate,
  computeStudyStreak,
  formatMinutes,
  formatShortDate,
  getLastNDays,
  isDateInRange,
  todayISO,
} from '../lib/analytics';
import {
  DateRangeKey,
  DistractionLog,
  StudySession,
  StudySkill,
  TaskSkill,
} from '../types/ielts';
import { ConfirmDialog } from './ConfirmDialog';

interface StudyFocusViewProps {
  store: IeltsStore;
}

type TimerMode = 'deep-work' | 'pomodoro';
type PomodoroPreset = '25-5' | '50-10';
type PomodoroPhase = 'work' | 'short-break' | 'long-break';

function playCompletionChime() {
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  } catch {
    // Ignore Web Audio errors if blocked by browser autoplay policy
  }
}

export function StudyFocusView({ store }: StudyFocusViewProps) {
  const today = todayISO();

  // Timer Engine State (timestamp-anchored to avoid background tab drift)
  const [timerMode, setTimerMode] = useState<TimerMode>('deep-work');
  const [pomodoroPreset, setPomodoroPreset] = useState<PomodoroPreset>('25-5');
  const [pomodoroPhase, setPomodoroPhase] = useState<PomodoroPhase>('work');
  const [pomodoroCycle, setPomodoroCycle] = useState(1);
  const [customMins, setCustomMins] = useState(45);
  const [presetMins, setPresetMins] = useState(50);
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);
  const [running, setRunning] = useState(false);
  const [muted, setMuted] = useState(false);

  const [focusLabel, setFocusLabel] = useState('Academic Reading Passage Drill');
  const [focusSkill, setFocusSkill] = useState<TaskSkill>('Reading');
  const [focusDistractions, setFocusDistractions] = useState(0);
  const [sessionUrgesResisted, setSessionUrgesResisted] = useState(0);
  const [distractionCat, setDistractionCat] =
    useState<DistractionLog['category']>('Notifications');
  const [alsoLogStudy, setAlsoLogStudy] = useState(true);
  const endTimestampRef = useRef<number | null>(null);

  // Study Session CRUD State
  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState<'All' | StudySkill>('All');
  const [rangeFilter, setRangeFilter] = useState<DateRangeKey>('30d');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<StudySession | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StudySession | null>(null);

  const [sSkill, setSSkill] = useState<StudySkill>('Writing');
  const [sTopic, setSTopic] = useState('');
  const [sMins, setSMins] = useState(45);
  const [sDate, setSDate] = useState(todayISO());
  const [sQuality, setSQuality] = useState(4);
  const [sNotes, setSNotes] = useState('');

  const getPhaseDurationMins = (
    mode: TimerMode,
    pPreset: PomodoroPreset,
    phase: PomodoroPhase,
    deepMins: number
  ) => {
    if (mode === 'deep-work') return deepMins;
    if (phase === 'work') return pPreset === '25-5' ? 25 : 50;
    if (phase === 'short-break') return pPreset === '25-5' ? 5 : 10;
    return pPreset === '25-5' ? 15 : 20;
  };

  useEffect(() => {
    if (!running) {
      endTimestampRef.current = null;
      return;
    }
    endTimestampRef.current = Date.now() + secondsLeft * 1000;
    const interval = window.setInterval(() => {
      if (!endTimestampRef.current) return;
      const rem = Math.max(0, Math.round((endTimestampRef.current - Date.now()) / 1000));
      setSecondsLeft(rem);
      if (rem === 0) {
        setRunning(false);
        endTimestampRef.current = null;
        if (!muted) playCompletionChime();

        if (timerMode === 'deep-work' || pomodoroPhase === 'work') {
          const completedMins = getPhaseDurationMins(
            timerMode,
            pomodoroPreset,
            pomodoroPhase,
            presetMins
          );
          void store.completeFocusSession({
            label:
              timerMode === 'pomodoro'
                ? `${focusLabel} (Pomodoro #${pomodoroCycle})`
                : focusLabel,
            skill: focusSkill,
            durationMins: completedMins,
            distractionCount: focusDistractions,
            alsoLogStudy,
          });
          setFocusDistractions(0);
          setSessionUrgesResisted(0);

          if (timerMode === 'pomodoro') {
            const nextPhase: PomodoroPhase =
              pomodoroCycle % 4 === 0 ? 'long-break' : 'short-break';
            const nextMins = getPhaseDurationMins(
              'pomodoro',
              pomodoroPreset,
              nextPhase,
              presetMins
            );
            setPomodoroPhase(nextPhase);
            setPresetMins(nextMins);
            setSecondsLeft(nextMins * 60);
          } else {
            setSecondsLeft(presetMins * 60);
          }
        } else {
          // Break finished -> move to next Pomodoro work cycle
          const nextCycle = pomodoroCycle + 1;
          const nextMins = getPhaseDurationMins('pomodoro', pomodoroPreset, 'work', presetMins);
          setPomodoroCycle(nextCycle);
          setPomodoroPhase('work');
          setPresetMins(nextMins);
          setSecondsLeft(nextMins * 60);
          store.pushToast('info', 'Break completed', `Ready for Pomodoro #${nextCycle}`);
        }
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setTimerMode(nextMode);
    setFocusDistractions(0);
    setSessionUrgesResisted(0);
    if (nextMode === 'pomodoro') {
      setPomodoroPhase('work');
      const mins = getPhaseDurationMins('pomodoro', pomodoroPreset, 'work', presetMins);
      setPresetMins(mins);
      setSecondsLeft(mins * 60);
    } else {
      setPresetMins(50);
      setSecondsLeft(50 * 60);
    }
  };

  const applyPomodoroPreset = (p: PomodoroPreset) => {
    setRunning(false);
    setPomodoroPreset(p);
    setPomodoroPhase('work');
    setPomodoroCycle(1);
    const mins = getPhaseDurationMins('pomodoro', p, 'work', presetMins);
    setPresetMins(mins);
    setSecondsLeft(mins * 60);
    setFocusDistractions(0);
    setSessionUrgesResisted(0);
  };

  const applyPreset = (mins: number) => {
    const safe = Math.max(1, Math.min(240, Math.round(mins) || 25));
    setRunning(false);
    setPresetMins(safe);
    setSecondsLeft(safe * 60);
    setFocusDistractions(0);
    setSessionUrgesResisted(0);
  };

  const skipBreak = () => {
    if (timerMode !== 'pomodoro' || pomodoroPhase === 'work') return;
    setRunning(false);
    const nextCycle = pomodoroCycle + 1;
    const nextMins = getPhaseDurationMins('pomodoro', pomodoroPreset, 'work', presetMins);
    setPomodoroCycle(nextCycle);
    setPomodoroPhase('work');
    setPresetMins(nextMins);
    setSecondsLeft(nextMins * 60);
  };

  const handleCompleteEarly = async () => {
    if (timerMode === 'pomodoro' && pomodoroPhase !== 'work') {
      skipBreak();
      return;
    }
    const elapsedSecs = Math.max(60, presetMins * 60 - secondsLeft);
    const completedMins = Math.max(1, Math.round(elapsedSecs / 60));
    setRunning(false);
    const ok = await store.completeFocusSession({
      label:
        timerMode === 'pomodoro' ? `${focusLabel} (Pomodoro #${pomodoroCycle})` : focusLabel,
      skill: focusSkill,
      durationMins: completedMins,
      distractionCount: focusDistractions,
      alsoLogStudy,
    });
    if (ok) {
      setFocusDistractions(0);
      setSessionUrgesResisted(0);
      if (timerMode === 'pomodoro') {
        const nextPhase: PomodoroPhase =
          pomodoroCycle % 4 === 0 ? 'long-break' : 'short-break';
        const nextMins = getPhaseDurationMins('pomodoro', pomodoroPreset, nextPhase, presetMins);
        setPomodoroPhase(nextPhase);
        setPresetMins(nextMins);
        setSecondsLeft(nextMins * 60);
      } else {
        setSecondsLeft(presetMins * 60);
      }
    }
  };

  const handleLogFocusDistraction = async () => {
    setFocusDistractions((c) => c + 1);
    await store.addDistraction({
      trigger: `Interruption during "${focusLabel}"`,
      category: distractionCat,
      severity: 'medium',
      minutesLost: 3,
      resisted: false,
      date: todayISO(),
      actionTaken: 'Returned to active focus timer',
    });
  };

  const handleLogUrgeResisted = async () => {
    setSessionUrgesResisted((c) => c + 1);
    await store.addDistraction({
      trigger: `Resisted urge during "${focusLabel}"`,
      category: distractionCat,
      severity: 'medium',
      minutesLost: 0,
      resisted: true,
      date: todayISO(),
      actionTaken: 'Stayed locked on focus timer',
    });
  };

  // Real Daily / Weekly / Monthly study & focus metrics
  const trackingStats = useMemo(() => {
    const todayStudy = store.studySessions
      .filter((s) => s.date === today)
      .reduce((acc, s) => acc + s.durationMins, 0);
    const todayFocus = store.focusSessions
      .filter((f) => f.completed && f.date === today)
      .reduce((acc, f) => acc + f.durationMins, 0);

    const last7 = getLastNDays(7, today);
    const weekStart = last7[0];
    const weekStudy = store.studySessions
      .filter((s) => s.date >= weekStart && s.date <= today)
      .reduce((acc, s) => acc + s.durationMins, 0);
    const weekFocus = store.focusSessions
      .filter((f) => f.completed && f.date >= weekStart && f.date <= today)
      .reduce((acc, f) => acc + f.durationMins, 0);

    const monthAgg = computeMonthlyAggregate(
      today.slice(0, 7),
      store.studySessions,
      store.focusSessions,
      store.tasks,
      store.habits,
      store.distractions,
      store.readingMockAttempts,
      store.listeningMockAttempts,
      store.readingAttempts,
      store.mockTests
    );

    const streak = computeStudyStreak(store.studySessions, store.focusSessions, today);
    const unbrokenBlocks = store.focusSessions.filter(
      (f) => f.completed && f.distractionCount === 0
    ).length;

    return {
      todayStudy,
      todayFocus,
      weekStudy,
      weekFocus,
      monthAgg,
      streak,
      unbrokenBlocks,
    };
  }, [
    today,
    store.studySessions,
    store.focusSessions,
    store.tasks,
    store.habits,
    store.distractions,
    store.readingMockAttempts,
    store.listeningMockAttempts,
    store.readingAttempts,
    store.mockTests,
  ]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const timerPct = Math.round(
    ((presetMins * 60 - secondsLeft) / Math.max(1, presetMins * 60)) * 100
  );

  const openNewStudy = () => {
    setEditing(null);
    setSSkill('Writing');
    setSTopic('');
    setSMins(45);
    setSDate(todayISO());
    setSQuality(4);
    setSNotes('');
    setFormOpen(true);
  };

  const openEditStudy = (s: StudySession) => {
    setEditing(s);
    setSSkill(s.skill);
    setSTopic(s.topic);
    setSMins(s.durationMins);
    setSDate(s.date);
    setSQuality(s.quality);
    setSNotes(s.notes);
    setFormOpen(true);
  };

  const handleSaveStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await store.updateStudySession(editing.id, {
        skill: sSkill,
        topic: sTopic,
        durationMins: sMins,
        date: sDate,
        quality: sQuality,
        notes: sNotes,
      });
      setFormOpen(false);
    } else {
      const ok = await store.addStudySession({
        skill: sSkill,
        topic: sTopic,
        durationMins: sMins,
        date: sDate,
        quality: sQuality,
        notes: sNotes,
      });
      if (ok) setFormOpen(false);
    }
  };

  const filteredSessions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return store.studySessions
      .filter((s) => isDateInRange(s.date, rangeFilter))
      .filter((s) => skillFilter === 'All' || s.skill === skillFilter)
      .filter(
        (s) =>
          !q ||
          s.topic.toLowerCase().includes(q) ||
          s.skill.toLowerCase().includes(q) ||
          s.notes.toLowerCase().includes(q)
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [store.studySessions, rangeFilter, skillFilter, search]);

  const totalFilteredMins = useMemo(
    () => filteredSessions.reduce((acc, s) => acc + s.durationMins, 0),
    [filteredSessions]
  );

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';

  const dailyGoal = store.profile?.dailyStudyGoalMins ?? 180;
  const todayGoalPct = Math.min(100, Math.round((trackingStats.todayStudy / Math.max(1, dailyGoal)) * 100));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Study &amp; Deep Focus Engine
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Pomodoro &amp; Deep Work blocks automatically update daily, weekly, and monthly analytics.
          </p>
        </div>
        <button
          type="button"
          onClick={openNewStudy}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Log Study Session
        </button>
      </div>

      {/* Daily / Weekly / Monthly Study Tracking Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Today (Daily)</span>
            <span className="font-mono tabular-nums">{todayGoalPct}%</span>
          </div>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(trackingStats.todayStudy)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            Focus {formatMinutes(trackingStats.todayFocus)} · Goal {formatMinutes(dailyGoal)}
          </p>
        </div>

        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Last 7 Days (Weekly)</span>
            <span className="font-mono tabular-nums">{trackingStats.streak}d streak</span>
          </div>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(trackingStats.weekStudy)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            Deep Focus {formatMinutes(trackingStats.weekFocus)}
          </p>
        </div>

        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{trackingStats.monthAgg.label}</span>
            <span className="font-mono tabular-nums">
              {trackingStats.monthAgg.uniqueActiveDays} active days
            </span>
          </div>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatMinutes(trackingStats.monthAgg.totalStudyMins)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            Avg {formatMinutes(trackingStats.monthAgg.avgStudyPerActiveDay)}/active day
          </p>
        </div>

        <div className="p-4 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Unbroken Focus</span>
            <span className="font-mono tabular-nums">
              {store.focusSessions.filter((f) => f.completed).length} blocks
            </span>
          </div>
          <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {trackingStats.unbrokenBlocks}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Zero-distraction deep work blocks
          </p>
        </div>
      </div>

      {/* Deep Work & Pomodoro Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 p-6 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
                  {timerMode === 'pomodoro'
                    ? `Pomodoro Engine · Cycle #${pomodoroCycle} (${
                        pomodoroPhase === 'work'
                          ? 'Focus'
                          : pomodoroPhase === 'short-break'
                            ? 'Short Break'
                            : 'Long Break'
                      })`
                    : 'Deep Work Focus Timer'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
                {focusDistractions} distractions · {sessionUrgesResisted} urges resisted this block
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute timer chime' : 'Mute timer chime'}
                title={muted ? 'Sound muted' : 'Chime enabled'}
                className="p-1.5 rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>

              <div className="flex items-center gap-0.5 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                {(
                  [
                    ['deep-work', 'Deep Work'],
                    ['pomodoro', 'Pomodoro'],
                  ] as const
                ).map(([m, label]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => switchMode(m)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                      timerMode === m
                        ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Presets Row */}
          {timerMode === 'deep-work' ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                {[25, 50, 90].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => applyPreset(m)}
                    className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                      presetMins === m
                        ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={1}
                  max={240}
                  value={customMins}
                  onChange={(e) => setCustomMins(Number(e.target.value))}
                  aria-label="Custom minutes"
                  className="w-16 px-2 py-1 text-xs font-mono rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
                />
                <button
                  type="button"
                  onClick={() => applyPreset(customMins)}
                  className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#131926]"
                >
                  Set Custom
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-0.5 rounded-md bg-slate-100 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]">
                {(
                  [
                    ['25-5', '25 / 5 Classic'],
                    ['50-10', '50 / 10 Extended'],
                  ] as const
                ).map(([p, label]) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => applyPomodoroPreset(p)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                      pomodoroPreset === p
                        ? 'bg-white dark:bg-[#0d111c] text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Long break every 4 cycles ({pomodoroPreset === '25-5' ? '15m' : '20m'})
              </span>
            </div>
          )}

          <div className="py-4 flex flex-col items-center justify-center border-y border-slate-100 dark:border-[#1e2638]">
            <div className="text-6xl font-mono font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
              {mm}:{ss}
            </div>
            <div className="w-full max-w-md mt-4 h-1.5 rounded-sm bg-slate-100 dark:bg-[#131926] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  timerMode === 'pomodoro' && pomodoroPhase !== 'work'
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-violet-600 to-blue-500'
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Session Intent
              </label>
              <input
                type="text"
                maxLength={120}
                value={focusLabel}
                onChange={(e) => setFocusLabel(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Target IELTS Skill
              </label>
              <select
                value={focusSkill}
                onChange={(e) => setFocusSkill(e.target.value as TaskSkill)}
                className={inputClass}
              >
                <option value="Listening">Listening</option>
                <option value="Reading">Reading</option>
                <option value="Writing">Writing</option>
                <option value="Speaking">Speaking</option>
                <option value="General">General</option>
              </select>
            </div>
          </div>

          {/* Live In-Session Distraction & Self-Control Bar */}
          <div className="p-3 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                Trigger category:
              </span>
              <select
                value={distractionCat}
                onChange={(e) =>
                  setDistractionCat(e.target.value as DistractionLog['category'])
                }
                aria-label="Distraction category"
                className="px-2 py-1 text-xs rounded bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638]"
              >
                <option value="Notifications">Notifications</option>
                <option value="Social Media">Social Media</option>
                <option value="Procrastination">Procrastination</option>
                <option value="Environment">Environment</option>
                <option value="Fatigue">Fatigue</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleLogUrgeResisted()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                + Urge Resisted
              </button>
              <button
                type="button"
                onClick={() => void handleLogFocusDistraction()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded border border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 whitespace-nowrap"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                + Distraction
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={alsoLogStudy}
                onChange={(e) => setAlsoLogStudy(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-700 text-violet-600 focus:ring-violet-500"
              />
              <span>Auto-log to Study Analytics on completion</span>
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white transition-colors"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? 'Pause' : pomodoroPhase === 'work' ? 'Start Focus' : 'Start Break'}
              </button>

              {timerMode === 'pomodoro' && pomodoroPhase !== 'work' ? (
                <button
                  type="button"
                  onClick={skipBreak}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#131926]"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  Skip Break
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleCompleteEarly()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#131926]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  Finish &amp; Save
                </button>
              )}

              <button
                type="button"
                onClick={() => applyPreset(presetMins)}
                aria-label="Reset focus timer"
                className="p-2 rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Recent Focus Blocks */}
        <div className="lg:col-span-5 p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              Completed Focus Blocks
            </h2>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {store.focusSessions.filter((f) => f.completed).length} total
            </span>
          </div>
          {store.focusSessions.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Complete a Deep Work or Pomodoro block to build your focus history.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#1e2638] max-h-96 overflow-y-auto">
              {store.focusSessions.slice(0, 12).map((f) => (
                <div key={f.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {f.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {f.skill} · {f.durationMins}m · {f.distractionCount} interruptions ·{' '}
                      {formatShortDate(f.date)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void store.deleteFocusSession(f.id)}
                    aria-label={`Delete focus block ${f.label}`}
                    className="p-1 text-slate-400 hover:text-red-500 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Study Edit/Create Form */}
      {formOpen && (
        <div className="p-5 rounded-lg bg-white dark:bg-[#0d111c] border border-violet-500/40 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              {editing ? 'Edit Study Session' : 'Log Study Session'}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close study form"
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <form onSubmit={handleSaveStudy} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Skill
                </label>
                <select
                  value={sSkill}
                  onChange={(e) => setSSkill(e.target.value as StudySkill)}
                  className={inputClass}
                >
                  <option value="Listening">Listening</option>
                  <option value="Reading">Reading</option>
                  <option value="Writing">Writing</option>
                  <option value="Speaking">Speaking</option>
                  <option value="Vocabulary">Vocabulary</option>
                  <option value="Grammar">Grammar</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Topic
                </label>
                <input
                  type="text"
                  maxLength={140}
                  value={sTopic}
                  onChange={(e) => setSTopic(e.target.value)}
                  placeholder="Task 2 Opinion Essay structure & cohesion"
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Minutes
                </label>
                <input
                  type="number"
                  min={1}
                  max={600}
                  value={sMins}
                  onChange={(e) => setSMins(Number(e.target.value))}
                  className={`${inputClass} font-mono`}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={sDate}
                  onChange={(e) => setSDate(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Quality (1–5)
                </label>
                <select
                  value={sQuality}
                  onChange={(e) => setSQuality(Number(e.target.value))}
                  className={inputClass}
                >
                  <option value={5}>5 — Deep Flow</option>
                  <option value={4}>4 — Solid</option>
                  <option value={3}>3 — Moderate</option>
                  <option value={2}>2 — Scattered</option>
                  <option value={1}>1 — Poor</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Notes
                </label>
                <input
                  type="text"
                  maxLength={1000}
                  value={sNotes}
                  onChange={(e) => setSNotes(e.target.value)}
                  placeholder="Optional reflection..."
                  className={inputClass}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white"
              >
                {editing ? 'Update Session' : 'Save Session'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Study Ledger */}
      <div className="rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-[#1e2638] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              Study Sessions Ledger
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {filteredSessions.length} entries · {formatMinutes(totalFilteredMins)} total
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topic..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value as 'All' | StudySkill)}
              className="px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300"
            >
              <option value="All">All Skills</option>
              <option value="Listening">Listening</option>
              <option value="Reading">Reading</option>
              <option value="Writing">Writing</option>
              <option value="Speaking">Speaking</option>
              <option value="Vocabulary">Vocabulary</option>
              <option value="Grammar">Grammar</option>
            </select>
            <select
              value={rangeFilter}
              onChange={(e) => setRangeFilter(e.target.value as DateRangeKey)}
              className="px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No study sessions found for this filter.
            </p>
            <button
              type="button"
              onClick={openNewStudy}
              className="px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white"
            >
              Log Study Session
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1e2638] text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-4">Skill &amp; Topic</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3 text-right">Duration</th>
                  <th className="py-2.5 px-3 text-right">Quality</th>
                  <th className="py-2.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1e2638] text-sm">
                {filteredSessions.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-[#131926]/60">
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {s.skill} · {s.topic}
                      </p>
                      {s.notes && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-md">
                          {s.notes}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-3 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {formatShortDate(s.date)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-xs tabular-nums text-slate-800 dark:text-slate-200">
                      {formatMinutes(s.durationMins)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-xs tabular-nums text-violet-600 dark:text-violet-400">
                      {s.quality}/5
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditStudy(s)}
                        aria-label={`Edit ${s.topic}`}
                        className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 rounded"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(s)}
                        aria-label={`Delete ${s.topic}`}
                        className="p-1.5 text-slate-400 hover:text-red-500 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Study Session"
        description={`Remove "${deleteTarget?.topic ?? ''}"? Study analytics will recalculate immediately.`}
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            void store.deleteStudySession(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
