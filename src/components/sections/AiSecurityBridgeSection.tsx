'use client';

import React, { useState } from 'react';
import { ArrowLeftRight, Cpu, Info, Shield } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';
import { cn } from '@/lib/utils';

interface SynergyLink {
  id: string;
  aiConcept: string;
  securityConcept: string;
  description: string;
  caveat: string;
}

const SYNERGY_LINKS: SynergyLink[] = [
  {
    id: 'neural-traffic',
    aiConcept: 'Neural networks',
    securityConcept: 'Network traffic',
    description:
      'Representation models can learn multi-dimensional packet and session distributions to highlight structural traffic deviations.',
    caveat: 'Requires clean baseline captures and human analyst verification to minimize false alerts.',
  },
  {
    id: 'ml-threat',
    aiConcept: 'Machine learning',
    securityConcept: 'Threat detection',
    description:
      'Classical supervised and unsupervised classifiers assist defenders in prioritizing suspicious login or scan patterns across noisy datasets.',
    caveat: 'Educational study only — baseline models complement rather than replace rule-based controls.',
  },
  {
    id: 'data-monitoring',
    aiConcept: 'Data processing',
    securityConcept: 'Security monitoring',
    description:
      'Structured parsing with Python, NumPy, and Pandas normalizes timestamps, IPs, and event counts before alerts are triaged.',
    caveat: 'Consistent log schemas and careful feature scaling are prerequisites for meaningful scoring.',
  },
  {
    id: 'eval-protection',
    aiConcept: 'Model evaluation',
    securityConcept: 'Digital protection',
    description:
      'Measuring precision, recall, and false-positive costs ensures automated checks actually support defenders instead of causing alert fatigue.',
    caveat: 'Honest validation on held-out samples prevents overstating detection reliability.',
  },
];

export function AiSecurityBridgeSection() {
  const [activeId, setActiveId] = useState<string>('ml-threat');
  const active = SYNERGY_LINKS.find((item) => item.id === activeId) ?? SYNERGY_LINKS[0];

  return (
    <section
      id="ai-security-bridge"
      className="border-b border-neutral-200/80 bg-[#f6faf8] py-20 sm:py-24 dark:border-emerald-400/15 dark:bg-[#050807]"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="04"
              title="AI Engineering ↔ Intelligent Security"
              subtitle="Educational visualization illustrating how artificial intelligence techniques can support defensive security monitoring and digital protection."
            />
            <span className="inline-flex items-center gap-1.5 self-start rounded-md border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-800 dark:border-emerald-400/25 dark:text-[#6EE7B7] sm:self-auto">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Educational Concept Diagram</span>
            </span>
          </div>

          <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8 dark:border-emerald-400/15 dark:bg-[#101A16]">
            {/* Two-sided bridge + central animated pathway */}
            <div className="grid items-center gap-6 lg:grid-cols-11">
              {/* Left Column: AI Engineering */}
              <div className="min-w-0 space-y-3 lg:col-span-4">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 dark:text-[#34D399]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span>AI ENGINEERING</span>
                </div>
                <div className="space-y-2">
                  {SYNERGY_LINKS.map((link) => {
                    const isActive = link.id === activeId;
                    return (
                      <button
                        key={`ai-${link.id}`}
                        type="button"
                        onClick={() => setActiveId(link.id)}
                        aria-pressed={isActive}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
                          isActive
                            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:border-[#6EE7B7] dark:bg-emerald-500/15 dark:text-[#F0F5F2]'
                            : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-emerald-500/40 dark:border-emerald-400/15 dark:bg-[#0B1210] dark:text-[#A1ADA7]'
                        )}
                      >
                        <span>{link.aiConcept}</span>
                        <span className="font-mono text-[11px] text-emerald-600 dark:text-[#34D399]">
                          -&gt;
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center Column: Animated Data Flow */}
              <div className="flex min-w-0 flex-col items-center justify-center py-2 lg:col-span-3">
                <div className="relative flex w-full max-w-[260px] flex-col items-center rounded-xl border border-emerald-400/25 bg-[#050807] p-5 text-center">
                  <svg
                    viewBox="0 0 220 90"
                    aria-hidden="true"
                    className="h-20 w-full"
                  >
                    <line
                      x1="12"
                      y1="26"
                      x2="208"
                      y2="26"
                      stroke="#34D399"
                      strokeWidth="1.6"
                      className="animate-dash-flow"
                    />
                    <line
                      x1="208"
                      y1="64"
                      x2="12"
                      y2="64"
                      stroke="#6EE7B7"
                      strokeWidth="1.6"
                      className="animate-dash-flow"
                    />
                    <circle cx="110" cy="45" r="22" fill="#0B1210" stroke="#6EE7B7" strokeWidth="1.5" />
                    <circle cx="110" cy="45" r="6" fill="#34D399" className="animate-pulse-soft" />
                  </svg>

                  <div className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-[#6EE7B7]">
                    <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bidirectional Feedback</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#A1ADA7]">
                    Features flow into models; verified signals inform defense
                  </p>
                </div>
              </div>

              {/* Right Column: Intelligent Security */}
              <div className="min-w-0 space-y-3 lg:col-span-4">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 dark:text-[#34D399]">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>INTELLIGENT SECURITY</span>
                </div>
                <div className="space-y-2">
                  {SYNERGY_LINKS.map((link) => {
                    const isActive = link.id === activeId;
                    return (
                      <button
                        key={`sec-${link.id}`}
                        type="button"
                        onClick={() => setActiveId(link.id)}
                        aria-pressed={isActive}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
                          isActive
                            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:border-[#6EE7B7] dark:bg-emerald-500/15 dark:text-[#F0F5F2]'
                            : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-emerald-500/40 dark:border-emerald-400/15 dark:bg-[#0B1210] dark:text-[#A1ADA7]'
                        )}
                      >
                        <span className="font-mono text-[11px] text-emerald-600 dark:text-[#34D399]">
                          &lt;-
                        </span>
                        <span>{link.securityConcept}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Active Pairing Explanation */}
            <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5 dark:border-emerald-400/15 dark:bg-[#0B1210]">
              <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#6EE7B7]">
                {active.aiConcept} ↔ {active.securityConcept}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-[#F0F5F2]">
                {active.description}
              </p>
              <p className="mt-2 text-xs text-neutral-500 dark:text-[#A1ADA7]">
                Scope note: {active.caveat}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
