import type { PetIdentity } from '../types/pet';

export const mockPet: PetIdentity = {
  petId: '42',
  displayName: 'Max',
  species: 'Dog',
  breed: 'Golden Retriever',
  ownerWallet: '0x742d35Cc6634C0532925a3b844Bc454e4438f3a',
  profileHash: '0xa3f8c2e1b9d0476f8e2a1c3d5b7e9f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1',
  nftPassportId: '8842',
  registeredAt: 1719744000,
  demoMode: true,
};

export function generateMockTxHash(): string {
  const hex = Array.from({ length: 64 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
  return `0x${hex}`;
}

export function generateMockProofId(): string {
  return `proof-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
