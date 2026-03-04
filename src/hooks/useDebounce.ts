import { useEffect, useState } from 'react';

/**
 * Retrasa la actualización de un valor hasta que haya pasado
 * `delay` ms sin nuevos cambios. Útil para evitar requests
 * en cada tecla en campos de búsqueda.
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
