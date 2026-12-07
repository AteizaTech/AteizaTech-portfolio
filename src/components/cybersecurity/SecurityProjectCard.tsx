import React from 'react';
import Link from 'next/link';
import { ArrowRight, Github } from 'lucide-react';
import type { Project } from '@/types/portfolio';
import { ProjectImage } from '@/components/ui/ProjectImage';

interface SecurityProjectCardProps {
  project: Project;
}

export function SecurityProjectCard({ project }: SecurityProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors duration-150 hover:border-emerald-500/45 dark:border-emerald-400/15 dark:bg-[#101A16] dark:hover:border-emerald-400/45">
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-neutral-200 bg-[#050807] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-emerald-400/15"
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
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-emerald-700 dark:text-[#34D399]">{project.category}</span>
            <span className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:border-emerald-400/20 dark:bg-[#0B1210] dark:text-[#6EE7B7]">
              {project.status}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-emerald-700 focus-visible:outline-none focus-visible:underline dark:hover:text-[#6EE7B7]"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
            {project.summary}
          </p>

          <p className="mt-4 font-mono text-xs text-neutral-500 dark:text-[#8E9B94]">
            {project.technologies.join(' · ')}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/80 pt-4 dark:border-emerald-400/15">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-[#34D399] dark:hover:text-[#6EE7B7]"
          >
            <span>View documentation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:text-[#A1ADA7] dark:hover:text-[#F0F5F2]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="font-mono text-[11px] text-neutral-400 dark:text-[#6E7C75]">
              {project.status === 'Upcoming' ? 'Planned lab' : 'Lab notes'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
