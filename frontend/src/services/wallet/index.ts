import { DemoWalletAdapter } from './DemoWalletAdapter';

const useMock = import.meta.env.VITE_USE_MOCK === 'true';

export const walletAdapter = useMock ? new DemoWalletAdapter() : new DemoWalletAdapter();
