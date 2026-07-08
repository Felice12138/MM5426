import { useTxStore } from '../stores/txStore';
import './TxFeedback.css';

export default function TxFeedback() {
  const { status, contractName, functionName, txHash, explorerUrl, errorMessage, demoMode } = useTxStore();

  if (status === 'idle') return null;

  return (
    <div className={`tx-feedback tx-${status}`}>
      <div className="tx-steps">
        <div className={`tx-step ${status === 'awaiting_signature' || status === 'pending' || status === 'success' ? 'active' : ''}`}>
          <div className="step-dot"></div>
          <span>Sign</span>
        </div>
        <div className="tx-line"></div>
        <div className={`tx-step ${status === 'pending' || status === 'success' ? 'active' : ''}`}>
          <div className="step-dot"></div>
          <span>Confirm</span>
        </div>
        <div className="tx-line"></div>
        <div className={`tx-step ${status === 'success' ? 'active' : ''}`}>
          <div className="step-dot"></div>
          <span>Done</span>
        </div>
      </div>

      <div className="tx-message">
        {status === 'awaiting_signature' && <span>Please sign the transaction in your wallet...</span>}
        {status === 'pending' && (
          <span>
            {demoMode && 'Demo Mode — '}
            Transaction pending...
          </span>
        )}
        {status === 'success' && (
          <span>
            {demoMode && 'Demo Mode — '}
            Transaction successful!
            {!demoMode && explorerUrl && (
              <>
                {' '}
                <a href={explorerUrl} target="_blank" rel="noopener noreferrer" className="mono">
                  View on Explorer
                </a>
              </>
            )}
          </span>
        )}
        {status === 'failed' && <span className="tx-error">{errorMessage || 'Transaction failed'}</span>}
      </div>

      {contractName && functionName && (
        <div className="tx-details">
          <span className="mono">
            {contractName}.{functionName}
          </span>
        </div>
      )}
    </div>
  );
}
