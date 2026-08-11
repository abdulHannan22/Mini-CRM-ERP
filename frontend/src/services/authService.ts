import { api } from './api';
import { User, UserRole } from '../types';

export interface LoginResponse {
  token: string;
  user: User;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const res = await api.post('/auth/login', { email, password });
    return res.data.data;
  },

  register: async (name: string, email: string, password: string, role: UserRole): Promise<User> => {
    const res = await api.post('/auth/register', { name, email, password, role });
    return res.data.data;
  },

  getMe: async (): Promise<User> => {
    const res = await api.get('/auth/me');
    return res.data.data;
  },
};
