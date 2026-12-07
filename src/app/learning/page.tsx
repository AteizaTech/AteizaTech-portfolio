import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { learningMilestones } from '@/data/learning';

export const metadata: Metadata = {
  title: 'Learning Journey',
  description:
    'Chronological learning timeline separating completed milestones, ongoing exercises, and future goals in AI Engineering and Cybersecurity.',
};

export default function LearningPage() {
  const completed = learningMilestones.filter((m) => m.kind === 'Completed Milestone');
  const ongoing = learningMilestones.filter((m) => m.kind === 'Ongoing Activity');
  const future = learningMilestones.filter((m) => m.kind === 'Future Objective');

  const groups = [
    { title: 'Completed Milestones', items: completed },
    { title: 'Ongoing Study & Labs', items: ongoing },
    { title: 'Future Learning Objectives', items: future },
  ];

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
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Learning Timeline · Verified Progress Only</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-4xl">
            Learning Journey
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-lg">
            A transparent progression separating completed technical foundations from ongoing labs and upcoming study
            goals—without fabricated certifications or inflated experience claims.
          </p>
        </header>

        <div className="mt-12 space-y-14">
          {groups.map((group) => (
            <section key={group.title}>
              <h2 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                {group.title}
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {group.items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-emerald-700 dark:text-emerald-400">
                        {item.stage} · {item.discipline}
                      </span>
                      <span className="text-neutral-500 dark:text-[#A1ADA7]">{item.timeframe}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">{item.summary}</p>
                    <ul className="mt-4 space-y-2 border-t border-neutral-200/80 pt-4 text-xs text-neutral-600 dark:border-[#192822] dark:text-[#A1ADA7]">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
