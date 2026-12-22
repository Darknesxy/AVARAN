import React, { useState } from 'react';
import {
  Cloud,
  Crosshair,
  Network,
  FlaskConical,
  Cpu,
  ShieldAlert,
  ArrowRight,
  Layers,
  Zap,
  Maximize2,
  Users,
  Lock,
  Bug,
  Terminal,
} from 'lucide-react';

function SolutionCardBg({ type }) {
  switch (type) {
    case 'cloud':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 140"
          className="pointer-events-none absolute right-0 top-0 h-full w-44 opacity-70"
        >
          <defs>
            <radialGradient id="solCloudGrad" cx="65%" cy="42%" r="55%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#1D4ED8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#080C18" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M128 84c-16 0-28-12-28-27 0-14 10-25 23-27 6-15 21-25 38-25 22 0 40 17 42 38 11 4 19 14 19 26 0 15-13 15-29 15h-65z"
            fill="url(#solCloudGrad)"
            stroke="rgba(56,189,248,0.28)"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'vuln':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 140"
          className="pointer-events-none absolute right-0 top-0 h-full w-40 opacity-75"
        >
          <g transform="translate(155,68)" fill="none">
            <circle r="18" stroke="#A855F7" strokeOpacity="0.4" strokeWidth="1.5" />
            <circle r="34" stroke="#8B5CF6" strokeOpacity="0.3" strokeWidth="1.2" />
            <circle r="52" stroke="#6366F1" strokeOpacity="0.22" strokeWidth="1" />
            <circle r="70" stroke="#A855F7" strokeOpacity="0.14" strokeWidth="1" />
          </g>
        </svg>
      );
    case 'network':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 140"
          className="pointer-events-none absolute right-0 top-0 h-full w-44 opacity-65"
        >
          <g transform="translate(156,56)" fill="none" stroke="#38BDF8" strokeWidth="0.9">
            <circle r="54" strokeOpacity="0.35" />
            <ellipse rx="24" ry="54" strokeOpacity="0.28" />
            <ellipse rx="42" ry="54" strokeOpacity="0.2" />
            <ellipse rx="54" ry="18" strokeOpacity="0.28" />
            <ellipse rx="54" ry="36" strokeOpacity="0.2" />
            <line x1="-54" y1="0" x2="54" y2="0" strokeOpacity="0.25" />
          </g>
        </svg>
      );
    case 'testing':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 140"
          className="pointer-events-none absolute right-0 top-2 h-32 w-40 opacity-70"
        >
          <g transform="translate(108,16) rotate(16)">
            <rect
              x="0"
              y="0"
              width="98"
              height="74"
              rx="10"
              fill="#0F172A"
              fillOpacity="0.65"
              stroke="rgba(56,189,248,0.35)"
              strokeWidth="1.2"
            />
            <path d="M18 30 L32 40 L18 50" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="40" y1="50" x2="60" y2="50" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'ai':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 140"
          className="pointer-events-none absolute right-0 top-0 h-full w-48 opacity-80"
        >
          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 14 }).map((__, c) => {
              const x = 68 + c * 11;
              const y = 18 + r * 8 + Math.sin(c * 0.45 + r * 0.35) * 14;
              const op = (c / 14) * (1 - r / 10) * 0.75;
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={x}
                  cy={y}
                  r={1.15}
                  fill={c > 7 ? '#C084FC' : '#38BDF8'}
                  fillOpacity={op}
                />
              );
            })
          )}
        </svg>
      );
    case 'threat':
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 140"
          className="pointer-events-none absolute right-2 top-2 h-32 w-32 opacity-80"
        >
          <defs>
            <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E879F9" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path
            d="M112 10 L72 68 H100 L88 122 L134 56 H104 Z"
            fill="url(#boltGrad)"
          />
        </svg>
      );
  }
}

