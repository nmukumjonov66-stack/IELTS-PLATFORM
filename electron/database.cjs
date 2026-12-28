'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ALLOWED_COLLECTIONS = new Set([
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
]);

let DatabaseSync = null;
try {
  ({ DatabaseSync } = require('node:sqlite'));
} catch {
  DatabaseSync = null;
}

class LocalDesktopDatabase {
  constructor(userDataDir) {
    this.userDataDir = path.resolve(userDataDir);
    fs.mkdirSync(this.userDataDir, { recursive: true });
    this.dbPath = path.join(this.userDataDir, 'nodirbek-ielts.sqlite');
    this.fallbackPath = path.join(this.userDataDir, 'nodirbek-ielts-db.json');
    this.engine = 'json-fallback';
    this.db = null;
    this.jsonState = null;

    if (DatabaseSync) {
      try {
        this.db = new DatabaseSync(this.dbPath);
        this.engine = 'sqlite';
        this._initSqliteSchema();
      } catch {
        this.db = null;
        this._initJsonFallback();
      }
    } else {
      this._initJsonFallback();
    }
  }

  _initSqliteSchema() {
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA foreign_keys = ON;

      CREATE TABLE IF NOT EXISTS meta (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS profile (
        id TEXT PRIMARY KEY,
        data TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS records (
        collection TEXT NOT NULL,
        id TEXT NOT NULL,
        sort_key TEXT NOT NULL DEFAULT '',
        data TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (collection, id)
      );

      CREATE INDEX IF NOT EXISTS idx_records_col_sort
        ON records (collection, sort_key DESC);

      CREATE TABLE IF NOT EXISTS draft_sessions (
        key TEXT PRIMARY KEY,
        kind TEXT NOT NULL,
        title TEXT NOT NULL DEFAULT '',
        data TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS vocab_bank (
        id TEXT PRIMARY KEY,
        term TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'learning',
        data TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);
  }

  _initJsonFallback() {
    this.engine = 'json-fallback';
    if (fs.existsSync(this.fallbackPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(this.fallbackPath, 'utf8'));
        if (parsed && typeof parsed === 'object') {
          this.jsonState = {
            meta: parsed.meta || {},
            profile: parsed.profile || null,
            records: parsed.records || {},
            drafts: parsed.drafts || {},
            vocab: parsed.vocab || {},
          };
          return;
        }
      } catch {
        // reset to empty structure if corrupted
      }
    }
    this.jsonState = { meta: {}, profile: null, records: {}, drafts: {}, vocab: {} };
    this._flushJson();
  }

  _flushJson() {
    const tmp = `${this.fallbackPath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.jsonState, null, 2), 'utf8');
    fs.renameSync(tmp, this.fallbackPath);
  }

  getInfo() {
    const activePath = this.engine === 'sqlite' ? this.dbPath : this.fallbackPath;
    let sizeBytes = 0;
    try {
      sizeBytes = fs.existsSync(activePath) ? fs.statSync(activePath).size : 0;
    } catch {
      sizeBytes = 0;
    }
    return {
      engine: this.engine,
      dbPath: activePath,
      sizeBytes,
      recordCount: this.countAllRecords(),
    };
  }

  countAllRecords() {
    if (this.engine === 'sqlite') {
      const row = this.db.prepare('SELECT COUNT(*) AS cnt FROM records').get();
      return Number(row?.cnt || 0);
    }
    return Object.values(this.jsonState.records).reduce(
      (sum, bucket) => sum + Object.keys(bucket || {}).length,
      0
    );
  }

  getProfile() {
    if (this.engine === 'sqlite') {
      const row = this.db.prepare('SELECT data FROM profile WHERE id = ?').get('default');
      return row ? JSON.parse(row.data) : null;
    }
    return this.jsonState.profile;
  }

  setProfile(data) {
    if (!data || typeof data !== 'object') return false;
    const now = new Date().toISOString();
    const serialized = JSON.stringify(data);
    if (this.engine === 'sqlite') {
      this.db
        .prepare(
          'INSERT INTO profile (id, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at'
        )
        .run('default', serialized, now);
    } else {
      this.jsonState.profile = JSON.parse(serialized);
      this._flushJson();
    }
    return true;
  }

  listRecords(collection) {
    if (!ALLOWED_COLLECTIONS.has(collection)) return [];
    if (this.engine === 'sqlite') {
      const rows = this.db
        .prepare('SELECT data FROM records WHERE collection = ? ORDER BY sort_key DESC, updated_at DESC')
        .all(collection);
      return rows.map((r) => JSON.parse(r.data));
    }
    const bucket = this.jsonState.records[collection] || {};
    return Object.values(bucket);
  }

  upsertRecord(collection, id, data) {
    if (!ALLOWED_COLLECTIONS.has(collection) || typeof id !== 'string' || !id || !data || typeof data !== 'object') {
      return false;
    }
    const now = new Date().toISOString();
    const sortKey = String(data.date || data.weekStart || data.deadline || data.dueDate || now);
    const serialized = JSON.stringify(data);
    if (this.engine === 'sqlite') {
      this.db
        .prepare(
          `INSERT INTO records (collection, id, sort_key, data, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(collection, id) DO UPDATE SET
             sort_key = excluded.sort_key,
             data = excluded.data,
             updated_at = excluded.updated_at`
        )
        .run(collection, id, sortKey, serialized, now);
    } else {
      if (!this.jsonState.records[collection]) this.jsonState.records[collection] = {};
      this.jsonState.records[collection][id] = JSON.parse(serialized);
      this._flushJson();
    }
    return true;
  }

  deleteRecord(collection, id) {
    if (!ALLOWED_COLLECTIONS.has(collection) || typeof id !== 'string' || !id) return false;
    if (this.engine === 'sqlite') {
      this.db.prepare('DELETE FROM records WHERE collection = ? AND id = ?').run(collection, id);
    } else if (this.jsonState.records[collection]) {
      delete this.jsonState.records[collection][id];
      this._flushJson();
    }
    return true;
  }

  getDraft(key) {
    if (typeof key !== 'string' || !key) return null;
    if (this.engine === 'sqlite') {
      const row = this.db.prepare('SELECT data FROM draft_sessions WHERE key = ?').get(key);
      return row ? JSON.parse(row.data) : null;
    }
    return this.jsonState.drafts[key] || null;
  }

  listDrafts() {
    if (this.engine === 'sqlite') {
      const rows = this.db
        .prepare('SELECT key, kind, title, data, updated_at FROM draft_sessions ORDER BY updated_at DESC')
        .all();
      return rows.map((r) => ({
        key: r.key,
        kind: r.kind,
        title: r.title,
        updatedAt: r.updated_at,
        data: JSON.parse(r.data),
      }));
    }
    return Object.entries(this.jsonState.drafts).map(([key, entry]) => ({
      key,
      kind: entry?.kind || 'reading',
      title: entry?.title || '',
      updatedAt: entry?.updatedAt || '',
      data: entry,
    }));
  }

  saveDraft(key, kind, title, data) {
    if (typeof key !== 'string' || !key || !data || typeof data !== 'object') return false;
    const now = new Date().toISOString();
    const safeKind = typeof kind === 'string' ? kind.slice(0, 40) : 'reading';
    const safeTitle = typeof title === 'string' ? title.slice(0, 200) : '';
    const serialized = JSON.stringify(data);
    if (this.engine === 'sqlite') {
      this.db
        .prepare(
          `INSERT INTO draft_sessions (key, kind, title, data, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(key) DO UPDATE SET
             kind = excluded.kind,
             title = excluded.title,
             data = excluded.data,
             updated_at = excluded.updated_at`
        )
        .run(key, safeKind, safeTitle, serialized, now);
    } else {
      this.jsonState.drafts[key] = { ...JSON.parse(serialized), kind: safeKind, title: safeTitle, updatedAt: now };
      this._flushJson();
    }
    return true;
  }

  deleteDraft(key) {
    if (typeof key !== 'string' || !key) return false;
    if (this.engine === 'sqlite') {
      this.db.prepare('DELETE FROM draft_sessions WHERE key = ?').run(key);
    } else {
      delete this.jsonState.drafts[key];
      this._flushJson();
    }
    return true;
  }

  listVocab() {
    if (this.engine === 'sqlite') {
      const rows = this.db.prepare('SELECT data FROM vocab_bank ORDER BY updated_at DESC').all();
      return rows.map((r) => JSON.parse(r.data));
    }
    return Object.values(this.jsonState.vocab);
  }

  upsertVocab(item) {
    if (!item || typeof item !== 'object' || typeof item.id !== 'string' || !item.id) return false;
    const now = new Date().toISOString();
    const term = String(item.term || '').slice(0, 120);
    const status = String(item.status || 'learning').slice(0, 32);
    const serialized = JSON.stringify(item);
    if (this.engine === 'sqlite') {
      this.db
        .prepare(
          `INSERT INTO vocab_bank (id, term, status, data, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET
             term = excluded.term,
             status = excluded.status,
             data = excluded.data,
             updated_at = excluded.updated_at`
        )
        .run(item.id, term, status, serialized, now);
    } else {
      this.jsonState.vocab[item.id] = JSON.parse(serialized);
      this._flushJson();
    }
    return true;
  }

  deleteVocab(id) {
    if (typeof id !== 'string' || !id) return false;
    if (this.engine === 'sqlite') {
      this.db.prepare('DELETE FROM vocab_bank WHERE id = ?').run(id);
    } else {
      delete this.jsonState.vocab[id];
      this._flushJson();
    }
    return true;
  }

  exportSnapshot() {
    const collections = {};
    for (const col of ALLOWED_COLLECTIONS) {
      collections[col] = this.listRecords(col);
    }
    return {
      version: '2.0-desktop',
      exportedAt: new Date().toISOString(),
      engine: this.engine,
      profile: this.getProfile(),
      vocabBank: this.listVocab(),
      ...collections,
    };
  }

  close() {
    if (this.db && typeof this.db.close === 'function') {
      try {
        this.db.close();
      } catch {
        // ignore close errors
      }
    }
  }
}

module.exports = { LocalDesktopDatabase, ALLOWED_COLLECTIONS };
