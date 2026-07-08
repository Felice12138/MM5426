import { useState, useEffect } from 'react';
import { useTxStore } from '../stores/txStore';
import { hashService } from '../services/hash/hashService';
import { mockHealthProofService, mockAIService } from '../services/contracts/mock/HealthProofService';
import TxFeedback from '../components/TxFeedback';
import type { ProofHistoryItem } from '../types/health';
import './HealthProofPage.css';

type TabType = 'ai' | 'medical';

export default function HealthProofPage() {
  const { setTx, reset: resetTx } = useTxStore();

  const [activeTab, setActiveTab] = useState<TabType>('ai');
  const [proofHistory, setProofHistory] = useState<ProofHistoryItem[]>([]);

  const [aiForm, setAiForm] = useState({
    petId: 'PET-00042',
    payload: '{"heartRate":142,"alert":"Elevated HR","ts":"2026-06-30T10:00:00Z"}',
    eventId: 'evt-a1b2-c3d4',
    modelVersion: 'v1.0-demo',
  });

  const [aiHashPreview, setAiHashPreview] = useState('');

  const [medicalForm, setMedicalForm] = useState({
    petId: 'PET-00042',
    payload: '{"diagnosis":"Mild gastritis","treatment":"Diet change","vet":"Dr. Chen"}',
  });

  const [medicalHashPreview, setMedicalHashPreview] = useState('');

  const [verifyForm, setVerifyForm] = useState({
    petId: 'PET-00042',
    submittedHash: '0x9c218a44b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0',
  });

  const [verifyResult, setVerifyResult] = useState<{ result: string; message: string } | null>(null);

  useEffect(() => {
    const computeHash = async () => {
      try {
        const payload = JSON.parse(aiForm.payload);
        const result = await hashService.computePayloadHash({ payload });
        if (result.code === 200 && result.data) {
          const full = result.data.hash;
          setAiHashPreview(`${full.slice(0, 8)}…${full.slice(-4)}`);
        }
      } catch {}
    };
    computeHash();
  }, [aiForm.payload]);

  useEffect(() => {
    const computeHash = async () => {
      try {
        const payload = JSON.parse(medicalForm.payload);
        const result = await hashService.computePayloadHash({ payload });
        if (result.code === 200 && result.data) {
          const full = result.data.hash;
          setMedicalHashPreview(`${full.slice(0, 8)}…${full.slice(-4)}`);
        }
      } catch {}
    };
    computeHash();
  }, [medicalForm.payload]);

  useEffect(() => {
    const loadHistory = async () => {
      const result = await mockHealthProofService.listProofHistory('42');
      if (result.code === 200 && result.data) {
        setProofHistory(result.data.items);
      }
    };
    loadHistory();
  }, []);

  const handleSubmitAI = async () => {
    resetTx();
    setTx({ status: 'awaiting_signature', contractName: 'HealthProof', functionName: 'submitAIAlertProof', demoMode: true });

    try {
      const payload = JSON.parse(aiForm.payload);
      const hashResult = await hashService.computePayloadHash({ payload });
      if (hashResult.code !== 200 || !hashResult.data) {
        setTx({ status: 'failed', errorMessage: 'Failed to compute hash', demoMode: true });
        return;
      }

      setTx({ status: 'pending', demoMode: true });

      const result = await mockHealthProofService.submitAIAlertProof({
        petId: '42',
        eventId: aiForm.eventId,
        alertHash: hashResult.data.hash,
        timestamp: Math.floor(Date.now() / 1000),
        aiModelVersion: aiForm.modelVersion,
      });

      if (result.code === 200 && result.data) {
        setTx({
          status: 'success',
          txHash: result.data.txHash,
          explorerUrl: null,
          demoMode: true,
        });

        const historyResult = await mockHealthProofService.listProofHistory('42');
        if (historyResult.code === 200 && historyResult.data) {
          setProofHistory(historyResult.data.items);
        }
      } else {
        setTx({ status: 'failed', errorMessage: result.message, demoMode: true });
      }
    } catch (error) {
      setTx({ status: 'failed', errorMessage: 'Invalid JSON payload', demoMode: true });
    }
  };

  const handleSubmitMedical = async () => {
    resetTx();
    setTx({ status: 'awaiting_signature', contractName: 'HealthProof', functionName: 'submitMedicalRecordProof', demoMode: true });

    try {
      const payload = JSON.parse(medicalForm.payload);
      const hashResult = await hashService.computePayloadHash({ payload });
      if (hashResult.code !== 200 || !hashResult.data) {
        setTx({ status: 'failed', errorMessage: 'Failed to compute hash', demoMode: true });
        return;
      }

      setTx({ status: 'pending', demoMode: true });

      const result = await mockHealthProofService.submitMedicalRecordProof({
        petId: '42',
        eventId: `evt-${Date.now().toString(36)}`,
        medicalRecordHash: hashResult.data.hash,
        timestamp: Math.floor(Date.now() / 1000),
      });

      if (result.code === 200 && result.data) {
        setTx({
          status: 'success',
          txHash: result.data.txHash,
          explorerUrl: null,
          demoMode: true,
        });

        const historyResult = await mockHealthProofService.listProofHistory('42');
        if (historyResult.code === 200 && historyResult.data) {
          setProofHistory(historyResult.data.items);
        }
      } else {
        setTx({ status: 'failed', errorMessage: result.message, demoMode: true });
      }
    } catch (error) {
      setTx({ status: 'failed', errorMessage: 'Invalid JSON payload', demoMode: true });
    }
  };

  const handleVerify = async () => {
    const result = await mockHealthProofService.verifyProof({
      petId: verifyForm.petId.replace('PET-', ''),
      submittedHash: verifyForm.submittedHash,
    });

    if (result.code === 200 && result.data) {
      setVerifyResult({
        result: result.data.result,
        message:
          result.data.result === 'Match'
            ? 'Off-chain hash matches on-chain medical record proof.'
            : 'Off-chain hash does not match any on-chain proof.',
      });
    }
  };

  const formatTimestamp = (ts: number) => {
    return new Date(ts * 1000).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' });
  };

  return (
    <div>
      <h1 className="page-title">Health Proof</h1>
      <p className="page-desc">Submit AI alerts and medical record proofs. Verify integrity against on-chain hashes.</p>

      <TxFeedback />

      <div className="grid-2">
        <div className="card">
          <div className="tabs">
            <button type="button" className={`tab ${activeTab === 'ai' ? 'active' : ''}`} onClick={() => setActiveTab('ai')}>
              AI Alert
            </button>
            <button type="button" className={`tab ${activeTab === 'medical' ? 'active' : ''}`} onClick={() => setActiveTab('medical')}>
              Medical Record
            </button>
          </div>
          {activeTab === 'ai' && (
            <div className="tab-panel">
              <div className="form-group">
                <label>Pet ID</label>
                <input type="text" value={aiForm.petId} onChange={(e) => setAiForm({ ...aiForm, petId: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Mock Payload (JSON)</label>
                <textarea value={aiForm.payload} onChange={(e) => setAiForm({ ...aiForm, payload: e.target.value })} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Event ID</label>
                  <input type="text" className="mono" value={aiForm.eventId} onChange={(e) => setAiForm({ ...aiForm, eventId: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>AI Model Version</label>
                  <input type="text" value={aiForm.modelVersion} onChange={(e) => setAiForm({ ...aiForm, modelVersion: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Alert Hash Preview</label>
                <input type="text" className="mono" readOnly value={aiHashPreview} />
              </div>
              <button type="button" className="btn-primary" style={{ marginTop: 0 }} onClick={handleSubmitAI}>
                Submit AI Alert Proof
              </button>
            </div>
          )}
          {activeTab === 'medical' && (
            <div className="tab-panel">
              <div className="form-group">
                <label>Pet ID</label>
                <input type="text" value={medicalForm.petId} onChange={(e) => setMedicalForm({ ...medicalForm, petId: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Medical Record (Mock JSON)</label>
                <textarea value={medicalForm.payload} onChange={(e) => setMedicalForm({ ...medicalForm, payload: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Medical Record Hash Preview</label>
                <input type="text" className="mono" readOnly value={medicalHashPreview} />
              </div>
              <button type="button" className="btn-primary" style={{ marginTop: 0 }} onClick={handleSubmitMedical}>
                Submit Medical Proof
              </button>
            </div>
          )}
        </div>

        <div className="card">
          <h2>Verify Proof</h2>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
            Insurer persona — compare off-chain material against on-chain proof.
          </p>
          <div className="form-group">
            <label>Pet ID</label>
            <input type="text" value={verifyForm.petId} onChange={(e) => setVerifyForm({ ...verifyForm, petId: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Claim Material Hash</label>
            <input
              type="text"
              className="mono"
              value={verifyForm.submittedHash}
              onChange={(e) => setVerifyForm({ ...verifyForm, submittedHash: e.target.value })}
            />
          </div>
          <button type="button" className="btn-primary" style={{ marginTop: 0, marginBottom: '20px' }} onClick={handleVerify}>
            Verify Proof
          </button>
          {verifyResult && (
            <div className="verify-result">
              <span className={`badge-${verifyResult.result.toLowerCase()}`}>{verifyResult.result.toUpperCase()}</span>
              <p style={{ marginTop: '12px', fontSize: '14px', color: 'var(--color-text-muted)' }}>{verifyResult.message}</p>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h2>Proof History</h2>
        <div className="timeline">
          {proofHistory.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <h4>
                {item.type === 'AIAlert' ? 'AI Alert' : 'Medical Record'} — {item.eventId}
              </h4>
              <p className="meta mono">
                Event {item.eventId} · Hash {item.hash.slice(0, 8)}…{item.hash.slice(-4)} · {formatTimestamp(item.timestamp)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
