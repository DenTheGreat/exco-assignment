import { useState, useEffect, useRef } from 'react';
import { Input, TextArea, IconButton, CancelCircleIcon, SendIcon, Body } from '../../../components/ui';
import type { CreateProductDto, Product } from '../../../types/product';

interface ProductFormProps {
  onSubmit: (data: CreateProductDto) => void;
  onCancel: () => void;
  isLoading?: boolean;
  error?: string;
  product?: Product;
}

export function ProductForm({ onSubmit, onCancel, isLoading, error, product }: ProductFormProps) {
  const [name, setName] = useState(product?.name ?? '');
  const [price, setPrice] = useState(product ? String(product.price) : '');
  const [description, setDescription] = useState(product?.description ?? '');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;
    const parsedPrice = parseFloat(price);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) return;
    onSubmit({
      name,
      price: parsedPrice,
      description: description || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end sm:justify-center items-center"
      role="dialog"
      aria-modal="true"
      aria-label={product ? 'Edit product' : 'Add product'}
    >
      <div
        className="bg-black/20 absolute inset-0 animate-fade-in"
        onClick={onCancel}
      />
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-[375px] bg-white rounded-t-xl sm:rounded-xl shadow-lg flex flex-col h-[70vh] sm:h-auto animate-slide-up sm:animate-scale-in"
      >
        <div className="px-6 pt-6">
          <div className="flex justify-end mb-4">
            <IconButton type="button" onClick={onCancel} aria-label="Close form">
              <CancelCircleIcon size={20} className="text-text-tertiary" />
            </IconButton>
          </div>

          <div className="flex gap-4 mb-6">
            <Input
              ref={nameInputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-1/2"
              required
            />
            <Input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
              className="w-1/2"
              min="0"
              step="0.01"
              required
            />
          </div>

          <TextArea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            rows={5}
          />

          {error && (
            <Body className="text-red-500 mt-2">{error}</Body>
          )}
        </div>

        <div className="px-6 py-6 flex justify-end">
          <IconButton type="submit" disabled={isLoading} aria-label={product ? 'Update product' : 'Add product'}>
            <SendIcon size={21} className="text-accent" />
          </IconButton>
        </div>
      </form>
    </div>
  );
}
