import { forwardRef } from 'react';

const Select = forwardRef(({ label, error, options = [], className = '', ...props }, ref) => (
  <div className="space-y-1">
    {label && (
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
    )}
    <select
      ref={ref}
      className={`
        w-full px-3 py-2.5 bg-white dark:bg-gray-800
        border rounded-lg text-gray-900 dark:text-gray-100
        focus:outline-none focus:ring-2 focus:border-transparent
        transition-all duration-200
        ${error
          ? 'border-red-500 focus:ring-red-500'
          : 'border-gray-300 dark:border-gray-600 focus:ring-primary-500'
        }
        ${className}
      `}
      {...props}
    >
      {options.map(({ value, label }) => (
        <option key={value} value={value}>{label}</option>
      ))}
    </select>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
));

Select.displayName = 'Select';
export default Select;
