import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserIcon, ShieldCheckIcon, CopyIcon, CheckCircleIcon, AlertCircleIcon, ChevronRightIcon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
export function Profile() {
  const navigate = useNavigate();
  const {
    address,
    balance,
    network,
    kycStatus
  } = useWallet();
  const [copied, setCopied] = useState(false);
  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  const getKycStatusDisplay = () => {
    switch (kycStatus) {
      case 'verified':
        return {
          icon: <CheckCircleIcon className="w-5 h-5 text-green-600" />,
          text: 'Verified',
          color: 'text-green-600',
          bg: 'bg-green-50'
        };
      case 'pending':
        return {
          icon: <AlertCircleIcon className="w-5 h-5 text-amber-600" />,
          text: 'Pending Review',
          color: 'text-amber-600',
          bg: 'bg-amber-50'
        };
      case 'rejected':
        return {
          icon: <AlertCircleIcon className="w-5 h-5 text-red-600" />,
          text: 'Rejected',
          color: 'text-red-600',
          bg: 'bg-red-50'
        };
      default:
        return {
          icon: <AlertCircleIcon className="w-5 h-5 text-gray-600" />,
          text: 'Not Verified',
          color: 'text-gray-600',
          bg: 'bg-gray-50'
        };
    }
  };
  const kycDisplay = getKycStatusDisplay();
  return <div className="w-full min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 pt-8 pb-12" style={{
      background: 'linear-gradient(135deg, #F59E0B 0%, #DC2626 50%, #0891B2 100%)'
    }}>
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
          <p className="text-white/90">Manage your account and verification</p>
        </div>
      </div>
      <div className="px-4 -mt-6 max-w-md mx-auto">
        {/* Wallet Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-teal-700 rounded-full flex items-center justify-center mr-4">
              <UserIcon className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Wallet Address
              </h3>
              <div className="flex items-center gap-2">
                <p className="text-sm text-gray-600 font-mono">
                  {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Not connected'}
                </p>
                {address && <button onClick={copyAddress} className="p-1 hover:bg-gray-100 rounded transition-colors">
                    {copied ? <CheckCircleIcon className="w-4 h-4 text-green-600" /> : <CopyIcon className="w-4 h-4 text-gray-600" />}
                  </button>}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
            <div>
              <p className="text-xs text-gray-600 mb-1">Balance</p>
              <p className="text-lg font-bold text-gray-900">${balance}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Network</p>
              <p className="text-lg font-bold text-gray-900 capitalize">
                {network}
              </p>
            </div>
          </div>
        </div>
        {/* KYC Status */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${kycDisplay.bg} rounded-full flex items-center justify-center`}>
                {kycDisplay.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">KYC Status</h3>
                <p className={`text-sm font-semibold ${kycDisplay.color}`}>
                  {kycDisplay.text}
                </p>
              </div>
            </div>
            <ChevronRightIcon className="w-5 h-5 text-gray-400" />
          </div>
          {kycStatus === 'none' && <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-amber-800 mb-3">
                Complete KYC verification to unlock higher transaction limits
                and additional features.
              </p>
              <button onClick={() => navigate('/kyc')} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                Start Verification
              </button>
            </div>}
          {kycStatus === 'pending' && <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                Your verification is being reviewed. This typically takes 24-48
                hours.
              </p>
            </div>}
          {kycStatus === 'verified' && <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <ShieldCheckIcon className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-green-900 mb-1">
                    Verification Complete
                  </p>
                  <p className="text-sm text-green-800">
                    You now have access to all features and higher limits.
                  </p>
                </div>
              </div>
            </div>}
          {kycStatus === 'rejected' && <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-red-800 mb-3">
                Your verification was rejected. Please review your information
                and try again.
              </p>
              <button onClick={() => navigate('/kyc')} className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                Retry Verification
              </button>
            </div>}
        </div>
        {/* Account Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Account Information
          </h3>
          <div className="space-y-4">
            <button onClick={() => navigate('/settings')} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">Settings</span>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
            <button onClick={() => navigate('/kyc')} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">
                Verification Details
              </span>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
        {/* Transaction Limits */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Transaction Limits
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Daily Limit</span>
              <span className="text-sm font-semibold text-gray-900">
                {kycStatus === 'verified' ? '$10,000' : '$1,000'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Monthly Limit</span>
              <span className="text-sm font-semibold text-gray-900">
                {kycStatus === 'verified' ? '$100,000' : '$5,000'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Single Transaction</span>
              <span className="text-sm font-semibold text-gray-900">
                {kycStatus === 'verified' ? '$5,000' : '$500'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}