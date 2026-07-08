import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  return (
    <div>
      <h1 className="page-title">Welcome back</h1>
      <p className="page-desc">
        Follow the 8-step demo path to experience the full Petally health passport workflow.
      </p>

      <div className="demo-steps">
        <div className="step-pill done">
          <span className="num">1</span>Connect Wallet
        </div>
        <div className="step-pill">
          <span className="num">2</span>Register Pet
        </div>
        <div className="step-pill">
          <span className="num">3</span>AI Alert Proof
        </div>
        <div className="step-pill">
          <span className="num">4</span>Grant Vet
        </div>
        <div className="step-pill">
          <span className="num">5</span>Medical Proof
        </div>
        <div className="step-pill">
          <span className="num">6</span>Grant Insurer
        </div>
        <div className="step-pill">
          <span className="num">7</span>Verify Proof
        </div>
        <div className="step-pill">
          <span className="num">8</span>Distribute Reward
        </div>
      </div>

      <div className="quick-links">
        <Link to="/app/pet-access" className="quick-link">
          <h3>Pet & Access</h3>
          <p>Register your pet and manage access permissions.</p>
        </Link>
        <Link to="/app/health-proof" className="quick-link">
          <h3>Health Proof</h3>
          <p>Submit and verify health proofs on-chain.</p>
        </Link>
        <Link to="/app/reward" className="quick-link">
          <h3>Reward</h3>
          <p>Distribute and view $PET contribution rewards.</p>
        </Link>
      </div>
    </div>
  );
}
