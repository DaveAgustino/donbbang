import React from 'react';
import { User, Lock, Send, LogOut } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import LiveChat from '../ui/LiveChat';
import { useAuthStore } from '../../store/useAuthStore';

const LeftSidebar: React.FC = () => {
  const location = useLocation();
  const { openSignUp, user, logout } = useAuthStore();

  return (
    <aside style={{
      width: 220, flexShrink: 0,
      background: 'var(--bg)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      height: '100%', overflowY: 'auto',
    }}>
      {/* Profile or Login Section */}
      <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--border)' }}>
        {user ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Logged in Profile */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--surface-3)', border: '2px solid var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <User size={24} color="#fff" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{user.nickname}</span>
                  <Link to="/mypage" style={{ fontSize: 10, background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, color: 'var(--text)', border: '1px solid var(--border)', textDecoration: 'none' }}>
                    My Page
                  </Link>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Lv. 5 <span style={{ marginLeft: 6 }}>Exp. 76%</span></div>
                <div style={{ width: '100%', height: 4, background: 'var(--surface-3)', borderRadius: 2, marginTop: 4 }}>
                  <div style={{ width: '76%', height: '100%', background: 'var(--accent)', borderRadius: 2 }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Donbbang Points</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent)', display: 'flex', alignItems: 'baseline', gap: 4 }}>
                350,000P
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Event Gauge</div>
              <div style={{ width: '100%', height: 4, background: 'var(--surface-3)', borderRadius: 2 }}>
                <div style={{ width: '40%', height: '100%', background: 'var(--gold)', borderRadius: 2 }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-primary" style={{ flex: 1, padding: '6px 0', fontSize: 12, justifyContent: 'center' }}>Charge</button>
              <button className="btn btn-outline" style={{ flex: 1, padding: '6px 0', fontSize: 12, justifyContent: 'center' }}>Exchange</button>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center' }}>
               <button onClick={logout} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: 10, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                 <LogOut size={12} /> Logout
               </button>
            </div>
          </div>
        ) : (
          <div style={{
            border: '1px solid var(--border)', borderRadius: 8, padding: 16,
            display: 'flex', flexDirection: 'column', gap: 12,
          }}>
            {/* Inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ position: 'relative' }}>
                <User size={14} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: 10 }} />
                <input
                  id="left-sidebar-username"
                  placeholder="Username"
                  style={{
                    width: '100%', background: 'transparent', border: '1px solid var(--border)',
                    borderRadius: 6, padding: '8px 12px 8px 34px', fontSize: 12, color: '#fff', outline: 'none',
                  }}
                />
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={14} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: 10 }} />
                <input
                  id="left-sidebar-password"
                  type="password"
                  placeholder="Password"
                  style={{
                    width: '100%', background: 'transparent', border: '1px solid var(--border)',
                    borderRadius: 6, padding: '8px 12px 8px 34px', fontSize: 12, color: '#fff', outline: 'none',
                  }}
                />
              </div>
            </div>

            <button 
              className="btn btn-primary btn-lg" 
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => {
                const usernameInput = document.getElementById('left-sidebar-username') as HTMLInputElement;
                const passwordInput = document.getElementById('left-sidebar-password') as HTMLInputElement;
                if (usernameInput?.value && passwordInput?.value) {
                  useAuthStore.getState().login({ username: usernameInput.value, nickname: usernameInput.value, selectedGames: [] });
                }
              }}
            >
              Login
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 10 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text)', cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked style={{ accentColor: 'var(--gold)' }} />
                Remember Me
              </label>
              <div style={{ display: 'flex', gap: 6, color: 'var(--text-muted)' }}>
                <span style={{ cursor: 'pointer' }}>Forgot Info</span>
                <span>|</span>
                <span style={{ cursor: 'pointer', color: 'var(--text)' }} onClick={openSignUp}>Sign Up</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Chat */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <LiveChat />
      </div>
    </aside>
  );
};

export default LeftSidebar;
