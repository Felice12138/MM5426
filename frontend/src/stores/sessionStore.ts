import { create } from 'zustand';

type DemoPersona = 'owner' | 'ai' | 'vet' | 'insurer' | 'admin';

interface SessionState {
  persona: DemoPersona;
  setPersona: (persona: DemoPersona) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  persona: 'owner',
  setPersona: (persona) => set({ persona }),
}));
