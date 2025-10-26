import React, { useEffect, useState, createContext, useContext } from 'react';
interface WalletContextType {
  isConnected: boolean;
  address: string | null;
  network: string;
  balance: string;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchNetwork: (network: string) => void;
  kycStatus: 'none' | 'pending' | 'verified' | 'rejected';
  updateKycStatus: (status: 'none' | 'pending' | 'verified' | 'rejected') => void;
  completedQuizzes: string[];
  completeQuiz: (quizId: string, reward: number) => void;
  totalEarned: number;
}
const WalletContext = createContext<WalletContextType | undefined>(undefined);
const NETWORKS = {
  arbitrum: {
    name: 'Arbitrum One',
    chainId: '42161'
  },
  ethereum: {
    name: 'Ethereum Mainnet',
    chainId: '1'
  },
  polygon: {
    name: 'Polygon',
    chainId: '137'
  },
  optimism: {
    name: 'Optimism',
    chainId: '10'
  }
};
export function WalletProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [network, setNetwork] = useState('arbitrum');
  const [balance, setBalance] = useState('0.00');
  const [kycStatus, setKycStatus] = useState<'none' | 'pending' | 'verified' | 'rejected'>('none');
  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>([]);
  const [totalEarned, setTotalEarned] = useState(0);
  useEffect(() => {
    const savedWallet = localStorage.getItem('wallet');
    const savedKyc = localStorage.getItem('kycStatus');
    const savedQuizzes = localStorage.getItem('completedQuizzes');
    const savedEarned = localStorage.getItem('totalEarned');
    if (savedWallet) {
      const data = JSON.parse(savedWallet);
      setIsConnected(data.isConnected);
      setAddress(data.address);
      setNetwork(data.network);
      setBalance(data.balance);
    }
    if (savedKyc) {
      setKycStatus(savedKyc as 'none' | 'pending' | 'verified' | 'rejected');
    }
    if (savedQuizzes) {
      setCompletedQuizzes(JSON.parse(savedQuizzes));
    }
    if (savedEarned) {
      setTotalEarned(parseFloat(savedEarned));
    }
  }, []);
  const connectWallet = async () => {
    const mockAddress = '0x' + Math.random().toString(16).substring(2, 42);
    const mockBalance = (Math.random() * 1000).toFixed(2);
    setIsConnected(true);
    setAddress(mockAddress);
    setBalance(mockBalance);
    const walletData = {
      isConnected: true,
      address: mockAddress,
      network,
      balance: mockBalance
    };
    localStorage.setItem('wallet', JSON.stringify(walletData));
  };
  const disconnectWallet = () => {
    setIsConnected(false);
    setAddress(null);
    setBalance('0.00');
    localStorage.removeItem('wallet');
  };
  const switchNetwork = (newNetwork: string) => {
    setNetwork(newNetwork);
    if (isConnected) {
      const walletData = {
        isConnected,
        address,
        network: newNetwork,
        balance
      };
      localStorage.setItem('wallet', JSON.stringify(walletData));
    }
  };
  const updateKycStatus = (status: 'none' | 'pending' | 'verified' | 'rejected') => {
    setKycStatus(status);
    localStorage.setItem('kycStatus', status);
  };
  const completeQuiz = (quizId: string, reward: number) => {
    if (!completedQuizzes.includes(quizId)) {
      const newCompleted = [...completedQuizzes, quizId];
      const newTotal = totalEarned + reward;
      const newBalance = (parseFloat(balance) + reward).toFixed(2);
      setCompletedQuizzes(newCompleted);
      setTotalEarned(newTotal);
      setBalance(newBalance);
      localStorage.setItem('completedQuizzes', JSON.stringify(newCompleted));
      localStorage.setItem('totalEarned', newTotal.toString());
      if (isConnected) {
        const walletData = {
          isConnected,
          address,
          network,
          balance: newBalance
        };
        localStorage.setItem('wallet', JSON.stringify(walletData));
      }
    }
  };
  return <WalletContext.Provider value={{
    isConnected,
    address,
    network,
    balance,
    connectWallet,
    disconnectWallet,
    switchNetwork,
    kycStatus,
    updateKycStatus,
    completedQuizzes,
    completeQuiz,
    totalEarned
  }}>
      {children}
    </WalletContext.Provider>;
}
export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return context;
}