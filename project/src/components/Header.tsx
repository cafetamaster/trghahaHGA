import React from 'react';
import { Landmark } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm px-4 py-4">
      <div className="flex items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-yellow-400 p-2 rounded-lg">
            <Landmark className="w-6 h-6 text-blue-900" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-blue-900">Banco do Brasil</h1>
          </div>
        </div>
      </div>
    </header>
  );
};