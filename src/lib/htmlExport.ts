import { IeltsStore } from '../hooks/useIeltsStore';
import { formatMinutes, todayISO } from './analytics';
import { isStandaloneHtmlMode } from './standaloneDb';

function escapeHtml(raw: unknown): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export function triggerFileDownload(filename: string, content: string, mime = 'text/html;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

const SHARED_READER_CSS = `
  :root {
    --bg: #f8fafc;
    --surface: #ffffff;
    --surface-2: #f1f5f9;
    --text: #0f172a;
    --muted: #475569;
    --border: #e2e8f0;
    --accent: #6d28d9;
    --accent-soft: rgba(109, 40, 217, 0.10);
  }
  html[data-theme="dark"] {
    --bg: #07090f;
    --surface: #0d111c;
    --surface-2: #131926;
    --text: #f1f5f9;
    --muted: #94a3b8;
    --border: #1e2638;
    --accent: #8b5cf6;
    --accent-soft: rgba(139, 92, 246, 0.16);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
    line-height: 1.65;
  }
  .topbar {
    position: sticky;
    top: 0;
    z-index: 20;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 12px 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .brand { font-weight: 700; font-size: 15px; letter-spacing: -0.01em; }
  .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  button {
    font: inherit;
    font-size: 12px;
    border: 1px solid var(--border);
    background: var(--surface-2);
    color: var(--text);
    border-radius: 8px;
    padding: 6px 10px;
    cursor: pointer;
    font-weight: 600;
  }
  .layout { max-width: 1120px; margin: 0 auto; padding: 20px; }
  .panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 28px;
  }
  h1 { font-size: 28px; line-height: 1.2; margin: 0 0 8px; }
  h2 { font-size: 18px; margin: 26px 0 12px; padding-top: 16px; border-top: 1px solid var(--border); }
  .subtitle { color: var(--muted); font-size: 15px; margin: 0 0 22px; }
  .grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 12px;
  }
  .card {
    background: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px;
  }
  .small { font-size: 12px; color: var(--muted); }
  table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 10px; }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--border); }
  th { color: var(--muted); font-weight: 600; font-size: 12px; }
  @media print {
    .topbar { display: none !important; }
    .layout { display: block; padding: 0; }
    .panel { border: none; padding: 0; }
  }
`;

export function buildWorkspaceHtmlSnapshot(store: IeltsStore): string {
  const totalStudyMins = store.studySessions.reduce((s, x) => s + x.durationMins, 0);
  const totalFocusMins = store.focusSessions.filter((f) => f.completed).reduce((s, f) => s + f.durationMins, 0);
  const doneTasks = store.tasks.filter((t) => t.status === 'completed').length;

  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nodirbek's IELTS — Complete HTML Workspace Report (${escapeHtml(todayISO())})</title>
  <style>${SHARED_READER_CSS}</style>
</head>
<body>
  <header class="topbar">
    <div class="brand">Nodirbek's IELTS · Portable HTML Report (${escapeHtml(todayISO())})</div>
    <div class="controls">
      <button type="button" onclick="document.documentElement.setAttribute('data-theme','light')">Light</button>
      <button type="button" onclick="document.documentElement.setAttribute('data-theme','dark')">Dark</button>
      <button type="button" onclick="window.print()">Print / Save PDF</button>
    </div>
  </header>
  <main class="layout">
    <div class="panel">
      <h1>${escapeHtml(store.profile?.displayName || 'Nodirbek')}'s IELTS Workspace Snapshot</h1>
      <p class="subtitle">Target Band: ${escapeHtml((store.profile?.targetBand ?? 8.0).toFixed(1))} · Exam Date: ${escapeHtml(store.profile?.examDate || '—')} · Exported ${escapeHtml(todayISO())}</p>

      <div class="grid-2">
        <div class="card"><div class="small">Total Study Logged</div><strong>${escapeHtml(formatMinutes(totalStudyMins))}</strong><div class="small">${store.studySessions.length} sessions</div></div>
        <div class="card"><div class="small">Deep Focus Completed</div><strong>${escapeHtml(formatMinutes(totalFocusMins))}</strong><div class="small">${store.focusSessions.filter((f) => f.completed).length} blocks</div></div>
        <div class="card"><div class="small">CDI Full Mocks</div><strong>${store.readingMockAttempts.length} Reading · ${store.listeningMockAttempts.length} Listening</strong><div class="small">${store.mockTests.length} overall mock logs</div></div>
        <div class="card"><div class="small">Tasks Completed</div><strong>${doneTasks} / ${store.tasks.length}</strong><div class="small">${store.habits.length} habits tracked</div></div>
      </div>

      <h2>Reading &amp; Listening CDI Attempts</h2>
      <table>
        <thead><tr><th>Date</th><th>Section</th><th>Title</th><th>Mode</th><th>Score</th><th>Band</th></tr></thead>
        <tbody>
          ${[
            ...store.readingMockAttempts.map((r) => `<tr><td>${escapeHtml(r.date)}</td><td>Reading CDI</td><td>${escapeHtml(r.mockTitle)}</td><td>${escapeHtml(r.mode)}</td><td>${r.score}/${r.total}</td><td>${r.band.toFixed(1)}</td></tr>`),
            ...store.listeningMockAttempts.map((l) => `<tr><td>${escapeHtml(l.date)}</td><td>Listening CDI</td><td>${escapeHtml(l.mockTitle)}</td><td>${escapeHtml(l.mode)}</td><td>${l.score}/${l.total}</td><td>${l.band.toFixed(1)}</td></tr>`),
            ...store.mockTests.map((m) => `<tr><td>${escapeHtml(m.date)}</td><td>Overall Mock</td><td>${escapeHtml(m.title)}</td><td>full</td><td>L:${m.listening} R:${m.reading} W:${m.writing} S:${m.speaking}</td><td>${m.overall.toFixed(1)}</td></tr>`),
          ].join('') || '<tr><td colspan="6" class="small">No mock attempts recorded yet.</td></tr>'}
        </tbody>
      </table>
    </div>
  </main>
</body>
</html>`;
}

function buildSanitizedWorkspaceSnapshot(store: IeltsStore) {
  const cleanJson = <T,>(val: T): T => JSON.parse(JSON.stringify(val)) as T;
  return {
    exportedAt: new Date().toISOString(),
    profile: store.profile ? cleanJson(store.profile) : null,
    studySessions: cleanJson(store.studySessions),
    mockTests: cleanJson(store.mockTests),
    habits: cleanJson(store.habits),
    tasks: cleanJson(store.tasks),
    focusSessions: cleanJson(store.focusSessions),
    distractions: cleanJson(store.distractions),
    goals: cleanJson(store.goals),
    weeklyReviews: cleanJson(store.weeklyReviews),
    readingAttempts: cleanJson(store.readingAttempts),
    readingMockAttempts: cleanJson(store.readingMockAttempts),
    listeningMockAttempts: cleanJson(store.listeningMockAttempts),
  };
}

export async function downloadFullPlatformHtml(store?: IeltsStore): Promise<boolean> {
  const snapshotJson = store ? safeJsonScript(buildSanitizedWorkspaceSnapshot(store)) : '';
  const snapshotTag = snapshotJson
    ? `<script id="nodirbek-offline-snapshot" type="application/json">${snapshotJson}` + `</` + `script>`
    : '';
  const filename = `nodirbeks-ielts-platform-${todayISO()}.html`;

  if (isStandaloneHtmlMode() && typeof document !== 'undefined') {
    const clone = document.documentElement.cloneNode(true) as HTMLElement;
    const rootEl = clone.querySelector('#root');
    if (rootEl) rootEl.textContent = '';
    const existingSnap = clone.querySelector('#nodirbek-offline-snapshot');
    if (existingSnap) existingSnap.remove();
    const body = clone.querySelector('body');
    if (body && snapshotJson) {
      const s = document.createElement('script');
      s.id = 'nodirbek-offline-snapshot';
      s.type = 'application/json';
      s.textContent = snapshotJson;
      body.insertBefore(s, body.firstChild);
    }
    triggerFileDownload(filename, `<!doctype html>\n${clone.outerHTML}`, 'text/html;charset=utf-8');
    return true;
  }

  try {
    const res = await fetch('/nodirbeks-ielts-platform.html', { cache: 'no-store' });
    if (!res.ok) return false;
    let html = await res.text();
    if (!html.includes('__NODIRBEK_STANDALONE_HTML__')) {
      return false;
    }
    if (snapshotTag) {
      // IMPORTANT: Only search BEFORE the inlined <script type="module"> bundle so
      // we never match string literals inside minified JavaScript code!
      const moduleMarker = '<' + 'script type="module">';
      const moduleScriptIdx = html.indexOf(moduleMarker);
      const searchEnd = moduleScriptIdx !== -1 ? moduleScriptIdx : html.length;
      const headAndBoot = html.slice(0, searchEnd);
      const marker = ['<!--', ' NODIRBEK_SNAPSHOT_SLOT ', '-->'].join('');
      const markerIdx = headAndBoot.indexOf(marker);
      if (markerIdx !== -1) {
        html = html.slice(0, markerIdx) + snapshotTag + html.slice(markerIdx + marker.length);
      } else if (moduleScriptIdx !== -1) {
        html =
          html.slice(0, moduleScriptIdx) +
          `${snapshotTag}\n    ` +
          html.slice(moduleScriptIdx);
      } else {
        const bodyIdx = html.lastIndexOf('</' + 'body>');
        if (bodyIdx !== -1) {
          html = html.slice(0, bodyIdx) + `    ${snapshotTag}\n  ` + html.slice(bodyIdx);
        }
      }
    }
    triggerFileDownload(filename, html, 'text/html;charset=utf-8');
    return true;
  } catch {
    return false;
  }
}
