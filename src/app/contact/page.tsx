import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ContactSection } from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Abdulmumin Abubakar Sideeq (AteizaTech) regarding AI Engineering, Cybersecurity, or collaborative learning projects.',
};

export default function ContactPage() {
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
      <ContactSection />
    </>
  );
}
