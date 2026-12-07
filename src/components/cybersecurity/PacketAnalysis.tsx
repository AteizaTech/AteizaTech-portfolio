'use client';

import React, { useMemo, useState } from 'react';
import { Activity, AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SamplePacket {
  id: string;
  sourceIp: string;
  destinationIp: string;
  protocol: 'TCP' | 'TLS' | 'DNS' | 'SSH';
  packetSize: number;
  status: 'Established' | 'Encrypted' | 'Resolved' | 'Flagged (Lab Test)';
  note: string;
}

const SAMPLE_PACKETS: SamplePacket[] = [
  {
    id: 'pkt-1',
    sourceIp: '192.168.56.30',
    destinationIp: '192.168.56.20',
    protocol: 'TCP',
    packetSize: 64,
    status: 'Established',
    note: 'Baseline SYN/ACK handshake to local Ubuntu test service port 8080.',
  },
  {
    id: 'pkt-2',
    sourceIp: '192.168.56.30',
    destinationIp: '203.0.113.10',
    protocol: 'TLS',
    packetSize: 1420,
    status: 'Encrypted',
    note: 'Sample TLS 1.3 handshake verification against RFC5737 documentation IP.',
  },
  {
    id: 'pkt-3',
    sourceIp: '192.168.56.30',
    destinationIp: '192.168.56.10',
    protocol: 'DNS',
    packetSize: 88,
    status: 'Resolved',
    note: 'Routine local lab DNS lookup inspected in Wireshark display filter.',
  },
  {
    id: 'pkt-4',
    sourceIp: '192.168.56.45',
    destinationIp: '192.168.56.20',
    protocol: 'SSH',
    packetSize: 128,
    status: 'Flagged (Lab Test)',
    note: 'Simulated repeated SSH port probe in isolated lab VM for log review.',
  },
  {
    id: 'pkt-5',
    sourceIp: '192.168.56.20',
    destinationIp: '192.168.56.10',
    protocol: 'TCP',
    packetSize: 512,
    status: 'Established',
    note: 'Forwarded lab audit summary from server to monitoring node.',
  },
];

const PROTOCOL_FILTERS = ['ALL', 'TCP', 'TLS', 'DNS', 'SSH'] as const;

export function PacketAnalysis() {
  const [protocolFilter, setProtocolFilter] = useState<(typeof PROTOCOL_FILTERS)[number]>('ALL');
  const [selectedPacketId, setSelectedPacketId] = useState<string>('pkt-4');

  const filteredPackets = useMemo(() => {
    if (protocolFilter === 'ALL') return SAMPLE_PACKETS;
    return SAMPLE_PACKETS.filter((p) => p.protocol === protocolFilter);
  }, [protocolFilter]);

  const selectedPacket =
    SAMPLE_PACKETS.find((p) => p.id === selectedPacketId) ?? SAMPLE_PACKETS[0];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 dark:border-emerald-400/15 dark:bg-[#101A16]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-emerald-700 dark:text-[#34D399]">
            Packet Inspection Interface
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-neutral-950 dark:text-[#F0F5F2]">
            Illustrative Traffic & Security Indicators
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-800 dark:border-emerald-400/25 dark:text-[#6EE7B7]">
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Illustrative Sample Data</span>
        </span>
      </div>

      {/* Protocol Filter + Traffic Bars */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200/80 pb-4 dark:border-emerald-400/15">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sample packets by protocol">
          {PROTOCOL_FILTERS.map((proto) => {
            const active = protocolFilter === proto;
            return (
              <button
                key={proto}
                type="button"
                onClick={() => setProtocolFilter(proto)}
                aria-pressed={active}
                className={cn(
                  'min-h-[32px] rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
                  active
                    ? 'bg-emerald-600 text-white dark:bg-[#10B981] dark:text-[#050807]'
                    : 'border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-emerald-400/15 dark:bg-[#0B1210] dark:text-[#A1ADA7]'
                )}
              >
                {proto}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-500 dark:text-[#A1ADA7]">
          <Activity className="h-3.5 w-3.5 text-emerald-600 dark:text-[#34D399]" aria-hidden="true" />
          <span>Static educational sample set (5 frames)</span>
        </div>
      </div>

      {/* Packet Inspection Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-[#050807] dark:border-emerald-400/15">
        <table className="w-full min-w-[520px] border-collapse text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-emerald-400/15 bg-[#0B1210] text-[11px] text-[#6EE7B7]">
              <th className="px-3 py-2.5 font-medium">Source IP</th>
              <th className="px-3 py-2.5 font-medium">Destination IP</th>
              <th className="px-3 py-2.5 font-medium">Protocol</th>
              <th className="px-3 py-2.5 font-medium">Size</th>
              <th className="px-3 py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-400/10 text-[#F0F5F2]">
            {filteredPackets.map((pkt) => {
              const isSelected = pkt.id === selectedPacketId;
              const isFlagged = pkt.status.startsWith('Flagged');
              return (
                <tr
                  key={pkt.id}
                  onClick={() => setSelectedPacketId(pkt.id)}
                  className={cn(
                    'cursor-pointer transition-colors hover:bg-emerald-500/10',
                    isSelected ? 'bg-emerald-500/15' : undefined
                  )}
                >
                  <td className="px-3 py-2.5 tabular-nums text-[#A1ADA7]">{pkt.sourceIp}</td>
                  <td className="px-3 py-2.5 tabular-nums text-[#A1ADA7]">{pkt.destinationIp}</td>
                  <td className="px-3 py-2.5 font-semibold text-[#6EE7B7]">{pkt.protocol}</td>
                  <td className="px-3 py-2.5 tabular-nums text-[#A1ADA7]">{pkt.packetSize} B</td>
                  <td className="px-3 py-2.5">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px]',
                        isFlagged
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                          : 'bg-emerald-500/15 text-[#6EE7B7] border border-emerald-400/20'
                      )}
                    >
                      {isFlagged ? <AlertTriangle className="h-3 w-3" aria-hidden="true" /> : null}
                      <span>{pkt.status}</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Packet Inspection Note & Honest Disclaimer */}
      <div className="mt-4 space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-emerald-400/15 dark:bg-[#0B1210]">
        <p className="font-mono text-xs text-emerald-700 dark:text-[#6EE7B7]">
          Selected Frame ({selectedPacket.protocol} · {selectedPacket.sourceIp} -&gt; {selectedPacket.destinationIp})
        </p>
        <p className="text-xs leading-relaxed text-neutral-600 dark:text-[#A1ADA7]">
          {selectedPacket.note}
        </p>
        <p className="border-t border-neutral-200/80 pt-2 text-[11px] text-neutral-500 dark:border-emerald-400/15 dark:text-[#8E9B94]">
          Note: Fictional sample packet records displayed solely to demonstrate Wireshark/lab analysis workflows—not live network monitoring.
        </p>
      </div>
    </div>
  );
}
