import { useMemo, useState } from 'react';
import { useDebouncedValue } from './useDebouncedValue';

export interface UseSearchResult<T> {
  search: string;
  setSearch: (value: string) => void;
  results: T[];
}

export function useSearch<T>(
  items: T[] | undefined,
  getText: (item: T) => string,
  delay = 300,
): UseSearchResult<T> {
  const [search, setSearch] = useState<string>('');
  const debouncedSearch = useDebouncedValue(search, delay);

  const results = useMemo(() => {
    if (!items) {
      return [];
    }
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) {
      return items;
    }
    return items.filter(item => getText(item).toLowerCase().includes(query));
  }, [items, debouncedSearch, getText]);

  return { search, setSearch, results };
}
