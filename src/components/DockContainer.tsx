import React from 'react';
import { Terminal, Folder, Globe, Music, Settings, Search, Shield } from 'lucide-react';

interface DockContainerProps {
  onOpenPalette: () => void;
  onToggleFocus: () => void;
  focusMode: boolean;
}

const ITEMS = [
  { label: 'Command Palette', icon: Search, action: 'palette' },
  { label: 'Terminal', icon: Terminal, action: 'noop' },
  { label: 'Files', icon: Folder, action: 'noop' },
  { label: 'Browser', icon: Globe, action: 'noop' },
  { label: 'Media', icon: Music, action: 'noop' },
  { label: 'Focus Mode', icon: Shield, action: 'focus' },
  { label: 'Settings', icon: Settings, action: 'palette' },
];

export const DockContainer: React.FC<DockContainerProps> = ({
  onOpenPalette,
  onToggleFocus,
  focusMode,
}) => {
  return (
    <div className="dock-wrap">
      <nav className="dock" aria-label="ShadowDock">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isFocus = item.action === 'focus' && focusMode;
          return (
            <button
              key={item.label}
              title={item.label}
              className="dock-btn"
              style={isFocus ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined}
              onClick={() => {
                if (item.action === 'palette') onOpenPalette();
                if (item.action === 'focus') onToggleFocus();
              }}
            >
              <Icon size={20} />
            </button>
          );
        })}
      </nav>
    </div>
  );
};
