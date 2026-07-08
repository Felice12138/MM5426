export type TxStatus = "idle" | "awaiting_signature" | "pending" | "success" | "failed";

export interface TxState {
  status: TxStatus;
  contractName: string | null;
  functionName: string | null;
  txHash: string | null;
  explorerUrl: string | null;
  errorMessage: string | null;
  demoMode: boolean;
}
