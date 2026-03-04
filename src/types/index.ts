// =============================================
// Tipos globales — Taller Automotriz
// =============================================

// --- Auth ---
export type UserRole = 'admin' | 'recepcion' | 'mecanico';

export interface AuthUser {
  id: number;
  nombre: string;
  email: string;
  rol: UserRole;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

// --- Clientes ---
export interface Cliente {
  id: number;
  nombre: string;
  apellido: string;
  documento: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  activo: boolean;
  created_at: string;
}

export type ClienteFormData = Omit<Cliente, 'id' | 'activo' | 'created_at'>;

// --- Vehículos ---
export interface Vehiculo {
  id: number;
  cliente_id: number;
  patente: string;
  marca: string;
  modelo: string;
  anio?: number;
  color?: string;
  vin?: string;
  km_actual: number;
  created_at: string;
  cliente?: Pick<Cliente, 'nombre' | 'apellido' | 'documento'>;
}

export type VehiculoFormData = Omit<Vehiculo, 'id' | 'created_at' | 'cliente'>;

// --- Repuestos ---
export interface Repuesto {
  id: number;
  categoria_id?: number;
  codigo: string;
  nombre: string;
  descripcion?: string;
  precio_compra: number;
  precio_venta: number;
  stock_actual: number;
  stock_minimo: number;
  activo: boolean;
  created_at: string;
}

export type RepuestoFormData = Omit<Repuesto, 'id' | 'activo' | 'created_at'>;

// --- Órdenes de Trabajo ---
export type OTEstado =
  | 'recibido'
  | 'diagnostico'
  | 'en_reparacion'
  | 'esperando_repuestos'
  | 'terminado'
  | 'entregado';

export type OTPrioridad = 'baja' | 'normal' | 'urgente';

export interface OTRepuesto {
  id: number;
  repuesto_id: number;
  nombre: string;
  cantidad: number;
  precio_unitario: number;
}

export interface OTManoObra {
  id: number;
  descripcion: string;
  horas?: number;
  costo: number;
}

export interface OrdenTrabajo {
  id: number;
  numero_ot: string;
  vehiculo_id: number;
  mecanico_id?: number;
  descripcion: string;
  estado: OTEstado;
  prioridad: OTPrioridad;
  km_ingreso?: number;
  fecha_ingreso: string;
  fecha_entrega?: string;
  observaciones?: string;
  vehiculo?: Pick<Vehiculo, 'patente' | 'marca' | 'modelo'>;
  cliente?: Pick<Cliente, 'nombre' | 'apellido'>;
  mecanico?: Pick<AuthUser, 'nombre'>;
  repuestos?: OTRepuesto[];
  mano_obra?: OTManoObra[];
}

export type OTFormData = Pick<
  OrdenTrabajo,
  'vehiculo_id' | 'mecanico_id' | 'descripcion' | 'prioridad' | 'km_ingreso' | 'observaciones'
>;

// --- Facturación ---
export type FacturaEstadoPago = 'pendiente' | 'pagado' | 'cancelado';
export type MetodoPago = 'efectivo' | 'tarjeta' | 'transferencia';

export interface Factura {
  id: number;
  orden_id: number;
  numero: string;
  subtotal: number;
  impuesto_pct: number;
  impuesto_monto: number;
  total: number;
  estado_pago: FacturaEstadoPago;
  metodo_pago?: MetodoPago;
  created_at: string;
  orden?: Pick<OrdenTrabajo, 'numero_ot'>;
}

// --- API ---
export interface ApiResponse<T> {
  data: T;
  message: string;
}

export interface ApiError {
  error: true;
  message: string;
  code: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
}
