import React from 'react';
import { Container } from '@/components/ui/Container';

export default function Loading() {
  return (
    <div className="bg-[#f6faf8] py-24 dark:bg-[#050807]" role="status" aria-label="Loading page content">
      <Container>
        <div className="space-y-4">
          <div className="h-4 w-32 animate-pulse rounded bg-neutral-200 dark:bg-[#101A16]" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-neutral-200 dark:bg-[#101A16]" />
          <div className="h-24 w-full animate-pulse rounded-xl bg-neutral-200 dark:bg-[#101A16]" />
        </div>
      </Container>
    </div>
  );
}
