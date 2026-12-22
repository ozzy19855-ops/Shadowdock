import React, { useState } from 'react';
import { ThemeKey, THEMES } from '../engine/ThemeEngine';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectTheme: (theme: ThemeKey) => void;
  onToggleFocus: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectTheme,
  onToggleFocus,
}) => {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const trimmed = query.trim();
  const isMath = /^[0-9+\-*/().\s]+$/.test(trimmed) && trimmed.length > 0;
  let calcResult: string | null = null;
  if (isMath) {
    try {
      const value = Function(`"use strict"; return (${trimmed})`)();
      if (typeof value === 'number' && Number.isFinite(value)) {
        calcResult = String(value);
      }
    } catch {
      calcResult = null;
    }
  }

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <input
          className="palette-input"
          autoFocus
          placeholder="Search commands, switch theme, or type math (e.g. 24 * 8)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {calcResult !== null && (
          <div style={{ fontSize: 13, color: 'var(--accent)' }}>Result: {calcResult}</div>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(Object.keys(THEMES) as ThemeKey[]).map((key) => (
            <button
              key={key}
              className="action-btn"
              onClick={() => {
                onSelectTheme(key);
                onClose();
              }}
            >
              Theme: {THEMES[key].label}
            </button>
          ))}
          <button
            className="action-btn"
            onClick={() => {
              onToggleFocus();
              onClose();
            }}
          >
            Toggle Focus / Game Mode
          </button>
        </div>
      </div>
    </div>
  );
};
