export interface WalletConnectionResult {
  address: string;
  chainId: number;
  demoMode: boolean;
}

export interface WalletDisconnectResult {
  disconnected: boolean;
}

export interface NetworkStatus {
  chainId: number;
  chainName: string;
  isTargetNetwork: boolean;
}
