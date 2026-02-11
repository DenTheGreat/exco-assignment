import { useNavigate } from 'react-router-dom';
import { Body, IndexNumber, IconButton, EditIcon, TrashIcon } from '../../../components/ui';
import type { Product } from '../../../types/product';

interface ProductListItemProps {
  product: Product;
  index: number;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
  isDeleting?: boolean;
}

export function ProductListItem({ product, index, onEdit, onDelete, isDeleting }: ProductListItemProps) {
  const navigate = useNavigate();

  return (
    <div className="group flex border-b border-border hover:bg-gray-50 transition-colors">
      <div className="w-12 flex items-center justify-center border-r border-border py-2">
        <IndexNumber>{index}</IndexNumber>
      </div>
      <button
        onClick={() => navigate(`/product/${product.id}`)}
        className="flex-1 flex items-center justify-between text-left py-2 px-4"
      >
        <Body className="truncate mr-2">{product.name}</Body>
        <Body className="shrink-0">{product.price.toFixed(2)} NIS</Body>
      </button>
      <div className="w-20 flex items-center justify-end gap-2 py-2 pr-2">
        <IconButton
          onClick={() => onEdit(product)}
          aria-label={`Edit ${product.name}`}
          className="p-1 opacity-0 group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 max-sm:opacity-100"
        >
          <EditIcon size={20} className="text-text-tertiary hover:text-accent" />
        </IconButton>
        <div className="border-l border-border h-6 opacity-0 group-hover:opacity-100 max-sm:opacity-100" />
        <IconButton
          onClick={() => onDelete(product.id)}
          disabled={isDeleting}
          aria-label={`Delete ${product.name}`}
          className="p-1 opacity-0 group-hover:opacity-100 max-sm:opacity-100"
        >
          <TrashIcon size={20} className="text-text-tertiary hover:text-red-500" />
        </IconButton>
      </div>
    </div>
  );
}
