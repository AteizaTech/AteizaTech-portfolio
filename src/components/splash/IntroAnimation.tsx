'use client';

import React from 'react';
import { motion } from 'motion/react';

interface IntroAnimationProps {
  phase: 'particles' | 'network' | 'reveal' | 'closing';
}

const SPLASH_NODES = [
  { id: 'n1', x: 160, y: 120, r: 5 },
  { id: 'n2', x: 300, y: 76, r: 6 },
  { id: 'n3', x: 440, y: 120, r: 5 },
  { id: 'n4', x: 120, y: 230, r: 4.5 },
  { id: 'n5', x: 300, y: 190, r: 8 },
  { id: 'n6', x: 480, y: 230, r: 4.5 },
  { id: 'n7', x: 205, y: 305, r: 5 },
  { id: 'n8', x: 395, y: 305, r: 5 },
];

const SPLASH_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [0, 4],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 4],
  [4, 5],
  [3, 6],
  [4, 6],
  [4, 7],
  [5, 7],
  [6, 7],
];

export function IntroAnimation({ phase }: IntroAnimationProps) {
  const showNodes = phase === 'network' || phase === 'reveal' || phase === 'closing';
  const showEdges = phase === 'network' || phase === 'reveal' || phase === 'closing';

  return (
    <div aria-hidden="true" className="pointer-events-none relative mx-auto h-56 w-full max-w-[540px] sm:h-64">
      <svg viewBox="0 0 600 360" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="splashCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#050807" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="300" cy="190" r="145" fill="url(#splashCoreGlow)" />

        {/* Network Connections */}
        {SPLASH_EDGES.map(([fromIdx, toIdx], idx) => {
          const from = SPLASH_NODES[fromIdx];
          const to = SPLASH_NODES[toIdx];
          return (
            <motion.line
              key={`${from.id}-${to.id}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#34D399"
              strokeWidth={fromIdx === 4 || toIdx === 4 ? 1.5 : 1}
              strokeOpacity={0.5}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                showEdges
                  ? { pathLength: 1, opacity: 0.65 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                duration: 0.65,
                delay: idx * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          );
        })}

        {/* Interconnected Network Nodes */}
        {SPLASH_NODES.map((node, idx) => (
          <motion.g
            key={node.id}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={
              showNodes
                ? { scale: 1, opacity: 1 }
                : { scale: 0.4, opacity: 0 }
            }
            transition={{
              duration: 0.45,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r + 6}
              fill="rgba(16, 185, 129, 0.14)"
              stroke="rgba(52, 211, 153, 0.45)"
              strokeWidth="1"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.id === 'n5' ? '#6EE7B7' : '#10B981'}
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
