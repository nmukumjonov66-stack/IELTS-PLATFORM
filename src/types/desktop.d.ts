export interface DesktopWindowState {
  maximized: boolean;
  fullscreen: boolean;
}

export interface DesktopDbInfo {
  engine: 'sqlite' | 'json-fallback';
  dbPath: string;
  sizeBytes: number;
  recordCount: number;
}

export interface DesktopAppInfo {
  name: string;
  version: string;
  platform: string;
  arch: string;
  electronVersion: string;
  chromeVersion: string;
  nodeVersion: string;
  userDataPath: string;
  db: DesktopDbInfo | null;
}

export interface DesktopDraftEntry {
  key: string;
  kind: string;
  title: string;
  updatedAt: string;
  data: Record<string, unknown>;
}

export interface DesktopVocabItem {
  id: string;
  term: string;
  translationUz: string;
  definitionEn: string;
  synonyms: string;
  example: string;
  sourceTitle: string;
  skill: 'Reading' | 'Listening' | 'Writing' | 'Speaking' | 'General';
  status: 'learning' | 'reviewing' | 'mastered';
  createdAt: string;
  updatedAt: string;
}

export interface DesktopAPI {
  isElectron: true;
  platform: string;
  minimize: () => Promise<void>;
  toggleMaximize: () => Promise<boolean>;
  close: () => Promise<void>;
  isMaximized: () => Promise<boolean>;
  toggleFullscreen: () => Promise<boolean>;
  isFullscreen: () => Promise<boolean>;
  onWindowStateChange: (callback: (state: DesktopWindowState) => void) => () => void;
  getAppInfo: () => Promise<DesktopAppInfo>;
  db: {
    getInfo: () => Promise<DesktopDbInfo | null>;
    getProfile: () => Promise<Record<string, unknown> | null>;
    setProfile: (data: Record<string, unknown>) => Promise<boolean>;
    listRecords: (collection: string) => Promise<Record<string, unknown>[]>;
    upsertRecord: (collection: string, id: string, data: Record<string, unknown>) => Promise<boolean>;
    deleteRecord: (collection: string, id: string) => Promise<boolean>;
    getDraft: (key: string) => Promise<Record<string, unknown> | null>;
    listDrafts: () => Promise<DesktopDraftEntry[]>;
    saveDraft: (key: string, kind: string, title: string, data: Record<string, unknown>) => Promise<boolean>;
    deleteDraft: (key: string) => Promise<boolean>;
    listVocab: () => Promise<DesktopVocabItem[]>;
    upsertVocab: (item: DesktopVocabItem) => Promise<boolean>;
    deleteVocab: (id: string) => Promise<boolean>;
    exportSnapshot: () => Promise<Record<string, unknown> | null>;
  };
  backup: {
    saveFile: (
      defaultFilename: string,
      content: string
    ) => Promise<{ ok: boolean; canceled: boolean; filePath?: string }>;
    openFile: () => Promise<{
      ok: boolean;
      canceled: boolean;
      filePath?: string;
      content?: string;
      error?: string;
    }>;
  };
}

declare global {
  interface Window {
    desktopAPI?: DesktopAPI;
  }
}
