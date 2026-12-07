'use client';

import React, { useState } from 'react';
import { Globe, Monitor, Router, Server, ShieldAlert, ShieldCheck, Network } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TopologyNode {
  id: string;
  label: string;
  zone: string;
  x: number;
  y: number;
  explanation: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'internet',
    label: 'Internet',
    zone: 'External WAN (Untrusted)',
    x: 80,
    y: 165,
    explanation:
      'Untrusted public network boundary where inbound requests originate before perimeter inspection.',
    icon: Globe,
  },
  {
    id: 'router',
    label: 'Router',
    zone: 'Gateway Routing',
    x: 195,
    y: 165,
    explanation:
      'Forwards IP packets between external links and the internal laboratory subnet based on routing tables.',
    icon: Router,
  },
  {
    id: 'firewall',
    label: 'Firewall',
    zone: 'Perimeter Filtering',
    x: 315,
    y: 165,
    explanation:
      'Enforces stateful packet filtering and port allowlists to block unauthorized inbound or lateral traffic.',
    icon: ShieldCheck,
  },
  {
    id: 'switch',
    label: 'Switch',
    zone: 'Internal L2 Segment',
    x: 435,
    y: 165,
    explanation:
      'Connects internal lab hosts inside isolated VLAN/host-only segments and supports span/mirror inspection.',
    icon: Network,
  },
  {
    id: 'server',
    label: 'Server',
    zone: '192.168.56.20 (Lab Target)',
    x: 560,
    y: 78,
    explanation:
      'Self-owned Ubuntu Linux virtual machine hosting controlled services for hardening and log inspection.',
    icon: Server,
  },
  {
    id: 'clients',
    label: 'Client Devices',
    zone: '192.168.56.30 (Lab Endpoints)',
    x: 560,
    y: 252,
    explanation:
      'Simulated endpoint hosts generating baseline DNS, HTTP, and SSH traffic inside the isolated lab.',
    icon: Monitor,
  },
  {
    id: 'monitor',
    label: 'Security Monitoring Node',
    zone: '192.168.56.10 (Wireshark / Logs)',
    x: 435,
    y: 288,
    explanation:
      'Passive inspection node running Wireshark and log parsers to observe traffic headers and alert indicators.',
    icon: ShieldAlert,
  },
];

const TOPOLOGY_LINKS: Array<[string, string]> = [
  ['internet', 'router'],
  ['router', 'firewall'],
  ['firewall', 'switch'],
  ['switch', 'server'],
  ['switch', 'clients'],
  ['switch', 'monitor'],
];

export function NetworkTopology() {
  const [activeId, setActiveId] = useState<string>('firewall');
  const activeNode = TOPOLOGY_NODES.find((n) => n.id === activeId) ?? TOPOLOGY_NODES[0];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 dark:border-emerald-400/15 dark:bg-[#101A16]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-emerald-700 dark:text-[#34D399]">
            Controlled Virtual Topology
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Interactive Network Defense Architecture
          </h3>
        </div>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-[#A1ADA7]">
          Hover or select any node
        </span>
      </div>

      {/* Interactive SVG Topology Diagram */}
      <div className="mt-5 overflow-hidden rounded-xl border border-neutral-200 bg-[#050807] p-3 sm:p-4 dark:border-emerald-400/15">
        <svg
          viewBox="0 0 650 345"
          role="img"
          aria-label="Interactive cybersecurity network topology diagram linking Internet, Router, Firewall, Switch, Server, Client Devices, and Security Monitoring Node"
          className="h-auto w-full"
        >
          {/* Connection Paths */}
          {TOPOLOGY_LINKS.map(([fromId, toId]) => {
            const from = TOPOLOGY_NODES.find((n) => n.id === fromId);
            const to = TOPOLOGY_NODES.find((n) => n.id === toId);
            if (!from || !to) return null;
            const isHighlighted = activeId === fromId || activeId === toId;

            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isHighlighted ? '#6EE7B7' : '#10B981'}
                strokeWidth={isHighlighted ? 2 : 1.3}
                strokeOpacity={isHighlighted ? 0.85 : 0.45}
                className="animate-dash-flow"
              />
            );
          })}

          {/* Topology Nodes */}
          {TOPOLOGY_NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.zone}`}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {isSelected ? (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="28"
                    fill="rgba(16, 185, 129, 0.16)"
                    stroke="rgba(110, 231, 183, 0.45)"
                    strokeWidth="1"
                  />
                ) : null}

                <rect
                  x={node.x - 20}
                  y={node.y - 20}
                  width="40"
                  height="40"
                  rx="10"
                  fill={isSelected ? '#101A16' : '#0B1210'}
                  stroke={isSelected ? '#6EE7B7' : '#10B981'}
                  strokeWidth={isSelected ? 2 : 1.25}
                />

                <circle
                  cx={node.x}
                  cy={node.y}
                  r="4.5"
                  fill={isSelected ? '#6EE7B7' : '#34D399'}
                />

                <text
                  x={node.x}
                  y={node.y + 34}
                  textAnchor="middle"
                  fill={isSelected ? '#6EE7B7' : '#F0F5F2'}
                  fontSize="10.5"
                  fontFamily="var(--font-mono), monospace"
                >
                  {node.label === 'Security Monitoring Node' ? 'Monitoring Node' : node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Quick Accessible Node Pills (for easy tapping on mobile) */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {TOPOLOGY_NODES.map((node) => {
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              aria-pressed={isActive}
              className={cn(
                'min-h-[32px] rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
                isActive
                  ? 'bg-emerald-600 text-white dark:bg-[#10B981] dark:text-[#050807]'
                  : 'border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-emerald-500/40 dark:border-emerald-400/15 dark:bg-[#0B1210] dark:text-[#A1ADA7]'
              )}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Node Tooltip / Inspection Panel */}
      <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-emerald-400/15 dark:bg-[#0B1210]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <activeNode.icon className="h-4 w-4 text-emerald-700 dark:text-[#6EE7B7]" aria-hidden={true} />
            <p className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">
              {activeNode.label}
            </p>
          </div>
          <span className="font-mono text-[11px] text-emerald-700 dark:text-[#34D399]">
            {activeNode.zone}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
          {activeNode.explanation}
        </p>
      </div>
    </div>
  );
}
