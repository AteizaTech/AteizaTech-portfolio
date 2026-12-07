import React from 'react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, className }: RevealProps) {
  return <div className={cn('w-full', className)}>{children}</div>;
}
