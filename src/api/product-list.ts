import type { Product, CreateProductDto, UpdateProductDto } from '../types/product';

const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
  throw new Error('VITE_API_URL is not configured');
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const hasBody = options?.body !== undefined;
  const headers: HeadersInit = hasBody ? { 'Content-Type': 'application/json' } : {};

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      ...headers,
      ...options?.headers,
    },
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  if (response.status === 204) return undefined as unknown as T;
  return response.json() as Promise<T>;
}

export const productListApi = {
  getAll: async (): Promise<Product[]> => {
    const data = await request<{ items: Product[] }>('/items');
    return data.items;
  },

  getById: async (id: number): Promise<Product> => {
    const data = await request<{ item: Product }>(`/items/${id}`);
    return data.item;
  },

  create: async (product: CreateProductDto): Promise<Product> => {
    const data = await request<{ item: Product }>('/items', {
      method: 'POST',
      body: JSON.stringify(product),
    });
    return data.item;
  },

  update: async (id: number, product: UpdateProductDto): Promise<Product> => {
    const data = await request<{ item: Product }>(`/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
    return data.item;
  },

  delete: async (id: number): Promise<void> => {
    await request<void>(`/items/${id}`, { method: 'DELETE' });
  },
};
