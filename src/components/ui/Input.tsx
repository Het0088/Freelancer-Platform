'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
  className?: string;
  fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, label, fullWidth = true, type, ...props }, ref) => {
    return (
      <div className={cn("flex flex-col space-y-1.5", fullWidth && "w-full")}>
        {label && (
          <label
            htmlFor={props.id}
            className="block text-sm font-medium text-[var(--color-foreground)]"
          >
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            "rounded-md border border-[var(--card-border)] bg-[var(--card-bg)] px-3 py-2",
            "text-[var(--color-foreground)] placeholder-[var(--color-secondary-foreground)]",
            "focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500",
            fullWidth && "w-full",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <span className="text-xs text-red-500">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input }; 