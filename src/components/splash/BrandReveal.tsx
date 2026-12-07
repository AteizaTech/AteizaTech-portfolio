'use client';

import React from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '@/config/site';

interface BrandRevealProps {
  visible: boolean;
}

export function BrandReveal({ visible }: BrandRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-3 text-center"
    >
      <p className="font-mono text-xs tracking-[0.28em] text-[#6EE7B7] uppercase">
        AI Engineering · Cybersecurity
      </p>
      <h2 className="text-4xl font-bold tracking-tight text-[#F0F5F2] sm:text-5xl md:text-6xl">
        <span className="bg-gradient-to-r from-[#F0F5F2] via-[#6EE7B7] to-[#34D399] bg-clip-text text-transparent">
          {siteConfig.brandName}
        </span>
      </h2>
      <p className="mx-auto max-w-md text-sm font-medium tracking-wide text-[#A1ADA7] sm:text-base">
        &ldquo;{siteConfig.headline}&rdquo;
      </p>
    </motion.div>
  );
}
