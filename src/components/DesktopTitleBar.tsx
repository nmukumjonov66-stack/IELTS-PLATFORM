import { useEffect, useState } from 'react';
import { Copy, Maximize2, Minimize2, Minus, Square, X } from 'lucide-react';

interface DesktopTitleBarProps {
  onRequestExit?: () => void;
}

export function DesktopTitleBar({ onRequestExit }: DesktopTitleBarProps) {
  const isElectron = typeof window !== 'undefined' && Boolean(window.desktopAPI?.isElectron);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isElectron || !window.desktopAPI) {
      const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
      document.addEventListener('fullscreenchange', onFs);
      return () => document.removeEventListener('fullscreenchange', onFs);
    }

    let active = true;
    void window.desktopAPI.isMaximized().then((v) => active && setIsMaximized(v));
    void window.desktopAPI.isFullscreen().then((v) => active && setIsFullscreen(v));
    const unsub = window.desktopAPI.onWindowStateChange((state) => {
      setIsMaximized(state.maximized);
      setIsFullscreen(state.fullscreen);
    });
    return () => {
      active = false;
      unsub();
    };
  }, [isElectron]);

  const handleMinimize = () => {
    if (window.desktopAPI) void window.desktopAPI.minimize();
  };

  const handleToggleMaximize = () => {
    if (window.desktopAPI) {
      void window.desktopAPI.toggleMaximize().then((next) => setIsMaximized(next));
      return;
    }
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  };

  const handleToggleFullscreen = () => {
    if (window.desktopAPI) {
      void window.desktopAPI.toggleFullscreen().then((next) => setIsFullscreen(next));
      return;
    }
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  };

  const handleClose = () => {
    if (onRequestExit) {
      onRequestExit();
      return;
    }
    if (window.desktopAPI) void window.desktopAPI.close();
  };

  // Only show the native Windows 11 window chrome inside the Electron desktop app
  if (!isElectron) return null;

  return (
    <div
      className="electron-drag h-9 w-full bg-slate-100/95 dark:bg-[#05070c]/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between pl-3 select-none shrink-0 z-50"
      onDoubleClick={handleToggleMaximize}
    >
      <div className="flex items-center gap-2 min-w-0">
        <img
          src="./app-icon.png"
          alt="App icon"
          className="w-4 h-4 rounded-[4px] object-cover shrink-0"
        />
        <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">
          Nodirbek&apos;s IELTS Platform
        </span>
      </div>

      <div className="electron-no-drag flex items-center h-full">
        <button
          type="button"
          onClick={handleToggleFullscreen}
          title={isFullscreen ? 'Exit Fullscreen (F11)' : 'Fullscreen (F11)'}
          aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className="h-full w-11 inline-flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 dark:hover:bg-white/[0.08] transition-colors"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={handleMinimize}
          title="Minimize"
          aria-label="Minimize window"
          className="h-full w-11 inline-flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 dark:hover:bg-white/[0.08] transition-colors"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={handleToggleMaximize}
          title={isMaximized ? 'Restore' : 'Maximize'}
          aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
          className="h-full w-11 inline-flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 dark:hover:bg-white/[0.08] transition-colors"
        >
          {isMaximized ? <Copy className="w-3 h-3" /> : <Square className="w-3 h-3" />}
        </button>

        <button
          type="button"
          onClick={handleClose}
          title="Close"
          aria-label="Close window"
          className="h-full w-11 inline-flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-rose-600 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
