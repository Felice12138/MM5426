import { create } from 'zustand';

interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  demoMode: boolean;
  setWallet: (address: string, chainId: number, demoMode: boolean) => void;
  disconnect: () => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  address: null,
  chainId: null,
  isConnected: false,
  demoMode: false,
  setWallet: (address, chainId, demoMode) =>
    set({ address, chainId, isConnected: true, demoMode }),
  disconnect: () =>
    set({ address: null, chainId: null, isConnected: false, demoMode: false }),
}));
