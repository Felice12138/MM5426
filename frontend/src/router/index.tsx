import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import HomePage from '../pages/HomePage'
import PetAccessPage from '../pages/PetAccessPage'
import HealthProofPage from '../pages/HealthProofPage'
import RewardPage from '../pages/RewardPage'
import { useWalletStore } from '../stores/walletStore'

const LandingPage = lazy(() => import('../pages/LandingPage'))

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isConnected = useWalletStore((state) => state.isConnected)

  if (!isConnected) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<div className="landing landing-loading" aria-busy="true" />}>
        <LandingPage />
      </Suspense>
    ),
  },
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'pet-access',
        element: <PetAccessPage />,
      },
      {
        path: 'health-proof',
        element: <HealthProofPage />,
      },
      {
        path: 'reward',
        element: <RewardPage />,
      },
    ],
  },
])
