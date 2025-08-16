import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { DataTable } from './DataTable';
import type { Column } from '../types';

/**
 * A data table for displaying tabular data with features like sorting and row selection.
 */
const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'centered',
     backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#F9FAFB' },
        { name: 'dark', value: '#111827' },
      ],
    },
  },
  tags: ['autodocs'],
  argTypes: {
    data: { control: 'object' },
    columns: { control: 'object' },
    loading: { control: 'boolean' },
    selectable: { control: 'boolean' },
    onRowSelect: { action: 'onRowSelect' },
    rowKey: { control: 'text' }
  },
};

export default meta;
type Story = StoryObj<typeof DataTable>;

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: 'Admin' | 'User' | 'Guest';
}

const sampleData: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com', age: 28, role: 'Admin' },
  { id: 2, name: 'Bob', email: 'bob@example.com', age: 35, role: 'User' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com', age: 22, role: 'User' },
  { id: 4, name: 'Diana', email: 'diana@example.com', age: 42, role: 'Guest' },
  { id: 5, name: 'Eve', email: 'eve@example.com', age: 31, role: 'Admin' },
];

const columns: Column<any>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
];

export const Default: Story = {
  name: "Default Table",
  args: {
    data: sampleData,
    columns: columns,
    rowKey: 'id',
  },
};

export const Sortable: Story = {
    name: "Sortable Columns",
    args: {
        ...Default.args,
    },
};

export const Selectable: Story = {
    name: "Selectable Rows",
    args: {
        ...Default.args,
        selectable: true,
    },
};

export const Loading: Story = {
    name: "Loading State",
    args: {
        ...Default.args,
        data: [],
        loading: true,
    },
};

export const Empty: Story = {
    name: "Empty State",
    args: {
        ...Default.args,
        data: [],
    },
};

export const AllFeatures: Story = {
    name: "All Features",
    args: {
        ...Default.args,
        selectable: true,
    },
};
