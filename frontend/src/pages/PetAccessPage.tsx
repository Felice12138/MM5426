import { useState, useEffect } from 'react';
import { useWalletStore } from '../stores/walletStore';
import { useTxStore } from '../stores/txStore';
import { hashService } from '../services/hash/hashService';
import { mockPetRegistryService } from '../services/contracts/mock/PetRegistryService';
import { mockAccessControlService } from '../services/contracts/mock/AccessControlService';
import TxFeedback from '../components/TxFeedback';
import type { PetIdentity } from '../types/pet';
import type { AccessStatusItem, AccessRole } from '../types/access';
import './PetAccessPage.css';

export default function PetAccessPage() {
  const { address } = useWalletStore();
  const { setTx, reset: resetTx } = useTxStore();

  const [pet, setPet] = useState<PetIdentity | null>(null);
  const [accessList, setAccessList] = useState<AccessStatusItem[]>([]);

  const [petForm, setPetForm] = useState({
    name: 'Max',
    species: 'Dog',
    breed: 'Golden Retriever',
    birthDate: '2023-01-15',
  });

  const [profileHashPreview, setProfileHashPreview] = useState('');

  const [accessForm, setAccessForm] = useState({
    authorizedWallet: '0x8ba1f0429d881234567890abcdef1234567890ab',
    role: 'Veterinarian' as AccessRole,
    permissionScope: 'Read Health Records',
    expiryTime: '2026-12-31',
  });

  useEffect(() => {
    const computeHash = async () => {
      const result = await hashService.computeProfileHash(petForm);
      if (result.code === 200 && result.data) {
        const full = result.data.hash;
        setProfileHashPreview(`${full.slice(0, 12)}…${full.slice(-8)}`);
      }
    };
    computeHash();
  }, [petForm]);

  useEffect(() => {
    const loadData = async () => {
      const petResult = await mockPetRegistryService.getPetIdentity('42');
      if (petResult.code === 200 && petResult.data) {
        setPet(petResult.data);
      }

      const accessResult = await mockAccessControlService.listAccessStatus('42');
      if (accessResult.code === 200 && accessResult.data) {
        setAccessList(accessResult.data.items);
      }
    };
    loadData();
  }, []);

  const handleRegisterPet = async () => {
    resetTx();
    setTx({ status: 'awaiting_signature', contractName: 'PetRegistry', functionName: 'registerPet', demoMode: true });

    const hashResult = await hashService.computeProfileHash(petForm);
    if (hashResult.code !== 200 || !hashResult.data) {
      setTx({ status: 'failed', errorMessage: 'Failed to compute hash', demoMode: true });
      return;
    }

    setTx({ status: 'pending', demoMode: true });

    const result = await mockPetRegistryService.registerPet({
      ...petForm,
      profileHash: hashResult.data.hash,
    });

    if (result.code === 200 && result.data) {
      setTx({
        status: 'success',
        txHash: result.data.txHash,
        explorerUrl: null,
        demoMode: true,
      });

      const petResult = await mockPetRegistryService.getPetIdentity(result.data.petId);
      if (petResult.code === 200 && petResult.data) {
        setPet(petResult.data);
      }
    } else {
      setTx({ status: 'failed', errorMessage: result.message, demoMode: true });
    }
  };

  const handleGrantAccess = async () => {
    if (!pet) return;

    resetTx();
    setTx({ status: 'awaiting_signature', contractName: 'AccessControl', functionName: 'grantAccess', demoMode: true });

    setTx({ status: 'pending', demoMode: true });

    const expiryTimestamp = Math.floor(new Date(accessForm.expiryTime).getTime() / 1000);

    const result = await mockAccessControlService.grantAccess({
      petId: pet.petId,
      authorizedWallet: accessForm.authorizedWallet,
      role: accessForm.role,
      permissionScope: accessForm.permissionScope,
      expiryTime: expiryTimestamp,
    });

    if (result.code === 200 && result.data) {
      setTx({
        status: 'success',
        txHash: result.data.txHash,
        explorerUrl: null,
        demoMode: true,
      });

      const accessResult = await mockAccessControlService.listAccessStatus(pet.petId);
      if (accessResult.code === 200 && accessResult.data) {
        setAccessList(accessResult.data.items);
      }
    } else {
      setTx({ status: 'failed', errorMessage: result.message, demoMode: true });
    }
  };

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}…${addr.slice(-4)}`;

  return (
    <div>
      <h1 className="page-title">Pet & Access</h1>
      <p className="page-desc">Register your pet's on-chain identity and manage access for vets and insurers.</p>

      <TxFeedback />

      <div className="grid-2">
        <div>
          <div className="passport-card">
            <div className="passport-stamp">VERIFIED</div>
            <div className="passport-header">
              <div className="passport-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2C9 2 6.5 4 6 7c-.5 3 .5 5 2 6.5L12 22l4-8.5c1.5-1.5 2.5-3.5 2-6.5-.5-3-3-5-6-5zm0 8a2 2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </div>
              <div className="passport-meta">
                <h3>{pet?.displayName || 'Max'}</h3>
                <p className="species">{pet?.breed || 'Golden Retriever'} · 3 years</p>
              </div>
            </div>
            <div className="passport-row">
              <span className="label">Health Passport</span>
              <span className="value">#PET-{pet?.petId || '00042'}</span>
            </div>
            <div className="passport-row">
              <span className="label">Owner</span>
              <span className="value mono">{formatAddress(pet?.ownerWallet || address || '0x742d35Cc6634C0532925a3b844Bc454e4438f3a')}</span>
            </div>
            <div className="passport-row">
              <span className="label">Profile Hash</span>
              <span className="value mono">{pet?.profileHash ? formatAddress(pet.profileHash) : '0xa3f8…91c2'}</span>
            </div>
            <div className="passport-row">
              <span className="label">NFT Passport ID</span>
              <span className="value">#HP-{pet?.nftPassportId || '8842'}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <h2>Register Pet</h2>
            <div className="form-group">
              <label>Pet Name</label>
              <input
                type="text"
                value={petForm.name}
                onChange={(e) => setPetForm({ ...petForm, name: e.target.value })}
                placeholder="e.g. Max"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Species</label>
                <select value={petForm.species} onChange={(e) => setPetForm({ ...petForm, species: e.target.value })}>
                  <option>Dog</option>
                  <option>Cat</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Breed</label>
                <input
                  type="text"
                  value={petForm.breed}
                  onChange={(e) => setPetForm({ ...petForm, breed: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Birth Date</label>
              <input
                type="date"
                value={petForm.birthDate}
                onChange={(e) => setPetForm({ ...petForm, birthDate: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Profile Hash Preview</label>
              <input type="text" className="mono" readOnly value={profileHashPreview} />
            </div>
            <button type="button" className="btn-primary" style={{ marginTop: 0 }} onClick={handleRegisterPet}>
              Register Pet
            </button>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>Grant Access</h2>
          <div className="form-group">
            <label>Authorized Wallet</label>
            <input
              type="text"
              className="mono"
              placeholder="0x…"
              value={accessForm.authorizedWallet}
              onChange={(e) => setAccessForm({ ...accessForm, authorizedWallet: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="role"
                  checked={accessForm.role === 'Veterinarian'}
                  onChange={() => setAccessForm({ ...accessForm, role: 'Veterinarian' })}
                />{' '}
                Veterinarian
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  checked={accessForm.role === 'Insurer'}
                  onChange={() => setAccessForm({ ...accessForm, role: 'Insurer' })}
                />{' '}
                Insurer
              </label>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Permission Scope</label>
              <select
                value={accessForm.permissionScope}
                onChange={(e) => setAccessForm({ ...accessForm, permissionScope: e.target.value })}
              >
                <option>Read Health Records</option>
                <option>Verify Claims</option>
              </select>
            </div>
            <div className="form-group">
              <label>Expiry Time</label>
              <input
                type="date"
                value={accessForm.expiryTime}
                onChange={(e) => setAccessForm({ ...accessForm, expiryTime: e.target.value })}
              />
            </div>
          </div>
          <button type="button" className="btn-primary" style={{ marginTop: 0 }} onClick={handleGrantAccess}>
            Grant Access
          </button>
        </div>

        <div className="card">
          <h2>Access Status</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Wallet</th>
                <th>Role</th>
                <th>Scope</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {accessList.map((item, idx) => (
                <tr key={idx}>
                  <td className="mono">{formatAddress(item.authorizedWallet)}</td>
                  <td>{item.role}</td>
                  <td>{item.permissionScope}</td>
                  <td>
                    <span className={`badge badge-${item.status.toLowerCase()}`}>{item.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
