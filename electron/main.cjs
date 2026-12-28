'use strict';

const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { LocalDesktopDatabase } = require('./database.cjs');

const APP_TITLE = "Nodirbek's IELTS Platform";
const isDev = !app.isPackaged && Boolean(process.env.ELECTRON_DEV_URL);

let mainWindow = null;
let localDb = null;

function isSafeExternalUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function getBoundsPath() {
  return path.join(app.getPath('userData'), 'window-bounds.json');
}

function loadSavedBounds() {
  const defaults = { width: 1380, height: 860, minWidth: 1024, minHeight: 680 };
  try {
    const p = getBoundsPath();
    if (!fs.existsSync(p)) return defaults;
    const saved = JSON.parse(fs.readFileSync(p, 'utf8'));
    if (
      saved &&
      typeof saved.width === 'number' &&
      saved.width >= 900 &&
      typeof saved.height === 'number' &&
      saved.height >= 600
    ) {
      return {
        ...defaults,
        width: Math.round(saved.width),
        height: Math.round(saved.height),
        x: typeof saved.x === 'number' ? Math.round(saved.x) : undefined,
        y: typeof saved.y === 'number' ? Math.round(saved.y) : undefined,
      };
    }
  } catch {
    // ignore invalid saved bounds
  }
  return defaults;
}

function saveBounds(win) {
  if (!win || win.isDestroyed() || win.isMaximized() || win.isFullScreen()) return;
  try {
    const bounds = win.getBounds();
    fs.writeFileSync(getBoundsPath(), JSON.stringify(bounds, null, 2), 'utf8');
  } catch {
    // ignore write failures
  }
}

function emitWindowState(win) {
  if (!win || win.isDestroyed()) return;
  win.webContents.send('window:state-changed', {
    maximized: win.isMaximized(),
    fullscreen: win.isFullScreen(),
  });
}

function createMainWindow() {
  const bounds = loadSavedBounds();
  const iconPath = path.join(__dirname, '..', 'build', 'icon.ico');
  const fallbackIcon = path.join(__dirname, '..', 'build', 'icon.png');
  const resolvedIcon = fs.existsSync(iconPath)
    ? iconPath
    : fs.existsSync(fallbackIcon)
      ? fallbackIcon
      : undefined;

  mainWindow = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    x: bounds.x,
    y: bounds.y,
    minWidth: bounds.minWidth,
    minHeight: bounds.minHeight,
    title: APP_TITLE,
    icon: resolvedIcon,
    frame: false,
    show: false,
    backgroundColor: '#07090f',
    titleBarStyle: 'hidden',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
    },
  });

  Menu.setApplicationMenu(null);

  // Restrict popups and navigation strictly to safe targets
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url)) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, targetUrl) => {
    if (isDev && targetUrl.startsWith(process.env.ELECTRON_DEV_URL)) return;
    if (targetUrl.startsWith('file://')) return;
    event.preventDefault();
    if (isSafeExternalUrl(targetUrl)) {
      void shell.openExternal(targetUrl);
    }
  });

  mainWindow.on('maximize', () => emitWindowState(mainWindow));
  mainWindow.on('unmaximize', () => emitWindowState(mainWindow));
  mainWindow.on('enter-full-screen', () => emitWindowState(mainWindow));
  mainWindow.on('leave-full-screen', () => emitWindowState(mainWindow));
  mainWindow.on('resize', () => saveBounds(mainWindow));
  mainWindow.on('move', () => saveBounds(mainWindow));
  mainWindow.on('close', () => saveBounds(mainWindow));

  mainWindow.once('ready-to-show', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.show();
    emitWindowState(mainWindow);
  });

  if (isDev) {
    void mainWindow.loadURL(process.env.ELECTRON_DEV_URL);
  } else {
    void mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }
}

