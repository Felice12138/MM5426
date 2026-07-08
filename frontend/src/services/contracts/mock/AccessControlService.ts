import type { ServiceResult, PaginatedData } from '../../../types/ServiceResult';
import type { GrantAccessInput, GrantAccessResult, AccessStatusItem, CheckAccessInput, CheckAccessResult } from '../../../types/access';
import { mockAccessList } from '../../../mocks/accessData';
import { generateMockTxHash } from '../../../mocks/petData';

const sessionAccessList: AccessStatusItem[] = [...mockAccessList];

export const mockAccessControlService = {
  async grantAccess(input: GrantAccessInput): Promise<ServiceResult<GrantAccessResult>> {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const result: GrantAccessResult = {
      petId: input.petId,
      authorizedWallet: input.authorizedWallet,
      role: input.role,
      permissionScope: input.permissionScope,
      expiryTime: input.expiryTime,
      status: 'Active',
      txHash: generateMockTxHash(),
      demoMode: true,
    };

    sessionAccessList.push({
      authorizedWallet: input.authorizedWallet,
      role: input.role,
      permissionScope: input.permissionScope,
      expiryTime: input.expiryTime,
      status: 'Active',
    });

    return {
      code: 200,
      message: 'success',
      data: result,
    };
  },

  async listAccessStatus(petId: string): Promise<ServiceResult<PaginatedData<AccessStatusItem>>> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      code: 200,
      message: 'success',
      data: {
        items: sessionAccessList,
        total: sessionAccessList.length,
        page: 1,
        page_size: 20,
      },
    };
  },

  async checkAccess(input: CheckAccessInput): Promise<ServiceResult<CheckAccessResult>> {
    await new Promise(resolve => setTimeout(resolve, 400));

    const access = sessionAccessList.find(
      item => 
        item.authorizedWallet.toLowerCase() === input.wallet.toLowerCase() &&
        item.permissionScope === input.permissionScope &&
        item.status === 'Active'
    );

    return {
      code: 200,
      message: 'success',
      data: access
        ? { allowed: true, expiryTime: access.expiryTime }
        : { allowed: false, expiryTime: null },
    };
  },
};
