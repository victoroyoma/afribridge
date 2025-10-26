import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserIcon, BellIcon, ShieldIcon, GlobeIcon, LogOutIcon, ChevronRightIcon, MoonIcon, SunIcon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
export function Settings() {
  const navigate = useNavigate();
  const {
    disconnectWallet,
    network,
    switchNetwork
  } = useWallet();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const handleLogout = () => {
    disconnectWallet();
    navigate('/login');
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
  return <div className="w-full min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 pt-8 pb-12" style={{
      background: 'linear-gradient(135deg, #F59E0B 0%, #DC2626 50%, #0891B2 100%)'
    }}>
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-white/90">Manage your preferences</p>
        </div>
      </div>
      <div className="px-4 -mt-6 max-w-md mx-auto">
        {/* Account Settings */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Account</h3>
          <div className="space-y-3">
            <button onClick={() => navigate('/profile')} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <UserIcon className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Profile</span>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
            <button onClick={() => navigate('/kyc')} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <ShieldIcon className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">
                  KYC Verification
                </span>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
        {/* Network Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Network</h3>
          <div className="grid grid-cols-2 gap-3">
            {networks.map(net => <button key={net.id} onClick={() => switchNetwork(net.id)} className={`p-4 rounded-xl border-2 transition-all ${network === net.id ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="text-2xl mb-2">{net.icon}</div>
                <p className="text-sm font-semibold text-gray-900">
                  {net.name}
                </p>
              </button>)}
          </div>
        </div>
        {/* Preferences */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BellIcon className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-semibold text-gray-900">Notifications</p>
                  <p className="text-xs text-gray-600">
                    Receive transaction alerts
                  </p>
                </div>
              </div>
              <button onClick={() => setNotifications(!notifications)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications ? 'bg-teal-600' : 'bg-gray-300'}`}>
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {darkMode ? <MoonIcon className="w-5 h-5 text-gray-600" /> : <SunIcon className="w-5 h-5 text-gray-600" />}
                <div>
                  <p className="font-semibold text-gray-900">Dark Mode</p>
                  <p className="text-xs text-gray-600">Coming soon</p>
                </div>
              </div>
              <button disabled className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 opacity-50 cursor-not-allowed">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1" />
              </button>
            </div>
          </div>
        </div>
        {/* Security */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Security</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <ShieldIcon className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">
                  Two-Factor Authentication
                </span>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <GlobeIcon className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">
                  Connected Devices
                </span>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
        {/* About */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">About</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">
                Terms of Service
              </span>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">
                Privacy Policy
              </span>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">
                Help & Support
              </span>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">Version 1.0.0</p>
            </div>
          </div>
        </div>
        {/* Logout Button */}
        <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-150 active:scale-95 flex items-center justify-center gap-2 mb-6">
          <LogOutIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>;
}