import React, { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';

const USE_CASES = [
  {
    id: '01',
    title: 'Cloud Security Teams',
    desc: 'Standardize IAM policy reviews with deterministic rules and evidence-linked findings instead of ad-hoc manual JSON reading.',
    tag: 'SecOps',
    metric: '7 core deterministic rules',
    status: 'Evidence attached to Statement[0]',
  },
  {
    id: '02',
    title: 'Platform & DevOps',
    desc: 'Catch overly permissive wildcards and privilege escalation paths before policies reach production.',
    tag: 'DevSecOps',
    metric: 'Zero cloud credentials needed',
    status: 'Pre-deploy JSON check passed',
  },
  {
    id: '03',
    title: 'Compliance & Audit',
    desc: 'Export tamper-evident review trails showing exactly which rule triggered, why, and who signed off.',
    tag: 'GRC & Audit',
    metric: '100% repeatable output',
    status: 'Audit trail ready for export',
  },
  {
    id: '04',
    title: 'FinTech & Regulated',
    desc: 'Keep sensitive infrastructure configs private with strict zero-retention evaluation.',
    tag: 'Zero-Retention',
    metric: 'Raw config retention: OFF',
    status: 'In-memory evaluation complete',
  },
  {
    id: '05',
    title: 'Security Consultants',
    desc: 'Deliver clear, transparent client assessments without relying on opaque AI risk scores.',
    tag: 'Advisory',
    metric: 'Human-in-the-loop sign-off',
    status: 'Client report generated',
  },
];

const COMPARISON_ROWS = [
  {
    area: 'IAM Policy Review',
    before: 'Manual line-by-line JSON reading in spreadsheets',
    after: 'Instant deterministic rule matching with statement evidence',
  },
  {
    area: 'Config Privacy',
    before: 'Uploading sensitive policies to third-party cloud SaaS',
    after: 'Raw config retention OFF — evaluated & discarded',
  },
  {
    area: 'Risk Scoring',
    before: 'Misleading "100% secure" or black-box AI scores',
    after: 'Transparent severity counts & documented rule logic',
  },
  {
    area: 'Remediation Control',
    before: 'Risky auto-fix scripts altering live cloud permissions',
    after: 'Human-in-the-loop review — you stay in full control',
  },
  {
    area: 'Audit Trail',
    before: 'Scattered screenshots and Slack approvals',
    after: 'Unified Virtual Risk File with exportable evidence',
  },
];

export default function UseCasesAndComparison() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = USE_CASES[selectedIdx];

  return (
    <>
      {/* Interactive Use-Cases Split Section (Dark) */}
      <section
        id="use-cases"
        className="bg-[#08080A] text-white py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              WHERE AVARAN FITS
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]">
              Built for teams that value{' '}
              <span className="text-gray-400">clarity over hype.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 Selectable Rows */}
            <div className="lg:col-span-6 divide-y divide-white/10 border-t border-b border-white/10">
              {USE_CASES.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left py-5 px-3 transition-colors cursor-pointer ${
                      isSelected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-mono text-gray-500">
                          {item.id}
                        </span>
                        <span
                          className={`text-lg font-medium ${
                            isSelected ? 'text-white' : 'text-gray-400'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected
                            ? 'text-emerald-400 translate-x-1'
                            : 'text-gray-600'
                        }`}
                      />
                    </div>
                    {isSelected && (
                      <p className="mt-2.5 pl-8 text-sm text-gray-400 leading-relaxed">
                        {item.desc}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Dynamic Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#111215] border border-white/10 p-6 sm:p-8 min-h-[340px] flex flex-col justify-between relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-emerald-500/10 blur-[80px]"
                />
                <div className="relative">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-mono">
                    {active.tag}
                  </span>
                  <h3 className="text-2xl font-semibold mt-4">{active.title}</h3>
                  <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                    {active.desc}
                  </p>
                </div>

                <div className="relative mt-8 p-4 rounded-xl bg-[#08080A] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 font-mono uppercase">
                      Key Guarantee
                    </span>
                    <span className="text-emerald-400 font-medium">
                      {active.metric}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10">
                    <span className="text-gray-500 font-mono uppercase">
                      Live Status
                    </span>
                    <span className="text-white">{active.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before / After Comparison Table (Light) */}
      <section
        id="comparison"
        data-theme="light"
        className="bg-[#F8F8F6] text-[#111827] py-20 sm:py-28 border-b border-black/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-700 mb-3">
              THE DIFFERENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]">
              Before AVARAN vs.{' '}
              <span className="text-gray-500">With DRISHTI.</span>
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-black/10 overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 bg-gray-50 border-b border-black/10 px-6 py-4 text-xs font-mono uppercase tracking-wider text-gray-500">
              <div className="md:col-span-3">Workflow</div>
              <div className="md:col-span-4 hidden md:block">Legacy Process</div>
              <div className="md:col-span-5 hidden md:block text-emerald-700">
                With AVARAN / DRISHTI
              </div>
            </div>
            <div className="divide-y divide-black/10">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-6 py-5 items-center text-sm"
                >
                  <div className="md:col-span-3 font-semibold text-gray-900">
                    {row.area}
                  </div>
                  <div className="md:col-span-4 flex items-start gap-2 text-gray-500">
                    <X className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    <span>{row.before}</span>
                  </div>
                  <div className="md:col-span-5 flex items-start gap-2 text-gray-900 font-medium">
                    <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{row.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
