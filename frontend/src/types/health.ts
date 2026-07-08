export type ProofType = "AIAlert" | "MedicalRecord";

export type VerifyResult = "Match" | "Mismatch";

export interface SubmitAIAlertProofInput {
  petId: string;
  eventId: string;
  alertHash: string;
  timestamp: number;
  aiModelVersion: string;
}

export interface SubmitMedicalRecordProofInput {
  petId: string;
  eventId: string;
  medicalRecordHash: string;
  timestamp: number;
}

export interface SubmitProofResult {
  proofId: string;
  type: ProofType;
  txHash: string;
  demoMode: boolean;
}

export interface VerifyProofInput {
  petId: string;
  submittedHash: string;
}

export interface VerifyProofResult {
  result: VerifyResult;
  onChainHash: string;
  verifiedAt: number;
  demoMode: boolean;
}

export interface ProofHistoryItem {
  proofId: string;
  type: ProofType;
  eventId: string;
  hash: string;
  timestamp: number;
  aiModelVersion: string | null;
}

export interface AIAnalysisInput {
  payload: Record<string, unknown>;
}

export interface AIAnalysisResult {
  alert: string;
  severity: string;
  aiModelVersion: string;
  demoMode: boolean;
}
