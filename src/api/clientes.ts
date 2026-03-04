import api from './client';
import type { Cliente, ClienteFormData, PaginatedResponse, PaginationParams } from '../types';

export const clientesApi = {
  list: (params?: PaginationParams) =>
    api.get<PaginatedResponse<Cliente>>('/clientes', { params }).then((r) => r.data),

  getById: (id: number) =>
    api.get<Cliente>(`/clientes/${id}`).then((r) => r.data),

  create: (data: ClienteFormData) =>
    api.post<Cliente>('/clientes', data).then((r) => r.data),

  update: (id: number, data: Partial<ClienteFormData>) =>
    api.put<Cliente>(`/clientes/${id}`, data).then((r) => r.data),

  deactivate: (id: number) =>
    api.patch(`/clientes/${id}/estado`, { activo: false }),
};
