import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';
import { NeuralNetwork } from '@/components/ai-engineering/NeuralNetwork';
import { MLWorkflow } from '@/components/ai-engineering/MLWorkflow';
import { AIProjectCard } from '@/components/ai-engineering/AIProjectCard';
import { aiProjects } from '@/data/ai-projects';

export function AiVisualizationSection() {
  return (
    <section
      id="ai-visualization"
      className="border-b border-neutral-200/80 bg-[#f6faf8] py-20 sm:py-24 dark:border-emerald-400/15 dark:bg-[#050807]"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="02"
              title="AI Engineering Laboratory"
              subtitle="Interactive neural architecture and machine learning workflow illustrating how structured data moves from ingestion to evaluated predictions."
            />
            <Link
              href="/ai-engineering"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-800 dark:text-[#34D399] dark:hover:text-[#6EE7B7] whitespace-nowrap shrink-0"
            >
              <span>Full AI Engineering track</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <NeuralNetwork />
            </div>
            <div className="min-w-0 lg:col-span-6">
              <MLWorkflow />
            </div>
          </div>

          <div className="mt-12">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
                AI Engineering Studies & Upcoming Builds
              </h3>
              <span className="font-mono text-xs text-neutral-500 dark:text-[#A1ADA7]">
                Honest learning-stage status labels
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {aiProjects.map((project) => (
                <AIProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
