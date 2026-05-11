import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy login
    if (username && password) {
      navigate('/admin');
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#050505', color: '#fff', fontFamily: 'sans-serif'
    }}>
      <div style={{
        width: 400, padding: 40, background: '#111', border: '1px solid #222',
        borderRadius: 12, display: 'flex', flexDirection: 'column', gap: 32,
        boxShadow: '0 10px 40px rgba(0,0,0,0.8)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <img src="/logo.png" alt="DONBBANG Admin" style={{ height: 48 }} />
          <span style={{ fontSize: 24, fontWeight: 'bold', color: '#eee' }}>Admin System</span>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 13, color: '#888', fontWeight: 600 }}>Administrator ID</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              style={{
                background: '#000', border: '1px solid #333', padding: '14px 16px',
                borderRadius: 6, color: '#fff', fontSize: 14, outline: 'none',
                transition: 'border-color 0.2s'
              }}
              placeholder="Enter your admin ID"
              required
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 13, color: '#888', fontWeight: 600 }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{
                background: '#000', border: '1px solid #333', padding: '14px 16px',
                borderRadius: 6, color: '#fff', fontSize: 14, outline: 'none',
                transition: 'border-color 0.2s'
              }}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: 12, padding: 16, background: '#da292e',
              color: '#fff', border: 'none', borderRadius: 6, fontSize: 15,
              fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.2s'
            }}
            onMouseOver={e => e.currentTarget.style.background = '#ff3333'}
            onMouseOut={e => e.currentTarget.style.background = '#da292e'}
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
