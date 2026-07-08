export interface ProfileHashInput {
  name: string;
  species: string;
  breed: string;
  birthDate: string;
}

export interface ProfileHashResult {
  hash: string;
  algorithm: string;
  canonicalPayload: string;
}

export interface PayloadHashInput {
  payload: Record<string, unknown>;
}

export interface PayloadHashResult {
  hash: string;
  algorithm: string;
}
