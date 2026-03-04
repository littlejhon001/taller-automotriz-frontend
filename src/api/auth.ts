import api from './client';
import type { AuthResponse, LoginCredentials } from '../types';

export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<AuthResponse>('/auth/login', credentials).then((r) => r.data),

  me: () =>
    api.get<AuthResponse['user']>('/auth/me').then((r) => r.data),
};
