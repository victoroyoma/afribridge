import React, { useState } from 'react';
import { TrendingUpIcon, InfoIcon } from 'lucide-react';
export function Stake() {
  const [stakeAmount, setStakeAmount] = useState('');
  const handleStake = () => {
    alert('Staking functionality would be implemented here');
  };
  return <div className="w-full min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 pt-8 pb-12" style={{
      background: 'radial-gradient(circle at 30% 50%, #DC2626 0%, #0891B2 50%, #F59E0B 100%)'
    }}>
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Stake USDC</h1>
          <p className="text-white/90">Earn passive income on your crypto</p>
        </div>
      </div>
      {/* Staking Interface */}
      <div className="px-4 -mt-6 max-w-md mx-auto">
        {/* APY Card */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-6 shadow-lg mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/80 text-sm">Current APY</span>
            <TrendingUpIcon className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-5xl font-bold text-white mb-2">5.2%</h2>
          <p className="text-white/90 text-sm">
            Earn daily rewards on your staked USDC
          </p>
        </div>
        {/* Stake Form */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Stake Amount</h3>
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <label className="text-xs text-gray-600 mb-2 block">
              Amount to Stake
            </label>
            <div className="flex items-center justify-between">
              <input type="number" placeholder="0.00" value={stakeAmount} onChange={e => setStakeAmount(e.target.value)} className="bg-transparent text-2xl font-bold text-gray-900 outline-none w-full" />
              <span className="text-lg font-semibold text-gray-600">USDC</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-600">Available: $200.00</p>
              <button className="text-xs font-semibold text-teal-600">
                MAX
              </button>
            </div>
          </div>
          {/* Quick Amounts */}
          <div className="grid grid-cols-4 gap-2 mb-6">
            <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-200">
              $25
            </button>
            <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-200">
              $50
            </button>
            <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-200">
              $100
            </button>
            <button className="py-2 px-3 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-200">
              MAX
            </button>
          </div>
          {/* Earnings Preview */}
          <div className="bg-teal-50 rounded-xl p-4 mb-6">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">
              Estimated Earnings
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Daily</span>
                <span className="font-semibold text-gray-900">$0.03</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Monthly</span>
                <span className="font-semibold text-gray-900">$0.87</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Yearly</span>
                <span className="font-semibold text-teal-600">$10.40</span>
              </div>
            </div>
          </div>
          <button onClick={handleStake} className="w-full bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold py-4 px-6 rounded-xl shadow-md transition-all duration-150 active:scale-95">
            Stake USDC
          </button>
          <div className="mt-4 flex items-start p-3 bg-blue-50 rounded-lg border border-blue-200">
            <InfoIcon className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-800">
              No lock-up period. Unstake anytime. Rewards are distributed daily.
            </p>
          </div>
        </div>
        {/* Your Staking */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Your Staking</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Staked</span>
              <span className="text-lg font-bold text-gray-900">$45.50</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Earned</span>
              <span className="text-lg font-bold text-green-600">+$2.35</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pending Rewards</span>
              <span className="text-lg font-bold text-amber-600">$0.12</span>
            </div>
          </div>
          <button className="w-full mt-6 bg-white hover:bg-gray-50 active:bg-gray-100 text-teal-600 font-bold py-3 px-4 rounded-xl border-2 border-teal-600 transition-all duration-150 active:scale-95">
            Claim Rewards
          </button>
        </div>
      </div>
    </div>;
}