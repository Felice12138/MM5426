import type { ServiceResult } from '../../types/ServiceResult';
import type { WalletConnectionResult, WalletDisconnectResult, NetworkStatus } from '../../types/wallet';
import type { WalletAdapter } from './WalletAdapter';

export class DemoWalletAdapter implements WalletAdapter {
  private connected = false;
  private readonly demoAddress = '0x742d35Cc6634C0532925a3b844Bc454e4438f3a';
  private readonly demoChainId = 31337;
  private readonly demoChainName = 'PowerBlocks';

  async connect(): Promise<ServiceResult<WalletConnectionResult>> {
    await new Promise(resolve => setTimeout(resolve, 800));

    this.connected = true;

    return {
      code: 200,
      message: 'success',
      data: {
        address: this.demoAddress,
        chainId: this.demoChainId,
        demoMode: true,
      },
    };
  }

  async disconnect(): Promise<ServiceResult<WalletDisconnectResult>> {
    await new Promise(resolve => setTimeout(resolve, 300));

    this.connected = false;

    return {
      code: 200,
      message: 'success',
      data: {
        disconnected: true,
      },
    };
  }

  async getNetworkStatus(): Promise<ServiceResult<NetworkStatus>> {
    if (!this.connected) {
      return {
        code: 401,
        message: 'Wallet not connected',
        data: null,
      };
    }

    return {
      code: 200,
      message: 'success',
      data: {
        chainId: this.demoChainId,
        chainName: this.demoChainName,
        isTargetNetwork: true,
      },
    };
  }
}
