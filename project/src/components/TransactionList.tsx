import React from 'react';

interface Transaction {
  date: string;
  description: string;
  amount: string;
  type: 'debit' | 'credit';
}

export const TransactionList: React.FC = () => {
  const transactions: Transaction[] = [
    {
      date: '15/08/2025',
      description: 'Fatura descontada – MAESTRELLO INTERMEDIAÇÕES COMERCIAIS LTDA',
      amount: '591,00',
      type: 'debit'
    },
    {
      date: '15/08/2025',
      description: 'Fatura descontada – MAESTRELLO INTERMEDIAÇÕES COMERCIAIS LTDA',
      amount: '294,00',
      type: 'debit'
    }
  ];

  return (
    <div className="mx-4 mt-6 bg-white rounded-xl shadow-sm">
      <div className="px-4 py-3 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">Últimas transações</h2>
      </div>
      <div className="divide-y divide-gray-100">
        {transactions.map((transaction, index) => (
          <div key={index} className="px-4 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-1">
                  <span className="text-sm font-medium text-gray-600">
                    {transaction.date}
                  </span>
                </div>
                <p className="text-sm text-gray-800 leading-relaxed pr-4">
                  {transaction.description}
                </p>
              </div>
              <div className="flex-shrink-0 text-right">
                <span className={`text-lg font-semibold ${
                  transaction.type === 'debit' ? 'text-red-600' : 'text-green-600'
                }`}>
                  {transaction.type === 'debit' ? '-' : '+'}R$ {transaction.amount}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};