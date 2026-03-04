import api from './client';
import type { Vehiculo, VehiculoFormData, OrdenTrabajo, PaginationParams } from '../types';

export const vehiculosApi = {
  list: (params?: PaginationParams) =>
    api.get<Vehiculo[]>('/vehiculos', { params }).then((r) => r.data),

  getById: (id: number) =>
    api.get<Vehiculo>(`/vehiculos/${id}`).then((r) => r.data),

  byCliente: (clienteId: number) =>
    api.get<Vehiculo[]>(`/clientes/${clienteId}/vehiculos`).then((r) => r.data),

  historial: (id: number) =>
    api.get<OrdenTrabajo[]>(`/vehiculos/${id}/historial`).then((r) => r.data),

  create: (data: VehiculoFormData) =>
    api.post<Vehiculo>('/vehiculos', data).then((r) => r.data),

  update: (id: number, data: Partial<VehiculoFormData>) =>
    api.put<Vehiculo>(`/vehiculos/${id}`, data).then((r) => r.data),
};
