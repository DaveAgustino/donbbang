import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  current: number;
  total: number;
  onChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ current, total, onChange }) => {
  const pages = Array.from({ length: Math.min(total, 5) }, (_, i) => i + 1);

  const btn = (page: number | string, active = false, disabled = false) => (
    <button
      key={String(page)}
      disabled={disabled}
      onClick={() => typeof page === 'number' && onChange(page)}
      style={{
        width: 30, height: 30, borderRadius: 4, fontSize: 12, fontWeight: 600,
        border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
        background: active ? 'var(--accent)' : 'transparent',
        color: active ? '#fff' : disabled ? 'var(--text-dim)' : 'var(--text-muted)',
        cursor: disabled ? 'default' : 'pointer',
        transition: 'all 0.15s',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {page}
    </button>
  );

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 6, padding: '16px 0',
    }}>
      <button
        onClick={() => current > 1 && onChange(current - 1)}
        disabled={current <= 1}
        style={{
          width: 30, height: 30, borderRadius: 4, border: '1px solid var(--border)',
          background: 'transparent', color: 'var(--text-muted)', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          cursor: current <= 1 ? 'default' : 'pointer',
          opacity: current <= 1 ? 0.4 : 1,
        }}
      >
        <ChevronLeft size={14} />
      </button>

      {pages.map(p => btn(p, p === current))}
      {total > 5 && (
        <>
          {btn('...')}
          {btn(total, total === current)}
        </>
      )}

      <button
        onClick={() => current < total && onChange(current + 1)}
        disabled={current >= total}
        style={{
          width: 30, height: 30, borderRadius: 4, border: '1px solid var(--border)',
          background: 'transparent', color: 'var(--text-muted)', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          cursor: current >= total ? 'default' : 'pointer',
          opacity: current >= total ? 0.4 : 1,
        }}
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
};

export default Pagination;
