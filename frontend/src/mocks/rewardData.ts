import type { RewardHistoryItem } from '../types/reward';

export const mockRewardHistory: RewardHistoryItem[] = [
  {
    recipientWallet: '0x742d35Cc6634C0532925a3b844Bc454e4438f3a',
    amount: '1000000000000000000',
    amountDisplay: '1.0',
    symbol: 'PET',
    contributionProofHash: '0x4d8e1c07f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8',
    distributedAt: 1719848400,
    txHash: '0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e',
  },
  {
    recipientWallet: '0x8ba1f0429d881234567890abcdef1234567890ab',
    amount: '500000000000000000',
    amountDisplay: '0.5',
    symbol: 'PET',
    contributionProofHash: '0x7f9a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
    distributedAt: 1719762000,
    txHash: '0x3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4',
  },
  {
    recipientWallet: '0x3c917a1b2c3d4e5f678901234567890abcdef1234',
    amount: '750000000000000000',
    amountDisplay: '0.75',
    symbol: 'PET',
    contributionProofHash: '0x2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3',
    distributedAt: 1719805200,
    txHash: '0x9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0',
  },
];
