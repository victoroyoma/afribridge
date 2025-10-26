import React, { useState } from 'react';
import { ArrowDownIcon, InfoIcon } from 'lucide-react';
export function Swap() {
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const handleSwap = () => {
    // Swap logic here
    alert('Swap functionality would be implemented here');
  };
  return <div className="w-full min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 pt-8 pb-12" style={{
      background: 'linear-gradient(45deg, #0891B2 0%, #F59E0B 33%, #DC2626 66%, #0891B2 100%)'
    }}>
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Swap</h1>
          <p className="text-white/90">Exchange your assets instantly</p>
        </div>
      </div>
      {/* Swap Interface */}
      <div className="px-4 -mt-6 max-w-md mx-auto">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          {/* From Section */}
          <div className="mb-4">
            <label className="text-xs text-gray-600 mb-2 block">From</label>
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <input type="number" placeholder="0.00" value={fromAmount} onChange={e => setFromAmount(e.target.value)} className="bg-transparent text-2xl font-bold text-gray-900 outline-none w-full" />
                <button className="flex items-center bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-200">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-xs font-bold text-amber-600">M</span>
                  </div>
                  <span className="font-semibold text-gray-900">KES</span>
                </button>
              </div>
              <p className="text-xs text-gray-600">Balance: 50,000 KES</p>
            </div>
          </div>
          {/* Swap Button */}
          <div className="flex justify-center -my-2">
            <button className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center shadow-md hover:bg-teal-700 transition-colors">
              <ArrowDownIcon className="w-5 h-5 text-white" />
            </button>
          </div>
          {/* To Section */}
          <div className="mb-6">
            <label className="text-xs text-gray-600 mb-2 block">To</label>
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <input type="number" placeholder="0.00" value={toAmount} onChange={e => setToAmount(e.target.value)} className="bg-transparent text-2xl font-bold text-gray-900 outline-none w-full" />
                <button className="flex items-center bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-200">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-xs font-bold text-teal-600">$</span>
                  </div>
                  <span className="font-semibold text-gray-900">USDC</span>
                </button>
              </div>
              <p className="text-xs text-gray-600">Balance: $200.00</p>
            </div>
          </div>
          {/* Exchange Rate */}
          <div className="bg-teal-50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-700">Exchange Rate</span>
              <span className="text-sm font-semibold text-gray-900">
                1 USDC = 132.5 KES
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Network Fee</span>
              <span className="text-sm font-semibold text-gray-900">$0.05</span>
            </div>
          </div>
          {/* Swap Button */}
          <button onClick={handleSwap} className="w-full bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold py-4 px-6 rounded-xl shadow-md transition-all duration-150 active:scale-95">
            Swap Now
          </button>
          {/* Info */}
          <div className="mt-4 flex items-start p-3 bg-blue-50 rounded-lg border border-blue-200">
            <InfoIcon className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-800">
              Powered by Arbitrum. Your swap will be processed instantly with
              low fees.
            </p>
          </div>
        </div>
        {/* Recent Swaps */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Swaps</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">26,500 KES → USDC</span>
              <span className="font-semibold text-gray-900">$200.00</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">13,250 KES → USDC</span>
              <span className="font-semibold text-gray-900">$100.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}