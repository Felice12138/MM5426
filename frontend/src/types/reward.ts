export interface DistributeRewardInput {
  recipientWallet: string;
  contributionProofHash: string;
  amount: string;
}

export interface DistributeRewardResult {
  recipientWallet: string;
  amount: string;
  amountDisplay: string;
  symbol: string;
  txHash: string;
  demoMode: boolean;
}

export interface RewardHistoryItem {
  recipientWallet: string;
  amount: string;
  amountDisplay: string;
  symbol: string;
  contributionProofHash: string;
  distributedAt: number;
  txHash: string;
}
