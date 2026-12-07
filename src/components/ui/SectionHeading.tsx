import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ index, title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl space-y-3', className)}>
      <p className="font-mono text-xs tracking-wider text-emerald-700 dark:text-emerald-400 tabular-nums">
        {index}. {title}
      </p>
      <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-base">{subtitle}</p>
      ) : null}
    </div>
  );
}
