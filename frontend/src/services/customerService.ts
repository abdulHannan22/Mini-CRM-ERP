import { api } from './api';
import { Customer, CustomerFollowUp, PaginationMeta } from '../types';

export interface GetCustomersParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  customerType?: string;
}

export const customerService = {
  getCustomers: async (params?: GetCustomersParams): Promise<{ data: Customer[]; meta: PaginationMeta }> => {
    const res = await api.get('/customers', { params });
    return { data: res.data.data, meta: res.data.meta };
  },

  getCustomerById: async (id: string): Promise<Customer> => {
    const res = await api.get(`/customers/${id}`);
    return res.data.data;
  },

  createCustomer: async (payload: Partial<Customer>): Promise<Customer> => {
    const res = await api.post('/customers', payload);
    return res.data.data;
  },

  updateCustomer: async (id: string, payload: Partial<Customer>): Promise<Customer> => {
    const res = await api.put(`/customers/${id}`, payload);
    return res.data.data;
  },

  deleteCustomer: async (id: string): Promise<void> => {
    await api.delete(`/customers/${id}`);
  },

  addFollowUp: async (customerId: string, note: string, followUpDate: string): Promise<CustomerFollowUp> => {
    const res = await api.post(`/customers/${customerId}/followups`, { note, followUpDate });
    return res.data.data;
  },

  getFollowUps: async (customerId: string): Promise<CustomerFollowUp[]> => {
    const res = await api.get(`/customers/${customerId}/followups`);
    return res.data.data;
  },
};
