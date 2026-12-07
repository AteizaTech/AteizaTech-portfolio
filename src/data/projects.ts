import { aiProjects } from '@/data/ai-projects';
import { securityProjects } from '@/data/security-projects';
import type { Project, ProjectFilter } from '@/types/portfolio';

export const projectFilters: ProjectFilter[] = [
  'All Projects',
  'AI Engineering',
  'Cybersecurity',
  'Completed',
  'In Progress',
  'Upcoming',
];

export const allProjects: Project[] = [...securityProjects, ...aiProjects];

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}

export function filterProjects(filter: ProjectFilter): Project[] {
  if (filter === 'All Projects') return allProjects;
  if (filter === 'AI Engineering' || filter === 'Cybersecurity') {
    return allProjects.filter((project) => project.category === filter);
  }
  return allProjects.filter((project) => project.status === filter);
}
