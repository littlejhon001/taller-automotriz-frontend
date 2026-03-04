import api from './client';
import type { Factura, MetodoPago } from '../types';

export const facturasApi = {
  getById: (id: number) =>
    api.get<Factura>(`/facturas/${id}`).then((r) => r.data),

  createFromOrden: (ordenId: number, metodo_pago: MetodoPago, impuesto_pct?: number) =>
    api.post<Factura>('/facturas', { orden_id: ordenId, metodo_pago, impuesto_pct }).then((r) => r.data),

  marcarPagado: (id: number, metodo_pago: MetodoPago) =>
    api.patch(`/facturas/${id}/pago`, { estado_pago: 'pagado', metodo_pago }).then((r) => r.data),
};
