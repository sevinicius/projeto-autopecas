import React, { useState, useEffect } from 'react';
import { Produto, ProdutoCreateRequest } from '../../types';
import apiService from '../../services/api';
import ProductModal from './ProductModal';
import ProductsTable from './ProductsTable';

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Produto | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getProdutos();
      setProducts(data);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreateProduct = async (productData: ProdutoCreateRequest) => {
    try {
      await apiService.createProduto(productData);
      setIsModalOpen(false);
      await loadProducts();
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
      await loadProducts();
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleDeleteProduct = async (product: Produto) => {
    if (!product.nome) return;
    
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir o produto "${product.nome}"?`
    );
    
    if (!confirmed) return;

    try {
      await apiService.deleteProduto(product.nome);
      await loadProducts();
    } catch (error: any) {
      setError(error.message);
    }
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: Produto) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Produtos</h1>
          <p className="text-gray-600">Gerencie seu estoque de autopeças</p>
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

      {/* Products Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <ProductsTable
          products={products}
          onEdit={openEditModal}
          onDelete={handleDeleteProduct}
          loading={loading}
        />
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

export default ProductsPage;
