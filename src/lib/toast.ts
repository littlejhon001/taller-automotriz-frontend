/**
 * Wrapper sobre react-hot-toast con mensajes reutilizables.
 * Uso:
 *   import { notify } from '@/lib/toast';
 *   notify.success('Cliente guardado');
 *   notify.error('Error al guardar');
 *   const id = notify.loading('Guardando…');
 *   notify.dismiss(id);
 *   notify.promise(apiCall(), { loading: 'Guardando…', success: 'Listo', error: 'Error' });
 */
import toast from 'react-hot-toast';

export const notify = {
  success: (msg: string) => toast.success(msg),
  error:   (msg: string) => toast.error(msg),
  info:    (msg: string) => toast(msg, { icon: 'ℹ️' }),
  loading: (msg: string) => toast.loading(msg),
  dismiss: (id?: string) => toast.dismiss(id),
  promise: <T>(
    promise: Promise<T>,
    msgs: { loading: string; success: string; error: string },
  ) =>
    toast.promise(promise, {
      loading: msgs.loading,
      success: msgs.success,
      error:   msgs.error,
    }),
};
