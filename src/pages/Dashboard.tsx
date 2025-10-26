import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon, ArrowUpIcon, ArrowDownIcon, TrendingUpIcon, SunIcon, MoonIcon } from 'lucide-react';
import { VoiceButton } from '../components/VoiceButton';
import { ProgressTracker } from '../components/ProgressTracker';
import { ShareButton } from '../components/ShareButton';
import { SkeletonCard } from '../components/SkeletonCard';
export function Dashboard() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);
  const journeySteps = [{
    id: 'wallet',
    label: 'Connect Wallet',
    completed: true
  }, {
    id: 'swap',
    label: 'Complete First Swap',
    completed: true
  }, {
    id: 'stake',
    label: 'Stake USDC',
    completed: true
  }, {
    id: 'learn',
    label: 'Complete a Quiz',
    completed: false
  }, {
    id: 'merchant',
    label: 'Try Merchant Hub',
    completed: false
  }];
  return <div className={`w-full min-h-screen pb-20 ${highContrast ? 'bg-black' : 'bg-gray-50'}`}>
      {/* Header with gradient */}
      <div className="px-4 pt-8 pb-24" style={{
      background: highContrast ? 'linear-gradient(135deg, #0891B2 0%, #0891B2 100%)' : 'linear-gradient(135deg, #F59E0B 0%, #DC2626 50%, #0891B2 100%)'
    }}>
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <h1 className={`text-2xl font-bold ${highContrast ? 'text-white' : 'text-white'}`}>
                My Wallet
              </h1>
              <VoiceButton text="My Wallet. View your crypto balance and activity" />
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setHighContrast(!highContrast)} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors" aria-label="Toggle high contrast">
                {highContrast ? <SunIcon className="w-5 h-5 text-white" /> : <MoonIcon className="w-5 h-5 text-white" />}
              </button>
              <button onClick={() => setShowBalance(!showBalance)} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                {showBalance ? <EyeIcon className="w-5 h-5 text-white" /> : <EyeOffIcon className="w-5 h-5 text-white" />}
              </button>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-white/80 mb-2">Total Balance</p>
            <h2 className="text-5xl font-bold text-white mb-2">
              {showBalance ? '$245.50' : '••••••'}
            </h2>
            <p className="text-sm text-white/90">
              {showBalance ? '+$12.50 (5.4%) this week' : '•••••'}
            </p>
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="px-4 -mt-16 max-w-md mx-auto">
        <div className={`${highContrast ? 'bg-gray-900 border-white' : 'bg-white'} rounded-2xl p-6 shadow-lg border ${highContrast ? 'border-2' : 'border-gray-100'} mb-6`}>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => navigate('/swap')} className={`flex flex-col items-center p-4 ${highContrast ? 'bg-teal-600' : 'bg-teal-50'} rounded-xl hover:opacity-90 transition-opacity`}>
              <div className={`w-12 h-12 ${highContrast ? 'bg-white' : 'bg-teal-600'} rounded-full flex items-center justify-center mb-2`}>
                <ArrowUpIcon className={`w-6 h-6 ${highContrast ? 'text-teal-600' : 'text-white'}`} />
              </div>
              <span className={`text-sm font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                Swap
              </span>
            </button>
            <button onClick={() => navigate('/stake')} className={`flex flex-col items-center p-4 ${highContrast ? 'bg-teal-600' : 'bg-red-50'} rounded-xl hover:opacity-90 transition-opacity`}>
              <div className={`w-12 h-12 ${highContrast ? 'bg-white' : 'bg-red-600'} rounded-full flex items-center justify-center mb-2`}>
                <ArrowDownIcon className={`w-6 h-6 ${highContrast ? 'text-red-600' : 'text-white'}`} />
              </div>
              <span className={`text-sm font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                Stake
              </span>
            </button>
          </div>
        </div>
        {/* Progress Tracker */}
        {isLoading ? <SkeletonCard /> : <div className="mb-6">
            <ProgressTracker steps={journeySteps} />
            <ShareButton message="Just hit 60% on my crypto journey with AfriBridge! 🚀 Swapped, staked, and earning on Arbitrum. Join me!" className="w-full mt-4 bg-white hover:bg-gray-50 text-gray-900 font-semibold py-3 px-4 rounded-xl border-2 border-gray-200 transition-all" />
          </div>}
        {/* Savings Tracker */}
        {isLoading ? <SkeletonCard /> : <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 shadow-lg mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">Smart Savings</h3>
                <VoiceButton text="Smart Savings. Your USDC protected from inflation" className="hover:bg-white/20" />
              </div>
              <TrendingUpIcon className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm text-white/90 mb-4">
              USDC vs Naira Inflation Protection
            </p>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-white/90">
                  Your $200 USDC saved
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/80">
                  vs NGN (32% inflation)
                </span>
                <span className="text-lg font-bold text-white">
                  +$64 protected
                </span>
              </div>
            </div>
          </div>}
        {/* Assets */}
        {isLoading ? <SkeletonCard /> : <div className={`${highContrast ? 'bg-gray-900 border-white' : 'bg-white'} rounded-2xl p-6 shadow-sm border ${highContrast ? 'border-2' : 'border-gray-100'} mb-6`}>
            <h3 className={`text-lg font-bold ${highContrast ? 'text-white' : 'text-gray-900'} mb-4`}>
              Your Assets
            </h3>
            <div className="space-y-4">
              {/* USDC */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${highContrast ? 'bg-teal-600' : 'bg-teal-100'} rounded-full flex items-center justify-center mr-3`}>
                    <span className={`text-lg font-bold ${highContrast ? 'text-white' : 'text-teal-600'}`}>
                      $
                    </span>
                  </div>
                  <div>
                    <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                      USDC
                    </p>
                    <p className={`text-xs ${highContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                      USD Coin
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                    $200.00
                  </p>
                  <p className="text-xs text-green-600">+2.5%</p>
                </div>
              </div>
              {/* Staked USDC */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${highContrast ? 'bg-amber-600' : 'bg-amber-100'} rounded-full flex items-center justify-center mr-3`}>
                    <span className={`text-lg font-bold ${highContrast ? 'text-white' : 'text-amber-600'}`}>
                      S
                    </span>
                  </div>
                  <div>
                    <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                      Staked USDC
                    </p>
                    <p className={`text-xs ${highContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                      Earning 5.2% APY
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                    $45.50
                  </p>
                  <p className="text-xs text-green-600">+$0.02/day</p>
                </div>
              </div>
            </div>
          </div>}
        {/* Recent Activity */}
        {isLoading ? <SkeletonCard /> : <div className={`${highContrast ? 'bg-gray-900 border-white' : 'bg-white'} rounded-2xl p-6 shadow-sm border ${highContrast ? 'border-2' : 'border-gray-100'}`}>
            <h3 className={`text-lg font-bold ${highContrast ? 'text-white' : 'text-gray-900'} mb-4`}>
              Recent Activity
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <ArrowDownIcon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                      Staked
                    </p>
                    <p className={`text-xs ${highContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                      2 hours ago
                    </p>
                  </div>
                </div>
                <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                  +$45.50
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                    <ArrowUpIcon className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                      Swapped
                    </p>
                    <p className={`text-xs ${highContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                      1 day ago
                    </p>
                  </div>
                </div>
                <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                  $200.00
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-xs font-bold text-amber-600">★</span>
                  </div>
                  <div>
                    <p className={`font-semibold ${highContrast ? 'text-white' : 'text-gray-900'}`}>
                      Quiz Reward
                    </p>
                    <p className={`text-xs ${highContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                      3 days ago
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-green-600">+$2.00</p>
              </div>
            </div>
          </div>}
      </div>
    </div>;
}