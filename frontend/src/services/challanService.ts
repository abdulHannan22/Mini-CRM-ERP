import { api } from './api';
import { SalesChallan, ChallanStatus, PaginationMeta } from '../types';

export interface GetChallansParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: ChallanStatus;
  customerId?: string;
}

export const challanService = {
  getChallans: async (params?: GetChallansParams): Promise<{ data: SalesChallan[]; meta: PaginationMeta }> => {
    const res = await api.get('/challans', { params });
    return { data: res.data.data, meta: res.data.meta };
  },

  getChallanById: async (id: string): Promise<SalesChallan> => {
    const res = await api.get(`/challans/${id}`);
    return res.data.data;
  },

  createChallan: async (payload: {
    customerId: string;
    items: { productId: string; quantity: number }[];
  }): Promise<SalesChallan> => {
    const res = await api.post('/challans', payload);
    return res.data.data;
  },

  updateChallan: async (
    id: string,
    payload: { customerId?: string; items?: { productId: string; quantity: number }[] }
  ): Promise<SalesChallan> => {
    const res = await api.put(`/challans/${id}`, payload);
    return res.data.data;
  },

  confirmChallan: async (id: string): Promise<SalesChallan> => {
    const res = await api.post(`/challans/${id}/confirm`);
    return res.data.data;
  },

  cancelChallan: async (id: string): Promise<SalesChallan> => {
    const res = await api.post(`/challans/${id}/cancel`);
    return res.data.data;
  },
};
