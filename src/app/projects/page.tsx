import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ProjectsSection } from '@/components/sections/ProjectsSection';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Complete project showcase across AI Engineering and Cybersecurity, organized by Completed, In Progress, and Upcoming status.',
};

export default function ProjectsPage() {
  return (
    <>
      <div className="border-b border-neutral-200/80 bg-[#f6faf8] py-6 dark:border-[#192822] dark:bg-[#050807]">
        <Container>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </Container>
      </div>
      <ProjectsSection showViewAllLink={false} />
    </>
  );
}
