import React, { useState, useEffect } from 'react';
import { Produto } from '../../types';
import apiService from '../../services/api';

const LowStockProducts: React.FC = () => {
  const [lowStockProducts, setLowStockProducts] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLowStockProducts();
  }, []);

  const loadLowStockProducts = async () => {
    try {
      setLoading(true);
      const products = await apiService.getProdutos();
      
      // Filtrar produtos com estoque baixo (assumindo que quantidade é string como "5 unidades")
      const lowStock = products.filter(product => {
        const quantity = parseInt(product.quantidade) || 0;
        return quantity <= 5; // Considera baixo estoque se <= 5 unidades
      });
      
      setLowStockProducts(lowStock);
    } catch (error) {
      console.error('Erro ao carregar produtos com estoque baixo:', error);
      setLowStockProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Estoque Baixo</h3>
        <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
          {lowStockProducts.length} produtos
        </span>
      </div>
      
      <div className="space-y-3">
        {lowStockProducts.map((product) => (
          <div key={product.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="material-icons text-orange-600 text-sm">warning</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{product.nome}</p>
                <p className="text-xs text-gray-500">{product.quantidade}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{formatPrice(product.preco)}</p>
              <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                Repor
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium">
          Ver todos os produtos com estoque baixo
        </button>
      </div>
    </div>
  );
};

export default LowStockProducts;
