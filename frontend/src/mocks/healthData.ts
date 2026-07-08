import type { ProofHistoryItem } from '../types/health';

export const mockProofHistory: ProofHistoryItem[] = [
  {
    proofId: 'proof-001',
    type: 'AIAlert',
    eventId: 'evt-a1b2-c3d4-e5f6',
    hash: '0x7e4b2f91a8c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3',
    timestamp: 1719751200,
    aiModelVersion: 'v1.0-demo',
  },
  {
    proofId: 'proof-002',
    type: 'MedicalRecord',
    eventId: 'evt-m5n6-o7p8-q9r0',
    hash: '0x9c218a44b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0',
    timestamp: 1719837600,
    aiModelVersion: null,
  },
  {
    proofId: 'proof-003',
    type: 'AIAlert',
    eventId: 'evt-x7y8-z9a0-b1c2',
    hash: '0x5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5',
    timestamp: 1719924000,
    aiModelVersion: 'v1.0-demo',
  },
];
