'use client';
import { useState } from 'react';
import Filters from './filters';
import ResultsTable from './results-table';
import { useFetchResults } from '@/hooks/useFetchResults';

export default function DashboardPage() {
  const { data: results = [], loading, error } = useFetchResults();
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    testType: '',
  });

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Lab Results</h1>
      <Filters results={results} filters={filters} onFilterChange={setFilters} />
      {error && <p className="text-red-600">{error.message}</p>}
      <ResultsTable filters={filters} />
    </div>
  );
}
