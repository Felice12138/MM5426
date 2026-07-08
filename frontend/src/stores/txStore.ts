import { create } from 'zustand';
import type { TxState, TxStatus } from '../types/transaction';

interface TxStoreState extends TxState {
  setTx: (update: Partial<TxState>) => void;
  reset: () => void;
}

const initialState: TxState = {
  status: 'idle',
  contractName: null,
  functionName: null,
  txHash: null,
  explorerUrl: null,
  errorMessage: null,
  demoMode: false,
};

export const useTxStore = create<TxStoreState>((set) => ({
  ...initialState,
  setTx: (update) => set((state) => ({ ...state, ...update })),
  reset: () => set(initialState),
}));
