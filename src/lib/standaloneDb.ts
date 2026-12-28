import { UserProfile } from '../types/ielts';
import { shiftDaysISO, todayISO } from './analytics';
import { DEFAULT_WIDGET_ORDER } from './validation';

const LOCAL_STORE_KEY = 'nodirbek_standalone_workspace_v1';

export type StandaloneCollectionName =
  | 'studySessions'
  | 'mockTests'
  | 'habits'
  | 'tasks'
  | 'focusSessions'
  | 'distractions'
  | 'goals'
  | 'weeklyReviews'
  | 'readingAttempts'
  | 'readingMockAttempts'
  | 'listeningMockAttempts';

export interface StandaloneStoreData {
  lastSnapshotExportedAt?: string;
  profile: UserProfile | null;
  collections: Record<StandaloneCollectionName, Record<string, Record<string, unknown>>>;
}

const ALL_COLLECTIONS: StandaloneCollectionName[] = [
  'studySessions',
  'mockTests',
  'habits',
  'tasks',
  'focusSessions',
  'distractions',
  'goals',
  'weeklyReviews',
  'readingAttempts',
  'readingMockAttempts',
  'listeningMockAttempts',
];

export function isStandaloneHtmlMode(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.desktopAPI?.isElectron) return true;
  if (window.location.protocol === 'file:') return true;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.__NODIRBEK_STANDALONE_HTML__);
}

export function resolveAssetUrl(url: string): string {
  if (!url || typeof window === 'undefined') return url;
  const w = window as unknown as { __NODIRBEK_INLINE_ASSETS__?: Record<string, string> };
  const inlineMap = w.__NODIRBEK_INLINE_ASSETS__;
  if (inlineMap && typeof inlineMap[url] === 'string') {
    return inlineMap[url];
  }
  return url;
}

function emptyCollections(): Record<StandaloneCollectionName, Record<string, Record<string, unknown>>> {
  return {
    studySessions: {},
    mockTests: {},
    habits: {},
    tasks: {},
    focusSessions: {},
    distractions: {},
    goals: {},
    weeklyReviews: {},
    readingAttempts: {},
    readingMockAttempts: {},
    listeningMockAttempts: {},
  };
}

function sanitizeValue(val: unknown): unknown {
  if (val === null || val === undefined) return val;
  if (typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    if (typeof obj._methodName === 'string' && obj._methodName.toLowerCase().includes('timestamp')) {
      return new Date().toISOString();
    }
    if (typeof obj.toDate === 'function') {
      try {
        return (obj.toDate as () => Date)().toISOString();
      } catch {
        return new Date().toISOString();
      }
    }
    if (Array.isArray(val)) {
      return val.map((item) => sanitizeValue(item));
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && typeof v !== 'function') {
        out[k] = sanitizeValue(v);
      }
    }
    return out;
  }
  return val;
}

