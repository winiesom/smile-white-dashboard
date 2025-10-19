'use client';
import { useEffect, useState, useMemo } from 'react';
import { DataTable, TableColumn } from '@/components/table/DataTable';
import { useFilteredResults } from '@/hooks/useFilteredResults';
import { LabResult } from '@/types/LabResult';
import { formatDate } from '@/utils/formatDate';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateLabResult } from '@/api/api';
import { saveResultsToLocalStorage } from '@/utils/localStorage';
import { MuiSnackbar } from '@/components/snackbar/Snackbar';

interface Filters {
  search: string;
  status: string;
  testType: string;
}

interface ResultsTableProps {
  filters: Filters;
}

export default function ResultsTable({ filters }: ResultsTableProps) {
  const [hydrated, setHydrated] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', type: 'success' as 'success' | 'error' });

  const queryClient = useQueryClient();

  useEffect(() => setHydrated(true), []);

  const results: LabResult[] = useFilteredResults(filters) || [];
  const filteredResults = useMemo(() => (hydrated ? results : []), [hydrated, results]);

  const mutation = useMutation<LabResult, Error, LabResult>({
    mutationFn: updateLabResult,
    onMutate: async updatedResult => {
      await queryClient.cancelQueries({ queryKey: ['labResults'] });
      const previousResults = queryClient.getQueryData<LabResult[]>(['labResults']);
      queryClient.setQueryData<LabResult[]>(['labResults'], old =>
        old?.map(r => (r.id === updatedResult.id ? updatedResult : r)) ?? []
      );
      return { previousResults };
    },
    onError: (_err, _variables, context: any) => {
      if (context?.previousResults) queryClient.setQueryData(['labResults'], context.previousResults);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['labResults'] }),
    onSuccess: () => {
      const updated = queryClient.getQueryData<LabResult[]>(['labResults']) ?? [];
      saveResultsToLocalStorage(updated);
    },
  });

  const handleStatusChange = (id: number, status: string) => {
    const result = results.find(r => r.id === id);
    if (!result) return;

    mutation.mutate(
      { ...result, status },
      {
        onSuccess: () =>
          setSnackbar({ open: true, message: 'Status updated successfully!', type: 'success' }),
        onError: () =>
          setSnackbar({ open: true, message: 'Failed to update status.', type: 'error' }),
      }
    );
  };

  const columns: TableColumn<LabResult>[] = [
    { key: 'id', label: 'ID' },
    { key: 'patientName', label: 'Patient Name', render: r => (
      <div className="text-gray-800">
        {r.patientName}
      </div>
    ), },
    { key: 'testType', label: 'Test Type' },
    { key: 'result', label: 'Result' },
    {
      key: 'status',
      label: 'Status',
      render: r => (
        <select
          value={r.status}
          onChange={e => handleStatusChange(r.id, e.target.value)}
          className={`text-xs font-medium px-3 py-0.5 rounded-full cursor-pointer focus:outline-none ${
            r.status === 'Pending'
              ? 'text-yellow-700 bg-yellow-100'
              : r.status === 'Completed'
              ? 'text-green-800 bg-green-100'
              : 'text-red-900 bg-red-100'
          }`}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Flagged">Flagged</option>
        </select>
      ),
    },
    { key: 'updatedAt', label: 'Last Updated', render: r => formatDate(r.updatedAt) },
    { 
            label: 'Actions',
            render: r => (
              <div className="flex gap-2">
                <button className="text-blue-400 py-1 rounded hover:bg-blue-50 hover:bg-opacity-30 transition-colors outline-none">
                  View/Edit
                </button>
                
              </div>
            ),
          },
  ];

  // Render DataTable AND Snackbar
  return (
    <>
      <DataTable data={filteredResults} columns={columns} loading={!hydrated} />
      <MuiSnackbar
        open={snackbar.open}
        message={snackbar.message}
        type={snackbar.type}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      />
    </>
  );
}
