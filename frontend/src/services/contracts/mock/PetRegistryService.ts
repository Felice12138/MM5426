import type { ServiceResult } from '../../../types/ServiceResult';
import type { RegisterPetInput, RegisterPetResult, PetIdentity } from '../../../types/pet';
import { mockPet, generateMockTxHash } from '../../../mocks/petData';

let sessionPet: PetIdentity | null = null;

export const mockPetRegistryService = {
  async registerPet(input: RegisterPetInput): Promise<ServiceResult<RegisterPetResult>> {
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (sessionPet) {
      return {
        code: 409,
        message: 'Transaction reverted: PetAlreadyRegistered',
        data: null,
      };
    }

    const result: RegisterPetResult = {
      petId: '42',
      ownerWallet: '0x742d35Cc6634C0532925a3b844Bc454e4438f3a',
      profileHash: input.profileHash,
      nftPassportId: '8842',
      txHash: generateMockTxHash(),
      demoMode: true,
    };

    sessionPet = {
      petId: result.petId,
      displayName: input.name,
      species: input.species,
      breed: input.breed,
      ownerWallet: result.ownerWallet,
      profileHash: result.profileHash,
      nftPassportId: result.nftPassportId,
      registeredAt: Math.floor(Date.now() / 1000),
      demoMode: true,
    };

    return {
      code: 200,
      message: 'success',
      data: result,
    };
  },

  async getPetIdentity(petId: string): Promise<ServiceResult<PetIdentity>> {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (sessionPet && sessionPet.petId === petId) {
      return {
        code: 200,
        message: 'success',
        data: sessionPet,
      };
    }

    if (petId === mockPet.petId) {
      return {
        code: 200,
        message: 'success',
        data: mockPet,
      };
    }

    return {
      code: 404,
      message: 'Pet not found',
      data: null,
    };
  },
};
