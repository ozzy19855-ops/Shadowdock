import React from 'react';

interface LiveIslandProps {
  focusMode: boolean;
  clockText: string;
}

export const LiveIsland: React.FC<LiveIslandProps> = ({ focusMode, clockText }) => {
  return (
    <div className="live-island">
      <span className="island-dot" />
      <span>{focusMode ? 'Game / Focus Mode' : 'ShadowDock Active'}</span>
      <span style={{ color: '#94A3B8' }}>{clockText}</span>
    </div>
  );
};