let memoryStore: StandaloneStoreData | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function hydrateInitialStore(): StandaloneStoreData {
  if (memoryStore) return memoryStore;

  const base: StandaloneStoreData = {
    profile: null,
    collections: emptyCollections(),
  };

  if (typeof window === 'undefined') {
    memoryStore = base;
    return memoryStore;
  }

  let parsedLocal: Partial<StandaloneStoreData> | null = null;
  try {
    const rawLocal = localStorage.getItem(LOCAL_STORE_KEY);
    if (rawLocal) {
      const candidate = JSON.parse(rawLocal) as Partial<StandaloneStoreData>;
      if (candidate && typeof candidate === 'object') {
        parsedLocal = candidate;
      }
    }
  } catch {
    // ignore corrupted local storage
  }

  interface EmbeddedOfflineSnapshot {
    exportedAt?: string;
    profile?: UserProfile | null;
    [key: string]: unknown;
  }

  let snap: EmbeddedOfflineSnapshot | null = null;

  try {
    const snapEl = document.getElementById('nodirbek-offline-snapshot');
    if (snapEl && snapEl.textContent) {
      const candidate = JSON.parse(snapEl.textContent);
      if (candidate && typeof candidate === 'object') {
        snap = candidate as EmbeddedOfflineSnapshot;
      }
    }
  } catch {
    // ignore malformed snapshot
  }

  // 1. Load any existing localStorage edits first
  if (parsedLocal) {
    base.lastSnapshotExportedAt = parsedLocal.lastSnapshotExportedAt;
    base.profile = parsedLocal.profile ?? null;
    for (const col of ALL_COLLECTIONS) {
      if (parsedLocal.collections && parsedLocal.collections[col]) {
        base.collections[col] = parsedLocal.collections[col];
      }
    }
  }

  // 2. If this HTML file carries a newer embedded snapshot (or localStorage is empty),
  // merge all snapshot records into localStorage so newly exported video lessons & data appear immediately.
  const snapStamp = typeof snap?.exportedAt === 'string' ? snap.exportedAt : '';
  const shouldApplySnapshot =
    Boolean(snap) && (!parsedLocal || (snapStamp !== '' && snapStamp !== parsedLocal.lastSnapshotExportedAt));

  if (snap && shouldApplySnapshot) {
    if (snap.profile) {
      base.profile = {
        ...snap.profile,
        uid: 'local-standalone-user',
        widgetOrder:
          Array.isArray(snap.profile.widgetOrder) && snap.profile.widgetOrder.length > 0
            ? snap.profile.widgetOrder
            : DEFAULT_WIDGET_ORDER,
        hiddenWidgets: Array.isArray(snap.profile.hiddenWidgets) ? snap.profile.hiddenWidgets : [],
      };
    }
    for (const col of ALL_COLLECTIONS) {
      const arr = snap[col];
      if (Array.isArray(arr)) {
        for (const item of arr) {
          if (item && typeof item === 'object' && typeof (item as { id?: unknown }).id === 'string') {
            const id = (item as { id: string }).id;
            base.collections[col][id] = sanitizeValue({
              ...item,
              uid: 'local-standalone-user',
            }) as Record<string, unknown>;
          }
        }
      }
    }
    if (snapStamp) {
      base.lastSnapshotExportedAt = snapStamp;
    }
  }

  // 3. Default fresh profile for blank standalone launch
  if (!base.profile) {
    base.profile = {
      uid: 'local-standalone-user',
      displayName: 'Nodirbek',
      email: 'nodirbek@offline.local',
      targetBand: 8.0,
      examDate: shiftDaysISO(todayISO(), 90),
      dailyStudyGoalMins: 180,
      dailyFocusGoalMins: 120,
      theme: 'dark',
      widgetOrder: DEFAULT_WIDGET_ORDER,
      hiddenWidgets: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  memoryStore = base;
  persistStore(memoryStore);
  return memoryStore;
}

function persistStore(store: StandaloneStoreData) {
  try {
    localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota errors
  }
}

function parseDocPath(path: string):
  | { kind: 'profile'; uid: string }
  | { kind: 'doc'; uid: string; col: StandaloneCollectionName; id: string }
  | null {
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 2 && parts[0] === 'users') {
    return { kind: 'profile', uid: parts[1] };
  }
  if (parts.length === 4 && parts[0] === 'users' && ALL_COLLECTIONS.includes(parts[2] as StandaloneCollectionName)) {
    return { kind: 'doc', uid: parts[1], col: parts[2] as StandaloneCollectionName, id: parts[3] };
  }
  return null;
}

function sortDesc(items: Record<string, unknown>[], orderField: string): Record<string, unknown>[] {
  return [...items].sort((a, b) => {
    const av = String(a[orderField] ?? '');
    const bv = String(b[orderField] ?? '');
    return bv.localeCompare(av);
  });
}

export function subscribeStandaloneProfile(cb: (profile: UserProfile | null) => void): () => void {
  const emit = () => {
    const store = hydrateInitialStore();
    cb(store.profile);
  };
  listeners.add(emit);
  emit();
  return () => {
    listeners.delete(emit);
  };
}

export function subscribeStandaloneCollection<T>(
  col: StandaloneCollectionName,
  orderField: string,
  cb: (items: T[]) => void
): () => void {
  const emit = () => {
    const store = hydrateInitialStore();
    const sorted = sortDesc(Object.values(store.collections[col]), orderField);
    cb(sorted as unknown as T[]);
  };
  listeners.add(emit);
  emit();
  return () => {
    listeners.delete(emit);
  };
}

export function standaloneGetDocData(path: string): Record<string, unknown> | null {
  const parsed = parseDocPath(path);
  if (!parsed) return null;
  const store = hydrateInitialStore();
  if (parsed.kind === 'profile') {
    return store.profile ? ({ ...store.profile } as unknown as Record<string, unknown>) : null;
  }
  const found = store.collections[parsed.col][parsed.id];
  return found ? { ...found } : null;
}

export function applyStandaloneSet(path: string, data: Record<string, unknown>, silent = false): void {
  const parsed = parseDocPath(path);
  if (!parsed) return;
  const store = hydrateInitialStore();
  const clean = sanitizeValue(data) as Record<string, unknown>;
  if (parsed.kind === 'profile') {
    store.profile = clean as unknown as UserProfile;
    if (typeof window !== 'undefined' && window.desktopAPI?.db) {
      void window.desktopAPI.db.setProfile(clean);
    }
  } else {
    store.collections[parsed.col][parsed.id] = clean;
    if (typeof window !== 'undefined' && window.desktopAPI?.db) {
      void window.desktopAPI.db.upsertRecord(parsed.col, parsed.id, clean);
    }
  }
  persistStore(store);
  if (!silent) notifyListeners();
}

export function applyStandaloneUpdate(path: string, patch: Record<string, unknown>, silent = false): void {
  const parsed = parseDocPath(path);
  if (!parsed) return;
  const store = hydrateInitialStore();
  const cleanPatch = sanitizeValue(patch) as Record<string, unknown>;
  if (parsed.kind === 'profile') {
    store.profile = { ...(store.profile ?? {}), ...cleanPatch } as UserProfile;
    if (typeof window !== 'undefined' && window.desktopAPI?.db) {
      void window.desktopAPI.db.setProfile(store.profile as unknown as Record<string, unknown>);
    }
  } else {
    const existing = store.collections[parsed.col][parsed.id] ?? {};
    const merged = { ...existing, ...cleanPatch };
    store.collections[parsed.col][parsed.id] = merged;
    if (typeof window !== 'undefined' && window.desktopAPI?.db) {
      void window.desktopAPI.db.upsertRecord(parsed.col, parsed.id, merged);
    }
  }
  persistStore(store);
  if (!silent) notifyListeners();
}

export function applyStandaloneDelete(path: string, silent = false): void {
  const parsed = parseDocPath(path);
  if (!parsed) return;
  const store = hydrateInitialStore();
  if (parsed.kind === 'profile') {
    store.profile = null;
  } else {
    delete store.collections[parsed.col][parsed.id];
    if (typeof window !== 'undefined' && window.desktopAPI?.db) {
      void window.desktopAPI.db.deleteRecord(parsed.col, parsed.id);
    }
  }
  persistStore(store);
  if (!silent) notifyListeners();
}

export function flushStandaloneNotifications(): void {
  notifyListeners();
}
