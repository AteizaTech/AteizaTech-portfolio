'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { filterProjects, projectFilters } from '@/data/projects';
import type { ProjectFilter } from '@/types/portfolio';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectImage } from '@/components/ui/ProjectImage';
import { Reveal } from '@/components/animations/Reveal';
import { cn } from '@/lib/utils';

interface ProjectsSectionProps {
  limit?: number;
  showViewAllLink?: boolean;
}

export function ProjectsSection({ limit, showViewAllLink = true }: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>('All Projects');

  const visibleProjects = useMemo(() => {
    const filtered = filterProjects(selectedFilter);
    return typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
  }, [selectedFilter, limit]);

  return (
    <section
      id="projects"
      className="border-b border-neutral-200/80 bg-[#edf3ef]/50 py-20 sm:py-24 dark:border-[#192822] dark:bg-[#0B1210]"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="05"
              title="Projects & Experiments"
              subtitle="Completed builds, active learning experiments, and clearly labeled upcoming directions across AI Engineering and Cybersecurity."
            />

            <div
              role="group"
              aria-label="Filter projects by discipline or status"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 dark:border-[#192822] dark:bg-[#101A16]"
            >
              {projectFilters.map((filter) => {
                const isActive = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedFilter(filter)}
                    aria-pressed={isActive}
                    className={cn(
                      'min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 whitespace-nowrap shrink-0',
                      isActive
                        ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-[#050807]'
                        : 'text-neutral-600 hover:text-neutral-950 dark:text-[#A1ADA7] dark:hover:text-[#F0F5F2]'
                    )}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="mt-10 rounded-xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-600 dark:border-[#192822] dark:bg-[#101A16] dark:text-[#A1ADA7]">
              No projects match the selected filter yet.
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project) => (
                <article
                  key={project.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors duration-150 hover:border-emerald-500/40 dark:border-[#192822] dark:bg-[#101A16] dark:hover:border-emerald-500/40"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-neutral-200 bg-[#050807] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-[#192822]"
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.imageAlt}
                      title={project.title}
                      category={project.category}
                      className="transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 dark:text-[#A1ADA7]">
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>

                      <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:text-emerald-700 focus-visible:outline-none focus-visible:underline dark:hover:text-emerald-400"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                        {project.summary}
                      </p>

                      <p className="mt-4 font-mono text-xs text-neutral-500 dark:text-[#8E9B94]">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 pt-4 dark:border-[#192822]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm dark:text-emerald-400 dark:hover:text-emerald-300 whitespace-nowrap shrink-0"
                      >
                        <span>View details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-4 text-xs font-medium">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-neutral-950 dark:text-[#A1ADA7] dark:hover:text-[#F0F5F2]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span className="text-neutral-400 dark:text-[#6E7C75]">
                            {project.status === 'Upcoming' ? 'Planned build' : 'Repo pending'}
                          </span>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-neutral-600 transition-colors hover:text-neutral-950 dark:text-[#A1ADA7] dark:hover:text-[#F0F5F2]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {showViewAllLink ? (
            <div className="mt-8">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                <span>Open complete project archive</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
