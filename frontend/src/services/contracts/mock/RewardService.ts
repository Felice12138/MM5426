import type { ServiceResult, PaginatedData } from '../../../types/ServiceResult';
import type { DistributeRewardInput, DistributeRewardResult, RewardHistoryItem } from '../../../types/reward';
import { mockRewardHistory } from '../../../mocks/rewardData';
import { generateMockTxHash } from '../../../mocks/petData';

const sessionRewardHistory: RewardHistoryItem[] = [...mockRewardHistory];

export const mockRewardService = {
  async distributeReward(input: DistributeRewardInput): Promise<ServiceResult<DistributeRewardResult>> {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const amountDisplay = (BigInt(input.amount) / BigInt(10 ** 18)).toString();

    const result: DistributeRewardResult = {
      recipientWallet: input.recipientWallet,
      amount: input.amount,
      amountDisplay,
      symbol: 'PET',
      txHash: generateMockTxHash(),
      demoMode: true,
    };

    sessionRewardHistory.unshift({
      recipientWallet: input.recipientWallet,
      amount: input.amount,
      amountDisplay,
      symbol: 'PET',
      contributionProofHash: input.contributionProofHash,
      distributedAt: Math.floor(Date.now() / 1000),
      txHash: result.txHash,
    });

    return {
      code: 200,
      message: 'success',
      data: result,
    };
  },

  async listRewardHistory(recipientWallet?: string): Promise<ServiceResult<PaginatedData<RewardHistoryItem>>> {
    await new Promise(resolve => setTimeout(resolve, 500));

    let items = sessionRewardHistory;
    if (recipientWallet) {
      items = items.filter(r => r.recipientWallet.toLowerCase() === recipientWallet.toLowerCase());
    }

    return {
      code: 200,
      message: 'success',
      data: {
        items,
        total: items.length,
        page: 1,
        page_size: 20,
      },
    };
  },
};
