import React from 'react';

// Inline SVG gradient game thumbnails with stylized look
const gameColors: Record<string, { bg: string; accent: string; label: string }> = {
  tekken8:   { bg: '#1a0a0a', accent: '#e8192c', label: 'TEKKEN 8' },
  ow2:       { bg: '#0a0f1a', accent: '#f59e0b', label: 'OVERWATCH 2' },
  lol:       { bg: '#0a0d14', accent: '#c89b3c', label: 'LEAGUE OF LEGENDS' },
  pubg:      { bg: '#0f1208', accent: '#8db600', label: 'PUBG' },
  sc2:       { bg: '#080d1a', accent: '#4a90e2', label: 'STARCRAFT II' },
  valorant:  { bg: '#1a0a0f', accent: '#ff4655', label: 'VALORANT' },
  sa:        { bg: '#0a1218', accent: '#00b4d8', label: 'SUDDEN ATTACK' },
  cs2:       { bg: '#0d110a', accent: '#f0a500', label: 'CS 2' },
};

interface GameThumbnailProps {
  game: string;
  width?: number | string;
  height?: number | string;
  className?: string;
}

const GameThumbnail: React.FC<GameThumbnailProps> = ({ game, width = 56, height = 56, className }) => {
  const key = game.toLowerCase()
    .replace('tekken 8', 'tekken8')
    .replace('overwatch 2', 'ow2')
    .replace('league of legends', 'lol')
    .replace('pubg', 'pubg')
    .replace('starcraft ii', 'sc2')
    .replace('valorant', 'valorant')
    .replace('sudden attack', 'sa')
    .replace(/counter strike.*/i, 'cs2');

  const cfg = gameColors[key] || { bg: '#111', accent: '#e8192c', label: game.toUpperCase() };

  return (
    <div
      className={className}
      style={{
        width, height, borderRadius: 6, overflow: 'hidden', flexShrink: 0,
        background: `linear-gradient(135deg, ${cfg.bg} 0%, #0d0d0f 100%)`,
        border: `1px solid ${cfg.accent}33`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}
    >
      {/* diagonal stripe accent */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(145deg, ${cfg.accent}22 0%, transparent 60%)`,
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: `linear-gradient(to top, ${cfg.accent}44, transparent)`,
        height: '50%',
      }} />
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: Math.max(6, (typeof width === 'number' ? width : 56) / 8),
        fontWeight: 700,
        color: cfg.accent,
        textAlign: 'center',
        padding: '0 4px',
        lineHeight: 1.2,
        position: 'relative',
        zIndex: 1,
        textShadow: `0 0 12px ${cfg.accent}`,
      }}>
        {cfg.label}
      </span>
    </div>
  );
};

export default GameThumbnail;
