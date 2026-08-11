import { api } from './api';
import { Product, PaginationMeta } from '../types';

export interface GetProductsParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  lowStock?: string;
}

export const productService = {
  getProducts: async (params?: GetProductsParams): Promise<{ data: Product[]; meta: PaginationMeta }> => {
    const res = await api.get('/products', { params });
    return { data: res.data.data, meta: res.data.meta };
  },

  getProductById: async (id: string): Promise<Product> => {
    const res = await api.get(`/products/${id}`);
    return res.data.data;
  },

  createProduct: async (payload: Partial<Product>): Promise<Product> => {
    const res = await api.post('/products', payload);
    return res.data.data;
  },

  updateProduct: async (id: string, payload: Partial<Product>): Promise<Product> => {
    const res = await api.put(`/products/${id}`, payload);
    return res.data.data;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};
