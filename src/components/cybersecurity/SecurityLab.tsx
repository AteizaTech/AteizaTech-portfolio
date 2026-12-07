import React from 'react';
import Link from 'next/link';
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react';
import { NetworkTopology } from '@/components/cybersecurity/NetworkTopology';
import { PacketAnalysis } from '@/components/cybersecurity/PacketAnalysis';

export function SecurityLab() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <NetworkTopology />
        </div>
        <div className="min-w-0 lg:col-span-6">
          <PacketAnalysis />
        </div>
      </div>

      {/* Lab Scope & Technical Documentation Preview Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center dark:border-emerald-400/15 dark:bg-[#101A16]">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-[#6EE7B7]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-950 dark:text-[#F0F5F2]">
              Authorized Self-Owned Laboratory Scope
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
              All scanning, packet inspection, and Linux auditing exercises are conducted exclusively inside isolated local Ubuntu &amp; Kali Linux virtual machines.
            </p>
          </div>
        </div>

        <Link
          href="/cybersecurity"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:text-[#6EE7B7] whitespace-nowrap shrink-0"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open Security Lab Docs</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
