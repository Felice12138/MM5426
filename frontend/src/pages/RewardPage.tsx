import { useState, useEffect } from 'react';
import { useTxStore } from '../stores/txStore';
import { mockRewardService } from '../services/contracts/mock/RewardService';
import TxFeedback from '../components/TxFeedback';
import type { RewardHistoryItem } from '../types/reward';
import './RewardPage.css';

export default function RewardPage() {
  const { setTx, reset: resetTx } = useTxStore();

  const [rewardHistory, setRewardHistory] = useState<RewardHistoryItem[]>([]);

  const [rewardForm, setRewardForm] = useState({
    recipientWallet: '0x742d35Cc6634C0532925a3b844Bc454e4438f3a',
    contributionProofHash: '0x4d8e1c07f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8',
    amount: '100',
  });

  useEffect(() => {
    const loadHistory = async () => {
      const result = await mockRewardService.listRewardHistory();
      if (result.code === 200 && result.data) {
        setRewardHistory(result.data.items);
      }
    };
    loadHistory();
  }, []);

  const handleDistribute = async () => {
    resetTx();
    setTx({ status: 'awaiting_signature', contractName: 'Reward', functionName: 'distributeReward', demoMode: true });

    setTx({ status: 'pending', demoMode: true });

    const amountWei = (BigInt(rewardForm.amount) * BigInt(10 ** 18)).toString();

    const result = await mockRewardService.distributeReward({
      recipientWallet: rewardForm.recipientWallet,
      contributionProofHash: rewardForm.contributionProofHash,
      amount: amountWei,
    });

    if (result.code === 200 && result.data) {
      setTx({
        status: 'success',
        txHash: result.data.txHash,
        explorerUrl: null,
        demoMode: true,
      });

      const historyResult = await mockRewardService.listRewardHistory();
      if (historyResult.code === 200 && historyResult.data) {
        setRewardHistory(historyResult.data.items);
      }
    } else {
      setTx({ status: 'failed', errorMessage: result.message, demoMode: true });
    }
  };

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}…${addr.slice(-4)}`;

  const formatTimestamp = (ts: number) => {
    return new Date(ts * 1000).toLocaleDateString('en-US');
  };

  return (
    <div>
      <h1 className="page-title">Reward</h1>
      <p className="page-desc">Distribute $PET tokens for verified data contributions. Admin persona required.</p>

      <TxFeedback />

      <div className="grid-2">
        <div className="card">
          <h2>Distribute Reward</h2>
          <div className="form-group">
            <label>Recipient Wallet</label>
            <input
              type="text"
              className="mono"
              value={rewardForm.recipientWallet}
              onChange={(e) => setRewardForm({ ...rewardForm, recipientWallet: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Contribution Proof Hash</label>
            <input
              type="text"
              className="mono"
              value={rewardForm.contributionProofHash}
              onChange={(e) => setRewardForm({ ...rewardForm, contributionProofHash: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Reward Amount ($PET)</label>
            <input
              type="number"
              value={rewardForm.amount}
              onChange={(e) => setRewardForm({ ...rewardForm, amount: e.target.value })}
            />
          </div>
          <button type="button" className="btn-primary" style={{ marginTop: 0 }} onClick={handleDistribute}>
            Distribute Reward
          </button>
        </div>

        <div className="card">
          <h2>About $PET Rewards</h2>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: '1.7' }}>
            Pet owners who allow anonymized data for research may receive $PET tokens after off-chain contribution review. Rewards
            are recorded on-chain via the Reward contract.
          </p>
          <p style={{ fontSize: '13px', color: 'var(--color-demo)', marginTop: '16px', fontWeight: '500' }}>
            Demo Persona: Platform Admin — not on-chain role enforcement.
          </p>
        </div>
      </div>

      <div className="card">
        <h2>Reward History</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Recipient</th>
              <th>Amount</th>
              <th>Proof Hash</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rewardHistory.map((item, idx) => (
              <tr key={idx}>
                <td className="mono">{formatAddress(item.recipientWallet)}</td>
                <td>
                  {item.amountDisplay} {item.symbol}
                </td>
                <td className="mono">{formatAddress(item.contributionProofHash)}</td>
                <td>{formatTimestamp(item.distributedAt)}</td>
                <td>
                  <span className="badge badge-active">Confirmed</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
