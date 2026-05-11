import React from 'react';
import { User, Edit2, Shield, Calendar, Sword, Trophy, FileText, MessageSquare, Plus, CheckCircle, Clock } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const MyPage: React.FC = () => {
  const { user } = useAuthStore();
  const nickname = user?.nickname || 'GAMER01';

  return (
    <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1200, margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: 'var(--accent)', letterSpacing: 1 }}>
          MY PAGE
        </h1>
        <button className="btn btn-outline btn-sm" style={{ padding: '6px 16px', fontSize: 12 }}>
          Edit Info
        </button>
      </div>

      {/* Top Profile Block */}
      <div style={{ display: 'flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, gap: 40 }}>
        
        {/* Left: Avatar & Info */}
        <div style={{ display: 'flex', gap: 20, flex: 1 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', background: 'var(--surface-3)',
            border: '2px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(232,25,44,0.2)'
          }}>
            <User size={40} color="#fff" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>{nickname}</span>
              <button style={{ background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}><Edit2 size={14} /></button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>Lv. 5</span>
              <div style={{ flex: 1, maxWidth: 200, height: 6, background: 'var(--surface-3)', borderRadius: 3 }}>
                <div style={{ width: '76%', height: '100%', background: 'var(--accent)', borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Exp. 76%</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', gap: 8 }}>
              <span>Member Since <span style={{ color: 'var(--text)' }}>May 20, 2024</span></span>
              <span>|</span>
              <span>Last Login <span style={{ color: 'var(--text)' }}>May 15, 2024 11:45 PM</span></span>
            </div>
          </div>
        </div>

        {/* Right: Stats */}
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', paddingLeft: 40, borderLeft: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 11 }}><Sword size={14} /> Total Matches</div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>128</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 11 }}><Trophy size={14} /> Wins</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)' }}>76</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 11 }}><span style={{ fontWeight: 'bold' }}>P</span> Win Rate</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)' }}>59.4<span style={{ fontSize: 14 }}>%</span></div>
          </div>
        </div>
      </div>

      {/* Sub Navigation */}
      <div style={{ display: 'flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 24px', justifyContent: 'space-between' }}>
        {[
          { icon: <User size={20} />, label: 'My Info', active: true },
          { icon: <Sword size={20} />, label: 'Match History' },
          { icon: <span style={{ fontWeight: 'bold', fontSize: 16 }}>P</span>, label: 'Point History' },
          { icon: <MessageSquare size={20} />, label: 'Messages' },
          { icon: <Calendar size={20} />, label: 'Alerts' },
          { icon: <Shield size={20} />, label: 'Block List' },
        ].map((nav, i) => (
          <div key={i} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer',
            color: nav.active ? 'var(--accent)' : 'var(--text-muted)',
            flex: 1, borderRight: i < 5 ? '1px solid var(--border)' : 'none'
          }}>
            {nav.icon}
            <span style={{ fontSize: 12, fontWeight: nav.active ? 700 : 500 }}>{nav.label}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 24 }}>
        {/* Left Column */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          {/* GAMES I PLAY */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>GAMES I PLAY</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Register your games to find matches and get more information!</div>
              </div>
              <button className="btn btn-outline btn-sm" style={{ gap: 4 }}><Plus size={14} /> Add Game</button>
            </div>

            <table style={{ width: '100%', fontSize: 12, textAlign: 'center', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', height: 40 }}>
                  <th style={{ textAlign: 'left', fontWeight: 500 }}>Game</th>
                  <th style={{ fontWeight: 500 }}>Nickname</th>
                  <th style={{ fontWeight: 500 }}>Tier / Rank</th>
                  <th style={{ fontWeight: 500 }}>Record (W/L)</th>
                  <th style={{ fontWeight: 500 }}>Win Rate</th>
                  <th style={{ fontWeight: 500 }}>Verification</th>
                  <th style={{ fontWeight: 500 }}>Manage</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { game: 'League of Legends', nick: nickname, rank: 'Emerald IV', record: '128W 76L', win: '62.6%', ver: 'Verified', date: '2024.05.14', color: 'var(--green)' },
                  { game: 'VALORANT', nick: `${nickname}#KR1`, rank: 'Diamond 2', record: '88W 52L', win: '62.9%', ver: 'Verified', date: '2024.05.10', color: 'var(--green)' },
                  { game: 'PUBG: BATTLEGROUNDS', nick: nickname, rank: 'Platinum I', record: '56W 34L', win: '62.2%', ver: 'Pending', color: 'var(--gold)' },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < 2 ? '1px solid var(--border)' : 'none', height: 60 }}>
                    <td style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8, height: 60 }}>
                      <div style={{ width: 24, height: 24, borderRadius: 4, background: 'var(--surface-3)' }} />
                      <span style={{ fontWeight: 600 }}>{row.game}</span>
                    </td>
                    <td>{row.nick}</td>
                    <td style={{ color: '#00d2ff', fontWeight: 600 }}>{row.rank}</td>
                    <td>{row.record}</td>
                    <td>{row.win}</td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: row.color, fontWeight: 700 }}>
                          {row.ver === 'Verified' ? <CheckCircle size={12} /> : <Clock size={12} />}
                          {row.ver}
                        </div>
                        {row.date ? (
                          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>(Verified on {row.date})</div>
                        ) : (
                          <button style={{ fontSize: 10, color: 'var(--accent)', background: 'transparent', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}>Verify</button>
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
                        <button className="btn btn-outline" style={{ padding: '4px 12px', fontSize: 11 }}>Edit</button>
                        {/* Delete icon */}
                        <button style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', borderRadius: 4, padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)' }}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CONTACT / ID VERIFICATION */}
          <div style={{ display: 'flex', gap: 24 }}>
            <div style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
               <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>CONTACT / ID VERIFICATION</div>
               <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 20 }}>Verify your contact info and IDs to increase account security.</div>
               
               <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                 <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                     <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#0088cc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>✈️</div>
                     <span style={{ fontSize: 13, fontWeight: 600 }}>Telegram ID</span>
                   </div>
                   <span style={{ fontSize: 13 }}>@{nickname.toLowerCase()}</span>
                   <div style={{ textAlign: 'right' }}>
                     <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}><CheckCircle size={12} /> Verified</div>
                     <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>(Verified on 2024.05.14)</div>
                   </div>
                   <button className="btn btn-outline" style={{ padding: '4px 16px', fontSize: 11 }}>Edit</button>
                 </div>
                 <div style={{ height: 1, background: 'var(--border)' }} />
                 <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                     <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#5865F2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>👾</div>
                     <span style={{ fontSize: 13, fontWeight: 600 }}>Discord ID</span>
                   </div>
                   <span style={{ fontSize: 13 }}>{nickname.toLowerCase()}#1234</span>
                   <div style={{ textAlign: 'right' }}>
                     <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}><CheckCircle size={12} /> Verified</div>
                     <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>(Verified on 2024.05.14)</div>
                   </div>
                   <button className="btn btn-outline" style={{ padding: '4px 16px', fontSize: 11 }}>Edit</button>
                 </div>
               </div>
            </div>
            
            <div style={{ width: 240, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 12, padding: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 12 }}>How to Verify</div>
              <ol style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li>Click the Edit button.</li>
                <li>Follow the instructions and submit the required verification.</li>
                <li>Your verification will be processed after review.</li>
              </ol>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 12 }}>* Verification may take up to 24 hours.</div>
            </div>
          </div>

          {/* RECENT ACTIVITY SUMMARY */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>RECENT ACTIVITY SUMMARY</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Sword size={24} color="var(--text-muted)" />
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Recent Matches</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>May 15, 2024</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Trophy size={24} color="var(--text-muted)" />
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Recent Win</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>May 15, 2024</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <FileText size={24} color="var(--text-muted)" />
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Posts Created</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>23</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <MessageSquare size={24} color="var(--text-muted)" />
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Comments Made</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>87</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div style={{ width: 320, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          {/* MY RANK */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>MY RANK</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
              <div style={{ width: 80, height: 80, background: 'var(--surface-3)', border: '2px solid var(--accent)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 40, height: 40, background: 'linear-gradient(45deg, #333, #666)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', border: '2px solid var(--accent)' }} />
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>BRONZE I</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>1200 / 1500 RP</div>
              </div>
            </div>
            <div style={{ width: '100%', height: 6, background: 'var(--surface-3)', borderRadius: 3, marginBottom: 8 }}>
              <div style={{ width: '80%', height: '100%', background: 'var(--accent)', borderRadius: 3 }} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>300 RP to next rank</div>
          </div>

          {/* MY MATCHES */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>MY MATCHES</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', cursor: 'pointer' }}>View All {'>'}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { opponent: 'GAMERKING VS BATTLEMASTER', result: 'Win', color: 'var(--green)' },
                { opponent: 'PROPLAYER VS NO.1ROOKIE', result: 'Loss', color: 'var(--accent)' },
                { opponent: 'LEGENDKILLER VS CHOIGANG', result: 'Win', color: 'var(--green)' },
                { opponent: 'GAMERKING VS GAMEISGOOD', result: 'Win', color: 'var(--green)' },
                { opponent: 'HIGHUSER VS BATTLEMASTER', result: 'Loss', color: 'var(--accent)' },
              ].map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11, padding: '8px 0', borderBottom: i < 4 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>VS</span>
                    <span style={{ fontWeight: 600 }}>{m.opponent}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: m.color }}>{m.result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* POINT SUMMARY */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>POINT SUMMARY</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', cursor: 'pointer' }}>View All {'>'}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Current Points</span>
                <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--accent)' }}>350,000 P</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Earned Points</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>1,250,000 P</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Used Points</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>-900,000 P</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Transferred Points</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>-300,000 P</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MyPage;
