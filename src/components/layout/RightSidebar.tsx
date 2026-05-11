import React from 'react';
import { ChevronRight, Trophy, Clock, Medal, Users, UserPlus, FileText, HelpCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useMatchStore } from '../../store/useMatchStore';

const RECENT_MATCH_RESULTS = [
  { id: 1, result: 'Win', resultColor: 'var(--green)', opponent: 'KillerPro', score: '1 : 0', amount: '+100,000' },
  { id: 2, result: 'Loss', resultColor: 'var(--accent)', opponent: 'IronMan', score: '0 : 2', amount: '-100,000' },
  { id: 3, result: 'Win', resultColor: 'var(--green)', opponent: 'ShadowX', score: '2 : 1', amount: '+200,000' },
  { id: 4, result: 'Win', resultColor: 'var(--green)', opponent: 'SuperNova', score: '2 : 0', amount: '+150,000' },
];

const ANNOUNCEMENTS = [
  { tag: '[Maintenance]', title: 'Server Maintenance Notice', date: '05-14' },
  { tag: '[Event]', title: 'Family Day Event Notice', date: '05-10' },
  { tag: '[Notice]', title: 'New Season 1 Update', date: '05-08' },
];

const sectionHeader = (title: string) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
    <span style={{ fontSize: 13, fontWeight: 700 }}>{title}</span>
    <button className="btn-ghost btn btn-sm" style={{ fontSize: 10, color: 'var(--text-muted)', padding: 0 }}>
      View More <ChevronRight size={12} />
    </button>
  </div>
);

const RightSidebar: React.FC = () => {
  const location = useLocation();
  const { openCreateMatch } = useMatchStore();
  const isMatchesPage = location.pathname === '/matches';

  if (isMatchesPage) {
    return (
      <aside style={{
        width: 260, flexShrink: 0, background: 'var(--bg)', borderLeft: '1px solid var(--border)',
        padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 24, overflowY: 'auto'
      }}>
        <button className="btn btn-primary btn-lg" onClick={openCreateMatch} style={{ width: '100%', justifyContent: 'center' }}>
          Create Match +
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8 }}>Sort By</div>
            <select style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 12px', fontSize: 12, color: '#fff', outline: 'none' }}>
              <option>Newest</option>
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8 }}>Enter Match Code</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <input placeholder="Enter code (e.g. ABC123)" style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 12px', fontSize: 11, color: '#fff', outline: 'none' }} />
              <button className="btn btn-primary" style={{ padding: '0 12px', fontSize: 11 }}>Join</button>
              <button style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, width: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}><HelpCircle size={14} /></button>
            </div>
          </div>
        </div>

        <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>MATCH STATUS</span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>View More {'>'}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Recruiting', val: 54, color: 'var(--green)' },
              { label: 'Waiting', val: 23, color: 'var(--gold)' },
              { label: 'In Progress', val: 31, color: '#4a90e2' },
              { label: 'Finished', val: 20, color: 'var(--text-muted)' }
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', border: `2px solid ${s.color}` }} />
                  <span>{s.label}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: s.color }} />
                  <span style={{ fontWeight: 700 }}>{s.val}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>HOW TO PLAY</span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>View More {'>'}</span>
          </div>
          <ul style={{ fontSize: 11, color: 'var(--text-muted)', paddingLeft: 14, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <li>Set your stake and create a match, or join a match from the list.</li>
            <li>Check match details and prepare for battle.</li>
            <li>Results are finalized according to match rules.</li>
            <li>Points are settled based on the match outcome.</li>
          </ul>
        </div>
      </aside>
    );
  }

  return (
    <aside style={{
      width: 260, flexShrink: 0,
      background: 'var(--bg)',
      borderLeft: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      height: '100%', overflowY: 'auto',
      padding: '20px 16px', gap: 24,
    }}>
      {/* Ongoing Matches */}
      <div>
        {sectionHeader('Ongoing Matches')}
      </div>

      {/* Create Match */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Create Match</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Select Game</div>
            <select style={{
              width: '100%', background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 6, padding: '10px 12px', fontSize: 12, color: 'var(--text)', outline: 'none',
              appearance: 'none',
            }}>
              <option>Select Game</option>
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Match Type</div>
            <select style={{
              width: '100%', background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 6, padding: '10px 12px', fontSize: 12, color: 'var(--text)', outline: 'none',
              appearance: 'none',
            }}>
              <option>1v1 Match</option>
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Stake Amount</div>
            <div style={{ display: 'flex', alignItems: 'stretch', gap: 0, border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
              <button style={{ background: 'var(--surface)', border: 'none', width: 36, color: '#fff', fontSize: 16 }}>−</button>
              <input
                defaultValue="100,000"
                style={{
                  flex: 1, background: 'var(--surface)', border: 'none',
                  borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)',
                  padding: '10px 0', fontSize: 12, color: '#fff',
                  outline: 'none', textAlign: 'center',
                }}
              />
              <button style={{ background: 'var(--surface)', border: 'none', width: 36, color: '#fff', fontSize: 16 }}>+</button>
            </div>
          </div>
          <button className="btn btn-primary btn-lg" onClick={openCreateMatch} style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
            Create Match
          </button>
        </div>
      </div>

      {/* Recent Match Results */}
      <div>
        {sectionHeader('Recent Match Results')}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {RECENT_MATCH_RESULTS.map(r => (
            <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: r.resultColor, width: 30 }}>{r.result}</span>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>VS</span>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', background: 'var(--surface-3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12,
              }}>🥋</div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 11, fontWeight: 600 }}>{r.opponent}</span>
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{r.score}</span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: r.resultColor }}>
                {r.amount}
              </span>
            </div>
          ))}
          <button style={{
            width: '100%', padding: '8px 0', background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 6, color: 'var(--text)', fontSize: 11, fontWeight: 600, marginTop: 4,
          }}>
            View All Results
          </button>
        </div>
      </div>

      {/* Live Announcements */}
      <div>
        {sectionHeader('Live Announcements')}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {ANNOUNCEMENTS.map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11 }}>
              <div style={{ display: 'flex', gap: 4, color: 'var(--text-muted)' }}>
                <span>{a.tag}</span>
                <span style={{ color: 'var(--text)' }}>{a.title}</span>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>{a.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live Support */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Live Support</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>24/7 Fast & Friendly Support</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#0088cc', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <span style={{ color: '#fff', fontSize: 16 }}>✈️</span>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#5865F2', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <span style={{ color: '#fff', fontSize: 16 }}>👾</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;
