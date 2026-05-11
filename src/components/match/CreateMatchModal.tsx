import React, { useState, useEffect } from 'react';
import { X, ChevronRight, CheckCircle, Clock } from 'lucide-react';
import { useMatchStore } from '../../store/useMatchStore';

const Field: React.FC<{ label: string; optional?: boolean; children: React.ReactNode }> = ({ label, optional, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
    <label style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>
      {label} {optional && <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span>}
    </label>
    {children}
  </div>
);

const inputStyle: React.CSSProperties = {
  background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 6,
  padding: '10px 14px', fontSize: 12, color: '#fff', outline: 'none', width: '100%'
};

const Switch: React.FC<{ checked: boolean; onChange: () => void; label: string; subtext?: string; children?: React.ReactNode }> = ({ checked, onChange, label, subtext, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
    <div style={{ fontSize: 11, fontWeight: 600 }}>{label}</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div 
        onClick={onChange}
        style={{
          width: 36, height: 20, borderRadius: 10, cursor: 'pointer', position: 'relative',
          background: checked ? 'var(--accent)' : 'var(--surface-3)', transition: 'background 0.2s'
        }}
      >
        <div style={{
          position: 'absolute', top: 2, left: checked ? 18 : 2, width: 16, height: 16,
          borderRadius: '50%', background: '#fff', transition: 'left 0.2s'
        }} />
      </div>
      {children}
    </div>
    {subtext && <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.4 }}>{subtext}</div>}
  </div>
);

