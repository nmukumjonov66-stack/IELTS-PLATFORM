'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  isElectron: true,
  platform: process.platform,

  // Window chrome controls (Windows 11 custom title bar)
  minimize: () => ipcRenderer.invoke('window:minimize'),
  toggleMaximize: () => ipcRenderer.invoke('window:toggle-maximize'),
  close: () => ipcRenderer.invoke('window:close'),
  isMaximized: () => ipcRenderer.invoke('window:is-maximized'),
  toggleFullscreen: () => ipcRenderer.invoke('window:toggle-fullscreen'),
  isFullscreen: () => ipcRenderer.invoke('window:is-fullscreen'),
  onWindowStateChange: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, state) => callback(state);
    ipcRenderer.on('window:state-changed', handler);
    return () => ipcRenderer.removeListener('window:state-changed', handler);
  },

  // App metadata & SQLite database info
  getAppInfo: () => ipcRenderer.invoke('app:info'),

  // Local SQLite database operations (all parameterized in main process)
  db: {
    getInfo: () => ipcRenderer.invoke('db:info'),
    getProfile: () => ipcRenderer.invoke('db:get-profile'),
    setProfile: (data) => ipcRenderer.invoke('db:set-profile', data),
    listRecords: (collection) => ipcRenderer.invoke('db:list-records', collection),
    upsertRecord: (collection, id, data) => ipcRenderer.invoke('db:upsert-record', collection, id, data),
    deleteRecord: (collection, id) => ipcRenderer.invoke('db:delete-record', collection, id),
    getDraft: (key) => ipcRenderer.invoke('db:get-draft', key),
    listDrafts: () => ipcRenderer.invoke('db:list-drafts'),
    saveDraft: (key, kind, title, data) => ipcRenderer.invoke('db:save-draft', key, kind, title, data),
    deleteDraft: (key) => ipcRenderer.invoke('db:delete-draft', key),
    listVocab: () => ipcRenderer.invoke('db:list-vocab'),
    upsertVocab: (item) => ipcRenderer.invoke('db:upsert-vocab', item),
    deleteVocab: (id) => ipcRenderer.invoke('db:delete-vocab', id),
    exportSnapshot: () => ipcRenderer.invoke('db:export-snapshot'),
  },

  // Native Windows Save/Open dialogs for local backups
  backup: {
    saveFile: (defaultFilename, content) => ipcRenderer.invoke('backup:save-file', defaultFilename, content),
    openFile: () => ipcRenderer.invoke('backup:open-file'),
  },
});
