import React from 'react';

const RecentSales: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Módulo de Vendas</h3>
        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
          Em desenvolvimento
        </span>
      </div>
      
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
          <span className="material-icons text-blue-600 text-2xl">point_of_sale</span>
        </div>
        <h4 className="text-lg font-medium text-gray-900 mb-2">Sistema de Vendas</h4>
        <p className="text-sm text-gray-500 mb-4">
          O módulo de vendas está em desenvolvimento. Em breve você poderá:
        </p>
        <ul className="text-sm text-gray-600 text-left space-y-1">
          <li className="flex items-center">
            <span className="material-icons text-green-500 text-sm mr-2">check</span>
            Registrar vendas de produtos
          </li>
          <li className="flex items-center">
            <span className="material-icons text-green-500 text-sm mr-2">check</span>
            Acompanhar histórico de vendas
          </li>
          <li className="flex items-center">
            <span className="material-icons text-green-500 text-sm mr-2">check</span>
            Gerar relatórios de vendas
          </li>
          <li className="flex items-center">
            <span className="material-icons text-green-500 text-sm mr-2">check</span>
            Gerenciar clientes
          </li>
        </ul>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button 
          className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium"
          disabled
        >
          Módulo em desenvolvimento
        </button>
      </div>
    </div>
  );
};

export default RecentSales;
