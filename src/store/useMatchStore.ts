import { create } from 'zustand';
import type { Match } from '../data/mockData';

type JoinState = 'idle' | 'matchmaking' | 'complete' | 'waiting';
type CreateState = 'idle' | 'matchmaking' | 'created' | 'complete';

interface MatchStore {
  selectedMatch: Match | null;
  modalOpen: boolean;
  activeTab: 'info' | 'participants';
  joinState: JoinState;

  openModal: (match: Match) => void;
  closeModal: () => void;
  setTab: (tab: 'info' | 'participants') => void;
  joinMatch: () => void;
  resetJoin: () => void;

  createMatchOpen: boolean;
  createMatchState: CreateState;
  openCreateMatch: () => void;
  closeCreateMatch: () => void;
  submitCreateMatch: () => void;
  resetCreateState: () => void;
}

export const useMatchStore = create<MatchStore>((set) => ({
  selectedMatch: null,
  modalOpen: false,
  activeTab: 'info',
  joinState: 'idle',

  openModal: (match) => set({ selectedMatch: match, modalOpen: true, activeTab: 'info', joinState: 'idle' }),
  closeModal: () => set({ modalOpen: false, selectedMatch: null, joinState: 'idle' }),
  setTab: (tab) => set({ activeTab: tab }),

  joinMatch: () => {
    set({ joinState: 'matchmaking' });
    setTimeout(() => {
      set({ joinState: 'complete' });
      setTimeout(() => {
        set({ joinState: 'waiting' });
      }, 1800);
    }, 2200);
  },

  resetJoin: () => set({ joinState: 'idle' }),

  createMatchOpen: false,
  createMatchState: 'idle',
  openCreateMatch: () => set({ createMatchOpen: true, createMatchState: 'idle' }),
  closeCreateMatch: () => set({ createMatchOpen: false, createMatchState: 'idle' }),
  
  submitCreateMatch: () => {
    set({ createMatchState: 'matchmaking' });
    setTimeout(() => {
      set({ createMatchState: 'created' });
      setTimeout(() => {
        set({ createMatchState: 'complete' });
      }, 1500);
    }, 2000);
  },

  resetCreateState: () => set({ createMatchState: 'idle' }),
}));
