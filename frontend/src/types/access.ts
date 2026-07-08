export type AccessRole = "Veterinarian" | "Insurer";

export type AccessStatus = "Active" | "Expired";

export interface GrantAccessInput {
  petId: string;
  authorizedWallet: string;
  role: AccessRole;
  permissionScope: string;
  expiryTime: number;
}

export interface GrantAccessResult {
  petId: string;
  authorizedWallet: string;
  role: AccessRole;
  permissionScope: string;
  expiryTime: number;
  status: AccessStatus;
  txHash: string;
  demoMode: boolean;
}

export interface AccessStatusItem {
  authorizedWallet: string;
  role: AccessRole;
  permissionScope: string;
  expiryTime: number;
  status: AccessStatus;
}

export interface CheckAccessInput {
  petId: string;
  wallet: string;
  permissionScope: string;
}

export interface CheckAccessResult {
  allowed: boolean;
  expiryTime: number | null;
}
