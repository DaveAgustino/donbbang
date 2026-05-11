import { create } from 'zustand';

export interface UserData {
  username: string;
  nickname: string;
  selectedGames: string[];
}

interface AuthStore {
  signUpOpen: boolean;
  openSignUp: () => void;
  closeSignUp: () => void;
  user: UserData | null;
  login: (data: UserData) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  signUpOpen: false,
  openSignUp: () => set({ signUpOpen: true }),
  closeSignUp: () => set({ signUpOpen: false }),
  user: null,
  login: (data) => set({ user: data, signUpOpen: false }),
  logout: () => set({ user: null }),
}));

