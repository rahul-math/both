import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { Column, DataTableProps } from '../types';
import { LoaderIcon } from './icons/LoaderIcon';
import { ChevronUpIcon } from './icons/ChevronUpIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { MinusIcon } from './icons/MinusIcon';

type SortDirection = 'ascending' | 'descending';

interface SortConfig<T> {
  key: keyof T;
  direction: SortDirection;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  rowKey,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<T[keyof T]>>(new Set());
  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  const sortedData = useMemo(() => {
    if (!data) return [];
    const sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  useEffect(() => {
    if (onRowSelect) {
      const selectedItems = data.filter(item => selectedRows.has(item[rowKey]));
      onRowSelect(selectedItems);
    }
  }, [selectedRows, data, onRowSelect, rowKey]);

  useEffect(() => {
    if (headerCheckboxRef.current) {
        const numSelected = selectedRows.size;
        const numItems = data.length;
        if (numSelected > 0 && numSelected < numItems) {
            headerCheckboxRef.current.indeterminate = true;
        } else {
            headerCheckboxRef.current.indeterminate = false;
        }
    }
  }, [selectedRows, data.length]);


  const handleSort = (key: keyof T) => {
    let direction: SortDirection = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allRowKeys = new Set(data.map(item => item[rowKey]));
      setSelectedRows(allRowKeys);
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (row: T) => {
    const newSelectedRows = new Set(selectedRows);
    const key = row[rowKey];
    if (newSelectedRows.has(key)) {
      newSelectedRows.delete(key);
    } else {
      newSelectedRows.add(key);
    }
    setSelectedRows(newSelectedRows);
  };

  const numColumns = columns.length + (selectable ? 1 : 0);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        {selectable && (
                            <th scope="col" className="p-4">
                                <div className="flex items-center">
                                    <input
                                        ref={headerCheckboxRef}
                                        id="checkbox-all"
                                        type="checkbox"
                                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                        checked={selectedRows.size === data.length && data.length > 0}
                                        onChange={handleSelectAll}
                                        aria-label="Select all rows"
                                    />
                                </div>
                            </th>
                        )}
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                scope="col"
                                className="px-6 py-3"
                                aria-sort={sortConfig?.key === col.dataIndex ? sortConfig.direction : 'none'}
                            >
                                <div
                                    className={`flex items-center gap-1.5 ${col.sortable ? 'cursor-pointer select-none' : ''}`}
                                    onClick={col.sortable ? () => handleSort(col.dataIndex) : undefined}
                                >
                                    {col.title}
                                    {col.sortable && (
                                        <span className="flex flex-col">
                                            <ChevronUpIcon className={`w-3 h-3 ${sortConfig?.key === col.dataIndex && sortConfig?.direction === 'ascending' ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}`} />
                                            <ChevronDownIcon className={`w-3 h-3 ${sortConfig?.key === col.dataIndex && sortConfig?.direction === 'descending' ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}`} />
                                        </span>
                                    )}
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={numColumns} className="text-center p-8">
                                <div className="flex justify-center items-center gap-2 text-gray-500 dark:text-gray-400">
                                    <LoaderIcon className="w-6 h-6 animate-spin" />
                                    <span>Loading data...</span>
                                </div>
                            </td>
                        </tr>
                    ) : sortedData.length === 0 ? (
                        <tr>
                            <td colSpan={numColumns} className="text-center p-8 text-gray-500 dark:text-gray-400">
                                No data available.
                            </td>
                        </tr>
                    ) : (
                        sortedData.map((row) => {
                            const isSelected = selectedRows.has(row[rowKey]);
                            return (
                                <tr
                                    key={row[rowKey]}
                                    className={`border-b dark:border-gray-700 transition-colors duration-150 ${isSelected ? 'bg-blue-50 dark:bg-gray-900' : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-600'}`}
                                    aria-selected={isSelected}
                                >
                                    {selectable && (
                                        <td className="w-4 p-4">
                                            <div className="flex items-center">
                                                <input
                                                    id={`checkbox-table-${row[rowKey]}`}
                                                    type="checkbox"
                                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                                    checked={isSelected}
                                                    onChange={() => handleSelectRow(row)}
                                                    aria-labelledby={`cell-name-${row[rowKey]}`}
                                                />
                                            </div>
                                        </td>
                                    )}
                                    {columns.map((col) => (
                                        <td
                                            key={`${col.key}-${row[rowKey]}`}
                                            className="px-6 py-4"
                                            id={col.key === 'name' ? `cell-name-${row[rowKey]}`: undefined}
                                        >
                                            {String(row[col.dataIndex])}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    </div>
  );
}