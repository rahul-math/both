
import React from 'react';
// These type imports are used by Storybook to generate controls and documentation.
import type { Meta, StoryObj } from '@storybook/react';

import { InputField } from './InputField';

/**
 * A reusable and themed input field component with support for different variants, sizes, states, and optional features.
 */
const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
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
    variant: { control: 'select', options: ['outlined', 'filled', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    type: { control: 'text' },
    label: { control: 'text' },
    isInvalid: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    errorMessage: {
      control: 'text',
      if: { arg: 'isInvalid', eq: true },
    },
    showClearButton: { control: 'boolean' },
    onClear: { action: 'onClear' },
    onChange: { action: 'onChange' },
    value: { control: 'text' },
  },
  args: {
    label: 'Email Address',
    name: 'email',
    placeholder: 'you@example.com',
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

// --- Stories ---

export const Default: Story = {
  args: {
    variant: 'outlined',
    size: 'md',
  },
};

export const Outlined: Story = {
  name: 'Variant: Outlined',
  args: {
    variant: 'outlined',
  },
};

export const Filled: Story = {
  name: 'Variant: Filled',
  args: {
    variant: 'filled',
  },
};

export const Ghost: Story = {
  name: 'Variant: Ghost',
  args: {
    variant: 'ghost',
  },
};

export const Small: Story = {
  name: 'Size: Small',
  args: {
    size: 'sm',
  },
};

export const Medium: Story = {
  name: 'Size: Medium',
  args: {
    size: 'md',
  },
};

export const Large: Story = {
  name: 'Size: Large',
  args: {
    size: 'lg',
  },
};

export const Disabled: Story = {
  name: 'State: Disabled',
  args: {
    isDisabled: true,
    value: "You can't change me",
  },
};

export const Invalid: Story = {
  name: 'State: Invalid',
  args: {
    isInvalid: true,
    value: 'invalid@mail',
    errorMessage: 'Please enter a valid email address.',
  },
};

export const Loading: Story = {
  name: 'State: Loading',
  args: {
    isLoading: true,
  },
};

export const WithClearButton: Story = {
  name: 'Feature: Clear Button',
  args: {
    showClearButton: true,
    value: 'Some text that can be cleared',
  },
};

export const PasswordWithToggle: Story = {
  name: 'Feature: Password Toggle',
  args: {
    type: 'password',
    value: 's3cr3t-p@ssw0rd',
  },
};

export const AllFeaturesCombined: Story = {
  name: 'Feature: All Combined',
  args: {
    variant: 'filled',
    size: 'lg',
    type: 'password',
    label: 'Create a secure password',
    value: 'InitialComplexValue123!',
    isInvalid: true,
    errorMessage: 'Password must be at least 16 characters.',
    showClearButton: true,
  },
};
