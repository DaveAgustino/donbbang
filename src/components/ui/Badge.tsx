import React from 'react';

interface BadgeProps {
  status: 'Recruiting' | 'Waiting' | 'In Progress' | 'Finished';
  dot?: boolean;
}

const statusMap = {
  Recruiting: { color: 'var(--green)', bg: 'var(--green-dim)' },
  Waiting: { color: 'var(--yellow)', bg: 'var(--yellow-dim)' },
  'In Progress': { color: 'var(--blue)', bg: 'var(--blue-dim)' },
  Finished: { color: 'var(--text-muted)', bg: 'rgba(120,120,140,0.1)' },
};

const Badge: React.FC<BadgeProps> = ({ status, dot = false }) => {
  const s = statusMap[status];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: dot ? '0' : '2px 8px',
      borderRadius: 4,
      background: dot ? 'transparent' : s.bg,
      color: s.color,
      fontSize: 12, fontWeight: 600,
    }}>
      {dot && (
        <span style={{
          width: 8, height: 8, borderRadius: '50%',
          background: s.color,
          display: 'inline-block',
          flexShrink: 0,
        }} />
      )}
      {!dot && status}
    </span>
  );
};

export default Badge;
