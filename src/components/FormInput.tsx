import { cn } from '../utils/cn';

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  multiline?: boolean;
  rows?: number;
  className?: string;
}

export default function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  disabled = false,
  multiline = false,
  rows = 3,
  className = '',
}: FormInputProps) {
  const baseClasses = cn(
    'w-full px-4 py-2.5 rounded-lg border text-sm transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent',
    'dark:bg-slate-800 dark:border-slate-600 dark:text-white dark:placeholder-slate-400',
    disabled && 'opacity-50 cursor-not-allowed',
    error
      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
      : 'border-slate-300 bg-white hover:border-slate-400 dark:hover:border-slate-500'
  );

  return (
    <div className={cn('space-y-1', className)}>
      <label htmlFor={name} className="block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={rows}
          className={cn(baseClasses, 'resize-none')}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={baseClasses}
        />
      )}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
