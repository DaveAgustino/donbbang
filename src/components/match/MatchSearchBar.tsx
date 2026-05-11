import React from 'react';
import { RefreshCw } from 'lucide-react';
import type { Match } from '../../data/mockData';
import { GAMES, MATCH_TYPES, STAKES, SERVERS, MODES, SORT_OPTIONS } from '../../data/mockData';

interface MatchSearchBarProps {
  onSearch: () => void;
  totalCount: number;
  onRefresh: () => void;
  filters: {
    game: string; matchType: string; stake: string;
    server: string; mode: string; sortBy: string; stakeFilter: string;
    matchCode: string;
  };
  setFilters: (f: MatchSearchBarProps['filters']) => void;
}

const STAKE_PILLS = ['All', 'Under 10K', '10K ~ 30K', '30K ~ 50K', '50K ~ 100K', 'Over 100K'];

const sel = (style?: React.CSSProperties): React.CSSProperties => ({
  background: 'var(--surface-2)', border: '1px solid var(--border)',
  borderRadius: 6, padding: '6px 8px', fontSize: 12, color: 'var(--text)',
  outline: 'none', ...style,
});

const MatchSearchBar: React.FC<MatchSearchBarProps> = ({ onSearch, totalCount, onRefresh, filters, setFilters }) => {
  const set = (key: keyof typeof filters, value: string) =>
    setFilters({ ...filters, [key]: value });

  return (
    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
      {/* Row 1 */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Game</div>
          <select style={sel({ minWidth: 110 })} value={filters.game} onChange={e => set('game', e.target.value)}>
            {GAMES.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Match Type</div>
          <select style={sel({ minWidth: 80 })} value={filters.matchType} onChange={e => set('matchType', e.target.value)}>
            {MATCH_TYPES.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Stake</div>
          <select style={sel({ minWidth: 80 })} value={filters.stake} onChange={e => set('stake', e.target.value)}>
            {STAKES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Server / Region</div>
          <select style={sel({ minWidth: 110 })} value={filters.server} onChange={e => set('server', e.target.value)}>
            {SERVERS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Mode (Format)</div>
          <select style={sel({ minWidth: 80 })} value={filters.mode} onChange={e => set('mode', e.target.value)}>
            {MODES.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Sort By</div>
          <select style={sel({ minWidth: 100 })} value={filters.sortBy} onChange={e => set('sortBy', e.target.value)}>
            {SORT_OPTIONS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div style={{ alignSelf: 'flex-end' }}>
          <button className="btn btn-primary" style={{ padding: '7px 18px' }} onClick={onSearch}>
            Search
          </button>
        </div>
      </div>

      {/* Row 2 — stake pills + match code */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>Stake Filter</span>
        <div style={{ display: 'flex', gap: 6, flex: 1 }}>
          {STAKE_PILLS.map(pill => (
            <button
              key={pill}
              onClick={() => set('stakeFilter', pill)}
              style={{
                padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 500,
                border: `1px solid ${filters.stakeFilter === pill ? 'var(--accent)' : 'var(--border)'}`,
                background: filters.stakeFilter === pill ? 'var(--accent-dim)' : 'transparent',
                color: filters.stakeFilter === pill ? 'var(--accent)' : 'var(--text-muted)',
                transition: 'all 0.15s',
              }}
            >
              {pill}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <input
            placeholder="Enter match code (e.g. ABC123)"
            value={filters.matchCode}
            onChange={e => set('matchCode', e.target.value)}
            style={sel({ width: 200, padding: '5px 10px' })}
          />
          <button className="btn btn-primary btn-sm">Join</button>
          <button style={{ color: 'var(--text-muted)' }}>?</button>
        </div>
      </div>

      {/* Row 3 — match list header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontWeight: 700, fontSize: 14 }}>MATCH LIST</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{totalCount} Matches</span>
        </div>
        <button
          onClick={onRefresh}
          className="btn btn-ghost btn-sm"
          style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}
        >
          <RefreshCw size={12} />
          Refresh
        </button>
      </div>
    </div>
  );
};

export default MatchSearchBar;
