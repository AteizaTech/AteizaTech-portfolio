'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      style={mounted && delay > 0 ? { transitionDelay: `${delay * 1000}ms` } : undefined}
      className={cn(
        'transition-opacity duration-300 ease-out opacity-100',
        className
      )}
    >
      {children}
    </div>
  );
}
