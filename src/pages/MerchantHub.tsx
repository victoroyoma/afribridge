import React, { useEffect, useState, createElement } from 'react';
import { QrCodeIcon, TrendingUpIcon, DollarSignIcon, InfoIcon, DownloadIcon, Share2Icon, MaximizeIcon, SmartphoneIcon, CheckCircleIcon, ArrowRightIcon, PiggyBankIcon } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { VoiceButton } from '../components/VoiceButton';
import { SkeletonCard } from '../components/SkeletonCard';
export function MerchantHub() {
  const [merchantAddress] = useState('0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb');
  const [showQR, setShowQR] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [isLoading, setIsLoading] = useState(true);
  const [isPOSMode, setIsPOSMode] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [currency, setCurrency] = useState('NGN');
  const [stakedAmount, setStakedAmount] = useState('125.50');
  const [stakeInput, setStakeInput] = useState('');
  const [showStakeModal, setShowStakeModal] = useState(false);
  const [mobileMoneyProvider, setMobileMoneyProvider] = useState('mpesa');
  const [mobileMoneyNumber, setMobileMoneyNumber] = useState('');
  const [settlementAmount, setSettlementAmount] = useState('');
  const [showSettlementModal, setShowSettlementModal] = useState(false);
  // Exchange rates (would come from Chainlink oracle in production)
  const exchangeRates = {
    NGN: 132.5,
    KES: 140.0,
    USD: 1.0
  };
  const mobileMoneyProviders = [{
    id: 'mpesa',
    name: 'M-Pesa',
    logo: '📱',
    countries: ['Kenya', 'Tanzania']
  }, {
    id: 'mtn',
    name: 'MTN Mobile Money',
    logo: '💛',
    countries: ['Uganda', 'Ghana', 'Nigeria']
  }, {
    id: 'airtel',
    name: 'Airtel Money',
    logo: '🔴',
    countries: ['Kenya', 'Uganda', 'Nigeria']
  }, {
    id: 'orange',
    name: 'Orange Money',
    logo: '🟠',
    countries: ['Senegal', "Côte d'Ivoire"]
  }];
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setShowQR(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);
  const salesData = {
    total: '250.75',
    today: '45.20',
    week: '250.75',
    month: '1,024.50'
  };
  const recentTransactions = [{
    id: 1,
    amount: '12.50',
    customer: 'Customer #2847',
    time: '2 mins ago',
    status: 'completed'
  }, {
    id: 2,
    amount: '8.75',
    customer: 'Customer #2846',
    time: '15 mins ago',
    status: 'completed'
  }, {
    id: 3,
    amount: '24.00',
    customer: 'Customer #2845',
    time: '1 hour ago',
    status: 'completed'
  }];
  const calculateUSDC = () => {
    if (!paymentAmount) return '0.00';
    const amount = parseFloat(paymentAmount);
    const rate = exchangeRates[currency];
    return (amount / rate).toFixed(2);
  };
  const downloadQR = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'afribridge-qr.png';
      link.href = url;
      link.click();
    }
  };
  const handleStake = () => {
    if (stakeInput && parseFloat(stakeInput) > 0) {
      const newStaked = (parseFloat(stakedAmount) + parseFloat(stakeInput)).toFixed(2);
      setStakedAmount(newStaked);
      setStakeInput('');
      setShowStakeModal(false);
    }
  };
  const handleSettlement = () => {
    if (settlementAmount && mobileMoneyNumber && parseFloat(settlementAmount) > 0) {
      // In production, this would trigger the settlement transaction
      alert(`Settlement initiated: ${settlementAmount} USDC to ${mobileMoneyProvider.toUpperCase()} ${mobileMoneyNumber}`);
      setSettlementAmount('');
      setMobileMoneyNumber('');
      setShowSettlementModal(false);
    }
  };
  if (isPOSMode) {
    return <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center p-4">
        <button onClick={() => setIsPOSMode(false)} className="absolute top-4 right-4 text-white text-sm">
          Exit POS Mode
        </button>
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Scan to Pay</h1>
          <div className="flex items-center justify-center gap-4 mb-4">
            <select value={currency} onChange={e => setCurrency(e.target.value)} className="bg-white/10 text-white border-2 border-white rounded-lg px-4 py-2 text-lg">
              <option value="NGN">NGN</option>
              <option value="KES">KES</option>
              <option value="USD">USD</option>
            </select>
            <input type="number" value={paymentAmount} onChange={e => setPaymentAmount(e.target.value)} placeholder="Enter amount" className="bg-white/10 text-white border-2 border-white rounded-lg px-4 py-2 text-lg w-48 placeholder-white/50" />
          </div>
          {paymentAmount && <p className="text-2xl text-white/80">≈ {calculateUSDC()} USDC</p>}
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-2xl">
          <QRCodeSVG value={`ethereum:${merchantAddress}?amount=${calculateUSDC()}`} size={300} level="H" includeMargin />
        </div>
        <p className="text-white/60 text-sm mt-8 max-w-md text-center">
          Customer scans this QR code to pay instantly with USDC
        </p>
      </div>;
  }
  return <div className="w-full min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 pt-8 pb-12" style={{
      background: 'linear-gradient(135deg, #F59E0B 0%, #DC2626 50%, #0891B2 100%)'
    }}>
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl font-bold text-white">Merchant Hub</h1>
            <VoiceButton text="Merchant Hub. Accept USDC payments instantly" />
          </div>
          <p className="text-white/90">
            Accept payments, earn yield, settle to mobile money
          </p>
        </div>
      </div>
      <div className="px-4 -mt-6 max-w-md mx-auto">
        {/* Yield Staking Section */}
        {isLoading ? <SkeletonCard /> : <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-6 shadow-lg mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">Merchant Yield</h3>
                <PiggyBankIcon className="w-6 h-6 text-white" />
              </div>
              <div className="bg-white/20 px-3 py-1 rounded-full">
                <span className="text-sm font-bold text-white">5.2% APY</span>
              </div>
            </div>
            <p className="text-sm text-white/90 mb-4">
              Stake your earnings and earn passive income on idle funds
            </p>
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-white/80">Staked Balance</span>
                <span className="text-2xl font-bold text-white">
                  ${stakedAmount}
                </span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-white/70">Daily Earnings</span>
                <span className="text-sm font-semibold text-green-300">
                  +${(parseFloat(stakedAmount) * 0.052 / 365).toFixed(2)}
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                <div className="bg-green-400 h-2 rounded-full" style={{
              width: '65%'
            }}></div>
              </div>
              <p className="text-xs text-white/70">
                65% of available balance staked
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setShowStakeModal(true)} className="bg-white hover:bg-gray-100 text-purple-600 font-bold py-3 px-4 rounded-xl transition-all">
                Stake More
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-4 rounded-xl transition-all">
                Unstake
              </button>
            </div>
          </div>}
        {/* Mobile Money Settlement Section */}
        {isLoading ? <SkeletonCard /> : <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 shadow-lg mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">
                  Mobile Money Settlement
                </h3>
                <SmartphoneIcon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-sm text-white/90 mb-4">
              Instantly convert USDC to local currency via mobile money
            </p>
            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-white/80">
                  Available to Settle
                </span>
                <span className="text-2xl font-bold text-white">
                  ${salesData[selectedPeriod]}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {mobileMoneyProviders.map(provider => <button key={provider.id} onClick={() => setMobileMoneyProvider(provider.id)} className={`flex items-center justify-center gap-2 p-3 rounded-lg transition-all ${mobileMoneyProvider === provider.id ? 'bg-white text-green-600' : 'bg-white/20 text-white hover:bg-white/30'}`}>
                    <span className="text-xl">{provider.logo}</span>
                    <span className="text-xs font-semibold">
                      {provider.name.split(' ')[0]}
                    </span>
                  </button>)}
              </div>
              <div className="text-xs text-white/70 text-center">
                {mobileMoneyProviders.find(p => p.id === mobileMoneyProvider)?.countries.join(', ')}
              </div>
            </div>
            <button onClick={() => setShowSettlementModal(true)} className="w-full bg-white hover:bg-gray-100 text-green-600 font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2">
              <ArrowRightIcon className="w-5 h-5" />
              Settle to{' '}
              {mobileMoneyProvider === 'mpesa' ? 'M-Pesa' : mobileMoneyProvider.toUpperCase()}
            </button>
            <div className="mt-3 p-3 bg-white/10 rounded-lg">
              <p className="text-xs text-white/90">
                <CheckCircleIcon className="w-3 h-3 inline mr-1" />
                Instant settlement • 1% fee • No minimum amount
              </p>
            </div>
          </div>}
        {/* QR Code Card */}
        {isLoading ? <SkeletonCard /> : <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                Accept Payment
              </h3>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsPOSMode(true)} className="p-2 bg-teal-50 rounded-lg hover:bg-teal-100" aria-label="POS Mode">
                  <MaximizeIcon className="w-5 h-5 text-teal-600" />
                </button>
                <QrCodeIcon className="w-6 h-6 text-teal-600" />
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white p-4 rounded-xl border-2 border-teal-600 inline-block mb-4 relative">
                <QRCodeSVG value={`ethereum:${merchantAddress}?amount=0`} size={200} level="H" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/50 rounded-xl">
                  <button onClick={() => setIsPOSMode(true)} className="text-white text-sm font-semibold">
                    Open POS Mode
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-600 mb-4 break-all font-mono">
                {merchantAddress}
              </p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <button onClick={() => navigator.share?.({
              title: 'My Payment QR',
              text: merchantAddress
            })} className="flex items-center justify-center bg-white hover:bg-gray-50 text-teal-600 font-semibold py-2 px-3 rounded-lg border-2 border-teal-600 text-sm">
                  <Share2Icon className="w-4 h-4 mr-1" />
                  Share
                </button>
                <button onClick={downloadQR} className="flex items-center justify-center bg-white hover:bg-gray-50 text-teal-600 font-semibold py-2 px-3 rounded-lg border-2 border-teal-600 text-sm">
                  <DownloadIcon className="w-4 h-4 mr-1" />
                  Save
                </button>
              </div>
              <button onClick={() => setIsPOSMode(true)} className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-xl mb-3 flex items-center justify-center gap-2">
                <MaximizeIcon className="w-5 h-5" />
                Open POS Mode
              </button>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200 flex items-start">
              <InfoIcon className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-blue-800">
                Payments confirm in under 1 second on Arbitrum. No transaction
                fees for you!
              </p>
            </div>
          </div>}
        {/* Revenue Dashboard */}
        {isLoading ? <SkeletonCard /> : <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Your Sales</h3>
              <TrendingUpIcon className="w-6 h-6 text-green-600" />
            </div>
            {/* Period Selector */}
            <div className="flex gap-2 mb-4">
              {['today', 'week', 'month'].map(period => <button key={period} onClick={() => setSelectedPeriod(period)} className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${selectedPeriod === period ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>)}
            </div>
            {/* Sales Amount */}
            <div className="text-center py-6 bg-teal-50 rounded-xl mb-4">
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <h2 className="text-4xl font-bold text-teal-600 mb-1">
                {salesData[selectedPeriod]} USDC
              </h2>
              <p className="text-xs text-gray-600">
                ≈{' '}
                {(parseFloat(salesData[selectedPeriod].replace(',', '')) * 132.5).toLocaleString()}{' '}
                KES
              </p>
            </div>
            <button className="w-full bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2 px-4 rounded-lg border border-gray-300 text-sm">
              Export Report
            </button>
          </div>}
        {/* Recent Transactions */}
        {isLoading ? <SkeletonCard /> : <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Recent Transactions
            </h3>
            <div className="space-y-3">
              {recentTransactions.map(tx => <div key={tx.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <DollarSignIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {tx.customer}
                      </p>
                      <p className="text-xs text-gray-600">{tx.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">+${tx.amount}</p>
                    <p className="text-xs text-gray-500 capitalize">
                      {tx.status}
                    </p>
                  </div>
                </div>)}
            </div>
          </div>}
      </div>
      {/* Stake Modal */}
      {showStakeModal && <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Stake USDC</h3>
            <p className="text-sm text-gray-600 mb-4">
              Earn 5.2% APY on your staked balance
            </p>
            <input type="number" value={stakeInput} onChange={e => setStakeInput(e.target.value)} placeholder="Amount to stake" className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-4 text-lg" />
            <div className="flex gap-3">
              <button onClick={() => setShowStakeModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-xl">
                Cancel
              </button>
              <button onClick={handleStake} className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-xl">
                Stake
              </button>
            </div>
          </div>
        </div>}
      {/* Settlement Modal */}
      {showSettlementModal && <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Settle to Mobile Money
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Convert USDC to{' '}
              {mobileMoneyProvider === 'mpesa' ? 'M-Pesa' : mobileMoneyProvider.toUpperCase()}
            </p>
            <input type="number" value={settlementAmount} onChange={e => setSettlementAmount(e.target.value)} placeholder="Amount in USDC" className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-3 text-lg" />
            <input type="tel" value={mobileMoneyNumber} onChange={e => setMobileMoneyNumber(e.target.value)} placeholder="Mobile Money Number" className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-4 text-lg" />
            {settlementAmount && <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <p className="text-sm text-gray-600 mb-1">You will receive:</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(parseFloat(settlementAmount) * exchangeRates.KES).toFixed(2)}{' '}
                  KES
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  1% fee (${(parseFloat(settlementAmount) * 0.01).toFixed(2)})
                </p>
              </div>}
            <div className="flex gap-3">
              <button onClick={() => setShowSettlementModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-xl">
                Cancel
              </button>
              <button onClick={handleSettlement} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl">
                Settle
              </button>
            </div>
          </div>
        </div>}
    </div>;
}