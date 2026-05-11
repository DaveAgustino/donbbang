import React from 'react';

interface RecordBadgeProps {
  result: 'W' | 'L';
}

const RecordBadge: React.FC<RecordBadgeProps> = ({ result }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 18, height: 18, borderRadius: 3,
    background: result === 'W' ? 'var(--green)' : 'var(--accent)',
    color: '#fff', fontSize: 10, fontWeight: 700,
  }}>
    {result}
  </span>
);

export default RecordBadge;
