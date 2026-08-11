import { api } from './api';
import { StockMovement, MovementType, PaginationMeta } from '../types';

export interface GetStockMovementsParams {
  page?: number;
  limit?: number;
  productId?: string;
  movementType?: MovementType;
}

export const stockService = {
  getStockMovements: async (params?: GetStockMovementsParams): Promise<{ data: StockMovement[]; meta: PaginationMeta }> => {
    const res = await api.get('/stock-movements', { params });
    return { data: res.data.data, meta: res.data.meta };
  },

  createStockMovement: async (payload: {
    productId: string;
    quantity: number;
    movementType: MovementType;
    reason: string;
  }): Promise<{ movement: StockMovement; updatedProduct: any }> => {
    const res = await api.post('/stock-movements', payload);
    return res.data.data;
  },
};
