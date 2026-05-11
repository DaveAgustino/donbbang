import React, { useState, useEffect } from 'react';
import { Users, CreditCard, Gamepad2, PlayCircle, Clock, Zap, HeadphonesIcon, TrendingUp, Network, FileText, Bell, Mail, RefreshCw, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString('sv-SE').replace('T', ' ')); // simple YYYY-MM-DD HH:mm:ss format
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const SIDEBAR_ITEMS = [
    { icon: <Users size={16} />, label: 'User Management', sub: 'Manage all users' },
    { icon: <CreditCard size={16} />, label: 'Money History', sub: 'Deposit/Withdraw log' },
    { icon: <Gamepad2 size={16} />, label: 'Match Management', sub: 'Match registration & results' },
    { icon: <PlayCircle size={16} color="#ef4444" />, label: 'Live Matches', sub: 'Live match control', active: true },
    { icon: <Clock size={16} />, label: 'Pending Match Mgmt', sub: 'Pending matches' },
    { icon: <Zap size={16} />, label: 'Top-up & Exchange', sub: 'Charge / convert' },
    { icon: <HeadphonesIcon size={16} />, label: 'Customer Center', sub: 'Inquiry & response' },
    { icon: <TrendingUp size={16} />, label: 'Sales Mgmt', sub: 'Sales statistics' },
    { icon: <Network size={16} />, label: 'Distributor Mgmt', sub: 'Distributors & partners' },
    { icon: <FileText size={16} />, label: 'Page Management', sub: 'Notices / pages' },
  ];

  const QUICK_STATS = [
    { label: 'Sign-up\nRequests', sub: 'Manage sign-ups', color: '#681c1c' },
    { label: 'Partner\nRequests', sub: 'Partner approvals', color: '#681c1c' },
    { label: 'Deposit\nRequests', sub: 'Deposit handling', color: '#681c1c' },
    { label: 'Withdraw\nRequests', sub: 'Withdraw handling', color: '#681c1c' },
    { label: 'Live\nMatches', sub: 'Currently live', color: '#681c1c' },
    { label: 'Pending Match\nMgmt', sub: 'Pending matches', color: '#4c1d95', active: true },
    { label: '1:1 Inquiry', sub: 'Inquiry history', color: '#2e1065' },
    { label: 'Messages', sub: 'Unread: 2', color: '#2e1065' },
  ];

  const SUMMARY_CARDS = [
    { title: 'New Members', value: '23', unit: 'users', sub: '▲ 12.5%', subColor: '#22c55e', icon: <Users size={20} color="#3b82f6" /> },
    { title: "Today's Deposit", value: '45,678,000', unit: 'KRW', sub: '▲ 8.3%', subColor: '#22c55e', icon: <span style={{ color: '#eab308', fontWeight: 'bold' }}>₩</span> },
    { title: "Today's Withdrawal", value: '32,109,000', unit: 'KRW', sub: '▲ 6.7%', subColor: '#22c55e', icon: <TrendingUp size={20} color="#eab308" /> },
    { title: 'Live Matches', value: '12', unit: 'matches', sub: 'Total: 38', subColor: '#eab308', icon: <span style={{ color: '#eab308' }}>🏆</span> },
    { title: 'Pending Matches', value: '7', unit: 'matches', sub: 'Total: 21', subColor: '#888', icon: <Clock size={20} color="#eab308" /> },
    { title: '1:1 Inquiry', value: '15', unit: 'items', sub: 'Unanswered: 3', subColor: '#888', icon: <Mail size={20} color="#eab308" /> },
    { title: 'Messages', value: '8', unit: 'items', sub: 'Unread: 2', subColor: '#888', icon: <Bell size={20} color="#eab308" /> },
  ];

  const MATCHES = [
    { id: 12, game: 'SA', gameFull: 'Sudden Attack', name: 'Sudden Rank', playerA: 'asdasd', playerB: 'dasdasads', status: 'Live', start: '2026-04-27 16:30', elapsed: '00:08:12' },
    { id: 11, game: 'SC', gameFull: 'StarCraft', name: '1:1 Match', playerA: 'sadasd', playerB: 'dashxdsad', status: 'Live', start: '2026-04-27 16:25', elapsed: '00:13:45' },
    { id: 10, game: 'LL', gameFull: 'League of Legends', name: 'Ranked Game', playerA: 'qwer123', playerB: 'zxcv456', status: 'Live', start: '2026-04-27 16:20', elapsed: '00:18:30' },
    { id: 9, game: 'FF', gameFull: 'FIFA Online 4', name: 'Friendly Match', playerA: 'player07', playerB: 'player09', status: 'Live', start: '2026-04-27 16:15', elapsed: '00:23:10' },
    { id: 8, game: 'OW', gameFull: 'Overwatch 2', name: 'Competitive', playerA: 'hero01', playerB: 'hero02', status: 'Paused', start: '2026-04-27 16:10', elapsed: '00:28:55' },
    { id: 7, game: 'LA', gameFull: 'Lost Ark', name: 'Guild War', playerA: 'gild001', playerB: 'gild002', status: 'Calculating', start: '2026-04-27 16:00', elapsed: '00:38:20' },
    { id: 6, game: 'DF', gameFull: 'Dungeon & Fighter', name: 'Arena', playerA: 'df001', playerB: 'df002', status: 'Live', start: '2026-04-27 15:55', elapsed: '00:41:30' },
    { id: 5, game: 'MS', gameFull: 'MapleStory', name: 'Boss Raid', playerA: 'maple01', playerB: 'maple02', status: 'Live', start: '2026-04-27 15:50', elapsed: '00:46:40' },
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', background: '#0a0a0a', color: '#fff', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <aside style={{ width: 220, background: '#111', borderRight: '1px solid #222', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #222' }}>
          <img src="/logo.png" alt="Logo" style={{ height: 32 }} />
          <span style={{ fontSize: 18, fontWeight: 'bold', color: '#ffb300', fontStyle: 'italic' }}>DONBBANG</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0' }}>
          {SIDEBAR_ITEMS.map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'flex-start', gap: 12, padding: '10px 16px',
              background: item.active ? '#1a1a1a' : 'transparent',
              borderLeft: item.active ? '3px solid #ef4444' : '3px solid transparent',
              cursor: 'pointer', transition: 'background 0.2s'
            }}>
              <div style={{ marginTop: 2, color: item.active ? '#ef4444' : '#6b7280' }}>{item.icon}</div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 13, fontWeight: item.active ? 'bold' : 'normal', color: item.active ? '#fff' : '#d1d5db' }}>{item.label}</span>
                <span style={{ fontSize: 10, color: '#6b7280' }}>{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '16px', borderTop: '1px solid #222', fontSize: 12, color: '#6b7280' }}>
          « Collapse menu
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Top Header */}
        <header style={{ height: 60, background: '#111', borderBottom: '1px solid #222', display: 'flex', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, height: '100%', alignItems: 'center' }}>
            {QUICK_STATS.map((stat, i) => (
              <div key={i} style={{
                background: stat.active ? '#8b5cf6' : stat.color, padding: '8px 12px',
                borderRadius: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center',
                alignItems: 'center', minWidth: 100, height: '80%', cursor: 'pointer',
                border: stat.active ? '1px solid #a78bfa' : '1px solid transparent',
              }}>
                <span style={{ fontSize: 11, fontWeight: 'bold', textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.2 }}>{stat.label}</span>
                <span style={{ fontSize: 9, color: '#ccc', marginTop: 2 }}>{stat.sub}</span>
              </div>
            ))}
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ position: 'relative' }}>
              <Bell size={18} color="#eab308" />
              <span style={{ position: 'absolute', top: -6, right: -6, background: 'red', fontSize: 9, padding: '1px 4px', borderRadius: 8 }}>12</span>
            </div>
            <div style={{ position: 'relative' }}>
              <Mail size={18} color="#fff" />
              <span style={{ position: 'absolute', top: -6, right: -6, background: 'red', fontSize: 9, padding: '1px 4px', borderRadius: 8 }}>5</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <div style={{ width: 24, height: 24, background: '#444', borderRadius: '50%' }}></div>
              <span style={{ fontSize: 13 }}>Admin ▼</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div style={{ flex: 1, padding: 24, overflowY: 'auto', background: '#0a0a0a' }}>
          
          {/* Today's Summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 'bold', margin: 0 }}>Today's Summary</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 12, color: '#888' }}>{currentTime}</span>
              <button style={{ background: '#222', border: '1px solid #333', color: '#fff', padding: '6px 12px', borderRadius: 4, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <RefreshCw size={12} /> Refresh
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
            {SUMMARY_CARDS.map((card, i) => (
              <div key={i} style={{ background: '#111', border: '1px solid #222', borderRadius: 8, padding: 16, flex: '1 1 150px', minWidth: 140, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontSize: 12, color: '#888' }}>{card.title}</span>
                  {card.icon}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                  <span style={{ fontSize: 24, fontWeight: 'bold' }}>{card.value}</span>
                  <span style={{ fontSize: 12, color: '#888' }}>{card.unit}</span>
                </div>
                <span style={{ fontSize: 11, color: card.subColor }}>{card.sub}</span>
              </div>
            ))}
          </div>

          {/* Live Matches List */}
          <div style={{ background: '#111', border: '1px solid #222', borderRadius: 8, padding: 20 }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 16, fontWeight: 'bold', margin: 0 }}>Live Matches List</h3>
              <div style={{ display: 'flex', gap: 12, fontSize: 12, fontWeight: 'bold' }}>
                <span style={{ color: '#888' }}>Total <span style={{ color: '#fff' }}>12</span></span>
                <span style={{ color: '#ef4444' }}>Live 10</span>
                <span style={{ color: '#eab308' }}>Paused 1</span>
                <span style={{ color: '#3b82f6' }}>Calculating 1</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
              <select style={{ background: '#000', border: '1px solid #333', color: '#fff', padding: '8px 12px', borderRadius: 4, fontSize: 13, outline: 'none', width: 160 }}>
                <option>All Games</option>
              </select>
              <select style={{ background: '#000', border: '1px solid #333', color: '#fff', padding: '8px 12px', borderRadius: 4, fontSize: 13, outline: 'none', width: 160 }}>
                <option>All Statuses</option>
              </select>
              <div style={{ flex: 1, display: 'flex' }}>
                <input type="text" placeholder="Search match name / nickname" style={{ flex: 1, background: '#000', border: '1px solid #333', borderRight: 'none', color: '#fff', padding: '8px 12px', borderRadius: '4px 0 0 4px', fontSize: 13, outline: 'none' }} />
                <button style={{ background: '#222', border: '1px solid #333', color: '#fff', padding: '0 20px', borderRadius: '0 4px 4px 0', fontSize: 13, cursor: 'pointer', fontWeight: 'bold' }}>Search</button>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ color: '#888', borderBottom: '1px solid #333', textAlign: 'left' }}>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal' }}>No.</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal' }}>Game</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal' }}>Match Name</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal', textAlign: 'right' }}>Player A</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal', textAlign: 'center', width: 40 }}></th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal' }}>Player B</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal' }}>Status</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal' }}>Start Time</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal' }}>Elapsed</th>
                  <th style={{ padding: '12px 8px', fontWeight: 'normal', textAlign: 'center' }}>Manage</th>
                </tr>
              </thead>
              <tbody>
                {MATCHES.map((match) => (
                  <tr key={match.id} style={{ borderBottom: '1px solid #222' }}>
                    <td style={{ padding: '12px 8px' }}>{match.id}</td>
                    <td style={{ padding: '12px 8px', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ background: '#1e3a8a', color: '#93c5fd', padding: '2px 6px', borderRadius: 4, fontSize: 10, fontWeight: 'bold' }}>{match.game}</span>
                      {match.gameFull}
                    </td>
                    <td style={{ padding: '12px 8px' }}>{match.name}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'right' }}>{match.playerA}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#888', fontSize: 10 }}>VS</td>
                    <td style={{ padding: '12px 8px' }}>{match.playerB}</td>
                    <td style={{ padding: '12px 8px' }}>
                      <span style={{
                        background: match.status === 'Live' ? '#dc2626' : match.status === 'Paused' ? '#d97706' : '#2563eb',
                        color: '#fff', padding: '4px 10px', borderRadius: 4, fontSize: 11, fontWeight: 'bold'
                      }}>
                        {match.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px 8px', color: '#aaa' }}>{match.start}</td>
                    <td style={{ padding: '12px 8px' }}>{match.elapsed}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center' }}>
                      <button style={{ background: '#222', border: '1px solid #444', color: '#fff', padding: '4px 12px', borderRadius: 4, fontSize: 11, cursor: 'pointer' }}>
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24, gap: 4 }}>
              {['<', '1', '2', '3', '>'].map((page, i) => (
                <button key={i} style={{
                  background: page === '1' ? '#eab308' : '#222',
                  color: page === '1' ? '#000' : '#fff',
                  border: 'none', borderRadius: 4, width: 28, height: 28,
                  fontSize: 12, fontWeight: 'bold', cursor: 'pointer'
                }}>
                  {page}
                </button>
              ))}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
