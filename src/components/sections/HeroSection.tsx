import React from 'react';
import Link from 'next/link';
import { ArrowRight, Download, Github, Linkedin, Terminal } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { ProjectImage } from '@/components/ui/ProjectImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative border-b border-neutral-200/80 bg-[#f6faf8] py-16 sm:py-20 lg:py-24 dark:border-[#192822] dark:bg-[#050807]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-45 dark:opacity-35"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Core Positioning & CTAs */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                <span>{siteConfig.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>{siteConfig.disciplineBanner}</span>
              </div>

              <h1 className="max-w-2xl text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                {siteConfig.headline}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-lg">
                {siteConfig.introSummary}
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-neutral-500 dark:text-[#8E9B94]">
                {siteConfig.extendedIntro}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6faf8] dark:bg-emerald-500 dark:text-[#050807] dark:hover:bg-emerald-400 dark:focus-visible:ring-offset-[#050807] whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors duration-150 hover:border-emerald-500/50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-[#192822] dark:bg-[#0B1210] dark:text-[#F0F5F2] dark:hover:border-emerald-500/40 dark:hover:text-emerald-300 whitespace-nowrap shrink-0"
                >
                  <span>Contact Me</span>
                </Link>

                <a
                  href={siteConfig.cv.fileUrl}
                  download={siteConfig.cv.fileName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-[#A1ADA7] dark:hover:text-emerald-300 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.cv.label}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-neutral-200/80 pt-5 text-sm dark:border-[#192822]">
                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Visual Container */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-[#192822] dark:bg-[#0B1210]">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#050807]">
                <ProjectImage
                  src="/images/hero-cyber-mesh.jpg"
                  alt="Interconnected obsidian nodes and emerald data pathways bridging AI neural models and cybersecurity infrastructure"
                  title="AI Engineering × Cybersecurity Topology"
                  category="Cybersecurity"
                  className="lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050807]/80 via-transparent to-transparent"
                />
              </div>

              <div className="border-t border-neutral-200 bg-neutral-50 px-5 py-4 font-mono text-xs dark:border-[#192822] dark:bg-[#101A16]">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>ateizatech --focus ai-engineering cybersecurity</span>
                </div>
                <p className="mt-1.5 text-neutral-600 dark:text-[#A1ADA7]">
                  Machine learning experiments · Network analysis labs · Defensive security study
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Experience & Discipline Strip Below Hero Split */}
        <div className="mt-12 grid gap-4 border-t border-neutral-200/80 pt-8 sm:grid-cols-2 dark:border-[#192822]">
          {siteConfig.experienceLevels.map((track) => (
            <div
              key={track.discipline}
              className="rounded-xl border border-neutral-200 bg-white px-5 py-4 dark:border-[#192822] dark:bg-[#0B1210]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-base font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                  {track.discipline}
                </p>
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{track.level}</p>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">{track.focus}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
