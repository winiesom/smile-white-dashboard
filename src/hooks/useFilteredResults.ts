'use client';
import { LabResult } from '@/types/LabResult';
import { filterResults } from '@/utils/filterResults';
import { useFetchResults } from './useFetchResults';

interface Filters {
  search: string;
  status: string;
  testType: string;
}

export const useFilteredResults = (filters: Filters): LabResult[] => {
  const { data: results } = useFetchResults();
  return filterResults(results, filters.search, filters.status, filters.testType);
};

