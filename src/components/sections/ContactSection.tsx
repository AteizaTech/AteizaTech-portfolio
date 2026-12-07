import React from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactForm } from '@/components/forms/ContactForm';
import { Reveal } from '@/components/animations/Reveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#f6faf8] py-20 sm:py-24 dark:bg-[#050807]"
    >
      <Container>
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeading
                index="09"
                title="Contact"
                subtitle="Open to technical conversations, learning collaborations, internships, and constructive feedback across AI Engineering and Cybersecurity."
              />

              <div className="space-y-3 rounded-xl border border-neutral-200 bg-white p-6 text-sm dark:border-[#192822] dark:bg-[#101A16]">
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center justify-between gap-3 rounded-lg py-1.5 text-neutral-700 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{siteConfig.contact.emailDisplay}</span>
                  </span>
                </a>

                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-lg py-1.5 text-neutral-700 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{siteConfig.contact.githubLabel}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-lg py-1.5 text-neutral-700 transition-colors hover:text-emerald-700 dark:text-[#A1ADA7] dark:hover:text-emerald-400"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{siteConfig.contact.linkedinLabel}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
