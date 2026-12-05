import { useEffect, useRef, useState } from 'react';
import { Download, Save, Upload } from 'lucide-react';
import { IeltsStore } from '../hooks/useIeltsStore';
import { todayISO } from '../lib/analytics';
import { dedupeDisplayName } from '../lib/validation';
import { ConfirmDialog } from './ConfirmDialog';

interface SettingsViewProps {
  store: IeltsStore;
}

export function SettingsView({ store }: SettingsViewProps) {
  const profile = store.profile;
  const [displayName, setDisplayName] = useState(
    dedupeDisplayName(profile?.displayName, 'Nodirbek')
  );
  const [targetBand, setTargetBand] = useState(profile?.targetBand ?? 8.0);
  const [examDate, setExamDate] = useState(profile?.examDate ?? todayISO());
  const [dailyStudyGoalMins, setDailyStudyGoalMins] = useState(profile?.dailyStudyGoalMins ?? 180);
  const [dailyFocusGoalMins, setDailyFocusGoalMins] = useState(profile?.dailyFocusGoalMins ?? 120);
  const [saving, setSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pendingRestoreText, setPendingRestoreText] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setDisplayName(dedupeDisplayName(profile.displayName, 'Nodirbek'));
    setTargetBand(profile.targetBand);
    setExamDate(profile.examDate);
    setDailyStudyGoalMins(profile.dailyStudyGoalMins);
    setDailyFocusGoalMins(profile.dailyFocusGoalMins);
  }, [profile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const cleanedName = dedupeDisplayName(displayName, 'Nodirbek');
    setDisplayName(cleanedName);
    await store.updateProfile({
      displayName: cleanedName,
      targetBand,
      examDate,
      dailyStudyGoalMins,
      dailyFocusGoalMins,
    });
    setSaving(false);
    store.pushToast('success', 'Preferences saved');
  };

  const handleDownloadBackup = () => {
    const payload = store.buildBackupPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nodirbeks-ielts-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    store.pushToast('success', 'Backup exported', 'JSON snapshot downloaded.');
  };

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      store.pushToast('error', 'Backup file too large', 'Maximum supported backup size is 5 MB.');
      e.target.value = '';
      return;
    }
    const text = await file.text();
    setPendingRestoreText(text);
    e.target.value = '';
  };

  const confirmRestore = async () => {
    if (!pendingRestoreText) return;
    setRestoring(true);
    await store.restoreBackupJson(pendingRestoreText);
    setRestoring(false);
    setPendingRestoreText(null);
  };

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-violet-500';

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-slate-200 dark:border-[#1e2638]">
        <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Preferences &amp; Data Management
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Configure IELTS targets, appearance, and portable JSON cloud backups.
        </p>
      </div>

      {/* Profile & IELTS Targets */}
      <form
        onSubmit={handleSaveProfile}
        className="p-6 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-5"
      >
        <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
          Candidate Targets &amp; Daily Quotas
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Display Name
            </label>
            <input
              type="text"
              maxLength={80}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Target Overall Band (4.0–9.0)
            </label>
            <input
              type="number"
              step="0.5"
              min={4.0}
              max={9.0}
              value={targetBand}
              onChange={(e) => setTargetBand(Number(e.target.value))}
              className={`${inputClass} font-mono`}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Target Exam Date
            </label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Appearance Theme
            </label>
            <div className="flex items-center gap-2">
              {(['dark', 'light'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => void store.updateProfile({ theme: t })}
                  className={`flex-1 py-2 text-xs font-medium rounded-md border capitalize transition-colors ${
                    store.theme === t
                      ? 'bg-violet-600 border-violet-600 text-white'
                      : 'border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {t} Mode
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Daily Study Goal (minutes)
            </label>
            <input
              type="number"
              min={15}
              max={720}
              value={dailyStudyGoalMins}
              onChange={(e) => setDailyStudyGoalMins(Number(e.target.value))}
              className={`${inputClass} font-mono`}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Daily Deep Focus Goal (minutes)
            </label>
            <input
              type="number"
              min={15}
              max={720}
              value={dailyFocusGoalMins}
              onChange={(e) => setDailyFocusGoalMins(Number(e.target.value))}
              className={`${inputClass} font-mono`}
              required
            />
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-200 dark:border-[#1e2638]">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? 'Saving...' : 'Save Preferences'}
          </button>
        </div>
      </form>

      {/* JSON Backup & Restore */}
      <div className="p-6 rounded-lg bg-white dark:bg-[#0d111c] border border-slate-200 dark:border-[#1e2638] space-y-4">
        <div>
          <h2 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
            JSON Backup &amp; Restoration
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Export a complete validated snapshot of your study sessions, mock tests, habits, tasks, focus blocks, self-control logs, goals, and weekly reviews. Restoring validates every schema field and automatically skips duplicate IDs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            ['Study & Focus', store.studySessions.length + store.focusSessions.length],
            [
              'IELTS Mocks & CDI',
              store.mockTests.length +
                store.readingMockAttempts.length +
                store.readingAttempts.length +
                store.listeningMockAttempts.length,
            ],
            ['Habits & Tasks', store.habits.length + store.tasks.length],
            ['Goals & Reports', store.goals.length + store.weeklyReviews.length],
          ].map(([label, count]) => (
            <div
              key={label as string}
              className="p-3 rounded-md bg-slate-50 dark:bg-[#131926] border border-slate-200 dark:border-[#1e2638]"
            >
              <p className="text-slate-500 dark:text-slate-400">{label as string}</p>
              <p className="mt-1 font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {count as number}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-violet-600 hover:bg-violet-500 text-white"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON Backup
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={(e) => void handleFilePick(e)}
            className="hidden"
          />
          <button
            type="button"
            disabled={restoring}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-[#1e2638] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#131926]"
          >
            <Upload className="w-3.5 h-3.5" />
            {restoring ? 'Restoring...' : 'Restore from JSON'}
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={pendingRestoreText !== null}
        title="Restore JSON Backup"
        description="Validated records from the selected JSON file will be imported into your Firestore database. Existing records with matching IDs will be skipped to prevent duplicates."
        confirmLabel="Restore Records"
        destructive={false}
        onCancel={() => setPendingRestoreText(null)}
        onConfirm={() => void confirmRestore()}
      />
    </div>
  );
}
