import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Volume2, ChevronRight, CheckCircle, Gift } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import GameThumbnail from '../ui/GameThumbnail';

const Field: React.FC<{ label: string; required?: boolean; children: React.ReactNode; helper?: React.ReactNode; error?: string }> = ({ label, required, children, helper, error }) => (
  <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 14 }}>
    <div style={{ display: 'flex', alignItems: 'flex-start' }}>
      <div style={{ width: 130, fontSize: 12, fontWeight: 600, color: '#fff', flexShrink: 0, marginTop: 10 }}>
        {label}
      </div>
      <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', gap: 8, position: 'relative' }}>
          {children}
          {required && (
            <span style={{ position: 'absolute', right: 12, top: 10, color: 'var(--accent)', fontSize: 16, lineHeight: 1, pointerEvents: 'none' }}>*</span>
          )}
        </div>
        {error ? (
          <div style={{ fontSize: 10, color: 'var(--accent)', marginTop: 2 }}>{error}</div>
        ) : helper ? (
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{helper}</div>
        ) : null}
      </div>
    </div>
  </div>
);

const inputStyle = (error?: boolean): React.CSSProperties => ({
  flex: 1, background: 'var(--bg)', border: `1px solid ${error ? 'var(--accent)' : 'var(--border)'}`,
  borderRadius: 6, padding: '10px 14px', fontSize: 12, color: '#fff', outline: 'none',
  width: '100%',
});

const actionBtnStyle: React.CSSProperties = {
  background: 'var(--surface-3)', border: '1px solid var(--border)',
  borderRadius: 6, padding: '0 14px', fontSize: 11, color: '#fff',
  cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', justifyContent: 'center',
};

const GAMES = [
  { id: 'lol', name: 'League of Legends' },
  { id: 'pubg', name: 'PUBG' },
  { id: 'valorant', name: 'VALORANT' },
  { id: 'ow2', name: 'Overwatch 2' },
  { id: 'sa', name: 'Sudden Attack' },
  { id: 'fifa', name: 'FIFA Online 4' },
  { id: 'lostark', name: 'Lost Ark' },
  { id: 'dnf', name: 'Dungeon & Fighter' },
  { id: 'maple', name: 'MapleStory' },
  { id: 'other', name: 'Other Games' },
];

