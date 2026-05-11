import React from 'react';
import { Shield } from 'lucide-react';
import { useMatchStore } from '../../store/useMatchStore';

const StatBox: React.FC<{ label: string; value: React.ReactNode; sub?: string }> = ({ label, value, sub }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{label}</div>
    <div style={{ fontSize: 14, fontWeight: 700 }}>{value}</div>
    {sub && <div style={{ fontSize: 9, color: 'var(--text-dim)' }}>{sub}</div>}
  </div>
);

const ParticipantInfoTab: React.FC = () => {
  const { joinState } = useMatchStore();
  const isWaiting = joinState === 'waiting';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      
      {/* Top Banner Info - Same as MatchInfoTab */}
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <img src="/hero_banner.png" alt="Game" style={{ width: 140, height: 60, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16, fontWeight: 800 }}>Ranked Match Gathering</span>
            <span style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', padding: '2px 6px', borderRadius: 4, fontSize: 10, color: 'var(--text)' }}>1v1 Match</span>
            <span style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', padding: '2px 6px', borderRadius: 4, fontSize: 10, color: 'var(--text)' }}>Personal</span>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 11 }}>
            <div><span style={{ color: 'var(--text-muted)' }}>Game</span><br/><span style={{ fontWeight: 600 }}>TEKKEN 8</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Game ID</span><br/><span style={{ fontWeight: 600 }}>Current Rank</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Stake</span><br/><span style={{ fontWeight: 700, color: 'var(--gold)' }}>30,000P</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Current Players</span><br/><span style={{ fontWeight: 600 }}>{isWaiting ? '2 / 2' : '1 / 2'}</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Registration Deadline</span><br/><span style={{ fontWeight: 600 }}>2024.05.25 23:59</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Status</span><br/><span style={{ fontWeight: 700, color: isWaiting ? 'var(--gold)' : 'var(--green)' }}>{isWaiting ? 'Waiting' : 'Recruiting'}</span></div>
          </div>
        </div>
      </div>

      {/* Players Card - Same as MatchInfoTab */}
      <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, display: 'flex', position: 'relative', overflow: 'hidden' }}>
        {/* Player A */}
        <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>PLAYER A</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface-3)', border: '2px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🧑</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>TekkenMaster</div>
              <div style={{ fontSize: 12, color: '#00d2ff', display: 'flex', alignItems: 'center', gap: 4 }}><Shield size={14} /> Rage (Lv. 28)</div>
            </div>
          </div>
        </div>

        {/* VS Center */}
        <div style={{ width: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
          <div style={{ fontSize: 32, fontWeight: 900, fontStyle: 'italic', display: 'flex' }}>
            <span style={{ color: 'var(--accent)', textShadow: '0 0 10px var(--accent)' }}>V</span>
            <span style={{ color: '#4a90e2', textShadow: '0 0 10px #4a90e2' }}>S</span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, marginTop: 4 }}>{isWaiting ? '2 / 2' : '1 / 2'}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Current Players</div>
        </div>

        {/* Player B */}
        <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#4a90e2', textAlign: 'right' }}>PLAYER B</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'flex-end' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: isWaiting ? '#fff' : 'var(--text-muted)' }}>
                {isWaiting ? 'Challenger123' : 'Looking for player...'}
              </div>
            </div>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface-3)', border: `2px solid ${isWaiting ? '#4a90e2' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
              {isWaiting ? '🧑‍🦱' : '?'}
            </div>
          </div>
        </div>
      </div>

      {/* OVERALL STATS */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>OVERALL STATS</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '16px 24px' }}>
          <StatBox label="Win Rate" value={<span style={{ color: 'var(--green)' }}>71%</span>} />
          <StatBox label="Total Matches" value="128W 52L" sub="(180 Matches)" />
          <StatBox label="Win Streak" value={<span style={{ color: 'var(--gold)' }}>7 Wins</span>} />
          <StatBox label="Max Win Streak" value={<span style={{ color: 'var(--gold)' }}>12 Wins</span>} />
          <StatBox label="KO Rate" value="64%" />
          <StatBox label="Average Rounds" value="1.8" />
          <StatBox label="Perfect Wins" value="23" />
          <StatBox label="Participation Rate" value="62%" />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 20 }}>
        {/* RECENT 5 MATCHES */}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>RECENT 5 MATCHES</div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
            {[
              { res: 'W', opp: 'ProGamer#KR1', mode: '1v1 Match', date: '2024.05.24 21:30', score: '3 : 1' },
              { res: 'W', opp: 'GamerAce#777', mode: '1v1 Match', date: '2024.05.24 20:15', score: '3 : 2' },
              { res: 'L', opp: 'BattleKing77', mode: '1v1 Match', date: '2024.05.23 23:40', score: '1 : 3' },
              { res: 'W', opp: 'StarPlayer', mode: '1v1 Match', date: '2024.05.23 22:05', score: '3 : 0' },
              { res: 'W', opp: 'ZeroTwo', mode: '1v1 Match', date: '2024.05.23 18:10', score: '3 : 2' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: i < 4 ? '1px solid var(--border)' : 'none', fontSize: 11 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 4, background: m.res === 'W' ? 'var(--green)' : 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{m.res}</div>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>🧑</div>
                  <span style={{ fontWeight: 600 }}>{m.opp}</span>
                </div>
                <div style={{ color: 'var(--text-muted)' }}>{m.mode}</div>
                <div style={{ color: 'var(--text-muted)' }}>{m.date}</div>
                <div style={{ fontWeight: 700 }}>{m.score}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RANK INFO & REPORT */}
        <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: 20 }}>
          
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 16 }}>RANK INFORMATION</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
              <Shield size={40} color="#00d2ff" />
              <div>
                <div style={{ fontSize: 16, fontWeight: 800 }}>Rage (Lv. 28)</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-muted)' }}>3,245 LP</div>
              </div>
            </div>
            <div style={{ width: '100%', height: 6, background: 'var(--surface-3)', borderRadius: 3, marginBottom: 8 }}>
              <div style={{ width: '80%', height: '100%', background: '#00d2ff', borderRadius: 3 }} />
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 20 }}>755 LP until next rank</div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <div>
                <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>Rank</div>
                <div style={{ fontWeight: 700 }}>Top 2.3%</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>(1,245th)</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>Season Best</div>
                <div style={{ fontWeight: 700 }}>God of Iron Fist (Lv. 30)</div>
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>REPORT / BAN STATUS</div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Shield size={24} color="var(--green)" />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)', marginBottom: 4 }}>No Restrictions</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>You have no active reports or bans.</div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ParticipantInfoTab;