const CreateMatchModal: React.FC = () => {
  const { createMatchOpen, closeCreateMatch, createMatchState, submitCreateMatch, resetCreateState } = useMatchStore();
  const [format, setFormat] = useState('bo3');
  
  const [toggles, setToggles] = useState({
    openMatch: true, autoCode: true, resultVer: true, reportAbuse: true
  });

  useEffect(() => {
    if (createMatchOpen) resetCreateState();
  }, [createMatchOpen, resetCreateState]);

  if (!createMatchOpen) return null;

  const isOverlay = createMatchState === 'matchmaking' || createMatchState === 'created';
  const isComplete = createMatchState === 'complete';

  return (
    <>
      <div onClick={closeCreateMatch} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', zIndex: 400, animation: 'fadeIn 0.2s ease' }} />
      <div style={{
        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '90%', maxWidth: 700, maxHeight: '90vh', background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 12, zIndex: 401, display: 'flex', flexDirection: 'column',
        boxShadow: '0 24px 64px rgba(0,0,0,0.8)', animation: 'scaleIn 0.25s ease', overflow: 'hidden'
      }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)', flexShrink: 0, zIndex: 2 }}>
          <span style={{ fontSize: 16, fontWeight: 700 }}>Create Match</span>
          <button onClick={closeCreateMatch} style={{ color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
        </div>

        {/* Form Body */}
        <div style={{ padding: '24px 32px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 32, opacity: isOverlay ? 0.3 : 1, filter: isOverlay ? 'blur(2px)' : 'none', transition: 'all 0.3s' }}>
          
          {/* 1. Basic Info */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>1. Basic Information</div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
              <div style={{ flex: 1.5 }}>
                <Field label="Game">
                  <select style={{ ...inputStyle, appearance: 'none', background: 'var(--surface-2) url("data:image/svg+xml;utf8,<svg fill=\'%23fff\' height=\'24\' viewBox=\'0 0 24 24\' width=\'24\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M7 10l5 5 5-5z\'/></svg>") no-repeat right 8px center' }}>
                    <option>OVERWATCH 2</option>
                  </select>
                </Field>
              </div>
              <div style={{ flex: 1 }}>
                <Field label="Match Type">
                  <select style={{ ...inputStyle, appearance: 'none' }}>
                    <option>1:1 Duel</option>
                  </select>
                </Field>
              </div>
              <div style={{ flex: 2 }}>
                <Field label="Match Title">
                  <input placeholder="Enter match title (max 30 characters)" style={inputStyle} defaultValue={isComplete ? "Epic 1v1 Showdown" : ""} readOnly={isComplete} />
                </Field>
              </div>
            </div>
            <Field label="Match Description" optional>
              <div style={{ position: 'relative' }}>
                <textarea placeholder="Enter a description for the match (max 200 characters)" style={{ ...inputStyle, height: 80, resize: 'none' }} defaultValue={isComplete ? "Let's have a fair and exciting match!" : ""} readOnly={isComplete} />
                <div style={{ position: 'absolute', bottom: 10, right: 12, fontSize: 10, color: 'var(--text-muted)' }}>{isComplete ? '36 / 200' : '0 / 200'}</div>
              </div>
            </Field>
          </div>

          {/* 2. Match Settings */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>2. Match Settings</div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
              <Field label="Map Selection">
                <select style={{ ...inputStyle, appearance: 'none' }} defaultValue="Kings Row" disabled={isComplete}>
                  <option>Select map</option>
                  <option value="Kings Row">King's Row</option>
                </select>
              </Field>
              <Field label="Best of (Max Rank)">
                <select style={{ ...inputStyle, appearance: 'none' }} disabled={isComplete}>
                  <option>Select rank</option>
                  <option>No Rank Limit</option>
                </select>
              </Field>
            </div>
            
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 8 }}>Match Format</div>
              <div style={{ display: 'flex', gap: 16 }}>
                {[
                  { id: 'bo1', title: 'Best of 1', sub: '1 Game' },
                  { id: 'bo3', title: 'Best of 3', sub: 'Win 2 out of 3' },
                  { id: 'bo5', title: 'Best of 5', sub: 'Win 3 out of 5' },
                ].map(f => (
                  <div key={f.id} onClick={() => !isComplete && setFormat(f.id)} style={{
                    flex: 1, padding: '12px 0', border: `1px solid ${format === f.id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 6, background: 'var(--bg)', cursor: isComplete ? 'default' : 'pointer',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: format === f.id ? 'var(--accent)' : '#fff' }}>{f.title}</div>
                    <div style={{ fontSize: 11, color: format === f.id ? 'var(--accent)' : 'var(--text-muted)' }}>{f.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <Field label="Victory Conditions">
              <select style={{ ...inputStyle, appearance: 'none' }} disabled={isComplete}>
                <option>First to reach 3 eliminations</option>
              </select>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>The selected conditions must be achieved to be recognized as a valid victory.</div>
            </Field>
          </div>

          {/* 3. Prize & Participation */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>3. Prize & Participation Settings</div>
            
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
              <div style={{ flex: 1.5 }}>
                <Field label="Prize (P)">
                  <div style={{ display: 'flex', alignItems: 'stretch', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
                    <button style={{ background: 'var(--bg)', border: 'none', width: 36, color: '#fff', fontSize: 16 }} disabled={isComplete}>−</button>
                    <input defaultValue="100,000P" style={{ flex: 1, background: 'var(--surface-2)', border: 'none', borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)', padding: '10px 0', fontSize: 12, color: '#fff', outline: 'none', textAlign: 'center' }} disabled={isComplete} />
                    <button style={{ background: 'var(--bg)', border: 'none', width: 36, color: '#fff', fontSize: 16 }} disabled={isComplete}>+</button>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>My Points: <span style={{ color: 'var(--gold)', fontWeight: 700 }}>125,000P</span></div>
                </Field>
              </div>
              <div style={{ flex: 1 }}>
                 <Field label="Players">
                  <select style={{ ...inputStyle, appearance: 'none' }} disabled={isComplete}><option>2 Players (1 vs 1)</option></select>
                </Field>
              </div>
              <div style={{ flex: 1 }}>
                <Field label="Participant Range">
                  <select style={{ ...inputStyle, appearance: 'none' }} disabled={isComplete}><option>All</option></select>
                </Field>
              </div>
              <div style={{ flex: 1 }}>
                <Field label="Start Time">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}><input type="radio" defaultChecked name="start" disabled={isComplete} /> Start Now</label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}><input type="radio" name="start" disabled={isComplete} /> Schedule</label>
                  </div>
                </Field>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
              <Switch checked={toggles.openMatch} onChange={() => !isComplete && setToggles(p => ({...p, openMatch: !p.openMatch}))} label="Match Type">
                <span style={{ fontSize: 11 }}>Open Match</span>
              </Switch>
              <Switch checked={toggles.autoCode} onChange={() => !isComplete && setToggles(p => ({...p, autoCode: !p.autoCode}))} label="Auto Create Code">
                <div style={{ background: 'var(--surface-3)', padding: '2px 8px', borderRadius: 4, fontSize: 11 }}>A1B2C3</div>
              </Switch>
              <Switch checked={toggles.resultVer} onChange={() => !isComplete && setToggles(p => ({...p, resultVer: !p.resultVer}))} label="Result Verification" subtext="Results must be confirmed by both players." />
              <Switch checked={toggles.reportAbuse} onChange={() => !isComplete && setToggles(p => ({...p, reportAbuse: !p.reportAbuse}))} label="Report Abuse" subtext="Allow participants to report violations." />
            </div>

            <Field label="Additional Notes" optional>
              <div style={{ position: 'relative' }}>
                <textarea placeholder="Enter any additional notes (max 200 characters)" style={{ ...inputStyle, height: 60, resize: 'none' }} defaultValue={isComplete ? "Bring your best! Good luck!" : ""} readOnly={isComplete} />
                <div style={{ position: 'absolute', bottom: 10, right: 12, fontSize: 10, color: 'var(--text-muted)' }}>{isComplete ? '27 / 200' : '0 / 200'}</div>
              </div>
            </Field>

          </div>

          {/* Complete Status Block (Step 4) */}
          {isComplete && (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Match Created</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--surface-2)', padding: 16, borderRadius: 8 }}>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Match ID</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>20240525-0001</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Created</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>2024.05.25 21:30</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Status</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>Recruiting</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Current Players</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>1 / 2</div>
                </div>
                <button className="btn-ghost" style={{ fontSize: 12, color: 'var(--text-muted)' }}>Go to Match Page →</button>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: isComplete ? 'space-between' : 'flex-start', gap: 12, background: 'var(--surface)' }}>
          {isComplete ? (
            <>
              <button className="btn btn-outline" onClick={closeCreateMatch} style={{ flex: 1, justifyContent: 'center' }}>CANCEL</button>
              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>SAVE DRAFT</button>
              <button className="btn btn-primary" onClick={closeCreateMatch} style={{ flex: 1, justifyContent: 'center' }}>MANAGE MATCH</button>
            </>
          ) : (
            <>
              <button className="btn btn-primary btn-lg" onClick={submitCreateMatch} style={{ width: 180, justifyContent: 'center' }}>CREATE MATCH</button>
              <button className="btn btn-outline btn-lg" onClick={closeCreateMatch} style={{ width: 120, justifyContent: 'center' }}>CANCEL</button>
            </>
          )}
        </div>

        {/* Animation Overlays */}
        {isOverlay && (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 10, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,12,0.85)',
          }}>
            <div style={{
              width: 300, height: 160, marginBottom: 20, position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {createMatchState === 'matchmaking' ? (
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
              color: createMatchState === 'matchmaking' ? 'var(--accent)' : '#fff',
              letterSpacing: 1, fontStyle: 'italic', marginBottom: 8,
              animation: createMatchState === 'matchmaking' ? 'glow 2s ease-in-out infinite' : 'none'
            }}>
              {createMatchState === 'matchmaking' ? 'MATCHMAKING...' : 'MATCH CREATED!'}
            </div>
            <div style={{ fontSize: 14, color: '#fff', fontWeight: 500, textAlign: 'center', lineHeight: 1.5 }}>
              {createMatchState === 'matchmaking' ? 'Please wait a moment.' : <>Your match has been<br/>created successfully.</>}
            </div>
          </div>
        )}

      </div>
    </>
  );
};

export default CreateMatchModal;
