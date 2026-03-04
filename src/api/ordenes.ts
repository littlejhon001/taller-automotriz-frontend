import api from './client';
import type {
  OrdenTrabajo,
  OTFormData,
  OTEstado,
  OTRepuesto,
  OTManoObra,
  PaginationParams,
  PaginatedResponse,
} from '../types';

export const ordenesApi = {
  list: (params?: PaginationParams & { estado?: OTEstado; mecanico_id?: number }) =>
    api.get<PaginatedResponse<OrdenTrabajo>>('/ordenes', { params }).then((r) => r.data),

  getById: (id: number) =>
    api.get<OrdenTrabajo>(`/ordenes/${id}`).then((r) => r.data),

  create: (data: OTFormData) =>
    api.post<OrdenTrabajo>('/ordenes', data).then((r) => r.data),

  update: (id: number, data: Partial<OTFormData>) =>
    api.put<OrdenTrabajo>(`/ordenes/${id}`, data).then((r) => r.data),

  cambiarEstado: (id: number, estado: OTEstado, nota?: string) =>
    api.patch(`/ordenes/${id}/estado`, { estado, nota }).then((r) => r.data),

  addRepuesto: (ordenId: number, repuesto_id: number, cantidad: number) =>
    api.post<OTRepuesto>(`/ordenes/${ordenId}/repuestos`, { repuesto_id, cantidad }).then((r) => r.data),

  removeRepuesto: (ordenId: number, itemId: number) =>
    api.delete(`/ordenes/${ordenId}/repuestos/${itemId}`),

  addManoObra: (ordenId: number, data: Omit<OTManoObra, 'id'>) =>
    api.post<OTManoObra>(`/ordenes/${ordenId}/mano-obra`, data).then((r) => r.data),

  removeManoObra: (ordenId: number, itemId: number) =>
    api.delete(`/ordenes/${ordenId}/mano-obra/${itemId}`),
};
