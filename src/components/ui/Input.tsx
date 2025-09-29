import React from 'react';
import { FormFieldProps } from '../../types';

const Input: React.FC<FormFieldProps> = ({
  label,
  name,
  type,
  value,
  onChange,
  required = false,
  placeholder,
  error,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`
          w-full px-4 py-3 border rounded-lg transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          ${error 
            ? 'border-red-500 bg-red-50' 
            : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
          }
        `}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 flex items-center">
          <span className="material-icons text-sm mr-1">error</span>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
