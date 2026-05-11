import React from 'react';
import MatchTable from '../components/match/MatchTable';
import { RefreshCw, Search } from 'lucide-react';

const MatchListPage: React.FC = () => {
  return (
    <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1200, margin: '0 auto' }}>
      
      {/* Title */}
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: 'var(--accent)', letterSpacing: 1, marginBottom: 4 }}>MATCH</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Find the perfect match and show off your skills!</p>
      </div>

      {/* Search Block */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 16 }}>MATCH SEARCH</div>
        
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          {[
            { label: 'Game', val: 'All Games' },
            { label: 'Match Type', val: 'All' },
            { label: 'Stake', val: 'All' },
            { label: 'Server / Region', val: 'All Servers' },
            { label: 'Mode (Format)', val: 'All' },
            { label: 'Sort By', val: 'Newest' },
          ].map((f, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>{f.label}</label>
              <select style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 12px', fontSize: 12, color: '#fff', outline: 'none', appearance: 'none', backgroundImage: 'url("data:image/svg+xml;utf8,<svg fill=\'%23fff\' height=\'24\' viewBox=\'0 0 24 24\' width=\'24\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M7 10l5 5 5-5z\'/></svg>")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 4px center' }}>
                <option>{f.val}</option>
              </select>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn btn-primary" style={{ padding: '8px 24px', height: 35 }}>Search</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>Stake Filter</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-outline" style={{ background: 'var(--surface-3)', border: 'none', color: '#fff', fontSize: 11, padding: '6px 16px' }}>All</button>
            <button className="btn btn-outline" style={{ fontSize: 11, padding: '6px 16px' }}>Under 10K</button>
            <button className="btn btn-outline" style={{ fontSize: 11, padding: '6px 16px' }}>10K - 30K</button>
            <button className="btn btn-outline" style={{ fontSize: 11, padding: '6px 16px' }}>30K - 50K</button>
            <button className="btn btn-outline" style={{ fontSize: 11, padding: '6px 16px' }}>50K - 100K</button>
            <button className="btn btn-outline" style={{ fontSize: 11, padding: '6px 16px' }}>Over 100K</button>
          </div>
        </div>
      </div>

      {/* Match List Area */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>MATCH LIST</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>128 Matches</span>
          </div>
          <button style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        <MatchTable />

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}>
          <div style={{ display: 'flex', gap: 4 }}>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>{'<'}</button>
            <button className="btn-primary" style={{ padding: '6px 12px', borderRadius: 4 }}>1</button>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>2</button>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>3</button>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>4</button>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>5</button>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>...</button>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>13</button>
            <button className="btn-ghost" style={{ padding: '6px 12px' }}>{'>'}</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default MatchListPage;
