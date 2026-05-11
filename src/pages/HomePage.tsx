import React, { useState, useEffect } from 'react';
import { Swords, Users, MessageSquare, Bell, Headset, HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import GameThumbnail from '../components/ui/GameThumbnail';

const HERO_IMAGES = [
  '/hero_banner.png',
  '/hero_banner.png',
  '/hero_banner.png'
];

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '16px 20px', gap: 16 }}>
      {/* Hero Banner Carousel */}
      <div style={{
        position: 'relative', height: 210, borderRadius: 8, overflow: 'hidden',
        border: '1px solid var(--border)', background: '#050505'
      }}>
        <div style={{
          display: 'flex', width: '100%', height: '100%',
          transform: `translateX(-${currentSlide * 100}%)`, transition: 'transform 0.5s ease-in-out'
        }}>
          {HERO_IMAGES.map((img, index) => (
            <div key={index} style={{
              width: '100%', height: '100%', flexShrink: 0,
              backgroundImage: `url('${img}')`, backgroundSize: 'cover',
              backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
            }} />
          ))}
        </div>

        {/* Carousel Controls */}
        <button 
          onClick={() => setCurrentSlide(p => (p === 0 ? HERO_IMAGES.length - 1 : p - 1))}
          style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => setCurrentSlide(p => (p + 1) % HERO_IMAGES.length)}
          style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ChevronRight size={20} />
        </button>

        {/* Carousel Dots */}
        <div style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
          {HERO_IMAGES.map((_, idx) => (
            <button key={idx} onClick={() => setCurrentSlide(idx)} style={{
              width: currentSlide === idx ? 24 : 8, height: 8, borderRadius: 4,
              background: currentSlide === idx ? 'var(--accent)' : 'rgba(255,255,255,0.3)',
              border: 'none', cursor: 'pointer', transition: 'all 0.3s'
            }} />
          ))}
        </div>
      </div>

      {/* Quick Links Bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '8px 16px', background: 'transparent', border: '1px solid var(--border)', borderRadius: 8
      }}>
        {[
          { icon: <Swords size={18} color="var(--text-muted)" />, title: 'Join Live Match', sub: 'Jump into action' },
          { icon: <Users size={18} color="var(--text-muted)" />, title: 'Find / Recruit', sub: 'Team Members' },
          { icon: <MessageSquare size={18} color="var(--text-muted)" />, title: 'Community', sub: 'Discussions' },
          { icon: <Bell size={18} color="var(--text-muted)" />, title: 'Latest', sub: 'Announcements' },
          { icon: <Headset size={18} color="var(--text-muted)" />, title: 'Customer Support', sub: 'Help & Support' },
        ].map((link, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', borderRight: i < 4 ? '1px solid rgba(255,255,255,0.05)' : 'none', flex: 1, justifyContent: 'center' }}>
            {link.icon}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text)' }}>{link.title}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{link.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Enter Match Code */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 16,
        padding: '10px 16px', background: '#000', border: '1px solid var(--accent)', borderRadius: 8,
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', minWidth: 120 }}>Enter Match Code</div>
        <input
          placeholder="Enter your match code (e.g., ABC123)"
          style={{
            flex: 1, background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 4, padding: '8px 12px', fontSize: 11, color: '#fff', outline: 'none',
          }}
        />
        <button className="btn btn-primary" style={{ minWidth: 100, padding: '8px 16px', justifyContent: 'center', fontSize: 12 }}>
          Join Match
        </button>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}>
          <HelpCircle size={18} />
        </button>
      </div>

      {/* Game Categories */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Game Categories</div>
        
        {/* Filters */}
        <div style={{ display: 'flex', gap: 8 }}>
          {['All', 'Strategy (RTS)', 'Fighting', 'Sports', 'FPS'].map(cat => (
            <button
              key={cat}
              style={{
                background: cat === 'All' ? 'var(--accent)' : 'transparent',
                border: '1px solid var(--border)',
                color: cat === 'All' ? '#fff' : 'var(--text-muted)',
                padding: '4px 16px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grids with Borders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          
          <div style={{ display: 'flex', gap: 12 }}>
            {/* RTS */}
            <div style={{ flex: 2, border: '1px solid var(--border)', borderRadius: 8, padding: 12, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#00d2ff', marginBottom: 8 }}>Strategy (RTS)</div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="STARCRAFT REMASTERED" width="100%" height={90} /></div>
                <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="STARCRAFT II" width="100%" height={90} /></div>
                <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="DOTA 2" width="100%" height={90} /></div>
              </div>
            </div>

            {/* Fighting */}
            <div style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 8, padding: 12, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#00d2ff', marginBottom: 8 }}>Fighting</div>
              <div style={{ display: 'flex' }}>
                <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="TEKKEN 7" width="100%" height={90} /></div>
              </div>
            </div>
          </div>

          {/* FPS */}
          <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 12, minWidth: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#00d2ff', marginBottom: 8 }}>FPS</div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="SUDDEN ATTACK" width="100%" height={90} /></div>
              <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="OVERWATCH 2" width="100%" height={90} /></div>
              <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="VALORANT" width="100%" height={90} /></div>
              <div style={{ flex: 1, minWidth: 0 }}><GameThumbnail game="COUNTER STRIKE 2" width="100%" height={90} /></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomePage;
