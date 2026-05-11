import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Live Match', path: '/matches' },
  { label: 'Find Team / Recruit', path: '/recruit' },
  { label: 'Community', path: '/community' },
  { label: 'Info Sharing', path: '/info' },
  { label: 'Announcements', path: '/announcements' },
  { label: 'Support', path: '/support' },
];

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <header style={{
      height: 52, background: '#080808', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', paddingInline: 20, gap: 32,
      position: 'sticky', top: 0, zIndex: 100, flexShrink: 0,
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <img src="/logo.png" alt="DONBBANG" style={{ height: 40 }} />
      </Link>

      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, marginLeft: 20 }}>
        {NAV_LINKS.map(link => {
          const active = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              style={{
                position: 'relative',
                padding: '6px 12px', fontSize: 13, fontWeight: 600,
                color: active ? '#fff' : 'var(--text-muted)',
                background: 'transparent',
                transition: 'color 0.15s',
                whiteSpace: 'nowrap',
              }}
            >
              {link.label}
              {active && (
                <div style={{
                  position: 'absolute', bottom: -12, left: 0, right: 0,
                  height: 3, background: 'var(--accent)', borderRadius: '3px 3px 0 0',
                }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Auth buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <Link to="/admin/login" className="btn btn-outline btn-sm" style={{ padding: '6px 16px', fontSize: 12, textDecoration: 'none' }}>Login</Link>
        <button className="btn btn-outline btn-sm" onClick={useAuthStore.getState().openSignUp} style={{ padding: '6px 16px', fontSize: 12 }}>Sign Up</button>
      </div>
    </header>
  );
};

export default Header;
