import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { XIcon, HomeIcon, WalletIcon, ArrowLeftRightIcon, TrendingUpIcon, BookOpenIcon, StoreIcon, UserIcon, SettingsIcon, ShieldCheckIcon, ChevronRightIcon } from 'lucide-react';
interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}
export function MenuDrawer({
  isOpen,
  onClose
}: MenuDrawerProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const menuItems = [{
    path: '/',
    icon: HomeIcon,
    label: 'Home',
    description: 'Landing page'
  }, {
    path: '/dashboard',
    icon: WalletIcon,
    label: 'Dashboard',
    description: 'View your wallet'
  }, {
    path: '/swap',
    icon: ArrowLeftRightIcon,
    label: 'Swap',
    description: 'Exchange tokens'
  }, {
    path: '/stake',
    icon: TrendingUpIcon,
    label: 'Stake',
    description: 'Earn rewards'
  }, {
    path: '/learn',
    icon: BookOpenIcon,
    label: 'Learn & Earn',
    description: 'Complete quizzes'
  }, {
    path: '/merchant',
    icon: StoreIcon,
    label: 'Merchant Hub',
    description: 'Accept payments'
  }, {
    path: '/profile',
    icon: UserIcon,
    label: 'Profile',
    description: 'Your account'
  }, {
    path: '/kyc',
    icon: ShieldCheckIcon,
    label: 'KYC Verification',
    description: 'Verify identity'
  }, {
    path: '/settings',
    icon: SettingsIcon,
    label: 'Settings',
    description: 'App preferences'
  }];
  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };
  if (!isOpen) return null;
  return <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <span className="text-2xl">🌍</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">AfriBridge</h2>
                <p className="text-xs text-white/80">Menu</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
              <XIcon className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
        {/* Menu Items */}
        <div className="p-4">
          <div className="space-y-2">
            {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return <button key={item.path} onClick={() => handleNavigate(item.path)} className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${isActive ? 'bg-teal-50 border-2 border-teal-600' : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isActive ? 'bg-teal-600' : 'bg-gray-200'}`}>
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                    </div>
                    <div className="text-left">
                      <p className={`font-semibold ${isActive ? 'text-teal-600' : 'text-gray-900'}`}>
                        {item.label}
                      </p>
                      <p className="text-xs text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRightIcon className={`w-5 h-5 ${isActive ? 'text-teal-600' : 'text-gray-400'}`} />
                </button>;
          })}
          </div>
        </div>
        {/* Footer */}
        <div className="p-4 border-t border-gray-200 mt-4">
          <p className="text-xs text-center text-gray-500">AfriBridge v1.0.0</p>
        </div>
      </div>
    </>;
}