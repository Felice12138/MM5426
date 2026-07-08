import type { ServiceResult, PaginatedData } from '../../../types/ServiceResult';
import type { 
  SubmitAIAlertProofInput, 
  SubmitMedicalRecordProofInput, 
  SubmitProofResult, 
  VerifyProofInput,
  VerifyProofResult,
  ProofHistoryItem,
  AIAnalysisInput,
  AIAnalysisResult
} from '../../../types/health';
import { mockProofHistory } from '../../../mocks/healthData';
import { generateMockTxHash, generateMockProofId } from '../../../mocks/petData';

const sessionProofHistory: ProofHistoryItem[] = [...mockProofHistory];

export const mockHealthProofService = {
  async submitAIAlertProof(input: SubmitAIAlertProofInput): Promise<ServiceResult<SubmitProofResult>> {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const proofId = generateMockProofId();
    const result: SubmitProofResult = {
      proofId,
      type: 'AIAlert',
      txHash: generateMockTxHash(),
      demoMode: true,
    };

    sessionProofHistory.push({
      proofId,
      type: 'AIAlert',
      eventId: input.eventId,
      hash: input.alertHash,
      timestamp: input.timestamp,
      aiModelVersion: input.aiModelVersion,
    });

    return {
      code: 200,
      message: 'success',
      data: result,
    };
  },

  async submitMedicalRecordProof(input: SubmitMedicalRecordProofInput): Promise<ServiceResult<SubmitProofResult>> {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const proofId = generateMockProofId();
    const result: SubmitProofResult = {
      proofId,
      type: 'MedicalRecord',
      txHash: generateMockTxHash(),
      demoMode: true,
    };

    sessionProofHistory.push({
      proofId,
      type: 'MedicalRecord',
      eventId: input.eventId,
      hash: input.medicalRecordHash,
      timestamp: input.timestamp,
      aiModelVersion: null,
    });

    return {
      code: 200,
      message: 'success',
      data: result,
    };
  },

  async verifyProof(input: VerifyProofInput): Promise<ServiceResult<VerifyProofResult>> {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const proof = sessionProofHistory.find(p => p.hash === input.submittedHash);

    const result: VerifyProofResult = {
      result: proof ? 'Match' : 'Mismatch',
      onChainHash: proof?.hash || input.submittedHash,
      verifiedAt: Math.floor(Date.now() / 1000),
      demoMode: true,
    };

    return {
      code: 200,
      message: 'success',
      data: result,
    };
  },

  async listProofHistory(petId: string): Promise<ServiceResult<PaginatedData<ProofHistoryItem>>> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      code: 200,
      message: 'success',
      data: {
        items: sessionProofHistory,
        total: sessionProofHistory.length,
        page: 1,
        page_size: 20,
      },
    };
  },
};

export const mockAIService = {
  async analyzeHealth(input: AIAnalysisInput): Promise<ServiceResult<AIAnalysisResult>> {
    await new Promise(resolve => setTimeout(resolve, 800));

    const payload = input.payload;
    let alert = 'Normal';
    let severity = 'info';

    if (typeof payload.heartRate === 'number' && payload.heartRate > 120) {
      alert = 'Elevated HR';
      severity = 'warning';
    }

    return {
      code: 200,
      message: 'success',
      data: {
        alert,
        severity,
        aiModelVersion: 'v1.0-demo',
        demoMode: true,
      },
    };
  },
};
