export type ThemeKey = 'crimson' | 'amber' | 'frost' | 'slate';

export interface ThemeConfig {
  id: ThemeKey;
  label: string;
  accent: string;
  surface: string;
  bg: string;
  border: string;
}

export const THEMES: Record<ThemeKey, ThemeConfig> = {
  crimson: {
    id: 'crimson',
    label: 'Crimson',
    accent: '#DC2626',
    surface: '#161920',
    bg: '#0F1115',
    border: '#262A33',
  },
  amber: {
    id: 'amber',
    label: 'Amber',
    accent: '#F59E0B',
    surface: '#161920',
    bg: '#0F1115',
    border: '#262A33',
  },
  frost: {
    id: 'frost',
    label: 'Frost',
    accent: '#E2E8F0',
    surface: '#141820',
    bg: '#0B0D12',
    border: '#2B3240',
  },
  slate: {
    id: 'slate',
    label: 'Slate',
    accent: '#64748B',
    surface: '#15181E',
    bg: '#0D0F13',
    border: '#262B35',
  },
};

export function applyTheme(key: ThemeKey): void {
  const theme = THEMES[key];
  const root = document.documentElement;
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--surface', theme.surface);
  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--border', theme.border);
}
