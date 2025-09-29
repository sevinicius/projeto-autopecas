import React from 'react';
import { Produto } from '../../types';
import { TableColumn } from '../../types';
import Table from '../ui/Table';

interface ProductsTableProps {
  products: Produto[];
  onEdit: (product: Produto) => void;
  onDelete: (product: Produto) => void;
  loading?: boolean;
}

const ProductsTable: React.FC<ProductsTableProps> = ({
  products,
  onEdit,
  onDelete,
  loading = false,
}) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const columns: TableColumn[] = [
    {
      key: 'nome',
      label: 'Nome',
      width: '25%',
    },
    {
      key: 'descricao',
      label: 'Descrição',
      width: '35%',
    },
    {
      key: 'preco',
      label: 'Preço',
      width: '15%',
      render: (value: number) => (
        <span className="font-semibold text-green-600">
          {formatPrice(value)}
        </span>
      ),
    },
    {
      key: 'quantidade',
      label: 'Quantidade',
      width: '15%',
      render: (value: string) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {value}
        </span>
      ),
    },
  ];

  return (
    <Table
      data={products}
      columns={columns}
      onEdit={onEdit}
      onDelete={onDelete}
      loading={loading}
    />
  );
};

export default ProductsTable;
