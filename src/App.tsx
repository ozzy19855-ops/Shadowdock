import React, { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import {
  Activity,
  Folder,
  Globe,
  LayoutGrid,
  PanelBottom,
  Power,
  Settings,
  Terminal,
} from 'lucide-react';
import { applyTheme, ThemeKey, THEMES } from './engine/ThemeEngine';

interface SystemSnapshot {
  cpu_percent: number;
  memory_used_gb: number;
  memory_total_gb: number;
  taskbar_hidden: boolean;
}

const THEME_ORDER: ThemeKey[] = ['crimson', 'amber', 'frost', 'slate'];

export default function App() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [snapshot, setSnapshot] = useState<SystemSnapshot>({
    cpu_percent: 0,
    memory_used_gb: 0,
    memory_total_gb: 0,
    taskbar_hidden: true,
  });
  const [now, setNow] = useState(() => new Date());

  const currentTheme = THEME_ORDER[themeIndex];

  useEffect(() => {
    applyTheme(currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    const clockId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(clockId);
  }, []);

  useEffect(() => {
    let active = true;
    const poll = async () => {
      try {
        const data = await invoke<SystemSnapshot>('get_system_snapshot');
        if (active) setSnapshot(data);
      } catch {
        // Running outside Tauri dev preview
      }
    };
    poll();
    const id = window.setInterval(poll, 2000);
    return () => {
      active = false;
      window.clearInterval(id);
    };
  }, []);

  const launch = (target: string) => {
    invoke('launch_app', { target }).catch(() => {});
  };

  const toggleTaskbar = async () => {
    try {
      const hidden = await invoke<boolean>('toggle_windows_taskbar');
      setSnapshot((prev) => ({ ...prev, taskbar_hidden: hidden }));
    } catch {
      // ignore outside Tauri
    }
  };

  const cycleTheme = () => {
    setThemeIndex((i) => (i + 1) % THEME_ORDER.length);
  };

  const quitApp = () => {
    invoke('exit_shadowdock').catch(() => {});
  };

  const timeText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateText = now.toLocaleDateString([], { day: '2-digit', month: 'short' });

  return (
    <div className="dock-root">
      <nav className="dock-bar" aria-label="ShadowDock Taskbar">
        <div className="dock-section">
          <button className="dock-btn accent" title="Start Menu" onClick={() => launch('start')}>
            <LayoutGrid size={20} />
          </button>
        </div>

        <div className="dock-divider" />

        <div className="dock-section">
          <button className="dock-btn" title="File Explorer" onClick={() => launch('files')}>
            <Folder size={20} />
          </button>
          <button className="dock-btn" title="Terminal" onClick={() => launch('terminal')}>
            <Terminal size={20} />
          </button>
          <button className="dock-btn" title="Browser" onClick={() => launch('browser')}>
            <Globe size={20} />
          </button>
          <button className="dock-btn" title="Task Manager" onClick={() => launch('taskmgr')}>
            <Activity size={20} />
          </button>
          <button className="dock-btn" title="Windows Settings" onClick={() => launch('settings')}>
            <Settings size={20} />
          </button>
        </div>

        <div className="dock-divider" />

        <div className="dock-stats" title="Live CPU & RAM">
          <span>
            CPU <strong>{snapshot.cpu_percent.toFixed(0)}%</strong>
          </span>
          <span>
            RAM <strong>{snapshot.memory_used_gb.toFixed(1)}G</strong>
          </span>
        </div>

        <div className="dock-clock">
          <span className="clock-time">{timeText}</span>
          <span className="clock-date">{dateText}</span>
        </div>

        <div className="dock-divider" />

        <div className="dock-section">
          <button
            className="dock-btn"
            title={`Theme: ${THEMES[currentTheme].label} (click to cycle)`}
            onClick={cycleTheme}
          >
            <span
              className="theme-dot"
              style={{ background: THEMES[currentTheme].accent }}
            />
          </button>
          <button
            className={`dock-btn ${!snapshot.taskbar_hidden ? 'accent' : ''}`}
            title={snapshot.taskbar_hidden ? 'Show Windows Taskbar' : 'Hide Windows Taskbar'}
            onClick={toggleTaskbar}
          >
            <PanelBottom size={19} />
          </button>
          <button className="dock-btn" title="Exit & Restore Windows Taskbar" onClick={quitApp}>
            <Power size={19} />
          </button>
        </div>
      </nav>
    </div>
  );
}
