import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { toolkitCategories } from '@/data/skills';
import { researchArticles } from '@/data/research';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

export function ToolkitAndResearchSection() {
  return (
    <section
      id="research-toolkit"
      className="border-b border-neutral-200/80 bg-[#edf3ef]/50 py-20 sm:py-24 dark:border-[#192822] dark:bg-[#0B1210]"
    >
      <Container>
        <Reveal>
          {/* Research & Laboratory Highlights */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="04"
              title="Research & Lab Highlights"
              subtitle="Documented technical notes, AI evaluation studies, and controlled security lab observations."
            />
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 whitespace-nowrap shrink-0"
            >
              <span>All research notes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {researchArticles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono text-emerald-700 dark:text-emerald-400">{article.category}</span>
                    <span className="text-neutral-500 dark:text-[#A1ADA7]">{article.status}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                    {article.summary}
                  </p>
                </div>

                <p className="mt-5 border-t border-neutral-200/80 pt-3.5 font-mono text-xs text-neutral-500 dark:border-[#192822] dark:text-[#8E9B94]">
                  {article.technologies.join(' · ')}
                </p>
              </article>
            ))}
          </div>

          {/* Technical Toolkit separated into AI Engineering and Cybersecurity */}
          <div className="mt-20 border-t border-neutral-200/80 pt-16 dark:border-[#192822]">
            <SectionHeading
              index="05"
              title="Technical Stack"
              subtitle="Tools and libraries organized across AI Engineering and Cybersecurity with honest learning-stage descriptions."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {toolkitCategories.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-[#192822] dark:bg-[#101A16]"
                >
                  <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{group.discipline}</p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                    {group.description}
                  </p>

                  <ul className="mt-4 divide-y divide-neutral-200/80 border-t border-neutral-200/80 dark:divide-[#192822] dark:border-[#192822]">
                    {group.items.map((tool) => (
                      <li key={tool.name} className="py-2.5 last:pb-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-neutral-900 dark:text-[#F0F5F2]">
                            {tool.name}
                          </span>
                          <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
                            {tool.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-neutral-500 dark:text-[#A1ADA7]">{tool.context}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
