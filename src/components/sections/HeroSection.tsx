import React from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, Download } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { HeroVisual } from '@/components/hero/HeroVisual';
import { SocialLinks } from '@/components/hero/SocialLinks';
import { ParticleBackground } from '@/components/animations/ParticleBackground';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-neutral-200/80 bg-[#f6faf8] py-14 sm:py-20 lg:py-24 dark:border-emerald-400/15 dark:bg-[#050807]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-55 dark:opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/12"
      />
      <ParticleBackground density="low" showConnections={true} className="opacity-55" />

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Futuristic Identity, Tagline & CTAs */}
          <div className="flex min-w-0 flex-col justify-between space-y-8 lg:col-span-6">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-emerald-700 uppercase dark:text-[#6EE7B7]">
                  {siteConfig.ownerName}
                </p>
                <p className="font-mono text-xs tracking-wider text-neutral-600 uppercase dark:text-[#34D399]">
                  {siteConfig.professionalTitle}
                </p>
              </div>

              <h1 className="max-w-xl text-[clamp(2.1rem,3.9vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                &ldquo;{siteConfig.headline}&rdquo;
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-lg">
                Exploring the intersection of artificial intelligence and cybersecurity through practical experiments,
                intelligent systems, and secure digital technologies.
              </p>

              <p className="max-w-xl text-sm leading-relaxed text-neutral-500 dark:text-[#8E9B94]">
                {siteConfig.introSummary}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6faf8] dark:bg-[#10B981] dark:text-[#050807] dark:hover:bg-[#34D399] dark:focus-visible:ring-offset-[#050807] whitespace-nowrap shrink-0"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#ai-visualization"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors duration-150 hover:border-emerald-500/50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-emerald-400/20 dark:bg-[#101A16] dark:text-[#F0F5F2] dark:hover:border-emerald-400/50 dark:hover:text-[#6EE7B7] whitespace-nowrap shrink-0"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Discover My Expertise</span>
                </a>

                <a
                  href={siteConfig.cv.fileUrl}
                  download={siteConfig.cv.fileName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-[#A1ADA7] dark:hover:text-[#6EE7B7] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.cv.label}</span>
                </a>
              </div>

              <SocialLinks />
            </div>
          </div>

          {/* Right Column: Futuristic Interactive Hero Visualization + Emblem */}
          <div className="min-w-0 lg:col-span-6">
            <HeroVisual />
          </div>
        </div>

        {/* Full-Width Honest Track Summary Strip */}
        <div className="mt-12 grid gap-4 border-t border-neutral-200/80 pt-8 sm:grid-cols-2 dark:border-emerald-400/15">
          {siteConfig.experienceLevels.map((track) => (
            <div
              key={track.discipline}
              className="rounded-xl border border-neutral-200 bg-white/85 px-5 py-4 backdrop-blur-sm dark:border-emerald-400/15 dark:bg-[#101A16]/80"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-base font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                  {track.discipline}
                </p>
                <p className="font-mono text-xs text-emerald-700 dark:text-[#34D399]">{track.level}</p>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">{track.focus}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
