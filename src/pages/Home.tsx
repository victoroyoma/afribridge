import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRightIcon, WalletIcon, TrendingUpIcon, BookOpenIcon, ShieldCheckIcon, PlayCircleIcon } from 'lucide-react';
export function Home() {
  const navigate = useNavigate();
  return <div className="w-full min-h-screen pb-20">
      {/* Hero Section with African-inspired gradient */}
      <div className="relative px-4 pt-12 pb-20" style={{
      background: 'linear-gradient(135deg, #F59E0B 0%, #DC2626 50%, #0891B2 100%)'
    }}>
        <div className="max-w-md mx-auto">
          {/* Trust Badges */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <ShieldCheckIcon className="w-4 h-4 text-white mr-1" />
              <span className="text-xs text-white font-semibold">
                Powered by Arbitrum
              </span>
            </div>
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-xs text-white font-semibold">Audited</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome to Afribridge
          </h1>
          <p className="text-lg text-white/90 mb-6">
            Your gateway to DeFi on Arbitrum. Earn, learn, and grow your crypto
            in Africa.
          </p>
          {/* Demo Video CTA */}
          <button className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-semibold py-3 px-4 rounded-xl mb-3 flex items-center justify-center hover:bg-white/20 transition-colors">
            <PlayCircleIcon className="w-5 h-5 mr-2" />
            Watch 10-Second Demo
          </button>
          <button onClick={() => navigate('/dashboard')} className="w-full bg-white hover:bg-gray-50 text-teal-600 font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-150 active:scale-95 flex items-center justify-center">
            Get Started
            <ArrowRightIcon className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
      {/* Features Section */}
      <div className="px-4 py-8 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Why Afribridge?
        </h2>
        <div className="space-y-4">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
              <WalletIcon className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Easy Wallet
            </h3>
            <p className="text-sm text-gray-600">
              Connect with mobile money and manage your USDC seamlessly. Built
              for African users.
            </p>
          </div>
          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUpIcon className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Earn Yield</h3>
            <p className="text-sm text-gray-600">
              Stake your USDC and earn competitive yields. No minimum, no
              lock-up periods.
            </p>
          </div>
          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
              <BookOpenIcon className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Learn & Earn
            </h3>
            <p className="text-sm text-gray-600">
              Complete quizzes about crypto and DeFi. Earn $2 USDC for each
              completed quiz!
            </p>
          </div>
        </div>
        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-teal-600">5.2%</p>
            <p className="text-xs text-gray-600 mt-1">APY</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-teal-600">$2M+</p>
            <p className="text-xs text-gray-600 mt-1">TVL</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-teal-600">10K+</p>
            <p className="text-xs text-gray-600 mt-1">Users</p>
          </div>
        </div>
        {/* CTA */}
        <div className="mt-8 p-6 bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold text-white mb-2">Ready to start?</h3>
          <p className="text-sm text-white/90 mb-4">
            Join thousands of Africans earning with crypto
          </p>
          <button onClick={() => navigate('/dashboard')} className="w-full bg-white hover:bg-gray-50 text-teal-600 font-bold py-3 px-4 rounded-xl transition-all duration-150 active:scale-95">
            Open Wallet
          </button>
        </div>
      </div>
    </div>;
}