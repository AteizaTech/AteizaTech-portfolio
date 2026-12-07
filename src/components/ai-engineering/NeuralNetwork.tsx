'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';

interface LayerInfo {
  id: string;
  label: string;
  shortLabel: string;
  x: number;
  nodeCount: number;
  description: string;
  detail: string;
}

const LAYERS: LayerInfo[] = [
  {
    id: 'input',
    label: 'Input Layer',
    shortLabel: 'Input',
    x: 90,
    nodeCount: 4,
    description: 'Receives structured numeric vectors, normalized system features, or tokenized text sequences.',
    detail: '4 illustrative input features (e.g. packet size, duration, protocol code, frequency)',
  },
  {
    id: 'hidden-1',
    label: 'Hidden Layer 1',
    shortLabel: 'Hidden 1',
    x: 240,
    nodeCount: 5,
    description: 'Learns weighted linear combinations followed by non-linear activation functions (ReLU).',
    detail: '5 representation neurons capturing low-level feature interactions',
  },
  {
    id: 'hidden-2',
    label: 'Hidden Layer 2',
    shortLabel: 'Hidden 2',
    x: 390,
    nodeCount: 4,
    description: 'Combines intermediate patterns into higher-level latent abstractions.',
    detail: '4 abstraction neurons separating routine patterns from outliers',
  },
  {
    id: 'output',
    label: 'Output Layer',
    shortLabel: 'Output',
    x: 540,
    nodeCount: 3,
    description: 'Maps final activations into class probabilities or confidence scores for evaluation.',
    detail: '3 output states (Normal, Review, Anomaly) in an educational baseline study',
  },
];

function getLayerNodes(x: number, count: number, layerIndex: number) {
  const topMargin = 58;
  const bottomMargin = 282;
  const usableHeight = bottomMargin - topMargin;
  const step = count > 1 ? usableHeight / (count - 1) : 0;

  return Array.from({ length: count }, (_, idx) => ({
    id: `L${layerIndex}-N${idx}`,
    x,
    y: count === 1 ? 170 : topMargin + idx * step,
    layerIndex,
    nodeIndex: idx,
  }));
}

export function NeuralNetwork() {
  const [selectedLayerId, setSelectedLayerId] = useState<string>('hidden-1');
  const [pulseStep, setPulseStep] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(Boolean(reduced));

    if (reduced) return;

    const interval = window.setInterval(() => {
      setPulseStep((prev) => (prev + 1) % 3);
    }, 1100);

    return () => window.clearInterval(interval);
  }, []);

  const nodesByLayer = useMemo(
    () => LAYERS.map((layer, idx) => getLayerNodes(layer.x, layer.nodeCount, idx)),
    []
  );

  const connections = useMemo(() => {
    const edges: Array<{
      id: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      fromLayer: number;
      toLayer: number;
      highlighted: boolean;
    }> = [];

    for (let l = 0; l < nodesByLayer.length - 1; l++) {
      const current = nodesByLayer[l];
      const next = nodesByLayer[l + 1];
      for (const a of current) {
        for (const b of next) {
          const isPulseActive = mounted && !reducedMotion && pulseStep === l;
          edges.push({
            id: `${a.id}->${b.id}`,
            x1: a.x,
            y1: a.y,
            x2: b.x,
            y2: b.y,
            fromLayer: l,
            toLayer: l + 1,
            highlighted: isPulseActive && ((a.nodeIndex + b.nodeIndex) % 2 === 0),
          });
        }
      }
    }
    return edges;
  }, [nodesByLayer, pulseStep, mounted, reducedMotion]);

  const activeLayer = LAYERS.find((l) => l.id === selectedLayerId) ?? LAYERS[0];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 dark:border-emerald-400/15 dark:bg-[#101A16]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-emerald-700 dark:text-[#34D399]">
            Interactive Neural Architecture
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Multi-Layer Perceptron Signal Flow
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select neural network layer">
          {LAYERS.map((layer) => {
            const active = layer.id === selectedLayerId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedLayerId(layer.id)}
                aria-pressed={active}
                className={cn(
                  'min-h-[34px] rounded-md px-2.5 py-1 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
                  active
                    ? 'bg-emerald-600 text-white dark:bg-[#10B981] dark:text-[#050807]'
                    : 'border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-emerald-500/40 dark:border-emerald-400/15 dark:bg-[#0B1210] dark:text-[#A1ADA7] dark:hover:text-[#F0F5F2]'
                )}
              >
                {layer.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-neutral-200 bg-[#050807] p-3 sm:p-4 dark:border-emerald-400/15">
        <svg
          viewBox="0 0 630 340"
          role="img"
          aria-label="Animated neural network diagram showing input, two hidden layers, and output layer with forward signal propagation"
          className="h-auto w-full"
        >
          <defs>
            <radialGradient id="nnNodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle horizontal guide lines */}
          <line x1="40" y1="308" x2="590" y2="308" stroke="rgba(52, 211, 153, 0.14)" strokeWidth="1" />

          {/* Synaptic connections */}
          {connections.map((edge) => {
            const connectsToSelected =
              LAYERS[edge.fromLayer]?.id === selectedLayerId ||
              LAYERS[edge.toLayer]?.id === selectedLayerId;

            return (
              <line
                key={edge.id}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke={edge.highlighted ? '#6EE7B7' : '#10B981'}
                strokeWidth={edge.highlighted ? 1.75 : 1}
                strokeOpacity={
                  edge.highlighted ? 0.85 : connectsToSelected ? 0.36 : 0.16
                }
                className={edge.highlighted && !reducedMotion ? 'animate-dash-flow' : undefined}
              />
            );
          })}

          {/* Neuron Nodes */}
          {nodesByLayer.map((layerNodes, lIdx) => {
            const layerMeta = LAYERS[lIdx];
            const isSelected = layerMeta.id === selectedLayerId;
            const isActivePulse = mounted && !reducedMotion && (pulseStep === lIdx || pulseStep + 1 === lIdx);

            return (
              <g
                key={layerMeta.id}
                onClick={() => setSelectedLayerId(layerMeta.id)}
                className="cursor-pointer"
              >
                {layerNodes.map((node) => (
                  <g key={node.id}>
                    {(isSelected || isActivePulse) ? (
                      <circle cx={node.x} cy={node.y} r="18" fill="url(#nnNodeGlow)" />
                    ) : null}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 10.5 : 8.5}
                      fill="#0B1210"
                      stroke={isSelected ? '#6EE7B7' : isActivePulse ? '#34D399' : '#10B981'}
                      strokeWidth={isSelected ? 2.2 : 1.5}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 4 : 2.8}
                      fill={isSelected ? '#6EE7B7' : '#34D399'}
                    />
                  </g>
                ))}

                <text
                  x={layerMeta.x}
                  y={326}
                  textAnchor="middle"
                  fill={isSelected ? '#6EE7B7' : '#A1ADA7'}
                  fontSize="11"
                  fontFamily="var(--font-mono), monospace"
                >
                  {layerMeta.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Layer Explanation */}
      <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-emerald-400/15 dark:bg-[#0B1210]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">
            {activeLayer.label}
          </p>
          <span className="font-mono text-[11px] text-emerald-700 dark:text-[#34D399]">
            {activeLayer.detail}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
          {activeLayer.description}
        </p>
      </div>
    </div>
  );
}
