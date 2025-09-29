import React from 'react';

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: 'blue' | 'green' | 'orange' | 'red';
  subtitle?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, color, subtitle }) => {
  const colorClasses = {
    blue: 'bg-blue-500 text-white',
    green: 'bg-green-500 text-white',
    orange: 'bg-orange-500 text-white',
    red: 'bg-red-500 text-white'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          <span className="material-icons text-xl">{icon}</span>
        </div>
      </div>
    </div>
  );
};

interface DashboardCardsProps {
  totalProdutos: number;
  receitaTotal: number;
}

const DashboardCards: React.FC<DashboardCardsProps> = ({ totalProdutos, receitaTotal }) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <DashboardCard
        title="Total de Produtos"
        value={totalProdutos}
        icon="inventory_2"
        color="blue"
        subtitle="Cadastrados no sistema"
      />
      <DashboardCard
        title="Vendas Este Mês"
        value="Em breve"
        icon="trending_up"
        color="green"
        subtitle="Funcionalidade futura"
      />
      <DashboardCard
        title="Estoque Baixo"
        value="Em breve"
        icon="warning"
        color="orange"
        subtitle="Funcionalidade futura"
      />
      <DashboardCard
        title="Receita Total"
        value={formatPrice(receitaTotal)}
        icon="attach_money"
        color="red"
        subtitle="Valor total em estoque"
      />
    </div>
  );
};

export default DashboardCards;
