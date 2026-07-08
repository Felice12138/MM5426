export interface RegisterPetInput {
  name: string;
  species: string;
  breed: string;
  birthDate: string;
  profileHash: string;
}

export interface RegisterPetResult {
  petId: string;
  ownerWallet: string;
  profileHash: string;
  nftPassportId: string;
  txHash: string;
  demoMode: boolean;
}

export interface PetIdentity {
  petId: string;
  displayName: string;
  species: string;
  breed: string;
  ownerWallet: string;
  profileHash: string;
  nftPassportId: string;
  registeredAt: number;
  demoMode: boolean;
}
