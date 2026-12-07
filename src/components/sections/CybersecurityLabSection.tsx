import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';
import { SecurityLab } from '@/components/cybersecurity/SecurityLab';
import { SecurityProjectCard } from '@/components/cybersecurity/SecurityProjectCard';
import { securityProjects } from '@/data/security-projects';

export function CybersecurityLabSection() {
  return (
    <section
      id="cybersecurity-lab"
      className="border-b border-neutral-200/80 bg-[#edf3ef]/50 py-20 sm:py-24 dark:border-emerald-400/15 dark:bg-[#0B1210]"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="03"
              title="Cybersecurity Visualization & Lab"
              subtitle="Interactive network topology and illustrative packet inspection environment demonstrating defensive monitoring inside authorized virtual labs."
            />
            <Link
              href="/cybersecurity"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-[#34D399] dark:hover:text-[#6EE7B7] whitespace-nowrap shrink-0"
            >
              <span>Full Cybersecurity track</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <SecurityLab />
          </div>

          <div className="mt-12">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                Security Lab Projects &amp; Documentation
              </h3>
              <span className="font-mono text-xs text-neutral-500 dark:text-[#A1ADA7]">
                Authorized virtual environments only
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {securityProjects.slice(0, 6).map((project) => (
                <SecurityProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