function registerIpcHandlers() {
  ipcMain.handle('window:minimize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.minimize();
  });

  ipcMain.handle('window:toggle-maximize', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
    return mainWindow.isMaximized();
  });

  ipcMain.handle('window:close', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.close();
  });

  ipcMain.handle('window:is-maximized', () => {
    return mainWindow && !mainWindow.isDestroyed() ? mainWindow.isMaximized() : false;
  });

  ipcMain.handle('window:toggle-fullscreen', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    const next = !mainWindow.isFullScreen();
    mainWindow.setFullScreen(next);
    return next;
  });

  ipcMain.handle('window:is-fullscreen', () => {
    return mainWindow && !mainWindow.isDestroyed() ? mainWindow.isFullScreen() : false;
  });

  ipcMain.handle('app:info', () => ({
    name: APP_TITLE,
    version: app.getVersion(),
    platform: process.platform,
    arch: process.arch,
    electronVersion: process.versions.electron,
    chromeVersion: process.versions.chrome,
    nodeVersion: process.versions.node,
    userDataPath: app.getPath('userData'),
    db: localDb ? localDb.getInfo() : null,
  }));

  // Database IPC handlers
  ipcMain.handle('db:info', () => (localDb ? localDb.getInfo() : null));
  ipcMain.handle('db:get-profile', () => (localDb ? localDb.getProfile() : null));
  ipcMain.handle('db:set-profile', (_e, data) => (localDb ? localDb.setProfile(data) : false));
  ipcMain.handle('db:list-records', (_e, col) => (localDb ? localDb.listRecords(String(col)) : []));
  ipcMain.handle('db:upsert-record', (_e, col, id, data) =>
    localDb ? localDb.upsertRecord(String(col), String(id), data) : false
  );
  ipcMain.handle('db:delete-record', (_e, col, id) =>
    localDb ? localDb.deleteRecord(String(col), String(id)) : false
  );
  ipcMain.handle('db:get-draft', (_e, key) => (localDb ? localDb.getDraft(String(key)) : null));
  ipcMain.handle('db:list-drafts', () => (localDb ? localDb.listDrafts() : []));
  ipcMain.handle('db:save-draft', (_e, key, kind, title, data) =>
    localDb ? localDb.saveDraft(String(key), String(kind), String(title), data) : false
  );
  ipcMain.handle('db:delete-draft', (_e, key) => (localDb ? localDb.deleteDraft(String(key)) : false));
  ipcMain.handle('db:list-vocab', () => (localDb ? localDb.listVocab() : []));
  ipcMain.handle('db:upsert-vocab', (_e, item) => (localDb ? localDb.upsertVocab(item) : false));
  ipcMain.handle('db:delete-vocab', (_e, id) => (localDb ? localDb.deleteVocab(String(id)) : false));
  ipcMain.handle('db:export-snapshot', () => (localDb ? localDb.exportSnapshot() : null));

  // Native save/open dialogs for JSON backup/restore
  ipcMain.handle('backup:save-file', async (_e, defaultFilename, content) => {
    if (!mainWindow || mainWindow.isDestroyed() || typeof content !== 'string') {
      return { ok: false, canceled: true };
    }
    const safeName = path.basename(String(defaultFilename || 'nodirbeks-ielts-backup.json'));
    const result = await dialog.showSaveDialog(mainWindow, {
      title: "Save Nodirbek's IELTS Backup",
      defaultPath: path.join(app.getPath('documents'), safeName),
      filters: [{ name: 'JSON Backup Files', extensions: ['json'] }],
    });
    if (result.canceled || !result.filePath) {
      return { ok: false, canceled: true };
    }
    fs.writeFileSync(result.filePath, content, 'utf8');
    return { ok: true, canceled: false, filePath: result.filePath };
  });

  ipcMain.handle('backup:open-file', async () => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      return { ok: false, canceled: true };
    }
    const result = await dialog.showOpenDialog(mainWindow, {
      title: "Restore Nodirbek's IELTS Backup",
      defaultPath: app.getPath('documents'),
      properties: ['openFile'],
      filters: [{ name: 'JSON Backup Files', extensions: ['json'] }],
    });
    if (result.canceled || !result.filePaths?.[0]) {
      return { ok: false, canceled: true };
    }
    const pickedPath = result.filePaths[0];
    const stat = fs.statSync(pickedPath);
    if (stat.size > 10 * 1024 * 1024) {
      return { ok: false, canceled: false, error: 'Backup file exceeds 10 MB limit.' };
    }
    return {
      ok: true,
      canceled: false,
      filePath: pickedPath,
      content: fs.readFileSync(pickedPath, 'utf8'),
    };
  });
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    app.setAppUserModelId('com.nodirbek.ielts.desktop');
    localDb = new LocalDesktopDatabase(app.getPath('userData'));
    registerIpcHandlers();
    createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (localDb) {
      localDb.close();
      localDb = null;
    }
    if (process.platform !== 'darwin') app.quit();
  });
}
