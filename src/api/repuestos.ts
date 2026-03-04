import api from './client';
import type { Repuesto, RepuestoFormData, PaginationParams, PaginatedResponse } from '../types';

export const repuestosApi = {
  list: (params?: PaginationParams & { categoria_id?: number }) =>
    api.get<PaginatedResponse<Repuesto>>('/repuestos', { params }).then((r) => r.data),

  stockBajo: () =>
    api.get<Repuesto[]>('/repuestos/stock-bajo').then((r) => r.data),

  getById: (id: number) =>
    api.get<Repuesto>(`/repuestos/${id}`).then((r) => r.data),

  create: (data: RepuestoFormData) =>
    api.post<Repuesto>('/repuestos', data).then((r) => r.data),

  update: (id: number, data: Partial<RepuestoFormData>) =>
    api.put<Repuesto>(`/repuestos/${id}`, data).then((r) => r.data),

  entrada: (id: number, cantidad: number, precio_compra: number, proveedor?: string) =>
    api.post(`/repuestos/${id}/entrada`, { cantidad, precio_compra, proveedor }),
};
