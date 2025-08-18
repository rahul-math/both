import React, { useState } from 'react';
import { type InputFieldProps } from '../types';
import { EyeIcon } from './icons/EyeIcon';
import { EyeOffIcon } from './icons/EyeOffIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { LoaderIcon } from './icons/LoaderIcon';

const variantClasses: Record<string, string> = {
  outlined: 'border-gray-300 dark:border-gray-600 bg-transparent focus:border-blue-500 dark:focus:border-blue-400 focus:ring-blue-500/20',
  filled: 'border-transparent bg-gray-100 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-blue-500/20',
  ghost: 'border-b-gray-300 dark:border-b-gray-600 border-x-transparent border-t-transparent bg-transparent focus:border-b-blue-500 dark:focus:border-b-blue-400 focus:ring-0',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-2 py-1 text-sm rounded-md',
  md: 'px-3 py-2 text-base rounded-lg',
  lg: 'px-4 py-3 text-lg rounded-lg',
  xl: 'px-5 py-4 text-xl rounded-xl',
};

export const InputField: React.FC<InputFieldProps> = ({
  variant = 'outlined',
  size = 'md',
  label,
  type = 'text',
  isInvalid = false,
  isDisabled = false,
  isLoading = false,
  errorMessage,
  showClearButton = false,
  onClear,
  id,
  name,
  value,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const inputId = id || name;
  const errorId = errorMessage ? `${inputId}-error` : undefined;

  const togglePasswordVisibility = () => setIsPasswordVisible(prev => !prev);
  const inputType = type === 'password' && isPasswordVisible ? 'text' : type;
  
  const baseInputClasses = 'w-full text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200 outline-none focus:ring-2';
  
  const stateClasses = `
    ${isDisabled ? 'opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800' : ''}
    ${isInvalid ? 'border-red-500 dark:border-red-500 focus:border-red-500 dark:focus:border-red-500 focus:ring-red-500/20' : ''}
    ${variant !== 'ghost' ? 'border' : 'border-b-2'}
  `;

  const hasIconRight = isLoading || (showClearButton && value) || type === 'password';
  const iconPadding = hasIconRight ? (size === 'sm' ? 'pr-8' : size === 'xl' ? 'pr-12' : 'pr-10') : '';

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          name={name}
          type={inputType}
          disabled={isDisabled || isLoading}
          aria-invalid={isInvalid}
          aria-describedby={errorId}
          className={`${baseInputClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${stateClasses} ${iconPadding}`}
          value={value}
          {...props}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400">
          {isLoading && <LoaderIcon className="animate-spin" />}
          {!isLoading && showClearButton && value && onClear && (
            <button type="button" onClick={onClear} aria-label="Clear input" className="focus:outline-none">
              <XCircleIcon className="hover:text-gray-700 dark:hover:text-gray-200" />
            </button>
          )}
          {!isLoading && type === 'password' && (
            <button type="button" onClick={togglePasswordVisibility} aria-label={isPasswordVisible ? 'Hide password' : 'Show password'} className="focus:outline-none">
              {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          )}
        </div>
      </div>
      {isInvalid && errorMessage && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600 dark:text-red-500">
          {errorMessage}
        </p>
      )}
    </div>
  );
};
