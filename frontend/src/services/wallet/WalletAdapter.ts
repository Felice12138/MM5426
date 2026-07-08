import type { ServiceResult } from '../../types/ServiceResult';
import type { WalletConnectionResult, WalletDisconnectResult, NetworkStatus } from '../../types/wallet';

export interface WalletAdapter {
  connect(): Promise<ServiceResult<WalletConnectionResult>>;
  disconnect(): Promise<ServiceResult<WalletDisconnectResult>>;
  getNetworkStatus(): Promise<ServiceResult<NetworkStatus>>;
}
