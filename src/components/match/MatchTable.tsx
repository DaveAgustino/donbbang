import React from 'react';
import { useMatchStore } from '../../store/useMatchStore';

const MATCHES = [
  { id: 'm1', game: 'OVERWATCH 2', title: '1v1 Duel', badge: 'Ranked', player: 'Gamer01', rank: 'Emerald 3 (Lv. 210)', winRate: 'Win Rate 68% (85W 21L)', stake: '15,000P', mode: '1:1\nSolo', players: '1 / 2', status: 'Recruiting', statusColor: 'var(--green)' },
  { id: 'm2', game: 'LEAGUE OF LEGENDS', title: '5v5 Team Ranked', player: 'ProGamer', rank: 'Diamond 1 (75 LP)', winRate: 'Win Rate 54% (64W 54L)', stake: '50,000P', mode: '5:5\nTeam', players: '3 / 10', status: 'Waiting', statusColor: 'var(--gold)' },
  { id: 'm3', game: 'PUBG BATTLEGROUNDS', title: 'Squad Battle!', player: 'ProGamer', rank: 'Platinum 1 (Lv. 62)', winRate: 'Win Rate 62% (128W 63L)', stake: '20,000P', mode: '4:4\nSquad', players: '4 / 4', status: 'In Progress', statusColor: '#4a90e2' },
  { id: 'm4', game: 'TEKKEN 8', title: 'Ranked Match Gathering', player: 'ProGamer', rank: 'Rage (Lv. 28)', winRate: 'Win Rate 71% (25W 20L)', stake: '30,000P', mode: '1:1\nSolo', players: '1 / 2', status: 'Recruiting', statusColor: 'var(--green)' },
  { id: 'm5', game: 'STARCRAFT II', title: 'StarCraft II High Ladder', player: 'ProGamer', rank: 'Master 1 (MMR 5421)', winRate: 'Win Rate 60% (90W 18L)', stake: '15,000P', mode: '1:1\nSolo', players: '1 / 2', status: 'Finished', statusColor: 'var(--text-muted)' },
  { id: 'm6', game: 'PUBG BATTLEGROUNDS', title: 'Squad Battle!', player: 'ProGamer', rank: 'Platinum 1 (Lv. 62)', winRate: 'Win Rate 62% (128W 63L)', stake: '20,000P', mode: '4:4\nSquad', players: '4 / 4', status: 'In Progress', statusColor: '#4a90e2' },
  { id: 'm7', game: 'TEKKEN 8', title: 'Ranked Match Gathering', player: 'ProGamer', rank: 'Rage (Lv. 28)', winRate: 'Win Rate 71% (25W 20L)', stake: '15,000P', mode: '1:1\nSolo', players: '1 / 2', status: 'Recruiting', statusColor: 'var(--green)' },
];

const MatchTable: React.FC = () => {
  const { openModal } = useMatchStore();

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
      <thead style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', height: 48 }}>
        <tr style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
          <th style={{ width: 140, fontWeight: 600 }}>Game</th>
          <th style={{ textAlign: 'left', paddingLeft: 16, fontWeight: 600 }}>Title / Info</th>
          <th style={{ width: 100, fontWeight: 600 }}>Stake</th>
          <th style={{ width: 100, fontWeight: 600 }}>Mode (Format)</th>
          <th style={{ width: 120, fontWeight: 600 }}>Current Players</th>
          <th style={{ width: 100, fontWeight: 600 }}>Details</th>
        </tr>
      </thead>
      <tbody>
        {MATCHES.map((m, i) => (
          <tr key={m.id} onClick={() => openModal(m as any)} style={{
            background: i % 2 === 0 ? 'var(--surface-2)' : 'var(--bg)',
            borderBottom: '1px solid var(--border)',
            cursor: 'pointer', transition: 'background 0.2s', height: 72,
          }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface-3)'} onMouseLeave={(e) => e.currentTarget.style.background = i % 2 === 0 ? 'var(--surface-2)' : 'var(--bg)'}>
            
            {/* Game Column */}
            <td style={{ padding: '0 16px', textAlign: 'center' }}>
              <div style={{ position: 'relative', width: 100, height: 44, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', overflow: 'hidden' }}>
                <span style={{ fontSize: 10, fontWeight: 800, color: '#fff', textAlign: 'center', zIndex: 1, textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>{m.game}</span>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, rgba(232,25,44,0.1), transparent)', zIndex: 0 }} />
              </div>
            </td>

            {/* Title / Info Column */}
            <td style={{ padding: '8px 16px', textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{m.title}</span>
                {m.badge && <span style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: 4, fontSize: 9, color: 'var(--text-muted)' }}>{m.badge}</span>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--gold)' }}>
                  <span style={{ fontSize: 12 }}>👤</span> {m.player}
                </div>
                <div style={{ color: '#00d2ff', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 12 }}>🛡️</span> {m.rank}
                </div>
                <div style={{ color: 'var(--text-dim)', marginLeft: 8 }}>{m.winRate}</div>
              </div>
            </td>

            {/* Stake Column */}
            <td style={{ textAlign: 'center', color: 'var(--gold)', fontWeight: 700, fontSize: 14 }}>
              {m.stake}
            </td>

            {/* Mode Column */}
            <td style={{ textAlign: 'center', fontSize: 12 }}>
              <div style={{ fontWeight: 600 }}>{m.mode.split('\n')[0]}</div>
              <div style={{ color: 'var(--text-muted)' }}>{m.mode.split('\n')[1]}</div>
            </td>

            {/* Players Column */}
            <td style={{ textAlign: 'center', fontSize: 12, fontWeight: 600 }}>
              {m.players}
            </td>

            {/* Details Column */}
            <td style={{ textAlign: 'center' }}>
              <span style={{ color: m.statusColor, fontSize: 12, fontWeight: 700 }}>
                {m.status}
              </span>
            </td>

          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MatchTable;
