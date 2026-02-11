import { useState } from 'react';
import { H1, Button, Spinner, ErrorMessage, PlusIcon } from '../../components/ui';
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from '../../hooks/useProductList';
import { ProductList, ProductForm } from './components';
import type { Product, CreateProductDto } from '../../types/product';

export default function HomePage() {
  const [isAdding, setIsAdding] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const { data: products, isLoading, error, refetch } = useProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const handleCreate = (data: CreateProductDto) => {
    createProduct.mutate(data, {
      onSuccess: () => setIsAdding(false),
    });
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
  };

  const handleUpdate = (data: CreateProductDto) => {
    if (!editingProduct) return;
    updateProduct.mutate(
      { id: editingProduct.id, product: data },
      { onSuccess: () => setEditingProduct(null) },
    );
  };

  const handleDelete = (id: number) => {
    setDeletingId(id);
    deleteProduct.mutate(id, {
      onSettled: () => setDeletingId(null),
    });
  };

  const handleCloseForm = () => {
    setIsAdding(false);
    setEditingProduct(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen sm:min-h-0 sm:py-24 max-w-[375px] mx-auto">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen sm:min-h-0 sm:py-24 max-w-[375px] mx-auto">
        <ErrorMessage message="Failed to load products" onRetry={() => refetch()} />
      </div>
    );
  }

  const isFormOpen = isAdding || !!editingProduct;
  const formError = createProduct.isError || updateProduct.isError;

  return (
    <div className="min-h-screen sm:min-h-0 bg-white max-w-[375px] mx-auto sm:rounded-2xl sm:shadow-lg">
      <div className="px-6 py-8">
        <div className="flex items-center justify-center mb-8">
          <H1>Shopping List</H1>
        </div>

        <ProductList
          products={products || []}
          onEdit={handleEdit}
          onDelete={handleDelete}
          deletingId={deletingId}
        />

        {isFormOpen ? (
          <ProductForm
            key={editingProduct?.id ?? 'create'}
            onSubmit={editingProduct ? handleUpdate : handleCreate}
            onCancel={handleCloseForm}
            isLoading={editingProduct ? updateProduct.isPending : createProduct.isPending}
            error={formError ? 'Something went wrong. Please try again.' : undefined}
            product={editingProduct ?? undefined}
          />
        ) : (
          <Button
            type="button"
            variant="text"
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 text-base mt-6"
          >
            <PlusIcon size={13} className="text-accent" />
            Add Product
          </Button>
        )}
      </div>
    </div>
  );
}
