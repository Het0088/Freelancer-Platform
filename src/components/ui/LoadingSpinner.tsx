'use client';

import { cn } from '@/lib/utils';
import React from 'react';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  color?: 'primary' | 'white';
}

const sizeStyles = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-3',
  lg: 'h-12 w-12 border-4',
};

const colorStyles = {
  primary: 'border-t-[var(--color-primary)]',
  white: 'border-t-white',
};

export function LoadingSpinner({
  size = 'md',
  className,
  color = 'primary',
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        'animate-spin rounded-full border-[var(--card-border)] border-solid',
        sizeStyles[size],
        colorStyles[color],
        className
      )}
    ></div>
  );
}

export function LoadingPage() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-2">
        <LoadingSpinner size="lg" />
        <p className="text-[var(--color-secondary-foreground)] mt-4">Loading...</p>
      </div>
    </div>
  );
} 