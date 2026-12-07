import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { allProjects, getProjectBySlug } from '@/data/projects';
import { Container } from '@/components/ui/Container';
import { ProjectImage } from '@/components/ui/ProjectImage';

export async function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="bg-[#f6faf8] py-12 sm:py-16 dark:bg-[#050807]">
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm dark:text-[#A1ADA7] dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="font-mono text-emerald-700 dark:text-emerald-400">{project.category}</span>
            <span aria-hidden="true" className="text-neutral-400">
              ·
            </span>
            <span className="text-neutral-600 dark:text-[#A1ADA7]">{project.status}</span>
            <span aria-hidden="true" className="text-neutral-400">
              ·
            </span>
            <span className="text-neutral-600 dark:text-[#A1ADA7]">{project.timeframe}</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-4xl">
            {project.title}
          </h1>

          <p className="text-base leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-lg">
            {project.overview}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-[#050807] dark:hover:bg-emerald-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            ) : (
              <span className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs text-neutral-600 dark:border-[#192822] dark:bg-[#101A16] dark:text-[#A1ADA7]">
                {project.status === 'Upcoming'
                  ? 'Upcoming project — repository will be linked once initialized'
                  : 'Repository link pending publication'}
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition-colors hover:border-emerald-500/40 dark:border-[#192822] dark:bg-[#101A16] dark:text-[#F0F5F2]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demonstration</span>
              </a>
            ) : null}
          </div>
        </header>

        <div className="mt-10 overflow-hidden rounded-xl border border-neutral-200 bg-[#050807] dark:border-[#192822]">
          <div className="aspect-[16/9] max-h-[460px] w-full">
            <ProjectImage
              src={project.image}
              alt={project.imageAlt}
              title={project.title}
              category={project.category}
            />
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-lg font-semibold text-neutral-950 dark:text-[#F0F5F2]">Problem Statement</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-base">
                {project.problemStatement}
              </p>
            </section>

            <section className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-lg font-semibold text-neutral-950 dark:text-[#F0F5F2]">Objectives</h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                {project.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-lg font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                Architecture & Methodology
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                <strong className="font-medium text-neutral-900 dark:text-[#F0F5F2]">Architecture:</strong>{' '}
                {project.architecture}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                <strong className="font-medium text-neutral-900 dark:text-[#F0F5F2]">Methodology:</strong>{' '}
                {project.methodology}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                <strong className="font-medium text-neutral-900 dark:text-[#F0F5F2]">Implementation:</strong>{' '}
                {project.implementation}
              </p>
            </section>

            <section className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-lg font-semibold text-neutral-950 dark:text-[#F0F5F2]">Findings & Results</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">{project.results}</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                {project.findings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-lg font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                Limitations, Lessons Learned &amp; Next Steps
              </h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-[#F0F5F2]">
                    Limitations
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                    {project.limitations.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-[#F0F5F2]">
                    Next Steps
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                    {project.futureImprovements.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {project.lessonsLearned && project.lessonsLearned.length > 0 ? (
                <div className="mt-6 border-t border-neutral-200/80 pt-5 dark:border-[#192822]">
                  <h3 className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-[#F0F5F2]">
                    Lessons Learned
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                    {project.lessonsLearned.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">Tools & Technologies</h2>
              <ul className="mt-4 divide-y divide-neutral-200/80 border-t border-neutral-200/80 font-mono text-xs text-neutral-700 dark:divide-[#192822] dark:border-[#192822] dark:text-[#A1ADA7]">
                {project.technologies.map((tech) => (
                  <li key={tech} className="py-2.5 last:pb-0">
                    {tech}
                  </li>
                ))}
              </ul>
              {project.datasetOrEnvironment ? (
                <div className="mt-5 border-t border-neutral-200/80 pt-4 dark:border-[#192822]">
                  <p className="text-xs font-medium text-neutral-900 dark:text-[#F0F5F2]">
                    Dataset / Environment
                  </p>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-[#A1ADA7]">
                    {project.datasetOrEnvironment}
                  </p>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
