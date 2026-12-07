import React from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu, Shield } from 'lucide-react';
import { aiLearningAreas, securityLearningAreas } from '@/data/skills';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

export function ExpertiseSection() {
  return (
    <section
      id="disciplines"
      className="border-b border-neutral-200/80 bg-[#f6faf8] py-20 sm:py-24 dark:border-[#192822] dark:bg-[#050807]"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="02"
            title="Core Disciplines"
            subtitle="Focused exclusively on AI Engineering and Cybersecurity, with honest learning-stage indicators rather than fabricated proficiency scores."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* AI Engineering Overview */}
            <article className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-[#192822] dark:bg-[#101A16]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                    01 · Beginner — currently learning
                  </span>
                  <Cpu className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                  AI Engineering
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                  Studying Python programming, statistics, data preprocessing, machine learning algorithms, NLP, and
                  responsible LLM application design through documented experiments.
                </p>

                <ul className="mt-6 divide-y divide-neutral-200/80 border-t border-neutral-200/80 dark:divide-[#192822] dark:border-[#192822]">
                  {aiLearningAreas.slice(0, 5).map((area) => (
                    <li key={area.name} className="py-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-neutral-900 dark:text-[#F0F5F2]">
                          {area.name}
                        </span>
                        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
                          {area.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                        {area.notes}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-neutral-200/80 pt-4 dark:border-[#192822]">
                <Link
                  href="/ai-engineering"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  <span>Explore AI Engineering page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Cybersecurity Overview */}
            <article className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-[#192822] dark:bg-[#101A16]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                    02 · Beginner — currently learning
                  </span>
                  <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                  Cybersecurity
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                  Developing defensive intuition through Linux system hardening, TCP/IP packet inspection, authorized
                  laboratory vulnerability scanning, and web application security fundamentals.
                </p>

                <ul className="mt-6 divide-y divide-neutral-200/80 border-t border-neutral-200/80 dark:divide-[#192822] dark:border-[#192822]">
                  {securityLearningAreas.slice(0, 5).map((area) => (
                    <li key={area.name} className="py-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-neutral-900 dark:text-[#F0F5F2]">
                          {area.name}
                        </span>
                        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
                          {area.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                        {area.notes}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-neutral-200/80 pt-4 dark:border-[#192822]">
                <Link
                  href="/cybersecurity"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  <span>Explore Cybersecurity page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
