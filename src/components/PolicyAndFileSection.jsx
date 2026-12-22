import React from 'react';
import { ArrowRight, ShieldAlert, CheckCircle2, FileText, Download } from 'lucide-react';

export default function PolicyAndFileSection() {
  return (
    <>
      {/* Policy as a Workflow (Dark) */}
      <section
        id="policy"
        className="bg-[#08080A] text-white py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
                POLICY AS A WORKFLOW
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]">
                Shrink the noise.{' '}
                <span className="text-gray-400">Keep human judgment in charge.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
                DRISHTI never displays a misleading &ldquo;100% secure&rdquo;
                score and never alters cloud permissions automatically. It
                surfaces deterministic evidence so your team makes the final
                call.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#111215] border border-white/10 p-6 sm:p-8 space-y-4">
                <div className="p-4 rounded-xl bg-[#08080A] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500">
                      WHEN
                    </span>
                    <div className="text-sm font-medium mt-0.5">
                      AWS IAM policy JSON is submitted for review
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">Trigger</span>
                </div>

                <div className="p-4 rounded-xl bg-[#08080A] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                      IF
                    </span>
                    <div className="text-sm font-medium mt-0.5">
                      Action = &quot;*&quot; or PassRole without Resource constraint
                    </div>
                  </div>
                  <span className="text-xs font-mono text-amber-300">Rule Match</span>
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                      REQUIRE
                    </span>
                    <div className="text-sm font-medium mt-0.5 text-white">
                      Flag as &ldquo;Needs Human Review&rdquo; + Attach Statement Evidence
                    </div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Midnight Navy Band */}
      <section className="bg-gradient-to-b from-[#051326] to-[#091E3A] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-300 mb-2">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              DETERMINISTIC ENGINE CONNECTED
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Built for repeatable, audit-grade security reviews.
            </h3>
          </div>
          <a
            href="http://127.0.0.1:5173/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-white text-[#051326] hover:bg-gray-200 text-sm font-medium inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            Launch DRISHTI Workspace <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Virtual Risk File (Dark) */}
      <section
        id="virtual-file"
        className="bg-[#08080A] text-white py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              VIRTUAL RISK FILE
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]">
              Every check, decision and signal.{' '}
              <span className="text-gray-400">One record.</span>
            </h2>
          </div>

          <div className="rounded-2xl bg-[#111215] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sidebar Dossier */}
            <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 space-y-6">
              <div>
                <div className="text-xs font-mono text-gray-500 uppercase">
                  Policy Target
                </div>
                <div className="text-lg font-semibold mt-1">
                  prod-eks-worker-role.json
                </div>
                <div className="text-xs text-gray-400 mt-1 font-mono">
                  Ruleset: 0.1.0-mvp • SHA-256 verified
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-medium">
                  Raw config: Discarded
                </span>
                <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-medium">
                  1 Needs Review
                </span>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Critical</span>
                  <span className="text-white font-mono">0</span>
                </div>
                <div className="flex justify-between">
                  <span>High</span>
                  <span className="text-amber-300 font-mono">1</span>
                </div>
                <div className="flex justify-between">
                  <span>Medium</span>
                  <span className="text-white font-mono">2</span>
                </div>
              </div>
            </div>

            {/* Right Audit Trail */}
            <div className="lg:col-span-8 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  Tamper-Evident Review Trail
                </div>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Export
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-3.5 rounded-xl bg-[#08080A] border border-white/10 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-medium text-white">
                        DRISHTI-IAM-004: Broad S3 Resource Wildcard
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        Matched Statement[1] • Resource: &quot;arn:aws:s3:::*&quot;
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-gray-500 shrink-0">
                    02:38 UTC
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#08080A] border border-white/10 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-medium text-white">
                        Raw JSON purged from memory
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        Zero-retention guarantee enforced post-evaluation
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-gray-500 shrink-0">
                    02:38 UTC
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
