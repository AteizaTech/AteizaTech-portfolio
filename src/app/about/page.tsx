import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, User } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { profileData } from '@/data/profile';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Professional background, learning philosophy, and objectives of Abdulmumin Abubakar Sideeq (AteizaTech) in AI Engineering and Cybersecurity.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#f6faf8] py-12 sm:py-16 dark:bg-[#050807]">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <header className="mt-8 max-w-3xl space-y-4">
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
            {profileData.brand} · {profileData.title}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2] sm:text-4xl">
            About {profileData.fullName}
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-lg">
            {profileData.currentStage}
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-8">
            <section className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-xl font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                Background & Focus
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-base">
                {profileData.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-xl font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                Learning Philosophy
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {profileData.philosophy.map((item) => (
                  <div key={item.heading} className="space-y-2">
                    <h3 className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                      {item.heading}
                    </h3>
                    <p className="text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7] sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-[#192822] dark:bg-[#101A16]">
              <h2 className="text-xl font-semibold text-neutral-950 dark:text-[#F0F5F2]">
                Professional Objectives
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
                {profileData.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-[#192822] dark:bg-[#101A16]">
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 border-b border-neutral-200 bg-neutral-100 px-6 text-center dark:border-[#192822] dark:bg-[#050807]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  <User className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="text-xs text-neutral-500 dark:text-[#A1ADA7]">
                  Optional profile image slot (public/images/profile/)
                </p>
              </div>
              <dl className="divide-y divide-neutral-200 text-sm dark:divide-[#192822]">
                {siteConfig.experienceLevels.map((exp) => (
                  <div key={exp.discipline} className="px-5 py-4">
                    <dt className="font-medium text-neutral-950 dark:text-[#F0F5F2]">{exp.discipline}</dt>
                    <dd className="mt-1 font-mono text-xs text-emerald-700 dark:text-emerald-400">{exp.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
