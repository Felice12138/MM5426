import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import GlareHover from '@/components/GlareHover';
import SplitText from '@/components/SplitText';
import { useWalletStore } from '../stores/walletStore';
import { walletAdapter } from '../services/wallet';
import './LandingPage.css';

const GhostCursor = lazy(() => import('@/components/GhostCursor'));

const VALUE_CARD_GLARE = {
  width: '100%',
  height: 'auto',
  background: 'rgba(15, 23, 42, 0.98)',
  borderRadius: '12px',
  borderColor: 'rgba(255, 255, 255, 0.1)',
  glareColor: '#5eead4',
  glareOpacity: 0.35,
  glareAngle: -45,
  glareSize: 250,
  transitionDuration: 650,
} as const;

const VALUE_CARDS = [
  {
    icon: 'A',
    title: 'Attestation',
    description:
      'Store proof hashes on-chain while keeping full medical records off-chain and private.',
  },
  {
    icon: 'B',
    title: 'Authorization',
    description:
      'Grant vets and insurers scoped, time-bound access with clear on-chain audit trails.',
  },
  {
    icon: 'C',
    title: 'Verification',
    description:
      'Verify record integrity by comparing off-chain data against immutable chain proofs.',
  },
] as const;

export default function LandingPage() {
  const navigate = useNavigate();
  const { setWallet } = useWalletStore();

  const handleConnect = async () => {
    const result = await walletAdapter.connect();
    if (result.code === 200 && result.data) {
      setWallet(result.data.address, result.data.chainId, result.data.demoMode);
      navigate('/app');
    }
  };

  return (
    <div className="landing">
      <Suspense fallback={null}>
        <GhostCursor
          className="landing-ghost-cursor"
          color="#5eead4"
          brightness={1.15}
          bloomStrength={0.12}
          bloomRadius={1.2}
          trailLength={40}
          mixBlendMode="screen"
          zIndex={0}
        />
      </Suspense>
      <div className="landing-inner">
        <SplitText
          text="PetAlly"
          tag="h1"
          className="wordmark"
          splitType="chars"
          textAlign="center"
          animateOnMount
          delay={45}
          duration={0.9}
          ease="power3.out"
          from={{ opacity: 0, y: 48 }}
          to={{ opacity: 1, y: 0 }}
        />
        <p className="tagline">A Trusted Health Passport for Every Pet</p>
        <p className="subcopy">
          Verifiable health records, transparent authorization, and trusted data collaboration —
          without exposing sensitive data on-chain.
        </p>
        <button type="button" className="btn-primary" onClick={handleConnect}>
          Connect Wallet
        </button>

        <div className="value-cards">
          {VALUE_CARDS.map((card) => (
            <GlareHover key={card.title} {...VALUE_CARD_GLARE} className="value-card-glare">
              <div className="value-card">
                <div className="value-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </GlareHover>
          ))}
        </div>
      </div>
      <footer className="landing-footer">&copy; 2026 Petally. Course demo prototype.</footer>
    </div>
  )
}
