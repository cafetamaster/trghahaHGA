import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const Balance: React.FC = () => {
  const [showBalance, setShowBalance] = React.useState(true);
  const balance = "R$ 2.547,83";

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 px-4 py-6 mx-4 mt-4 rounded-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">Saldo disponível</p>
          <div className="flex items-center space-x-3">
            <p className="text-2xl font-bold text-green-600">
              {showBalance ? balance : "••••••"}
            </p>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};