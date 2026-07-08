import type { AccessStatusItem } from '../types/access';

export const mockAccessList: AccessStatusItem[] = [
  {
    authorizedWallet: '0x8ba1f0429d881234567890abcdef1234567890ab',
    role: 'Veterinarian',
    permissionScope: 'Read Health Records',
    expiryTime: 1798675200,
    status: 'Active',
  },
  {
    authorizedWallet: '0x3c917a1b2c3d4e5f678901234567890abcdef1234',
    role: 'Insurer',
    permissionScope: 'Verify Claims',
    expiryTime: 1798675200,
    status: 'Active',
  },
];
