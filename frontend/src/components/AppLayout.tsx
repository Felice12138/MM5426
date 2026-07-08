import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useWalletStore } from '../stores/walletStore';
import { walletAdapter } from '../services/wallet';
import DemoModeBanner from './DemoModeBanner';
import DemoPersonaSelect from './DemoPersonaSelect';
import './AppLayout.css';

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { address, chainId, disconnect } = useWalletStore();

  const isActive = (path: string) => {
    if (path === '/app' && location.pathname === '/app') return true;
    if (path !== '/app' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleDisconnect = async () => {
    await walletAdapter.disconnect();
    disconnect();
    navigate('/');
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
  };

  return (
    <>
      <DemoModeBanner />
      <div className="app-layout">
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="name">Petally</div>
            <div className="sub">A Trusted Health Passport for Every Pet</div>
          </div>
          <nav>
            <Link to="/app" className={`nav-link ${isActive('/app') ? 'active' : ''}`}>
              Home
            </Link>
            <Link
              to="/app/pet-access"
              className={`nav-link ${isActive('/app/pet-access') ? 'active' : ''}`}
            >
              Pet & Access
            </Link>
            <Link
              to="/app/health-proof"
              className={`nav-link ${isActive('/app/health-proof') ? 'active' : ''}`}
            >
              Health Proof
            </Link>
            <Link to="/app/reward" className={`nav-link ${isActive('/app/reward') ? 'active' : ''}`}>
              Reward
            </Link>
          </nav>
        </aside>
        <div className="app-main">
          <header className="app-header">
            <div className="header-left">
              {address && <span className="chip mono">{formatAddress(address)}</span>}
              {chainId && <span className="chip network-ok">PowerBlocks</span>}
              <DemoPersonaSelect />
            </div>
            <button type="button" className="btn-secondary" onClick={handleDisconnect}>
              Disconnect
            </button>
          </header>
          <main className="app-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
