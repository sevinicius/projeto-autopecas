import React from 'react';
import { Produto, ProdutoCreateRequest } from '../../types';
import Modal from '../ui/Modal';
import ProductForm from './ProductForm';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Produto | null;
  onSubmit: (product: ProdutoCreateRequest) => Promise<void>;
  loading?: boolean;
}

const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  onClose,
  product,
  onSubmit,
  loading = false,
}) => {
  const title = product ? 'Editar Produto' : 'Novo Produto';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="medium"
    >
      <ProductForm
        product={product}
        onSubmit={onSubmit}
        onCancel={onClose}
        loading={loading}
      />
    </Modal>
  );
};

export default ProductModal;
