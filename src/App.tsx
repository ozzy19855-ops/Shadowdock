import React, { useEffect, useState } from 'react';
import { LiveIsland } from './components/LiveIsland';
import { DockContainer } from './components/DockContainer';
import { CommandPalette } from './components/CommandPalette';
import { applyTheme, ThemeKey } from './engine/ThemeEngine';

export default function App() {
  const [theme, setTheme] = useState<ThemeKey>('crimson');
  const [focusMode, setFocusMode] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [note, setNote] = useState('');
  const [now, setNow] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date().toLocaleTimeString()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div style={{ fontWeight: 700, letterSpacing: '0.04em' }}>ShadowDock</div>
        <LiveIsland focusMode={focusMode} clockText={now} />
        <button
          className={`action-btn ${focusMode ? 'active' : ''}`}
          onClick={() => setFocusMode((v) => !v)}
        >
          {focusMode ? 'Focus: ON' : 'Focus: OFF'}
        </button>
      </header>

      {!focusMode && (
        <main className="widget-grid">
          <section className="widget-card">
            <div className="widget-title">Clock</div>
            <div className="widget-value">{now}</div>
          </section>
          <section className="widget-card">
            <div className="widget-title">System Telemetry</div>
            <div className="widget-value">Tauri Ready</div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>
              Rust command: get_system_snapshot
            </div>
          </section>
          <section className="widget-card">
            <div className="widget-title">Quick Note</div>
            <textarea
              className="notes-area"
              placeholder="Write a quick note..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </section>
        </main>
      )}

      <DockContainer
        onOpenPalette={() => setPaletteOpen(true)}
        onToggleFocus={() => setFocusMode((v) => !v)}
        focusMode={focusMode}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectTheme={setTheme}
        onToggleFocus={() => setFocusMode((v) => !v)}
      />
    </div>
  );
}
