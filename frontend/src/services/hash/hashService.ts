import type { ServiceResult } from '../../types/ServiceResult';
import type { ProfileHashInput, ProfileHashResult, PayloadHashInput, PayloadHashResult } from '../../types/hash';

async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return `0x${hashHex}`;
}

function canonicalizeJSON(obj: Record<string, unknown>): string {
  const sortedKeys = Object.keys(obj).sort();
  const sortedObj: Record<string, unknown> = {};
  for (const key of sortedKeys) {
    sortedObj[key] = obj[key];
  }
  return JSON.stringify(sortedObj);
}

export const hashService = {
  async computeProfileHash(input: ProfileHashInput): Promise<ServiceResult<ProfileHashResult>> {
    try {
      const canonical = canonicalizeJSON(input);
      const hash = await sha256(canonical);
      
      return {
        code: 200,
        message: 'success',
        data: {
          hash,
          algorithm: 'SHA-256',
          canonicalPayload: canonical,
        },
      };
    } catch (error) {
      return {
        code: 400,
        message: error instanceof Error ? error.message : 'Failed to compute hash',
        data: null,
      };
    }
  },

  async computePayloadHash(input: PayloadHashInput): Promise<ServiceResult<PayloadHashResult>> {
    try {
      if (!input.payload || typeof input.payload !== 'object') {
        throw new Error('Invalid JSON payload');
      }

      const canonical = canonicalizeJSON(input.payload);
      const hash = await sha256(canonical);

      return {
        code: 200,
        message: 'success',
        data: {
          hash,
          algorithm: 'SHA-256',
        },
      };
    } catch (error) {
      return {
        code: 400,
        message: error instanceof Error ? error.message : 'Invalid JSON payload',
        data: null,
      };
    }
  },
};
