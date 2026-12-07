'use client';

import React, { useState } from 'react';
import { Shield, Cpu, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectImageProps {
  src: string;
  alt: string;
  title: string;
  category?: string;
  className?: string;
}

export function ProjectImage({ src, alt, title, category, className }: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  const Icon =
    category === 'Cybersecurity'
      ? Shield
      : category === 'AI Engineering'
        ? Cpu
        : Code2;

  if (hasError || !src) {
    return (
      <div
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1210] via-[#101A16] to-[#050807] p-6 text-center text-[#F0F5F2]',
          className
        )}
      >
        <Icon className="h-8 w-8 text-emerald-400" aria-hidden="true" />
        <p className="text-sm font-medium tracking-tight">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
