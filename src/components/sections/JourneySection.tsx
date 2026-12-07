import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { learningMilestones } from '@/data/learning';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-neutral-200/80 bg-[#f6faf8] py-20 sm:py-24 dark:border-[#192822] dark:bg-[#050807]"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="06"
              title="Learning Journey"
              subtitle="Separating completed foundations from active study and future goals across Cybersecurity and AI Engineering."
            />
            <Link
              href="/learning"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 whitespace-nowrap shrink-0"
            >
              <span>Full learning timeline</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {learningMilestones.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {item.stage} · {item.discipline}
                  </span>
                  <span className="text-neutral-500 dark:text-[#A1ADA7]">{item.kind}</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-neutral-200/80 pt-4 text-xs leading-relaxed text-neutral-600 dark:border-[#192822] dark:text-[#A1ADA7]">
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
        </Reveal>
      </Container>
    </section>
  );
}
