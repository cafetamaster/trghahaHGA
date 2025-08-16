import React from 'react';
import { Header } from './components/Header';
import { Balance } from './components/Balance';
import { TransactionList } from './components/TransactionList';
import { BottomNavigation } from './components/BottomNavigation';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto bg-white min-h-screen relative">
        <Header />
        <Balance />
        <TransactionList />
        
        {/* Spacer para evitar que o conteúdo fique atrás da navegação */}
        <div className="h-24"></div>
        
        <BottomNavigation />
      </div>
    </div>
  );
}

export default App;