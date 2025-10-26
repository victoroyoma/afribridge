import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WalletIcon, ShieldCheckIcon, ZapIcon, GlobeIcon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
export function Login() {
  const navigate = useNavigate();
  const {
    isConnected,
    connectWallet,
    network,
    switchNetwork
  } = useWallet();
  useEffect(() => {
    if (isConnected) {
      navigate('/dashboard');
    }
  }, [isConnected, navigate]);
  const handleConnect = async () => {
    await connectWallet();
    navigate('/dashboard');
  };
  const networks = [{
    id: 'arbitrum',
    name: 'Arbitrum One',
    icon: '⚡'
  }, {
    id: 'ethereum',
    name: 'Ethereum',
    icon: '💎'
  }, {
    id: 'polygon',
    name: 'Polygon',
    icon: '🟣'
  }, {
    id: 'optimism',
    name: 'Optimism',
    icon: '🔴'
  }];
  return <div className="w-full min-h-screen bg-gradient-to-br from-teal-50 via-white to-amber-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-teal-600 to-amber-600 rounded-3xl mb-4 shadow-lg">
            <span className="text-4xl">🌍</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AfriBridge</h1>
          <p className="text-gray-600">Connect your wallet to get started</p>
        </div>
        {/* Features */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                <ZapIcon className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Instant Transactions
                </h3>
                <p className="text-sm text-gray-600">
                  Lightning-fast swaps and payments on Arbitrum
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                <ShieldCheckIcon className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Secure & Non-Custodial
                </h3>
                <p className="text-sm text-gray-600">
                  Your keys, your crypto. We never hold your funds
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                <GlobeIcon className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Built for Africa
                </h3>
                <p className="text-sm text-gray-600">
                  Designed for emerging markets with local support
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Network Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Select Network</h3>
          <div className="grid grid-cols-2 gap-3">
            {networks.map(net => <button key={net.id} onClick={() => switchNetwork(net.id)} className={`p-4 rounded-xl border-2 transition-all ${network === net.id ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="text-2xl mb-2">{net.icon}</div>
                <p className="text-sm font-semibold text-gray-900">
                  {net.name}
                </p>
              </button>)}
          </div>
        </div>
        {/* Connect Button */}
        <button onClick={handleConnect} className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-150 active:scale-95 flex items-center justify-center gap-2 mb-4">
          <WalletIcon className="w-5 h-5" />
          Connect Wallet
        </button>
        {/* Info */}
        <p className="text-xs text-center text-gray-500">
          By connecting, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>;
}