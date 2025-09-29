import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import MainDashboard from '../dashboard/MainDashboard';
import ProductsPage from '../products/ProductsPage';
import { useNavigation } from '../../contexts/NavigationContext';

const Dashboard: React.FC = () => {
  const { currentPage } = useNavigation();

  const renderContent = () => {
    switch (currentPage) {
      case 'products':
        return <ProductsPage />;
      case 'dashboard':
      default:
        return <MainDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
