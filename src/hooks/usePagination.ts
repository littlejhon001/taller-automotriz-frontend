import { useState } from 'react';

interface UsePaginationProps {
  initialPage?: number;
  initialLimit?: number;
}

export function usePagination({ initialPage = 1, initialLimit = 20 }: UsePaginationProps = {}) {
  const [page, setPage]   = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const nextPage     = () => setPage((p) => p + 1);
  const prevPage     = () => setPage((p) => Math.max(1, p - 1));
  const resetPage    = () => setPage(1);

  return { page, limit, setPage, setLimit, nextPage, prevPage, resetPage };
}
