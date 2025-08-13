'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  fallback?: string;
}

const sizeStyles = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
};

export function Avatar({ 
  src, 
  alt = 'User avatar', 
  size = 'md', 
  className,
  fallback
}: AvatarProps) {
  // Generate initials from fallback string
  const initials = fallback
    ? fallback
        .split(' ')
        .map(part => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?';

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-full bg-[var(--color-primary)]/10',
        sizeStyles[size],
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-medium text-[var(--color-primary)]">
          {initials}
        </div>
      )}
    </div>
  );
} 