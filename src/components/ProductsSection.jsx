import React, { useState } from 'react';
import {
  ArrowUpRight,
  Layers,
  Bug,
  FlaskConical,
  Network,
  Cloud,
  BrainCircuit,
  Bot,
  ShieldAlert,
  Wrench,
  Search,
  Crosshair,
  BarChart3,
  Zap,
  Settings,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import CyberCore3D from './CyberCore3D';

const CAPABILITIES = [
  {
    icon: Bug,
    title: 'Vulnerability Management',
    desc: 'Discover, assess and prioritize security risks.',
    accent: 'text-sky-400 bg-sky-500/15 border-sky-400/30',
  },
  {
    icon: FlaskConical,
    title: 'Security Testing',
    desc: 'Perform authorized security assessments.',
    accent: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
  },
  {
    icon: Network,
    title: 'Network Security',
    desc: 'Monitor and protect your network and assets.',
    accent: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure Security',
    desc: 'Secure and strengthen your cloud environments.',
    accent: 'text-blue-400 bg-blue-500/15 border-blue-400/30',
  },
  {
    icon: BrainCircuit,
    title: 'AI Security Intelligence',
    desc: 'Analyze, correlate and understand security threats.',
    accent: 'text-purple-300 bg-purple-500/15 border-purple-400/30',
  },
  {
    icon: Bot,
    title: 'AI Security Agents',
    desc: 'Automate investigation and security operations.',
    accent: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
  },
  {
    icon: ShieldAlert,
    title: 'Threat Detection & Response',
    desc: 'Detect, contain and respond to active threats.',
    accent: 'text-rose-300 bg-rose-500/15 border-rose-400/30',
  },
  {
    icon: Wrench,
    title: 'AI Remediation Engine',
    desc: 'Recommend and apply fixes with verification.',
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
  },
];

const WORKFLOW_STEPS = [
  { icon: Search, label: 'Monitor', color: 'text-sky-400' },
  { icon: Crosshair, label: 'Detect', color: 'text-indigo-400' },
  { icon: BarChart3, label: 'Investigate', color: 'text-purple-400' },
  { icon: Zap, label: 'Respond', color: 'text-fuchsia-400' },
  { icon: Settings, label: 'Remediate', color: 'text-blue-400' },
  { icon: CheckCircle2, label: 'Verify', color: 'text-emerald-400' },
];

export default function ProductsSection() {
  const [hoveredCap, setHoveredCap] = useState(null);

  return (
    <section
      id="products"
      className="relative bg-[#05070B] text-white py-20 lg:py-28 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Ambient Cyan/Purple Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full bg-indigo-600/15 blur-[150px]"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Top Centered Header */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-white/25" />
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/75">
              Our Products
            </span>
            <span className="h-px w-10 bg-indigo-400/50" />
          </div>

          <h2 className="text-[30px] sm:text-[40px] lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.14]">
            <span className="text-white">DRISHTI — </span>
            <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Complete Security Intelligence Platform
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] sm:text-[16px] text-white/65">
            An all-in-one, AI-powered platform to discover, test, monitor,
            protect and respond to cyber threats.
          </p>
        </div>

        {/* Middle 2-Column: DRISHTI Brand + 3D Cyber Core with Orbiting Capabilities */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-5">
              <img
                src={`${import.meta.env.BASE_URL}drishti-logo.jpg`}
                alt="DRISHTI Logo"
                className="w-16 h-16 rounded-2xl object-cover border border-sky-400/35 shadow-[0_0_25px_rgba(56,189,248,0.28)]"
              />
              <div>
                <div className="text-2xl sm:text-3xl font-bold tracking-wide text-white">
                  DRISHTI
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/60">
                  Security Intelligence Platform
                </div>
              </div>
            </div>

            <p className="text-[15px] text-white/70 leading-[1.65] max-w-[440px]">
              A unified cybersecurity platform that uses the power of AI to
              identify vulnerabilities, test systems, secure cloud and network,
              track threats and respond intelligently.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="http://127.0.0.1:5173/"
                target="_blank"
                rel="noreferrer"
                className="h-12 px-6 rounded-xl bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 hover:opacity-90 text-[#05070B] text-[14px] font-semibold inline-flex items-center gap-2 transition-all shadow-[0_0_28px_rgba(99,102,241,0.35)]"
              >
                Explore DRISHTI
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#capabilities-grid"
                className="h-12 px-5 rounded-xl border border-white/20 hover:border-white/45 bg-white/[0.03] hover:bg-white/[0.07] text-white text-[14px] font-medium inline-flex items-center gap-2.5 transition-all"
              >
                <Layers className="w-4 h-4 text-sky-300" />
                View Capabilities
              </a>
            </div>
          </div>

          {/* Right Column: Clean 3D Threat-Intelligence Globe */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="w-full max-w-[540px] relative">
              <CyberCore3D />
            </div>
          </div>
        </div>

        {/* Core Capabilities 8-Card Grid */}
        <div id="capabilities-grid" className="mt-16">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <h3 className="text-lg font-semibold text-white">
              Core Capabilities
            </h3>
            <span className="hidden sm:inline-block h-4 w-px bg-white/20" />
            <span className="text-sm text-white/55">
              A unified suite of security capabilities in a single platform.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              const active = hoveredCap === idx;
              return (
                <div
                  key={cap.title}
                  onMouseEnter={() => setHoveredCap(idx)}
                  onMouseLeave={() => setHoveredCap(null)}
                  className={`p-4 rounded-2xl border transition-all flex flex-col items-center text-center ${
                    active
                      ? 'bg-indigo-500/15 border-sky-400/50 -translate-y-1'
                      : 'bg-[#090D18]/80 border-white/10 hover:border-white/25'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3 shadow-sm ${cap.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="text-[13px] font-semibold text-white leading-snug">
                    {cap.title}
                  </div>
                  <p className="mt-1.5 text-[11.5px] text-white/55 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom "How DRISHTI Works" 6-Step Workflow Bar */}
        <div className="mt-8 rounded-2xl bg-[#090D18]/90 border border-indigo-500/30 p-5 sm:p-6 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 shrink-0">
            <span className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <div className="text-sm font-semibold text-white">
                How DRISHTI Works
              </div>
              <div className="text-xs text-white/55">
                A continuous, intelligent security workflow.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {WORKFLOW_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.label}>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white/90">
                    <Icon className={`w-4 h-4 ${step.color}`} />
                    <span>{step.label}</span>
                  </div>
                  {i < WORKFLOW_STEPS.length - 1 && (
                    <span className="text-white/30 text-xs">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
