import React from 'react';
import { Share2, Clock, Trophy, MapPin, Gamepad2, Globe, Monitor, Hand, RefreshCw, Shield, AlertTriangle, FileText, Swords, XCircle, DollarSign, CheckCircle } from 'lucide-react';
import { useMatchStore } from '../../store/useMatchStore';

const Box: React.FC<{ icon: React.ReactNode; label: string; value: React.ReactNode; color?: string }> = ({ icon, label, value, color }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <div style={{ color: 'var(--text-muted)' }}>{icon}</div>
    <div>
      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{label}</div>
      <div style={{ fontSize: 12, fontWeight: 600, color: color || '#fff' }}>{value}</div>
    </div>
  </div>
);

const MatchInfoTab: React.FC = () => {
  const { joinState, joinMatch } = useMatchStore();

  const isMatchmaking = joinState === 'matchmaking';
  const isComplete = joinState === 'complete';
  const isWaiting = joinState === 'waiting';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'relative' }}>
      
      {/* Top Banner Info */}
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
            <div><span style={{ color: 'var(--text-muted)' }}>Prize Pool</span><br/><span style={{ fontWeight: 700, color: 'var(--gold)' }}>100K Stake</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Current Players</span><br/><span style={{ fontWeight: 600 }}>{isWaiting ? '2 / 2' : '1 / 2'}</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Deadline</span><br/><span style={{ fontWeight: 600 }}>2024.05.25 23:59</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>Status</span><br/><span style={{ fontWeight: 700, color: isWaiting ? 'var(--gold)' : 'var(--green)' }}>{isWaiting ? 'Waiting' : 'Recruiting'}</span></div>
          </div>
        </div>
      </div>

      {/* Players Card */}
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
          <div style={{ display: 'flex', gap: 24, fontSize: 11 }}>
            <div><span style={{ color: 'var(--text-muted)' }}>Win Rate</span><br/><span style={{ fontWeight: 700, fontSize: 13 }}>71%</span></div>
            <div><span style={{ color: 'var(--text-muted)' }}>W / L</span><br/><span style={{ fontWeight: 600, fontSize: 13 }}>28W 20L</span></div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Recent Record</span><br/>
              <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
                {['W','W','L','W','W'].map((r,i) => (
                  <span key={i} style={{ width: 16, height: 16, borderRadius: '50%', background: r==='W'?'var(--green)':'var(--accent)', color: '#fff', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{r}</span>
                ))}
              </div>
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
              {isWaiting && <div style={{ fontSize: 12, color: '#00d2ff', display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>Mighty Ruler (Lv. 25)</div>}
            </div>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface-3)', border: `2px solid ${isWaiting ? '#4a90e2' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
              {isWaiting ? '🧑‍🦱' : '?'}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: 24, fontSize: 11, justifyContent: 'flex-end', textAlign: 'right' }}>
            {isWaiting ? (
              <>
                <div><span style={{ color: 'var(--text-muted)' }}>Win Rate</span><br/><span style={{ fontWeight: 700, fontSize: 13 }}>68%</span></div>
                <div><span style={{ color: 'var(--text-muted)' }}>W / L</span><br/><span style={{ fontWeight: 600, fontSize: 13 }}>152W 70L</span></div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Recent Record</span><br/>
                  <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
                    {['W','W','L','L','W'].map((r,i) => (
                      <span key={i} style={{ width: 16, height: 16, borderRadius: '50%', background: r==='W'?'var(--green)':'var(--accent)', color: '#fff', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{r}</span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div><span style={{ color: 'var(--text-muted)' }}>Win Rate</span><br/><span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-muted)' }}>-</span></div>
                <div><span style={{ color: 'var(--text-muted)' }}>W / L</span><br/><span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-muted)' }}>-</span></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Recent Record</span><br/><span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-muted)' }}>-</span></div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>MATCH DETAILS</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '16px 20px' }}>
          <Box icon={<Gamepad2 size={16} />} label="Game" value="TEKKEN 8" />
          <Box icon={<Swords size={16} />} label="Match Type" value="1v1 Duel" />
          <Box icon={<MapPin size={16} />} label="Map" value="Random" />
          <Box icon={<Trophy size={16} />} label="Total Prize" value="100K Stake" color="var(--gold)" />
          <Box icon={<span style={{ fontWeight: 'bold' }}>P</span>} label="Entry Fee" value="10K Stake" color="var(--gold)" />
          <Box icon={<span style={{ fontSize: 12 }}>👥</span>} label="Current Players" value="1 / 2" />
          <Box icon={<Clock size={16} />} label="Deadline" value="2024.05.25 23:59" />
          <Box icon={<span style={{ fontSize: 12 }}>▶</span>} label="Starts" value="Immediately after match" />
          <Box icon={<span style={{ fontWeight: 'bold' }}>3</span>} label="Mode" value="Best of 3" />
          <Box icon={<RefreshCw size={16} />} label="Random Character" value="On" />
          <Box icon={<Monitor size={16} />} label="Platform" value="PC" />
          <Box icon={<Globe size={16} />} label="Region" value="No Region Restriction" />
        </div>
      </div>

      {/* Prize & Payout */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>PRIZE & PAYOUT</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
             <Trophy size={24} color="var(--text-muted)" />
             <div>
               <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Prize</div>
               <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--gold)' }}>200K</div>
               <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>(Up to 200K)</div>
             </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
             <DollarSign size={24} color="var(--text-muted)" />
             <div>
               <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Payout Method</div>
               <div style={{ fontSize: 13, fontWeight: 600 }}>Paid immediately<br/>after match ends</div>
             </div>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
             <Shield size={24} color="var(--text-muted)" />
             <div>
               <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Payout Conditions</div>
               <div style={{ fontSize: 13, fontWeight: 600 }}>Paid upon successful<br/>match completion</div>
               <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>(Cancelled matches are not eligible)</div>
             </div>
          </div>
        </div>
      </div>

      {/* Match Rules */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>MATCH RULES</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '16px 24px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 600 }}><Hand size={16} /> Fair Play Required</div>
           <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 600 }}><RefreshCw size={16} /> Rematch in Case of Disconnect</div>
           <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 600 }}><XCircle size={16} /> No Cheating / Third-Party Tools</div>
           <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 600 }}><AlertTriangle size={16} /> Dispute Allowed</div>
           <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 600 }}><FileText size={16} /> Platform Policy Applies</div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <button className="btn btn-outline btn-lg" style={{ flex: 1, justifyContent: 'center' }}>
          <Share2 size={16} style={{ marginRight: 8 }} /> SHARE MATCH
        </button>
        {isWaiting ? (
          <button className="btn btn-outline btn-lg" disabled style={{ flex: 2, justifyContent: 'center', color: 'var(--green)', border: '1px solid var(--green)' }}>
            <CheckCircle size={16} style={{ marginRight: 8 }} /> APPLICATION COMPLETE
          </button>
        ) : (
          <button className="btn btn-primary btn-lg" onClick={joinMatch} style={{ flex: 2, justifyContent: 'center' }}>
            JOIN MATCH
          </button>
        )}
        <button className="btn btn-outline btn-lg" style={{ flex: 1, justifyContent: 'center' }}>
          CANCEL
        </button>
      </div>

      {/* Animation Overlays */}
      {(isMatchmaking || isComplete) && (
        <div style={{
          position: 'absolute', inset: -24, zIndex: 10, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,12,0.85)',
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            width: 300, height: 160, marginBottom: 20, position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {isMatchmaking ? (
              <>
                <div style={{ fontSize: 120, animation: 'fistPulse 1s infinite alternate', position: 'absolute', left: 40, filter: 'drop-shadow(0 0 30px rgba(232,25,44,0.8))' }}>🤛</div>
                <div style={{ fontSize: 120, animation: 'fistPulse 1s infinite alternate-reverse', position: 'absolute', right: 40, filter: 'drop-shadow(0 0 30px rgba(74,144,226,0.8))' }}>🤜</div>
              </>
            ) : (
              <div style={{
                fontSize: 140, filter: 'drop-shadow(0 0 40px rgba(232,25,44,1))',
                animation: 'scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}>👊</div>
            )}
          </div>

          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 900,
            color: isMatchmaking ? 'var(--accent)' : '#fff',
            letterSpacing: 1, fontStyle: 'italic', marginBottom: 8,
            animation: isMatchmaking ? 'glow 2s ease-in-out infinite' : 'none'
          }}>
            {isMatchmaking ? 'MATCHMAKING...' : 'APPLICATION COMPLETE!'}
          </div>
          <div style={{ fontSize: 14, color: '#fff', fontWeight: 500, textAlign: 'center', lineHeight: 1.5 }}>
            {isMatchmaking ? 'Please wait a moment.' : 'Waiting for the opponent to accept.'}
          </div>
        </div>
      )}

    </div>
  );
};

export default MatchInfoTab;
