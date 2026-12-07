'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { footerNavItems } from '@/data/navigation';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';

export function Footer() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-200/80 bg-[#edf3ef] py-12 dark:border-[#192822] dark:bg-[#0B1210]">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="space-y-3 md:col-span-5">
            <Link
              href="/"
              className="inline-block text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]"
            >
              {siteConfig.brandName}
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
              {siteConfig.ownerName} — {siteConfig.professionalTitle}. Documenting continuous learning and practical
              experiments in AI Engineering and Cybersecurity.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-[#F0F5F2]">Navigation</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-600 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-neutral-900 dark:text-[#F0F5F2]">Connect</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.contact.githubLabel}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.contact.linkedinLabel}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.contact.emailDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/80 pt-6 sm:flex-row sm:items-center dark:border-[#192822]">
          <p className="text-xs text-neutral-600 dark:text-[#A1ADA7]" suppressHydrationWarning>
            © {year} {siteConfig.brandName} · {siteConfig.ownerName}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-[#192822] dark:bg-[#101A16] dark:text-[#F0F5F2] dark:hover:border-emerald-500/40 dark:hover:text-emerald-300"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
