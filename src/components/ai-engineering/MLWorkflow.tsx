'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Database, LineChart, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  tools: string;
  summary: string;
  visualOutput: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'data-input',
    step: '01',
    title: 'DATA INPUT',
    tools: 'Python · CSV / JSON · Logs',
    summary:
      'Ingest raw structured records, sample event logs, or text documents from verified local datasets.',
    visualOutput: 'Raw schema loaded -> column types & missing counts checked before any modeling.',
    icon: Database,
  },
  {
    id: 'preprocessing',
    step: '02',
    title: 'PREPROCESSING',
    tools: 'NumPy · Pandas · Scaling',
    summary:
      'Handle missing values, encode categorical fields, normalize numerical ranges, and separate train/test splits cleanly.',
    visualOutput: 'Strict train/validation split applied to avoid data leakage.',
    icon: SlidersHorizontal,
  },
  {
    id: 'model-training',
    step: '03',
    title: 'MODEL TRAINING',
    tools: 'Scikit-learn · PyTorch (Learning)',
    summary:
      'Fit baseline classifiers or small neural architectures on training folds while tracking loss and simplicity.',
    visualOutput: 'Baseline classifier parameters fitted on normalized training vectors.',
    icon: Cpu,
  },
  {
    id: 'evaluation',
    step: '04',
    title: 'EVALUATION',
    tools: 'Confusion Matrix · Precision / Recall',
    summary:
      'Inspect precision, recall, F1, and failure modes honestly on held-out validation samples.',
    visualOutput: 'False positives & edge cases reviewed before trusting predictions.',
    icon: LineChart,
  },
  {
    id: 'prediction',
    step: '05',
    title: 'PREDICTION',
    tools: 'Inference · Human Review',
    summary:
      'Generate structured predictions with confidence notes and human-in-the-loop oversight.',
    visualOutput: 'Output score emitted with transparent limitations documented.',
    icon: CheckCircle2,
  },
];

export function MLWorkflow() {
  const [activeId, setActiveId] = useState<string>('data-input');
  const activeStage = WORKFLOW_STAGES.find((stage) => stage.id === activeId) ?? WORKFLOW_STAGES[0];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 dark:border-emerald-400/15 dark:bg-[#101A16]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-emerald-700 dark:text-[#34D399]">
            Machine Learning Workflow
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            End-to-End Experimental Pipeline
          </h3>
        </div>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-[#A1ADA7]">
          Click or tab stages to inspect
        </span>
      </div>

      {/* 5-Stage Interactive Pipeline */}
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {WORKFLOW_STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = stage.id === activeId;
          return (
            <div key={stage.id} className="relative flex items-stretch gap-1.5">
              <button
                type="button"
                onClick={() => setActiveId(stage.id)}
                aria-pressed={isActive}
                className={cn(
                  'flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
                  isActive
                    ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_24px_-12px_rgba(16,185,129,0.5)] dark:border-[#34D399] dark:bg-emerald-500/15'
                    : 'border-neutral-200 bg-neutral-50 hover:border-emerald-500/40 dark:border-emerald-400/15 dark:bg-[#0B1210]'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-emerald-700 dark:text-[#6EE7B7] tabular-nums">
                    {stage.step}
                  </span>
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      isActive
                        ? 'text-emerald-700 dark:text-[#6EE7B7]'
                        : 'text-neutral-500 dark:text-[#A1ADA7]'
                    )}
                    aria-hidden={true}
                  />
                </div>
                <p className="mt-3 font-mono text-xs font-semibold tracking-wide text-neutral-950 dark:text-[#F0F5F2]">
                  {stage.title}
                </p>
              </button>

              {index < WORKFLOW_STAGES.length - 1 ? (
                <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-500/70 shrink-0" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Active Stage Inspection Panel */}
      <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-emerald-400/15 dark:bg-[#0B1210]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#6EE7B7] tabular-nums">
              STAGE {activeStage.step} · {activeStage.title}
            </span>
          </div>
          <span className="font-mono text-[11px] text-neutral-500 dark:text-[#A1ADA7]">
            {activeStage.tools}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-neutral-700 dark:text-[#A1ADA7] sm:text-sm">
          {activeStage.summary}
        </p>

        <div className="mt-3 rounded-lg border border-emerald-500/20 bg-white px-3 py-2 font-mono text-[11px] text-emerald-800 dark:border-emerald-400/15 dark:bg-[#050807] dark:text-[#6EE7B7]">
          Pipeline check: {activeStage.visualOutput}
        </div>
      </div>
    </div>
  );
}
