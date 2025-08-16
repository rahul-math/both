import type React from 'react';

export type InputVariant = 'outlined' | 'filled' | 'ghost';
export type InputSize = 'sm' | 'md' | 'lg';

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: InputVariant;
  size?: InputSize;
  label?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
  errorMessage?: string;
  showClearButton?: boolean;
  onClear?: () => void;
}


// --- DataTable Types ---

/**
 * Defines the structure for a column in the DataTable.
 * @template T - The type of the data object for a row.
 */
export interface Column<T> {
  /** A unique identifier for the column. */
  key: string;
  /** The text displayed in the column header. */
  title: string;
  /** The key from the data object to display in this column's cells. */
  dataIndex: keyof T;
  /** Whether the column is sortable. */
  sortable?: boolean;
}

/**
 * Defines the props for the DataTable component.
 * @template T - The type of the data object for a row.
 */
export interface DataTableProps<T> {
  /** The array of data to display in the table. */
  data: T[];
  /** The configuration for the table's columns. */
  columns: Column<T>[];
  /** Whether to show a loading indicator. */
  loading?: boolean;
  /** Whether rows can be selected. */
  selectable?: boolean;
  /** Callback function invoked when rows are selected or deselected. */
  onRowSelect?: (selectedRows: T[]) => void;
  /** A unique property of the data object to be used as a key for rows. */
  rowKey: keyof T;
}