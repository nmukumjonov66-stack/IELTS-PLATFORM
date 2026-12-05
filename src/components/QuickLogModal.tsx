import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import { todayISO } from '../lib/analytics';
import { roundIeltsOverall } from '../lib/validation';
import { DistractionLog, Habit, StudySkill, TaskSkill } from '../types/ielts';

export type QuickLogTab = 'study' | 'mock' | 'task' | 'habit' | 'distraction';

interface QuickLogModalProps {
  open: boolean;
  initialTab: QuickLogTab;
  onClose: () => void;
  store: IeltsStore;
}

export function QuickLogModal({ open, initialTab, onClose, store }: QuickLogModalProps) {
  const [tab, setTab] = useState<QuickLogTab>(initialTab);
  const [submitting, setSubmitting] = useState(false);

  // Study state
  const [studySkill, setStudySkill] = useState<StudySkill>('Reading');
  const [studyTopic, setStudyTopic] = useState('');
  const [studyMins, setStudyMins] = useState(45);
  const [studyDate, setStudyDate] = useState(todayISO());
  const [studyQuality, setStudyQuality] = useState(4);
  const [studyNotes, setStudyNotes] = useState('');

  // Mock state
  const [mockTitle, setMockTitle] = useState('');
  const [mockDate, setMockDate] = useState(todayISO());
  const [listening, setListening] = useState(7.5);
  const [reading, setReading] = useState(7.5);
  const [writing, setWriting] = useState(6.5);
  const [speaking, setSpeaking] = useState(7.0);
  const [mockNotes, setMockNotes] = useState('');

  // Task state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskSkill, setTaskSkill] = useState<TaskSkill>('Writing');
  const [taskPriority, setTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [taskDue, setTaskDue] = useState(todayISO());
  const [taskMins, setTaskMins] = useState(40);

  // Habit state
  const [habitTitle, setHabitTitle] = useState('');
  const [habitCategory, setHabitCategory] = useState<Habit['category']>('IELTS');
  const [habitTarget, setHabitTarget] = useState(6);

  // Distraction state
  const [trigger, setTrigger] = useState('');
  const [distCategory, setDistCategory] = useState<DistractionLog['category']>('Social Media');
  const [severity, setSeverity] = useState<DistractionLog['severity']>('medium');
  const [minutesLost, setMinutesLost] = useState(15);
  const [resisted, setResisted] = useState(true);
  const [actionTaken, setActionTaken] = useState('');

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    let ok = false;

    if (tab === 'study') {
      ok = await store.addStudySession({
        skill: studySkill,
        topic: studyTopic,
        durationMins: studyMins,
        date: studyDate,
        quality: studyQuality,
        notes: studyNotes,
      });
      if (ok) {
        setStudyTopic('');
        setStudyNotes('');
      }
    } else if (tab === 'mock') {
      ok = await store.addMockTest({
        title: mockTitle,
        date: mockDate,
        listening,
        reading,
        writing,
        speaking,
        notes: mockNotes,
      });
      if (ok) {
        setMockTitle('');
        setMockNotes('');
      }
    } else if (tab === 'task') {
      ok = await store.addTask({
        title: taskTitle,
        skill: taskSkill,
        priority: taskPriority,
        dueDate: taskDue,
        estimatedMins: taskMins,
      });
      if (ok) setTaskTitle('');
    } else if (tab === 'habit') {
      ok = await store.addHabit({
        title: habitTitle,
        category: habitCategory,
        targetPerWeek: habitTarget,
      });
      if (ok) setHabitTitle('');
    } else if (tab === 'distraction') {
      ok = await store.addDistraction({
        trigger,
        category: distCategory,
        severity,
        minutesLost,
        resisted,
        date: todayISO(),
        actionTaken,
      });
      if (ok) {
        setTrigger('');
        setActionTaken('');
      }
    }

    setSubmitting(false);
    if (ok) onClose();
  };

  const tabs: Array<{ id: QuickLogTab; label: string }> = [
    { id: 'study', label: 'Study' },
    { id: 'mock', label: 'Mock Test' },
    { id: 'task', label: 'Task' },
    { id: 'habit', label: 'Habit' },
    { id: 'distraction', label: 'Self-Control' },
  ];

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';
  const labelClass = 'block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Log Entry"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg glass-card rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between">
          <h2 className="text-base font-display font-semibold text-slate-900 dark:text-slate-100">
            Quick Log
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick log modal"
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 flex items-center gap-1 border-b border-slate-200 dark:border-[#1e2638] overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                tab === t.id
                  ? 'border-violet-600 text-violet-600 dark:text-violet-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {tab === 'study' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Skill</label>
                  <select
                    value={studySkill}
                    onChange={(e) => setStudySkill(e.target.value as StudySkill)}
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
                <div>
                  <label className={labelClass}>Duration (mins)</label>
                  <input
                    type="number"
                    min={1}
                    max={600}
                    value={studyMins}
                    onChange={(e) => setStudyMins(Number(e.target.value))}
                    className={inputClass}
                    required
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Topic / Material</label>
                <input
                  type="text"
                  maxLength={140}
                  value={studyTopic}
                  onChange={(e) => setStudyTopic(e.target.value)}
                  placeholder="e.g. Cambridge 19 Test 2 Reading Passage 3"
                  className={inputClass}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Date</label>
                  <input
                    type="date"
                    value={studyDate}
                    onChange={(e) => setStudyDate(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Focus Quality (1–5)</label>
                  <select
                    value={studyQuality}
                    onChange={(e) => setStudyQuality(Number(e.target.value))}
                    className={inputClass}
                  >
                    <option value={5}>5 — Deep Flow</option>
                    <option value={4}>4 — Solid Focus</option>
                    <option value={3}>3 — Moderate</option>
                    <option value={2}>2 — Fragmented</option>
                    <option value={1}>1 — Low Energy</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Key Takeaways (optional)</label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={studyNotes}
                  onChange={(e) => setStudyNotes(e.target.value)}
                  placeholder="Mistakes reviewed, new collocations, or timing adjustments..."
                  className={inputClass}
                />
              </div>
            </>
          )}

          {tab === 'mock' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Mock Test Title</label>
                  <input
                    type="text"
                    maxLength={120}
                    value={mockTitle}
                    onChange={(e) => setMockTitle(e.target.value)}
                    placeholder="e.g. Cambridge 18 Full Mock 3"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Date</label>
                  <input
                    type="date"
                    value={mockDate}
                    onChange={(e) => setMockDate(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {[
                  ['Listening', listening, setListening],
                  ['Reading', reading, setReading],
                  ['Writing', writing, setWriting],
                  ['Speaking', speaking, setSpeaking],
                ].map(([name, val, setter]) => (
                  <div key={name as string}>
                    <label className={labelClass}>{name as string}</label>
                    <input
                      type="number"
                      step="0.5"
                      min={0}
                      max={9}
                      value={val as number}
                      onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))}
                      className={`${inputClass} font-mono`}
                      required
                    />
                  </div>
                ))}
              </div>
              <div className="px-3 py-2 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Calculated Overall Band</span>
                <span className="font-mono font-semibold text-violet-600 dark:text-violet-400 text-sm">
                  {roundIeltsOverall(listening, reading, writing, speaking).toFixed(1)}
                </span>
              </div>
              <div>
                <label className={labelClass}>Diagnostic Notes</label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={mockNotes}
                  onChange={(e) => setMockNotes(e.target.value)}
                  placeholder="Section bottlenecks or band score feedback..."
                  className={inputClass}
                />
              </div>
            </>
          )}

          {tab === 'task' && (
            <>
              <div>
                <label className={labelClass}>Task Description</label>
                <input
                  type="text"
                  maxLength={140}
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Write Task 2 Essay on Urban Mobility"
                  className={inputClass}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Skill</label>
                  <select
                    value={taskSkill}
                    onChange={(e) => setTaskSkill(e.target.value as TaskSkill)}
                    className={inputClass}
                  >
                    <option value="Listening">Listening</option>
                    <option value="Reading">Reading</option>
                    <option value="Writing">Writing</option>
                    <option value="Speaking">Speaking</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as 'high' | 'medium' | 'low')}
                    className={inputClass}
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Due Date</label>
                  <input
                    type="date"
                    value={taskDue}
                    onChange={(e) => setTaskDue(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Estimated Minutes</label>
                  <input
                    type="number"
                    min={5}
                    max={480}
                    value={taskMins}
                    onChange={(e) => setTaskMins(Number(e.target.value))}
                    className={inputClass}
                    required
                  />
                </div>
              </div>
            </>
          )}

          {tab === 'habit' && (
            <>
              <div>
                <label className={labelClass}>Daily Discipline Habit</label>
                <input
                  type="text"
                  maxLength={100}
                  value={habitTitle}
                  onChange={(e) => setHabitTitle(e.target.value)}
                  placeholder="e.g. 20 Academic Collocations Before Noon"
                  className={inputClass}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={habitCategory}
                    onChange={(e) => setHabitCategory(e.target.value as Habit['category'])}
                    className={inputClass}
                  >
                    <option value="IELTS">IELTS</option>
                    <option value="Discipline">Discipline</option>
                    <option value="Mindset">Mindset</option>
                    <option value="Health">Health</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Weekly Target (days)</label>
                  <input
                    type="number"
                    min={1}
                    max={7}
                    value={habitTarget}
                    onChange={(e) => setHabitTarget(Number(e.target.value))}
                    className={inputClass}
                    required
                  />
                </div>
              </div>
            </>
          )}

          {tab === 'distraction' && (
            <>
              <div>
                <label className={labelClass}>Trigger / Impulse</label>
                <input
                  type="text"
                  maxLength={120}
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  placeholder="e.g. Urge to check Telegram during Reading Passage 2"
                  className={inputClass}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={distCategory}
                    onChange={(e) => setDistCategory(e.target.value as DistractionLog['category'])}
                    className={inputClass}
                  >
                    <option value="Social Media">Social Media</option>
                    <option value="Notifications">Notifications</option>
                    <option value="Procrastination">Procrastination</option>
                    <option value="Environment">Environment</option>
                    <option value="Fatigue">Fatigue</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Severity</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as DistractionLog['severity'])}
                    className={inputClass}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 items-end">
                <label className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={resisted}
                    onChange={(e) => setResisted(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-700 text-violet-600 focus:ring-violet-500"
                  />
                  <span>Resisted the urge</span>
                </label>
                {!resisted && (
                  <div>
                    <label className={labelClass}>Minutes Lost</label>
                    <input
                      type="number"
                      min={1}
                      max={300}
                      value={minutesLost}
                      onChange={(e) => setMinutesLost(Number(e.target.value))}
                      className={inputClass}
                      required
                    />
                  </div>
                )}
              </div>
              <div>
                <label className={labelClass}>Corrective Action</label>
                <input
                  type="text"
                  maxLength={300}
                  value={actionTaken}
                  onChange={(e) => setActionTaken(e.target.value)}
                  placeholder="e.g. Placed phone in another room"
                  className={inputClass}
                />
              </div>
            </>
          )}

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-[#1e2638]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#131926] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 text-sm font-medium rounded-md bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white transition-colors"
            >
              {submitting ? 'Saving...' : 'Save Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
