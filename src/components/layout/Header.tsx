import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigation } from '../../contexts/NavigationContext';

const Header: React.FC = () => {
  const { user } = useAuth();
  const { currentPage } = useNavigation();

  const getHeaderInfo = () => {
    switch (currentPage) {
      case 'products':
        return {
          title: 'Produtos',
          subtitle: 'Gerencie seu estoque de autopeças'
        };
      case 'dashboard':
      default:
        return {
          title: 'Dashboard',
          subtitle: 'Visão geral do seu negócio de autopeças'
        };
    }
  };

  const { title, subtitle } = getHeaderInfo();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
            <p className="text-sm text-gray-500">{subtitle}</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Perfil do usuário */}
            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user?.username}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="material-icons text-white text-sm">person</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
