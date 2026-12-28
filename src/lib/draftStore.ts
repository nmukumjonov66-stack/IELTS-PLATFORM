export interface ReadingDraftPayload {
  passageId: string;
  passageTitle: string;
  mode: 'practice' | 'exam';
  answers: Record<string, string>;
  secondsLeft: number;
  scratchpad: string;
  annotations: Array<{
    id: string;
    targetKey: string;
    start: number;
    end: number;
    quote: string;
    note?: string;
  }>;
  updatedAt: string;
}

const LOCAL_DRAFT_PREFIX = 'nodirbek_draft_v1:';

function safeKey(passageId: string, mode: 'practice' | 'exam'): string {
  return `reading:${passageId}:${mode}`;
}

export function loadReadingDraftSync(passageId: string, mode: 'practice' | 'exam'): ReadingDraftPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(`${LOCAL_DRAFT_PREFIX}${safeKey(passageId, mode)}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ReadingDraftPayload;
    if (!parsed || typeof parsed !== 'object' || !parsed.answers) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function loadReadingDraft(
  passageId: string,
  mode: 'practice' | 'exam'
): Promise<ReadingDraftPayload | null> {
  const key = safeKey(passageId, mode);
  if (typeof window !== 'undefined' && window.desktopAPI?.db) {
    try {
      const fromDb = await window.desktopAPI.db.getDraft(key);
      if (fromDb && typeof fromDb === 'object' && 'answers' in fromDb) {
        return fromDb as unknown as ReadingDraftPayload;
      }
    } catch {
      // fall through to localStorage
    }
  }
  return loadReadingDraftSync(passageId, mode);
}

export function saveReadingDraft(draft: ReadingDraftPayload): void {
  if (typeof window === 'undefined') return;
  const key = safeKey(draft.passageId, draft.mode);
  const payload: ReadingDraftPayload = {
    ...draft,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(`${LOCAL_DRAFT_PREFIX}${key}`, JSON.stringify(payload));
  } catch {
    // ignore storage quota failures
  }
  if (window.desktopAPI?.db) {
    void window.desktopAPI.db.saveDraft(
      key,
      'reading',
      draft.passageTitle,
      payload as unknown as Record<string, unknown>
    );
  }
}

export function deleteReadingDraft(passageId: string, mode: 'practice' | 'exam'): void {
  if (typeof window === 'undefined') return;
  const key = safeKey(passageId, mode);
  try {
    localStorage.removeItem(`${LOCAL_DRAFT_PREFIX}${key}`);
  } catch {
    // ignore
  }
  if (window.desktopAPI?.db) {
    void window.desktopAPI.db.deleteDraft(key);
  }
}

export function listAllReadingDraftsSync(): ReadingDraftPayload[] {
  if (typeof window === 'undefined') return [];
  const results: ReadingDraftPayload[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(`${LOCAL_DRAFT_PREFIX}reading:`)) continue;
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as ReadingDraftPayload;
      if (parsed && parsed.passageId && parsed.answers) {
        results.push(parsed);
      }
    }
  } catch {
    // ignore
  }
  return results.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}
