import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-5 border-t border-neutral-200/80 pt-5 text-sm dark:border-emerald-400/15">
      <a
        href={siteConfig.contact.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[36px] items-center gap-2 rounded-sm text-neutral-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-[#A1ADA7] dark:hover:text-[#34D399]"
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        <span>GitHub</span>
      </a>
      <a
        href={siteConfig.contact.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[36px] items-center gap-2 rounded-sm text-neutral-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-[#A1ADA7] dark:hover:text-[#34D399]"
      >
        <Linkedin className="h-4 w-4" aria-hidden="true" />
        <span>LinkedIn</span>
      </a>
      <a
        href={siteConfig.contact.emailHref}
        className="inline-flex min-h-[36px] items-center gap-2 rounded-sm text-neutral-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-[#A1ADA7] dark:hover:text-[#34D399]"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        <span>{siteConfig.contact.emailDisplay}</span>
      </a>
    </div>
  );
}
