import type { DesktopVocabItem } from '../types/desktop';

const LOCAL_VOCAB_KEY = 'nodirbek_vocab_bank_v1';

export type VocabItem = DesktopVocabItem;

export function loadVocabLocal(): VocabItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_VOCAB_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as VocabItem[]) : [];
  } catch {
    return [];
  }
}

function saveVocabLocal(items: VocabItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_VOCAB_KEY, JSON.stringify(items));
  } catch {
    // ignore quota errors
  }
}

export async function loadVocabAll(): Promise<VocabItem[]> {
  const local = loadVocabLocal();
  if (typeof window !== 'undefined' && window.desktopAPI?.db) {
    try {
      const dbItems = await window.desktopAPI.db.listVocab();
      if (Array.isArray(dbItems) && dbItems.length > 0) {
        // Merge by id, preferring newest updatedAt
        const map = new Map<string, VocabItem>();
        for (const it of [...local, ...dbItems]) {
          const prev = map.get(it.id);
          if (!prev || (it.updatedAt || '') >= (prev.updatedAt || '')) {
            map.set(it.id, it);
          }
        }
        const merged = [...map.values()].sort((a, b) =>
          (b.updatedAt || '').localeCompare(a.updatedAt || '')
        );
        saveVocabLocal(merged);
        return merged;
      }
    } catch {
      // fall through to local
    }
  }
  return local.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}

export async function upsertVocabItem(item: VocabItem): Promise<VocabItem[]> {
  const existing = loadVocabLocal();
  const next = [item, ...existing.filter((x) => x.id !== item.id)].sort((a, b) =>
    (b.updatedAt || '').localeCompare(a.updatedAt || '')
  );
  saveVocabLocal(next);
  if (typeof window !== 'undefined' && window.desktopAPI?.db) {
    try {
      await window.desktopAPI.db.upsertVocab(item);
    } catch {
      // localStorage already updated
    }
  }
  return next;
}

export async function deleteVocabItem(id: string): Promise<VocabItem[]> {
  const next = loadVocabLocal().filter((x) => x.id !== id);
  saveVocabLocal(next);
  if (typeof window !== 'undefined' && window.desktopAPI?.db) {
    try {
      await window.desktopAPI.db.deleteVocab(id);
    } catch {
      // localStorage already updated
    }
  }
  return next;
}

export function createVocabItem(input: {
  term: string;
  translationUz?: string;
  definitionEn?: string;
  synonyms?: string;
  example?: string;
  sourceTitle?: string;
  skill?: VocabItem['skill'];
}): VocabItem {
  const now = new Date().toISOString();
  return {
    id: `vocab_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    term: input.term.trim(),
    translationUz: (input.translationUz ?? '').trim(),
    definitionEn: (input.definitionEn ?? '').trim(),
    synonyms: (input.synonyms ?? '').trim(),
    example: (input.example ?? '').trim(),
    sourceTitle: (input.sourceTitle ?? '').trim(),
    skill: input.skill ?? 'Reading',
    status: 'learning',
    createdAt: now,
    updatedAt: now,
  };
}
