import React from 'react';
import { Home, CreditCard, Zap, TrendingUp, MoreHorizontal } from 'lucide-react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

export const BottomNavigation: React.FC = () => {
  const navItems: NavItem[] = [
    {
      icon: <Home className="w-6 h-6" />,
      label: 'Início',
      active: true
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      label: 'Cartões'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      label: 'Pix'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      label: 'Investir'
    },
    {
      icon: <MoreHorizontal className="w-6 h-6" />,
      label: 'Mais'
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
              item.active
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            <div className={`mb-1 ${item.active ? 'scale-110' : ''} transition-transform`}>
              {item.icon}
            </div>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};