import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Shield } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ProjectImage } from '@/components/ui/ProjectImage';
import { SecurityLab } from '@/components/cybersecurity/SecurityLab';
import { securityLearningAreas, toolkitCategories } from '@/data/skills';
import { securityProjects } from '@/data/security-projects';
import { securityLabs } from '@/data/research';

export const metadata: Metadata = {
  title: 'Cybersecurity',
  description:
    'Cybersecurity learning focus, controlled virtual laboratory environment, defensive toolkit, and security projects by Abdulmumin Abubakar Sideeq.',
};

export default function CybersecurityPage() {
  const securityToolkit = toolkitCategories.filter((cat) => cat.discipline === 'Cybersecurity');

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
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span>Cybersecurity · Beginner — currently learning</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-4xl">
            Defensive Security, Network Analysis & Controlled Labs
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-lg">
            Studying how Linux systems, TCP/IP networks, and web applications operate under the hood—practicing
            defensive verification and ethical testing strictly within isolated, self-owned lab environments.
          </p>
        </header>

        {/* Interactive Security Lab Diagrams */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Interactive Topology &amp; Packet Inspection Lab
          </h2>
          <div className="mt-6">
            <SecurityLab />
          </div>
        </section>

        {/* Learning Focus */}
        <section className="mt-16 border-t border-neutral-200/80 pt-14 dark:border-[#192822]">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Security Learning Focus
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {securityLearningAreas.map((area) => (
              <div
                key={area.name}
                className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-[#192822] dark:bg-[#101A16]"
              >
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{area.status}</p>
                <h3 className="mt-2 text-base font-semibold text-neutral-950 dark:text-[#F0F5F2]">{area.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">{area.notes}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cybersecurity Toolkit */}
        <section className="mt-16 border-t border-neutral-200/80 pt-14 dark:border-[#192822]">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Cybersecurity Toolkit
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {securityToolkit.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]"
              >
                <h3 className="text-base font-semibold text-neutral-950 dark:text-[#F0F5F2]">{group.title}</h3>
                <p className="mt-1 text-xs text-neutral-600 dark:text-[#A1ADA7]">{group.description}</p>
                <ul className="mt-4 divide-y divide-neutral-200/80 border-t border-neutral-200/80 dark:divide-[#192822] dark:border-[#192822]">
                  {group.items.map((item) => (
                    <li key={item.name} className="py-2.5 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-neutral-900 dark:text-[#F0F5F2]">
                          {item.name}
                        </span>
                        <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-neutral-500 dark:text-[#A1ADA7]">{item.context}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Controlled Security Laboratory Environment */}
        <section className="mt-16 border-t border-neutral-200/80 pt-14 dark:border-[#192822]">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Controlled Security Laboratory
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-[#A1ADA7]">
            All active traffic inspection and auditing exercises take place solely on self-owned virtual machines in an
            isolated subnet.
          </p>

          <div className="mt-6 space-y-6">
            {securityLabs.map((lab) => (
              <article
                key={lab.id}
                className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-[#192822] dark:bg-[#101A16]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl font-semibold text-neutral-950 dark:text-[#F0F5F2]">{lab.name}</h3>
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                    {lab.operatingSystem}
                  </span>
                </div>

                <p className="mt-2 text-sm text-neutral-600 dark:text-[#A1ADA7]">
                  <strong className="font-medium text-neutral-900 dark:text-[#F0F5F2]">Topology:</strong>{' '}
                  {lab.topology}
                </p>
                <p className="mt-1 text-sm text-neutral-600 dark:text-[#A1ADA7]">
                  <strong className="font-medium text-neutral-900 dark:text-[#F0F5F2]">Methodology:</strong>{' '}
                  {lab.methodology}
                </p>

                <div className="mt-6 grid gap-6 border-t border-neutral-200/80 pt-6 md:grid-cols-2 dark:border-[#192822]">
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">Test Objectives</h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                      {lab.objectives.map((obj) => (
                        <li key={obj}>· {obj}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">Observations</h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                      {lab.observations.map((obs) => (
                        <li key={obs}>· {obs}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-5 border-t border-neutral-200/80 pt-4 font-mono text-xs text-neutral-500 dark:border-[#192822] dark:text-[#8E9B94]">
                  Scope & Authorization: {lab.authorizationNote}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Security Projects */}
        <section className="mt-16 border-t border-neutral-200/80 pt-14 dark:border-[#192822]">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Cybersecurity Projects & Labs
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityProjects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-[#192822] dark:bg-[#101A16]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-neutral-200 bg-[#050807] dark:border-[#192822]">
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                    category={project.category}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      {project.category} · {project.status}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-neutral-200/80 pt-4 dark:border-[#192822]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <span>View project documentation</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
