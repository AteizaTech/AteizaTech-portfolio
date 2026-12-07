import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-[#f6faf8] py-20 dark:bg-[#050807]">
      <Container>
        <div className="max-w-lg space-y-5">
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">404 · Page Not Found</p>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-4xl">
            The requested page could not be located.
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-base">
            The route may have moved or does not exist. Return to the main AteizaTech portfolio to browse projects and
            technical focus areas.
          </p>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-[#050807] dark:hover:bg-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