const SOLUTIONS = [
  {
    type: 'cloud',
    icon: Cloud,
    title: 'Cloud Security',
    desc: 'Secure, configure and strengthen your cloud infrastructure.',
    border: 'from-sky-400/45 via-blue-500/20 to-indigo-500/25',
    iconBox: 'bg-sky-500/15 border-sky-400/35 text-sky-300',
  },
  {
    type: 'vuln',
    icon: Crosshair,
    title: 'Vulnerability Management',
    desc: 'Identify, assess and prioritize security vulnerabilities.',
    border: 'from-indigo-400/45 via-purple-500/25 to-violet-500/30',
    iconBox: 'bg-indigo-500/15 border-indigo-400/35 text-indigo-300',
  },
  {
    type: 'network',
    icon: Network,
    title: 'Network Security',
    desc: 'Gain visibility, monitor traffic, and protect your network assets.',
    border: 'from-cyan-400/45 via-blue-500/20 to-indigo-500/25',
    iconBox: 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300',
  },
  {
    type: 'testing',
    icon: FlaskConical,
    title: 'Security Testing',
    desc: 'Perform authorized security assessments to find and fix risks.',
    border: 'from-blue-400/45 via-indigo-500/20 to-sky-500/25',
    iconBox: 'bg-blue-500/15 border-blue-400/35 text-blue-300',
  },
  {
    type: 'ai',
    icon: Cpu,
    title: 'AI Security Intelligence',
    desc: 'Use AI to analyze, correlate and understand security threats faster.',
    border: 'from-violet-400/45 via-indigo-500/25 to-fuchsia-500/30',
    iconBox: 'bg-violet-500/15 border-violet-400/35 text-violet-300',
  },
  {
    type: 'threat',
    icon: ShieldAlert,
    title: 'Threat Detection & Response',
    desc: 'Detect suspicious activity, contain threats and respond intelligently.',
    border: 'from-fuchsia-400/45 via-violet-500/25 to-indigo-500/30',
    iconBox: 'bg-fuchsia-500/15 border-fuchsia-400/35 text-fuchsia-300',
  },
];

