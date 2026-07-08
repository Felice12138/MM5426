import { useWalletStore } from '../stores/walletStore';
import './DemoModeBanner.css';

export default function DemoModeBanner() {
  const demoMode = useWalletStore((state) => state.demoMode);

  if (!demoMode) return null;

  return (
    <div className="demo-banner">
      <strong>Demo Mode</strong> — Simulated data. Transactions are not written on-chain.
    </div>
  );
}