const SignUpModal: React.FC = () => {
  const { signUpOpen, closeSignUp, login } = useAuthStore();
  const [step, setStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    username: '', password: '', confirmPassword: '', nickname: '', email: '', phone: '', code: '', captcha: '',
    selectedGames: [] as string[], rank: '', position: '', playTime: '', playStyle: '', aboutMe: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (signUpOpen) {
      setStep(1);
      setFormData({ username: '', password: '', confirmPassword: '', nickname: '', email: '', phone: '', code: '', captcha: '', selectedGames: [], rank: '', position: '', playTime: '', playStyle: '', aboutMe: '' });
      setErrors({});
    }
  }, [signUpOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSignUp();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [closeSignUp]);

  const handleChange = (field: string, val: string) => {
    setFormData(prev => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleNextStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.username) newErrors.username = 'Username is required.';
    if (!formData.password || formData.password.length < 10) newErrors.password = 'Password must be at least 10 characters long.';
    if (!formData.confirmPassword || formData.confirmPassword !== formData.password) newErrors.confirmPassword = 'Passwords do not match.';
    if (!formData.nickname || formData.nickname.length < 2 || formData.nickname.length > 12) newErrors.nickname = 'Nickname must be 2-12 characters.';
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Valid email is required.';
    if (!formData.phone) newErrors.phone = 'Phone number is required.';
    if (!formData.code) newErrors.code = 'Verification code is required.';
    if (formData.captcha !== '822415') newErrors.captcha = 'Captcha code is incorrect.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setStep(2);
    }
  };

  const handleNextStep2 = () => {
    setStep(3); // Game info validation is optional based on screenshot
  };

  const toggleGame = (id: string) => {
    setFormData(prev => {
      if (prev.selectedGames.includes(id)) {
        return { ...prev, selectedGames: prev.selectedGames.filter(g => g !== id) };
      }
      if (prev.selectedGames.length < 5) {
        return { ...prev, selectedGames: [...prev.selectedGames, id] };
      }
      return prev;
    });
  };

  if (!signUpOpen) return null;

  return (
    <>
      <div onClick={closeSignUp} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(3px)', zIndex: 300, animation: 'fadeIn 0.2s ease' }} />
      <div style={{
        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '90%', maxWidth: step === 3 ? 440 : 560, maxHeight: '90vh',
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
        zIndex: 301, display: 'flex', flexDirection: 'column',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6)', animation: 'scaleIn 0.25s ease',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>Sign Up</span>
          <button onClick={closeSignUp} style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Stepper */}
        {step < 3 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 0', gap: 12, flexShrink: 0 }}>
            {[
              { num: 1, label: 'Basic Info' },
              { num: 2, label: 'Game Info' },
              { num: 3, label: 'Complete' },
            ].map((s, i) => (
              <React.Fragment key={s.num}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: step >= s.num ? 'var(--accent)' : 'var(--surface-3)',
                    color: step >= s.num ? '#fff' : 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700,
                  }}>{s.num}</div>
                  <span style={{ fontSize: 12, fontWeight: step >= s.num ? 600 : 400, color: step >= s.num ? '#fff' : 'var(--text-muted)' }}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && <div style={{ width: 40, height: 1, background: 'var(--border)' }} />}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Content */}
        <div style={{ padding: step === 3 ? '32px 28px' : '0 32px 20px 32px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column' }}>
          
          {step === 1 && (
            <>
              <Field label="Username" required error={errors.username}>
                <input value={formData.username} onChange={e => handleChange('username', e.target.value)} placeholder="Enter username" style={inputStyle(!!errors.username)} />
              </Field>
              <Field label="Password" required helper="- Must be at least 10 characters long." error={errors.password}>
                <input type="password" value={formData.password} onChange={e => handleChange('password', e.target.value)} placeholder="Enter password" style={inputStyle(!!errors.password)} />
              </Field>
              <Field label="Confirm Password" required error={errors.confirmPassword}>
                <input type="password" value={formData.confirmPassword} onChange={e => handleChange('confirmPassword', e.target.value)} placeholder="Confirm password" style={inputStyle(!!errors.confirmPassword)} />
              </Field>
              <Field label="Nickname" required helper="- Must be 2-12 characters (letters, numbers, underscores only)" error={errors.nickname}>
                <input value={formData.nickname} onChange={e => handleChange('nickname', e.target.value)} placeholder="Enter nickname" style={inputStyle(!!errors.nickname)} />
              </Field>

              <div style={{ height: 1, background: 'var(--border)', margin: '20px 0' }} />

              <Field label="Email" required error={errors.email}>
                <input value={formData.email} onChange={e => handleChange('email', e.target.value)} placeholder="Enter email" style={inputStyle(!!errors.email)} />
              </Field>
              <Field label="Phone Number" required error={errors.phone}>
                <input value={formData.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="Enter phone number" style={inputStyle(!!errors.phone)} />
                <button style={actionBtnStyle}>Send Verification</button>
              </Field>
              <Field label="Verification Code" required error={errors.code}>
                <input value={formData.code} onChange={e => handleChange('code', e.target.value)} placeholder="Enter verification code" style={inputStyle(!!errors.code)} />
                <button style={{ ...actionBtnStyle, width: 112 }}>Verify</button>
              </Field>
              <Field label="Referral Code">
                <input placeholder="Enter referral code (optional)" style={inputStyle(false)} />
              </Field>
              <Field label="Captcha" required error={errors.captcha}>
                <div style={{ display: 'flex', alignItems: 'stretch', flex: 1, gap: 8 }}>
                  <div style={{ background: '#0a0a0c', border: '1px solid var(--border)', borderRadius: 6, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', minWidth: 100 }}>
                    <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, #fff 2px, #fff 4px)' }} />
                    <span style={{ fontFamily: 'cursive', fontSize: 24, fontWeight: 'bold', color: '#fff', transform: 'skewX(-10deg)', letterSpacing: 2, position: 'relative', zIndex: 1, filter: 'blur(0.5px)' }}>822415</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center' }}>
                    <button style={{ background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', padding: 2 }}><Volume2 size={14} /></button>
                    <button style={{ background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', padding: 2 }}><RefreshCw size={14} /></button>
                  </div>
                  <div style={{ flex: 1, position: 'relative' }}>
                    <input value={formData.captcha} onChange={e => handleChange('captcha', e.target.value)} placeholder="Enter the code" style={inputStyle(!!errors.captcha)} />
                  </div>
                </div>
              </Field>
              <button className="btn btn-primary btn-lg" onClick={handleNextStep1} style={{ width: '100%', justifyContent: 'center', marginTop: 12, padding: '14px 0', fontSize: 14, gap: 8 }}>
                Next Step <ChevronRight size={16} />
              </button>
            </>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Please enter the games you mainly play!</h3>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>This information will be used to provide personalized services.</p>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Select Your Main Games <span style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 400 }}>(Up to 5)</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
                  {GAMES.map(g => {
                    const active = formData.selectedGames.includes(g.id);
                    return (
                      <div key={g.id} onClick={() => toggleGame(g.id)} style={{
                        border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                        borderRadius: 6, padding: '12px 4px', background: 'var(--bg)',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                        cursor: 'pointer', position: 'relative'
                      }}>
                        <div style={{ height: 32, display: 'flex', alignItems: 'center' }}>
                          <span style={{ fontSize: 20 }}>🎮</span> {/* Placeholder icon */}
                        </div>
                        <div style={{ fontSize: 10, textAlign: 'center', lineHeight: 1.2, height: 24 }}>{g.name}</div>
                        <div style={{
                          width: 14, height: 14, borderRadius: 2,
                          border: `1px solid ${active ? 'var(--accent)' : 'var(--text-muted)'}`,
                          background: active ? 'var(--accent)' : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          {active && <span style={{ color: '#fff', fontSize: 10 }}>✓</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Highest Rank in Main Game <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span></label>
                  <select style={{ ...inputStyle(false), appearance: 'none' }}>
                    <option>Select Rank</option>
                    <option>Diamond IV</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Preferred Position <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span></label>
                  <select style={{ ...inputStyle(false), appearance: 'none' }}>
                    <option>Select Position</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Preferred Play Time <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span></label>
                  <select style={{ ...inputStyle(false), appearance: 'none' }}>
                    <option>Select Time</option>
                    <option>Evening (6 PM - 12 AM)</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Play Style <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span></label>
                  <select style={{ ...inputStyle(false), appearance: 'none' }}>
                    <option>Select Style</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>About Me <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span></label>
                <div style={{ position: 'relative' }}>
                  <textarea 
                    placeholder="Tell us about yourself! (Max 100 characters)" 
                    maxLength={100}
                    value={formData.aboutMe}
                    onChange={e => handleChange('aboutMe', e.target.value)}
                    style={{ ...inputStyle(false), height: 80, resize: 'none' }} 
                  />
                  <div style={{ position: 'absolute', bottom: 10, right: 12, fontSize: 10, color: 'var(--text-muted)' }}>
                    {formData.aboutMe.length} / 100
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button className="btn btn-outline btn-lg" onClick={() => setStep(1)} style={{ flex: 1, justifyContent: 'center', background: 'var(--bg)' }}>
                  Back
                </button>
                <button className="btn btn-primary btn-lg" onClick={handleNextStep2} style={{ flex: 2, justifyContent: 'center' }}>
                  Next Step <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'transparent',
                border: '4px solid var(--gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
                boxShadow: '0 0 32px rgba(245,166,35,0.4)',
                animation: 'pulse-red 2s infinite',
              }}>
                <CheckCircle size={40} color="var(--gold)" strokeWidth={3} />
              </div>

              {/* Confetti dots */}
              <div style={{ position: 'relative', height: 0 }}>
                {['#e8192c','#f5a623','#00c853','#4a90e2','#9b59b6','#ff6b00'].map((color, i) => (
                  <div key={i} style={{
                    position: 'absolute', top: -60 + Math.sin(i) * 20, left: `${15 + i * 13}%`,
                    width: 8, height: 8, borderRadius: 2, background: color,
                    animation: `confettiFall ${1 + i * 0.2}s ease-out ${i * 0.1}s infinite`,
                    transform: `rotate(${i * 45}deg)`,
                  }} />
                ))}
              </div>

              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, letterSpacing: 1, marginBottom: 4 }}>
                SIGN-UP COMPLETED!
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--gold)', marginBottom: 12 }}>
                CONGRATULATIONS!
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 24 }}>
                You can now enjoy all of Donbbang's amazing features.
              </p>

              {/* Reward box */}
              <div style={{
                background: 'var(--surface-2)', border: '1px solid var(--border)',
                borderRadius: 10, padding: '16px 20px', marginBottom: 24,
                display: 'flex', alignItems: 'center', gap: 14,
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 8,
                  background: 'linear-gradient(135deg, var(--accent), var(--gold))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, boxShadow: '0 4px 12px rgba(232,25,44,0.3)',
                }}>
                  <Gift size={26} color="#fff" />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>NEW MEMBER REWARD</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    You've received <span style={{ color: 'var(--gold)', fontWeight: 700 }}>5,000P</span>!
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>
                    Check My Page {'>'} Points to view your reward.
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button className="btn btn-primary btn-lg" onClick={closeSignUp} style={{ width: '100%', justifyContent: 'center', fontSize: 14 }}>
                  Go to Login
                </button>
                <button className="btn btn-outline btn-lg" onClick={() => login({ username: formData.username, nickname: formData.nickname, selectedGames: formData.selectedGames })} style={{ width: '100%', justifyContent: 'center', fontSize: 14 }}>
                  Go to Homepage
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SignUpModal;
