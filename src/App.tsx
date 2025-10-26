import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WalletProvider, useWallet } from './context/WalletContext';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Swap } from './pages/Swap';
import { Stake } from './pages/Stake';
import { Learn } from './pages/Learn';
import { MerchantHub } from './pages/MerchantHub';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { KYC } from './pages/KYC';
import { Navigation } from './components/Navigation';
function ProtectedRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    isConnected
  } = useWallet();
  return isConnected ? <>{children}</> : <Navigate to="/login" />;
}
function AppRoutes() {
  return <div className="w-full min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>} />
        <Route path="/swap" element={<ProtectedRoute>
              <Swap />
            </ProtectedRoute>} />
        <Route path="/stake" element={<ProtectedRoute>
              <Stake />
            </ProtectedRoute>} />
        <Route path="/learn" element={<ProtectedRoute>
              <Learn />
            </ProtectedRoute>} />
        <Route path="/merchant" element={<ProtectedRoute>
              <MerchantHub />
            </ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute>
              <Profile />
            </ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute>
              <Settings />
            </ProtectedRoute>} />
        <Route path="/kyc" element={<ProtectedRoute>
              <KYC />
            </ProtectedRoute>} />
      </Routes>
      <Navigation />
    </div>;
}
export function App() {
  return <WalletProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </WalletProvider>;
}