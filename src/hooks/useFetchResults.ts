'use client';
import { useQuery } from '@tanstack/react-query';
import { fetchLabResults } from '@/api/api';
import { LabResult } from '@/types/LabResult';
import { saveResultsToLocalStorage, loadResultsFromLocalStorage } from '@/utils/localStorage';
import { useState, useEffect } from 'react';

export const useFetchResults = () => {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  const { data, isLoading, error } = useQuery<LabResult[], Error>({
    queryKey: ['labResults'],
    queryFn: async () => {
      const data = await fetchLabResults();
      if (typeof window !== 'undefined') saveResultsToLocalStorage(data);
      return data;
    },
    initialData: typeof window !== 'undefined' ? loadResultsFromLocalStorage() : [],
    refetchInterval: 5000,
    staleTime: 10000,
  });

  return {
    data: data ?? [],
    loading: isLoading,
    error: hydrated && error ? error : undefined, // only show error after hydration
  };
};
