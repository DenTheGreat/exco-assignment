import { useMemo } from 'react';
import { Body } from '../../../components/ui';
import { ProductListItem } from './ProductListItem';
import type { Product } from '../../../types/product';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
  deletingId?: number | null;
}

export function ProductList({ products, onEdit, onDelete, deletingId }: ProductListProps) {
  const total = useMemo(
    () => products.reduce((sum, p) => sum + p.price, 0),
    [products],
  );

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <Body className="text-text-secondary">No products yet. Add your first item!</Body>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {products.map((product, index) => (
        <ProductListItem
          key={product.id}
          product={product}
          index={index + 1}
          onEdit={onEdit}
          onDelete={onDelete}
          isDeleting={deletingId === product.id}
        />
      ))}

      <div className="flex">
        <div className="w-12" />
        <div className="flex-1 flex items-center justify-between py-4 px-4">
          <Body>Total :</Body>
          <Body>{total.toFixed(2)} NIS</Body>
        </div>
        <div className="w-20" />
      </div>
    </div>
  );
}
