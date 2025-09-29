import React, { useState, useEffect } from 'react';
import DashboardCards from './DashboardCards';
import LowStockProducts from './LowStockProducts';
import RecentSales from './RecentSales';
import ProductModal from '../products/ProductModal';
import { ProdutoCreateRequest, Produto } from '../../types';
import apiService from '../../services/api';

const MainDashboard: React.FC = () => {
  const [products, setProducts] = useState<Produto[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Produto | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      setError(null);
      const data = await apiService.getProdutos();
      setProducts(data);
    } catch (error: any) {
      setError(error.message);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreateProduct = async (productData: ProdutoCreateRequest) => {
    try {
      await apiService.createProduto(productData);
      setIsModalOpen(false);
      setEditingProduct(null);
      setError(null);
      await loadProducts(); // Recarregar produtos após criar
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleEditProduct = async (productData: ProdutoCreateRequest) => {
    if (!editingProduct?.id) return;
    
    try {
      await apiService.updateProduto(editingProduct.id, productData);
      setIsModalOpen(false);
      setEditingProduct(null);
      setError(null);
      await loadProducts(); // Recarregar produtos após editar
    } catch (error: any) {
      setError(error.message);
    }
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  // Calcular dados para o dashboard
  const totalProdutos = products.length;
  const receitaTotal = products.reduce((total, product) => {
    const preco = product.preco || 0;
    const quantidade = parseInt(product.quantidade) || 0;
    return total + (preco * quantidade);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Visão geral do seu negócio de autopeças</p>
        </div>
        
        <button
          onClick={openCreateModal}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center gap-2"
        >
          <span className="material-icons text-sm">add</span>
          Novo Produto
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <span className="material-icons text-red-500 mr-2">error</span>
            <p className="text-red-700">{error}</p>
            <button
              onClick={() => setError(null)}
              className="ml-auto text-red-500 hover:text-red-700"
            >
              <span className="material-icons text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Dashboard Cards */}
      <DashboardCards 
        totalProdutos={totalProdutos}
        receitaTotal={receitaTotal}
      />

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Estoque Baixo */}
        <LowStockProducts />
        
        {/* Vendas Recentes */}
        <RecentSales />
      </div>

      {/* Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={closeModal}
        product={editingProduct}
        onSubmit={editingProduct ? handleEditProduct : handleCreateProduct}
      />
    </div>
  );
};

export default MainDashboard;
