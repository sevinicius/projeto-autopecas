import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigation } from '../../contexts/NavigationContext';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { currentPage, setCurrentPage } = useNavigation();

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col">
      {/* Logo e Brand */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <span className="material-icons text-blue-600 text-lg">directions_car</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Vini Autos</h1>
            <p className="text-xs text-gray-500">Sistema de Autopeças</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {/* Dashboard */}
          <div 
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
              currentPage === 'dashboard' 
                ? 'bg-blue-50 border-r-2 border-blue-600 text-blue-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
            onClick={() => setCurrentPage('dashboard')}
          >
            <span className="material-icons text-lg">dashboard</span>
            <span className="font-medium text-sm">Dashboard</span>
          </div>

          {/* Produtos */}
          <div 
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
              currentPage === 'products' 
                ? 'bg-blue-50 border-r-2 border-blue-600 text-blue-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
            onClick={() => setCurrentPage('products')}
          >
            <span className="material-icons text-lg">inventory_2</span>
            <span className="font-medium text-sm">Produtos</span>
          </div>

          {/* Vendas */}
          <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors cursor-pointer">
            <span className="material-icons text-lg">trending_up</span>
            <span className="font-medium text-sm">Vendas</span>
            <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Em breve</span>
          </div>

          {/* Relatórios */}
          <div className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors cursor-pointer">
            <span className="material-icons text-lg">bar_chart</span>
            <span className="font-medium text-sm">Relatórios</span>
            <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Em breve</span>
          </div>
        </div>
      </nav>

      {/* User Info e Logout */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
            <span className="material-icons text-gray-600 text-sm">person</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">{user?.username}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
        
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors group"
        >
          <span className="material-icons text-xl group-hover:text-red-600">logout</span>
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
