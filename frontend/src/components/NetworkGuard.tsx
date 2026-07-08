import { useWalletStore } from '../stores/walletStore';
import './NetworkGuard.css';

interface NetworkGuardProps {
  chainName?: string;
  isTargetNetwork?: boolean;
}

export default function NetworkGuard({ chainName = 'PowerBlocks', isTargetNetwork = true }: NetworkGuardProps) {
  const demoMode = useWalletStore((state) => state.demoMode);

  if (isTargetNetwork || demoMode) return null;

  return (
    <div className="network-guard">
      <div className="network-guard-icon">⚠️</div>
      <div>
        <div className="network-guard-title">Wrong Network</div>
        <div className="network-guard-message">Please switch to {chainName} network</div>
      </div>
    </div>
  );
}
