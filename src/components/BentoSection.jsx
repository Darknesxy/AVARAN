import React from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, Lock, FileSearch } from 'lucide-react';

export default function BentoSection() {
  return (
    <section
      id="bento"
      data-theme="light"
      className="bg-[#F8F8F6] text-[#111827] py-20 sm:py-28 border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-700 mb-3">
            DRISHTI WORKSPACE
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.12]">
            Build security reviews on{' '}
            <span className="text-gray-500">everything your policy actually says.</span>
          </h2>
        </div>

        {/* 2x2 Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: IAM Review */}
          <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                  IAM Review
                </span>
                <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                  JSON
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">
                Instant AWS IAM Policy Inspection
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Upload an authorised AWS IAM policy JSON and get structured,
                severity-tagged findings in milliseconds — no cloud credentials
                required.
              </p>
            </div>

            {/* Mini UI Mockup */}
            <div className="mt-6 rounded-xl bg-[#0B0C10] text-white p-4 border border-black/10 font-mono text-xs space-y-2.5">
              <div className="flex items-center justify-between text-gray-400 border-b border-white/10 pb-2">
                <span>policy-prod-admin.json</span>
                <span className="text-emerald-400">Scanned</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  Wildcard Action (&quot;*&quot;)
                </span>
                <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300">
                  Critical
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Broad Resource Scope
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  High
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Deterministic Rules */}
          <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                  Deterministic
                </span>
                <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                  Ruleset 0.1.0
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">
                Zero Black-Box Guesswork
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Every finding maps to a documented rule ID. Same input always
                produces the exact same output — no hallucinated scores.
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-[#F8F8F6] p-4 border border-black/10 text-xs font-mono space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-gray-200 text-gray-800 font-semibold">
                  IF
                </span>
                <span className="text-gray-700">Statement.Effect == &quot;Allow&quot;</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-gray-200 text-gray-800 font-semibold">
                  AND
                </span>
                <span className="text-gray-700">Action includes &quot;iam:*&quot;</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-semibold">
                  THEN
                </span>
                <span className="text-emerald-800 font-medium">
                  Flag DRISHTI-IAM-002 (Needs Review)
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Zero-Retention Privacy */}
          <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                  Privacy-First
                </span>
                <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                  Zero Retention
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">
                Raw Configs Never Saved
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                DRISHTI evaluates your policy in memory and discards the raw
                JSON. Only scan metadata and rule evidence are retained.
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-[#0B0C10] text-white p-4 border border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
                  <Lock className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-medium">Raw config retention</div>
                  <div className="text-[11px] text-gray-400">
                    Enforced at engine level
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono">
                OFF
              </span>
            </div>
          </div>

          {/* Card 4: Evidence-Linked Reports */}
          <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-medium">
                  Human-in-the-Loop
                </span>
                <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                  Audit Ready
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">
                Evidence-Linked Human Review
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Every alert points to the exact statement and line, empowering
                engineers to review, justify, or remediate with full context.
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-[#F8F8F6] p-4 border border-black/10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <FileSearch className="w-4 h-4 text-emerald-700" />
                <span className="font-medium text-gray-800">
                  Statement[0] • Line 14–22
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Evidence Attached
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
