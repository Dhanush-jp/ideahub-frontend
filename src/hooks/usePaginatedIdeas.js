import { useEffect, useState } from 'react';

export default function usePaginatedIdeas(loader, dependencies = []) {
  const [page, setPage] = useState(0);
  const [data, setData] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setPage(0);
    setData([]);
    setHasMore(true);
  }, dependencies);

  useEffect(() => {
    if (!hasMore) return;
    let active = true;

    async function fetchPage() {
      setLoading(true);
      setError('');
      try {
        const response = await loader(page);
        if (!active) return;
        setData((prev) => [...prev, ...(response.items || [])]);
        setHasMore(page + 1 < (response.totalPages || 0));
      } catch (err) {
        if (!active) return;
        setError(err?.response?.data?.message || 'Unable to load ideas');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchPage();
    return () => {
      active = false;
    };
  }, [page, hasMore, loader]);

  return {
    data,
    loading,
    error,
    hasMore,
    loadMore: () => setPage((prev) => prev + 1),
  };
}
