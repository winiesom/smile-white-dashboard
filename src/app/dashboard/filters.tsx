'use client';
import { useEffect, useState } from 'react';
import { TextInput, SelectInput } from '@/components/inputs/Inputs';
import { LabResult } from '@/types/LabResult';
import SearchOutlined from '@mui/icons-material/SearchOutlined';

interface FiltersProps {
  results: LabResult[];
  filters: { search: string; status: string; testType: string };
  onFilterChange: (filters: { search: string; status: string; testType: string }) => void;
}

export default function Filters({ results, filters, onFilterChange }: FiltersProps) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);
  if (!hydrated) return null;

  const { search, status, testType } = filters;
  const uniqueStatuses = Array.from(new Set(results.map(r => r.status)));
  const uniqueTestTypes = Array.from(new Set(results.map(r => r.testType)));

  const statusOptions = [{ label: 'All Status', value: '' }, ...uniqueStatuses.map(s => ({ label: s, value: s }))];
  const testTypeOptions = [{ label: 'All Types', value: '' }, ...uniqueTestTypes.map(t => ({ label: t, value: t }))];

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
      <TextInput
        value={search}
        placeholder="Search by Patient Name or Test Type"
        onChange={val => onFilterChange({ ...filters, search: val })}
        ariaLabel="Search by Patient Name or Test Type"
        icon={<SearchOutlined />}
        className="w-full lg:w-[28rem] border border-gray-300 rounded p-2 bg-white text-gray-600 text-sm"
      />
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full lg:w-auto">
        <SelectInput
          value={status}
          options={statusOptions}
          onChange={val => onFilterChange({ ...filters, status: val })}
          ariaLabel="Filter by Status"
          className="w-full sm:w-40 border border-gray-300 rounded p-2 bg-white text-gray-600 text-sm"
        />
        <SelectInput
          value={testType}
          options={testTypeOptions}
          onChange={val => onFilterChange({ ...filters, testType: val })}
          ariaLabel="Filter by Test Type"
          className="w-full sm:w-40 border border-gray-300 rounded p-2 bg-white text-gray-600 text-sm"
        />
      </div>
    </div>
  );
}
