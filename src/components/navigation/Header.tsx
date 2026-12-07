'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { mainNavItems } from '@/data/navigation';
import { siteConfig } from '@/config/site';
import { useTheme } from '@/components/theme/ThemeProvider';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 h-16 border-b transition-colors duration-200',
        scrolled
          ? 'border-neutral-200/80 bg-[#f6faf8]/90 backdrop-blur-md dark:border-[#192822] dark:bg-[#050807]/90'
          : 'border-transparent bg-[#f6faf8]/80 backdrop-blur-sm dark:bg-[#050807]/80'
      )}
    >
      <Container className="flex h-full items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-neutral-950 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md whitespace-nowrap shrink-0 dark:text-[#F0F5F2]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-emerald-600 dark:text-emerald-400 shrink-0"
          >
            <path
              d="M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25L12 2.5Z"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path d="M12 7.25L16.5 15.25H7.5L12 7.25Z" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>{siteConfig.brandName}</span>
        </Link>

        {/* Zone 2: 5 concise single-line route links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {mainNavItems.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm',
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-[#A1ADA7] dark:hover:text-[#F0F5F2]'
                )}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-emerald-600 dark:bg-emerald-400"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Contact CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted && theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition-colors duration-150 hover:border-emerald-500/40 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-[#192822] dark:bg-[#0B1210] dark:text-[#A1ADA7] dark:hover:border-emerald-500/40 dark:hover:text-emerald-300"
          >
            {mounted && theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-emerald-500 dark:text-[#050807] dark:hover:bg-emerald-400 dark:focus-visible:ring-offset-[#050807] whitespace-nowrap shrink-0"
          >
            Contact Me
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-[#192822] dark:bg-[#0B1210] dark:text-[#F0F5F2]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-b border-neutral-200 bg-[#f6faf8] px-4 py-4 md:hidden dark:border-[#192822] dark:bg-[#0B1210]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-neutral-800 transition-colors hover:bg-neutral-200/60 dark:text-[#F0F5F2] dark:hover:bg-[#101A16]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/learning"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-neutral-800 transition-colors hover:bg-neutral-200/60 dark:text-[#F0F5F2] dark:hover:bg-[#101A16]"
            >
              Learning Journey
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white dark:bg-emerald-500 dark:text-[#050807]"
            >
              Contact Me
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
