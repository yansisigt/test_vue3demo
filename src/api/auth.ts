// src/api/auth.ts
import api from '@/composables/useAxios';

export const fetchCsrfToken = () => api.get('/csrf-cookie');

export const login = (data: { email: string; password: string }) =>
  api.post('/login', data);

export const logout = () => api.post('/logout');

export const getUser = () => api.get('/api/user');

export const getServerInfo = () => api.get('/');
