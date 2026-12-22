export type ThemeKey = 'crimson' | 'amber' | 'frost' | 'slate';

export interface ThemeConfig {
  id: ThemeKey;
  label: string;
  accent: string;
  surface: string;
  border: string;
}

export const THEMES: Record<ThemeKey, ThemeConfig> = {
  crimson: { id: 'crimson', label: 'Crimson', accent: '#DC2626', surface: 'rgba(15, 17, 21, 0.90)', border: '#2A2F3A' },
  amber: { id: 'amber', label: 'Amber', accent: '#F59E0B', surface: 'rgba(15, 17, 21, 0.90)', border: '#2A2F3A' },
  frost: { id: 'frost', label: 'Frost', accent: '#E2E8F0', surface: 'rgba(12, 16, 23, 0.90)', border: '#334155' },
  slate: { id: 'slate', label: 'Slate', accent: '#64748B', surface: 'rgba(15, 17, 21, 0.92)', border: '#262B35' },
};

export function applyTheme(key: ThemeKey): void {
  const theme = THEMES[key];
  const root = document.documentElement;
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--surface', theme.surface);
  root.style.setProperty('--border', theme.border);
}