const WHY_CHOOSE = [
  { icon: Layers, label: 'Unified &\nIntegrated', color: 'text-sky-300 border-sky-400/30 bg-sky-500/10' },
  { icon: Zap, label: 'AI-Driven\nSecurity', color: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/10' },
  { icon: Maximize2, label: 'Scalable &\nFlexible', color: 'text-violet-300 border-violet-400/30 bg-violet-500/10' },
  { icon: Users, label: 'Built for\nModern Teams', color: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-500/10' },
];

export default function SolutionsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="solutions"
      className="scroll-mt-20 relative bg-[#04060E] text-white py-20 lg:py-24 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Ambient Cyan/Violet Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-[10%] w-[440px] h-[380px] rounded-full bg-indigo-600/20 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[8%] w-[420px] h-[340px] rounded-full bg-blue-600/15 blur-[150px]"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Top Centered Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1 rounded-full border border-indigo-400/40 bg-indigo-500/10 text-[11px] font-medium uppercase tracking-[0.22em] text-indigo-100 mb-4">
            Our Solutions
          </span>

          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-semibold tracking-[-0.025em] leading-[1.12]">
            <span className="text-white">Comprehensive </span>
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
              Cybersecurity Solutions
            </span>
          </h2>

          <p className="mt-3.5 text-[15px] sm:text-[16px] text-white/65">
            End-to-end security to discover, test, protect, and respond —
            powered by AI.
          </p>
        </div>

        {/* Middle Split: Left Glowing Shield Composition + Right 2x3 Artwork Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Faceted Glass Shield + Concentric Pedestal + 5 Orbital Icons */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <div className="relative w-full max-w-[360px] h-[370px] flex items-center justify-center">
              {/* Subtle Curved Orbital Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <ellipse
                  cx="180"
                  cy="178"
                  rx="138"
                  ry="122"
                  fill="none"
                  stroke="rgba(56,189,248,0.2)"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
              </svg>

              {/* Upward Volumetric Pedestal Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 w-52 h-40 bg-gradient-to-t from-sky-500/30 via-indigo-500/15 to-transparent blur-2xl rounded-full"
              />
              {/* Double Concentric Glowing Pedestal Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 w-64 h-12 rounded-[100%] border border-sky-400/50 bg-gradient-to-b from-sky-500/15 to-[#04060E] shadow-[0_0_32px_rgba(56,189,248,0.35)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 w-44 h-7 rounded-[100%] border border-fuchsia-400/55 bg-indigo-950/60"
              />

              {/* 5 Floating Glassmorphic Security Icon Tiles */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-900/60 border border-sky-400/45 backdrop-blur-md flex items-center justify-center text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.25)]">
                <Cloud className="w-5 h-5" strokeWidth={1.65} />
              </div>
              <div className="absolute top-20 left-5 w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-900/60 border border-sky-400/40 backdrop-blur-md flex items-center justify-center text-sky-300 shadow-lg">
                <Terminal className="w-5 h-5" strokeWidth={1.65} />
              </div>
              <div className="absolute top-20 right-5 w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-900/60 border border-violet-400/40 backdrop-blur-md flex items-center justify-center text-violet-300 shadow-lg">
                <Bug className="w-5 h-5" strokeWidth={1.65} />
              </div>
              <div className="absolute bottom-24 left-2 w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-slate-900/60 border border-sky-400/40 backdrop-blur-md flex items-center justify-center text-sky-300 shadow-lg">
                <Layers className="w-5 h-5" strokeWidth={1.65} />
              </div>
              <div className="absolute bottom-24 right-2 w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-indigo-900/60 border border-fuchsia-400/45 backdrop-blur-md flex items-center justify-center text-fuchsia-300 shadow-lg">
                <Lock className="w-5 h-5" strokeWidth={1.65} />
              </div>

              {/* Central Faceted Glass Shield + AVARAN "A" */}
              <svg
                width="186"
                height="216"
                viewBox="0 0 190 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative z-10 -mt-2 drop-shadow-[0_0_38px_rgba(99,102,241,0.5)]"
              >
                <defs>
                  <linearGradient id="solShieldRim" x1="15" y1="15" x2="175" y2="205" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#7DD3FC" />
                    <stop offset="45%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#E879F9" />
                  </linearGradient>
                  <linearGradient id="solShieldBody" x1="20" y1="20" x2="170" y2="200" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0284C7" stopOpacity="0.45" />
                    <stop offset="45%" stopColor="#1E1B4B" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.48" />
                  </linearGradient>
                  <linearGradient id="solAvaranA" x1="65" y1="65" x2="128" y2="145" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="50%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#C084FC" />
                  </linearGradient>
                </defs>
                {/* Outer Shield */}
                <path
                  d="M95 14L170 44V104C170 152 138 188 95 206C52 188 20 152 20 104V44L95 14Z"
                  fill="url(#solShieldBody)"
                  stroke="url(#solShieldRim)"
                  strokeWidth="3.5"
                />
                {/* Inner Bevel Rim */}
                <path
                  d="M95 28L156 52V103C156 143 130 174 95 190C60 174 34 143 34 103V52L95 28Z"
                  stroke="rgba(186,230,253,0.35)"
                  strokeWidth="1.2"
                />
                {/* Polygonal Facet Lines */}
                <path
                  d="M95 28L95 190M34 103L156 103M46 58L144 148M144 58L46 148"
                  stroke="rgba(186,230,253,0.22)"
                  strokeWidth="0.9"
                />
                {/* Crisp AVARAN "A" Prism */}
                <path
                  d="M95 62L60 144H78L95 100L112 144H130L95 62Z"
                  fill="url(#solAvaranA)"
                />
                <path d="M84 128H106L95 110L84 128Z" fill="#38BDF8" />
              </svg>
            </div>
          </div>

          {/* Right: 2-Row × 3-Column Solution Cards (Full Card Clickable) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {SOLUTIONS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeIdx === idx;
              return (
                <a
                  key={item.title}
                  href="#contact"
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`block group rounded-2xl p-[1px] bg-gradient-to-br transition-all duration-300 ${
                    isActive
                      ? `${item.border} -translate-y-1 shadow-[0_14px_40px_rgba(56,189,248,0.14)]`
                      : 'from-white/15 via-white/8 to-white/10 hover:from-sky-400/40 hover:to-violet-400/35'
                  }`}
                >
                  <div className="relative h-full rounded-[15px] bg-[#070B18]/94 overflow-hidden p-5 sm:p-6 flex flex-col justify-between min-h-[200px]">
                    <SolutionCardBg type={item.type} />

                    <div className="relative z-10">
                      <span
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${item.iconBox}`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </span>
                      <h3 className="text-[16.5px] font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[12.5px] text-white/62 leading-relaxed max-w-[85%]">
                        {item.desc}
                      </p>
                    </div>

                    <div className="relative z-10 mt-5 flex justify-end">
                      <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-sky-400/70 group-hover:bg-sky-500/15 flex items-center justify-center text-white/80 group-hover:text-white transition-all">
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom: Why Choose AVARAN Solutions? Gradient-Bordered Bar */}
        <div className="mt-12 rounded-2xl p-[1px] bg-gradient-to-r from-sky-400/45 via-indigo-500/35 to-fuchsia-500/45">
          <div className="rounded-[15px] bg-[#070C1B]/95 backdrop-blur-md px-6 sm:px-8 py-5 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
            <div className="flex items-center gap-4 shrink-0 xl:border-r xl:border-white/15 xl:pr-8">
              <span className="h-10 w-[2.5px] rounded-full bg-gradient-to-b from-sky-400 to-fuchsia-400" />
              <div>
                <div className="text-[13.5px] font-medium text-white/80">
                  Why Choose
                </div>
                <div className="text-[17px] font-semibold bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-400 bg-clip-text text-transparent">
                  AVARAN Solutions?
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full xl:w-auto xl:flex-1 xl:justify-items-center">
              {WHY_CHOOSE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 ${item.color}`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-[13px] font-medium text-white/90 leading-snug whitespace-pre-line">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
