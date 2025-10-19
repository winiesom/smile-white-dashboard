'use client';
import React from 'react';

export type TableColumn<T> = {
  key?: keyof T;
  label: string;
  render?: (item: T) => React.ReactNode;
};

type DataTableProps<T> = {
  data: T[];
  columns: TableColumn<T>[];
  className?: string;
  loading?: boolean;
};

export function DataTable<T extends { id: number }>({
  data,
  columns,
  className,
  loading = false,
}: DataTableProps<T>) {
  return (
    <div className={`overflow-x-auto border border-gray-200 rounded-md mt-6 ${className || ''}`}>
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-100 uppercase text-xs">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={col.key?.toString() || `col-${idx}`}
                className="px-4 py-3 text-left font-bold text-gray-500"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <tr
                  key={`placeholder-${idx}`}
                  className="bg-white text-gray-400 text-sm border-b border-gray-100"
                >
                  {columns.map((col, i) => (
                    <td key={col.key?.toString() || i} className="px-4 py-2.5">
                      &nbsp; {/* empty placeholder cell */}
                    </td>
                  ))}
                </tr>
              ))
            : data.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`bg-white hover:bg-gray-50 text-gray-500 text-sm ${
                    idx < data.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  {columns.map((col, i) => (
                    <td key={col.key?.toString() || i} className="px-4 py-2.5">
                      {col.render ? col.render(item) : col.key ? (item[col.key] as React.ReactNode) : null}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
