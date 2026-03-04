// ── Fechas ────────────────────────────────────────────────────────
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('es', {
    day:   '2-digit',
    month: '2-digit',
    year:  'numeric',
  }).format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat('es', {
    day:    '2-digit',
    month:  '2-digit',
    year:   'numeric',
    hour:   '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

// ── Moneda ────────────────────────────────────────────────────────
export function formatCurrency(amount: number, currency = 'MXN'): string {
  return new Intl.NumberFormat('es-MX', {
    style:    'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

// ── Clases condicionales (mini "cn") ──────────────────────────────
export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

// ── Etiquetas de estado OT ────────────────────────────────────────
import type { OTEstado, OTPrioridad } from '../types';

export const OT_ESTADO_LABEL: Record<OTEstado, string> = {
  recibido:             'Recibido',
  diagnostico:          'Diagnóstico',
  en_reparacion:        'En reparación',
  esperando_repuestos:  'Esperando repuestos',
  terminado:            'Terminado',
  entregado:            'Entregado',
};

export const OT_PRIORIDAD_LABEL: Record<OTPrioridad, string> = {
  baja:    'Baja',
  normal:  'Normal',
  urgente: 'Urgente',
};
