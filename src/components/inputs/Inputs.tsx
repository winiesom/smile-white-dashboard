'use client';

import React, { ChangeEvent, ReactNode } from 'react';

type TextInputProps = {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
  ariaLabel?: string;
  icon?: ReactNode; 
};

export function TextInput({ value, placeholder, onChange, className, ariaLabel, icon }: TextInputProps) {
  return (
    <div className="relative w-full">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        className={`${className || 'border rounded p-2 flex-1'} ${icon ? 'pl-10' : ''} focus:outline-none`}
        aria-label={ariaLabel}
      />
    </div>
  );
}

type SelectInputProps<T extends string | number = string> = {
  value: T;
  options: { label: string; value: T }[];
  onChange: (value: T) => void;
  className?: string;
  ariaLabel?: string;
};

export function SelectInput<T extends string | number = string>({
  value,
  options,
  onChange,
  className,
  ariaLabel,
}: SelectInputProps<T>) {
  return (
    <select
      value={value}
      onChange={(e: ChangeEvent<HTMLSelectElement>) => onChange(e.target.value as any)}
      className={className || 'border rounded p-2'}
      aria-label={ariaLabel}
    >
      {options.map(opt => (
        <option key={opt.value.toString()} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
