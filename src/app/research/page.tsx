import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { researchArticles } from '@/data/research';

export const metadata: Metadata = {
  title: 'Research & Technical Notes',
  description:
    'Technical notes, model evaluation observations, and controlled cybersecurity laboratory findings by Abdulmumin Abubakar Sideeq.',
};

export default function ResearchPage() {
  return (
    <div className="bg-[#f6faf8] py-12 sm:py-16 dark:bg-[#050807]">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <header className="mt-8 max-w-3xl space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 dark:text-emerald-400">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Technical Knowledge Base · AI Engineering & Cybersecurity</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-4xl">
            Research & Laboratory Notes
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-lg">
            Structured technical notes documenting machine learning evaluation concepts, network traffic observations,
            and secure application design principles.
          </p>
        </header>

        <div className="mt-12 space-y-8">
          {researchArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-[#192822] dark:bg-[#101A16]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-mono text-emerald-700 dark:text-emerald-400">
                  {article.category} · {article.status}
                </span>
                <span className="text-neutral-500 dark:text-[#A1ADA7]">{article.publicationDate}</span>
              </div>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                {article.title}
              </h2>

              <p className="mt-2 text-sm font-medium text-neutral-700 dark:text-[#C4D0C9]">{article.summary}</p>

              <div className="mt-4 space-y-3 border-t border-neutral-200/80 pt-4 text-sm leading-relaxed text-neutral-600 dark:border-[#192822] dark:text-[#A1ADA7]">
                {article.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 pt-4 text-xs dark:border-[#192822]">
                <span className="font-mono text-neutral-500 dark:text-[#8E9B94]">
                  {article.technologies.join(' · ')}
                </span>

                {article.relatedProjectSlug ? (
                  <Link
                    href={`/projects/${article.relatedProjectSlug}`}
                    className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    <span>Related project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
