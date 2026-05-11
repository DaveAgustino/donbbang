import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useMatchStore } from '../../store/useMatchStore';
import MatchInfoTab from './MatchInfoTab';
import ParticipantInfoTab from './ParticipantInfoTab';

const MatchModal: React.FC = () => {
  const { modalOpen, selectedMatch, activeTab, joinState, closeModal, setTab, joinMatch } = useMatchStore();

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [closeModal]);

  if (!modalOpen || !selectedMatch) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeModal}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(3px)',
          zIndex: 200,
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: 'fixed',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(820px, 95vw)',
          maxHeight: '90vh',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          zIndex: 201,
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          animation: 'scaleIn 0.25s ease',
          boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
        }}
      >
        {/* Tab Bar */}
        <div style={{
          display: 'flex', alignItems: 'center',
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface-2)',
          padding: '0 16px',
          flexShrink: 0,
        }}>
          {[
            { id: 'info', label: 'MATCH INFO' },
            { id: 'participants', label: 'PARTICIPANTS' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id as 'info' | 'participants')}
              style={{
                padding: '12px 16px', fontSize: 12, fontWeight: 700,
                color: activeTab === tab.id ? 'var(--text)' : 'var(--text-muted)',
                borderBottom: `2px solid ${activeTab === tab.id ? 'var(--accent)' : 'transparent'}`,
                background: 'transparent', letterSpacing: 0.5,
                transition: 'color 0.15s, border-color 0.15s',
              }}
            >
              {tab.label}
            </button>
          ))}
          <div style={{ flex: 1 }} />
          <button
            onClick={closeModal}
            style={{
              color: 'var(--text-muted)', padding: 6, borderRadius: 4,
              transition: 'color 0.15s, background 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.background = 'var(--surface-3)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {activeTab === 'info' ? (
            <MatchInfoTab />
          ) : (
            <ParticipantInfoTab />
          )}
        </div>
      </div>
    </>
  );
};

export default MatchModal;
