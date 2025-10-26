import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HomeIcon, WalletIcon, ArrowLeftRightIcon, StoreIcon, UserIcon, MenuIcon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { MenuDrawer } from './MenuDrawer';
export function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    isConnected
  } = useWallet();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Don't show navigation on login page or if not connected
  if (location.pathname === '/login' || !isConnected) {
    return null;
  }
  const navItems = [{
    path: '/',
    icon: HomeIcon,
    label: 'Home'
  }, {
    path: '/dashboard',
    icon: WalletIcon,
    label: 'Wallet'
  }, {
    path: '/swap',
    icon: ArrowLeftRightIcon,
    label: 'Swap'
  }, {
    path: '/merchant',
    icon: StoreIcon,
    label: 'Merchant'
  }, {
    path: '/profile',
    icon: UserIcon,
    label: 'Profile'
  }];
  return <>
      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-md mx-auto px-2 py-2">
          <div className="flex items-center justify-around">
            {/* Menu Button */}
            <button onClick={() => setIsMenuOpen(true)} className="flex flex-col items-center justify-center py-2 px-2 rounded-xl transition-all text-gray-600 hover:bg-gray-50">
              <MenuIcon className="w-5 h-5 mb-1 text-gray-600" />
              <span className="text-xs font-medium text-gray-600">Menu</span>
            </button>
            {navItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return <button key={item.path} onClick={() => navigate(item.path)} className={`flex flex-col items-center justify-center py-2 px-2 rounded-xl transition-all ${isActive ? 'bg-teal-50 text-teal-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-teal-600' : 'text-gray-600'}`} />
                  <span className={`text-xs font-medium ${isActive ? 'text-teal-600' : 'text-gray-600'}`}>
                    {item.label}
                  </span>
                </button>;
          })}
          </div>
        </div>
      </nav>
    </>;
}