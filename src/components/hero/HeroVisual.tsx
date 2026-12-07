'use client';

import React, { useState } from 'react';
import { Cpu, Network, RotateCcw, Shield } from 'lucide-react';
import { ProjectImage } from '@/components/ui/ProjectImage';
import { cn } from '@/lib/utils';

type VisualLayerMode = 'combined' | 'neural' | 'topology';

const HERO_NODES = [
  { id: 'input', label: 'Data Input', x: 58, y: 84, group: 'ai' },
  { id: 'hidden', label: 'Neural Layer', x: 52, y: 200, group: 'ai' },
  { id: 'model', label: 'Inference', x: 74, y: 314, group: 'ai' },
  { id: 'firewall', label: 'Firewall', x: 542, y: 84, group: 'sec' },
  { id: 'packet', label: 'Packet Filter', x: 548, y: 200, group: 'sec' },
  { id: 'monitor', label: 'Monitor Node', x: 526, y: 314, group: 'sec' },
];

export function HeroVisual() {
  const [layerMode, setLayerMode] = useState<VisualLayerMode>('combined');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const handleReplayIntro = () => {
    window.dispatchEvent(new CustomEvent('ateizatech:replay-splash'));
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[#050807] shadow-[0_0_50px_-20px_rgba(16,185,129,0.28)] dark:border-emerald-400/20">
      {/* Subtle interactive mode bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/15 bg-[#0B1210]/90 px-4 py-2.5">
        <div role="group" aria-label="Hero visualization overlay mode" className="flex items-center gap-1">
          {(
            [
              { id: 'combined', label: 'Unified', icon: Network },
              { id: 'neural', label: 'AI Mesh', icon: Cpu },
              { id: 'topology', label: 'Sec Grid', icon: Shield },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = layerMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setLayerMode(id)}
                aria-pressed={active}
                className={cn(
                  'inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400',
                  active
                    ? 'bg-emerald-500/20 text-[#6EE7B7] border border-emerald-400/35'
                    : 'text-[#A1ADA7] hover:text-[#F0F5F2] border border-transparent'
                )}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleReplayIntro}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-emerald-400/15 px-2.5 py-1 font-mono text-[11px] text-[#A1ADA7] transition-colors hover:border-emerald-400/40 hover:text-[#6EE7B7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          title="Replay animated introduction"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Replay Intro</span>
        </button>
      </div>

      {/* Main Visual Canvas: Hero Logo + Interactive Neural / Topology Rings */}
      <div className="relative flex aspect-[4/3] w-full flex-1 items-center justify-center overflow-hidden bg-[#050807] p-4 sm:p-6">
        {/* Background radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.22),transparent_68%)]"
        />

        {/* Rotating technical orbital rings */}
        <svg
          viewBox="0 0 600 400"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="heroOrbStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#10B981" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          <g style={{ transformOrigin: '300px 200px' }} className="animate-orbit-slow">
            <circle
              cx="300"
              cy="200"
              r="168"
              fill="none"
              stroke="url(#heroOrbStroke)"
              strokeWidth="1"
              strokeDasharray="8 10"
            />
          </g>
          <g style={{ transformOrigin: '300px 200px' }} className="animate-orbit-reverse">
            <circle
              cx="300"
              cy="200"
              r="142"
              fill="none"
              stroke="rgba(52, 211, 153, 0.22)"
              strokeWidth="1"
              strokeDasharray="3 9"
            />
          </g>

          {/* Neural & Topology Connection Paths */}
          {HERO_NODES.map((node) => {
            const visible =
              layerMode === 'combined' ||
              (layerMode === 'neural' && node.group === 'ai') ||
              (layerMode === 'topology' && node.group === 'sec');
            if (!visible) return null;
            return (
              <line
                key={`line-${node.id}`}
                x1={node.x}
                y1={node.y}
                x2={300}
                y2={200}
                stroke={node.group === 'ai' ? '#34D399' : '#6EE7B7'}
                strokeWidth={hoveredNode === node.id ? '1.8' : '1'}
                strokeOpacity={hoveredNode === node.id ? 0.85 : 0.35}
                className="animate-dash-flow"
              />
            );
          })}
        </svg>

        {/* Hero Logo Centerpiece */}
        <div className="relative z-10 h-[76%] w-[78%] overflow-hidden rounded-xl border border-emerald-400/20 bg-black/95 p-2 shadow-[0_0_32px_-8px_rgba(16,185,129,0.45)]">
          <ProjectImage
            src="/images/hero-logo.jpg"
            alt="AteizaTech hero emblem featuring a brushed silver A crest with security padlock shield, circuit traces, and digital globe"
            title="AteizaTech Hero Logo"
            category="Cybersecurity"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Interactive Node Anchors (accessible overlays on desktop/tablet) */}
        <div className="pointer-events-none absolute inset-0 hidden sm:block">
          {HERO_NODES.map((node) => {
            const visible =
              layerMode === 'combined' ||
              (layerMode === 'neural' && node.group === 'ai') ||
              (layerMode === 'topology' && node.group === 'sec');
            if (!visible) return null;
            const leftPct = `${(node.x / 600) * 100}%`;
            const topPct = `${(node.y / 400) * 100}%`;
            const isHovered = hoveredNode === node.id;

            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onFocus={() => setHoveredNode(node.id)}
                onBlur={() => setHoveredNode(null)}
                style={{ left: leftPct, top: topPct }}
                aria-label={`${node.label} node`}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span
                  className={cn(
                    'block h-3 w-3 rounded-full border transition-transform',
                    node.group === 'ai'
                      ? 'border-[#6EE7B7] bg-[#10B981]'
                      : 'border-[#34D399] bg-[#0B1210]',
                    isHovered ? 'scale-125 shadow-[0_0_12px_#34D399]' : 'animate-pulse-soft'
                  )}
                />
                {isHovered ? (
                  <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded border border-emerald-400/30 bg-[#0B1210]/95 px-2 py-0.5 font-mono text-[10px] text-[#6EE7B7]">
                    {node.label}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Caption Bar */}
      <div className="border-t border-emerald-400/15 bg-[#0B1210] px-4 py-3.5 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[#34D399]">
          <span>ateizatech --visualize ai-neural cyber-topology</span>
          <span className="text-[11px] text-[#6EE7B7]">Interactive Emblem</span>
        </div>
        <p className="mt-1 text-[#A1ADA7]">
          Connecting machine learning inference workflows with defensive network visibility.
        </p>
      </div>
    </div>
  );
}
