import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, User } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';
import { profileData } from '@/data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-neutral-200/80 bg-[#edf3ef]/50 py-20 sm:py-24 dark:border-[#192822] dark:bg-[#0B1210]"
    >
      <Container>
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-7">
              <SectionHeading
                index="01"
                title="About"
                subtitle="Building practical technical foundations with transparency, curiosity, and disciplined experimentation."
              />

              <div className="space-y-4 text-[15px] leading-relaxed text-neutral-700 dark:text-[#A1ADA7] sm:text-base">
                {profileData.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="grid gap-6 border-t border-neutral-200/80 pt-6 sm:grid-cols-2 dark:border-[#192822]">
                {profileData.philosophy.slice(0, 2).map((item) => (
                  <div key={item.heading}>
                    <h3 className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                      {item.heading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  <span>Read full background & objectives</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: Optional Profile Image Slot + Identity Summary */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-[#192822] dark:bg-[#101A16]">
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 border-b border-neutral-200 bg-neutral-100 px-6 text-center dark:border-[#192822] dark:bg-[#050807]">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    <User className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-neutral-900 dark:text-[#F0F5F2]">
                      Profile Photograph Slot
                    </p>
                    <p className="max-w-xs text-xs text-neutral-500 dark:text-[#A1ADA7]">
                      Optional portrait image placeholder. Add your verified headshot under public/images/profile/ when
                      ready.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-neutral-200 text-sm dark:divide-[#192822]">
                  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="text-neutral-500 dark:text-[#A1ADA7]">Brand</dt>
                    <dd className="font-medium text-neutral-950 dark:text-[#F0F5F2]">{profileData.brand}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="text-neutral-500 dark:text-[#A1ADA7]">Title</dt>
                    <dd className="font-medium text-right text-neutral-950 dark:text-[#F0F5F2]">
                      {profileData.title}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="text-neutral-500 dark:text-[#A1ADA7]">AI Engineering</dt>
                    <dd className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      Beginner · Learning
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="text-neutral-500 dark:text-[#A1ADA7]">Cybersecurity</dt>
                    <dd className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      Beginner · Learning
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
