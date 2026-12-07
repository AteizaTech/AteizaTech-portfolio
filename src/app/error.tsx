'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[60vh] items-center bg-[#f6faf8] py-20 dark:bg-[#050807]">
      <Container>
        <div className="max-w-lg space-y-5">
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">Unexpected Error</p>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-3xl">
            Something went wrong while loading this view.
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
            Try reloading this section below. If the issue persists, please navigate back to the home page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-[#050807] dark:hover:bg-emerald-400"
          >
            Try Again
          </button>
        </div>
      </Container>
    </section>
  );
}
