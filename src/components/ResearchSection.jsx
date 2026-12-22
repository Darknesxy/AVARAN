import React, { useEffect, useRef } from 'react';
import {
  ArrowRight,
  FlaskConical,
  Box,
  Layers,
  Cloud,
  Shield,
  Network,
  BrainCircuit,
  Crosshair,
  Code2,
} from 'lucide-react';

function ParticleWaveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width || 1200;
      height = rect.height || 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.floor(width / 10);
      const rows = 20;

      for (let r = 0; r < rows; r++) {
        const depth = r / rows;
        const baseY = height * 0.66 + depth * (height * 0.34);

        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          // Higher wave crest behind the center-right prism
          const crest =
            Math.exp(-Math.pow((nx - 0.50) * 5.2, 2)) * 90 +
            Math.exp(-Math.pow((nx - 0.85) * 4.5, 2)) * 55;
          const wave =
            Math.sin(nx * 10 + time + r * 0.35) * 14 +
            Math.cos(nx * 6 - time * 0.7 + r * 0.25) * 10;

          const x = nx * width + (r % 2) * 3;
          const y = baseY - (wave + crest * (1 - depth * 0.6));

          // Fade wave softly behind right-side text pillars for legibility
          const isCrest = nx > 0.36 && nx < 0.72;
          const rightFade = nx > 0.72 ? Math.max(0.18, 1 - (nx - 0.72) * 3) : 1;
          const alpha =
            (1 - Math.abs(nx - 0.56) * 1.45) *
            (0.18 + (1 - depth) * 0.55) *
            rightFade;
          if (alpha <= 0.02) continue;

          if (isCrest) {
            ctx.fillStyle = `rgba(${160 + r * 2}, ${110 + r * 2}, 255, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(56, 189, 248, ${alpha * 0.85})`;
          }

          const radius = 0.8 + (1 - depth) * 1.1;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-85"
    />
  );
}

function CardArtwork({ type }) {
  switch (type) {
    case 'cloud':
      return (
        <div className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-[#071124] via-[#0A1833] to-[#080C18]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_42%,rgba(56,189,248,0.42),transparent_62%)]" />
          <svg viewBox="0 0 240 110" className="absolute inset-0 w-full h-full opacity-90">
            <defs>
              <radialGradient id="cloudGlow" cx="50%" cy="45%" r="50%">
                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#080C18" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g fill="url(#cloudGlow)">
              <circle cx="96" cy="60" r="24" />
              <circle cx="122" cy="46" r="28" />
              <circle cx="150" cy="60" r="22" />
              <ellipse cx="122" cy="70" rx="54" ry="18" />
            </g>
            <ellipse cx="120" cy="84" rx="85" ry="14" fill="#38BDF8" fillOpacity="0.14" />
          </svg>
        </div>
      );
    case 'vuln':
      return (
        <div className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-[#0C071A] via-[#130A26] to-[#080C18]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_50%,rgba(168,85,247,0.35),transparent_68%)]" />
          <svg viewBox="0 0 240 110" className="absolute inset-0 w-full h-full">
            {Array.from({ length: 12 }).map((_, r) =>
              Array.from({ length: 24 }).map((__, c) => {
                const x = c * 10 + 4;
                const y =
                  32 +
                  r * 5.2 +
                  Math.sin(c * 0.42 + r * 0.3) * 14 -
                  Math.cos(c * 0.25) * 6;
                const op = 0.2 + (1 - r / 12) * 0.65;
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={x}
                    cy={y}
                    r={r < 5 ? 1.25 : 0.85}
                    fill={c > 8 && c < 18 ? '#C084FC' : '#818CF8'}
                    fillOpacity={op}
                  />
                );
              })
            )}
          </svg>
        </div>
      );
    case 'network':
      return (
        <div className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-[#060E20] via-[#09152E] to-[#080C18]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_35%,rgba(59,130,246,0.3),transparent_65%)]" />
          <svg viewBox="0 0 240 110" className="absolute inset-0 w-full h-full">
            {/* Subtle perspective grid */}
            <g stroke="#3B82F6" strokeOpacity="0.16" strokeWidth="0.8">
              <path d="M0 95 L240 95 M0 78 L240 78 M40 110 L90 50 M100 110 L120 50 M160 110 L150 50 M220 110 L185 50" />
            </g>
            {/* Isometric Glowing Cubes */}
            {[
              { x: 118, y: 34, s: 1.0, c: '#38BDF8' },
              { x: 158, y: 46, s: 0.9, c: '#6366F1' },
              { x: 84, y: 54, s: 0.78, c: '#60A5FA' },
            ].map((cube, i) => (
              <g
                key={i}
                transform={`translate(${cube.x},${cube.y}) scale(${cube.s})`}
                stroke={cube.c}
                strokeWidth="1.1"
                fill={cube.c}
                fillOpacity="0.12"
              >
                <polygon points="0,-16 16,-8 0,0 -16,-8" />
                <polygon points="-16,-8 0,0 0,18 -16,10" fillOpacity="0.2" />
                <polygon points="16,-8 0,0 0,18 16,10" fillOpacity="0.08" />
              </g>
            ))}
          </svg>
        </div>
      );
    case 'ai':
      return (
        <div className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-[#0E0720] via-[#170C30] to-[#080C18]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(168,85,247,0.38),transparent_65%)]" />
          <svg viewBox="0 0 240 110" className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="aiWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="45%" stopColor="#A855F7" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#E879F9" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="aiWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#818CF8" stopOpacity="0.1" />
                <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M-10 68 C50 18, 120 98, 250 28" fill="none" stroke="url(#aiWaveGrad1)" strokeWidth="14" strokeOpacity="0.35" />
            <path d="M-10 68 C50 18, 120 98, 250 28" fill="none" stroke="url(#aiWaveGrad1)" strokeWidth="2.5" />
            <path d="M-10 52 C70 96, 150 12, 250 58" fill="none" stroke="url(#aiWaveGrad2)" strokeWidth="8" strokeOpacity="0.28" />
            <path d="M-10 52 C70 96, 150 12, 250 58" fill="none" stroke="url(#aiWaveGrad2)" strokeWidth="1.8" />
          </svg>
        </div>
      );
    case 'threat':
      return (
        <div className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-[#070B1A] via-[#0B0E22] to-[#080C18]">
          <svg viewBox="0 0 240 110" className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="radarSweep" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#E879F9" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <g transform="translate(120,62)" fill="none" stroke="#818CF8" strokeOpacity="0.24" strokeWidth="0.9">
              <circle r="18" />
              <circle r="34" />
              <circle r="50" />
              <line x1="-58" y1="0" x2="58" y2="0" />
              <line x1="0" y1="-58" x2="0" y2="58" />
            </g>
            <path d="M120 62 L120 12 A50 50 0 0 1 163 36 Z" fill="url(#radarSweep)" />
            <line x1="120" y1="62" x2="163" y2="36" stroke="#E879F9" strokeWidth="1.5" />
            <circle cx="144" cy="40" r="2.3" fill="#F0ABFC" />
            <circle cx="96" cy="48" r="1.8" fill="#38BDF8" />
          </svg>
        </div>
      );
    case 'engineering':
    default:
      return (
        <div
          aria-hidden="true"
          className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-[#060B18] via-[#090F22] to-[#080C18]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(59,130,246,0.22),transparent_65%)]" />
          <div
            className="absolute inset-0 p-3 font-mono text-[8px] leading-[1.65] text-sky-300/45 select-none"
            style={{ transform: 'perspective(260px) rotateY(-18deg) rotateX(10deg) translateX(8px)' }}
          >
            <div><span className="text-violet-400/70">const</span> scan = <span className="text-sky-300/70">verifyPolicy</span>(iam);</div>
            <div><span className="text-violet-400/70">if</span> (scan.wildcard) {'{'}</div>
            <div className="pl-3">emit(<span className="text-emerald-300/60">&quot;DRISHTI-IAM-001&quot;</span>);</div>
            <div>{'}'}</div>
            <div className="text-indigo-300/50">evidence.attach(stmt[0]);</div>
          </div>
        </div>
      );
  }
}

const PILLARS = [
  { icon: FlaskConical, title: 'Explore', desc: 'Study emerging threats' },
  { icon: Box, title: 'Experiment', desc: 'Build and test new approaches' },
  { icon: Layers, title: 'Innovate', desc: 'Turn research into real solutions' },
];

const RESEARCH_AREAS = [
  {
    type: 'cloud',
    icon: Cloud,
    title: 'Cloud Security',
    desc: 'Secure and resilient cloud infrastructure and workloads.',
  },
  {
    type: 'vuln',
    icon: Shield,
    title: 'Vulnerability Research',
    desc: 'Discover, analyze and eliminate security weaknesses.',
  },
  {
    type: 'network',
    icon: Network,
    title: 'Network & Infrastructure',
    desc: 'Research on secure, reliable and scalable networks.',
  },
  {
    type: 'ai',
    icon: BrainCircuit,
    title: 'AI Security',
    desc: 'Use AI/ML to detect, analyze and mitigate cyber risks.',
  },
  {
    type: 'threat',
    icon: Crosshair,
    title: 'Threat Intelligence',
    desc: 'Study attack patterns, tools and emerging threat landscape.',
  },
  {
    type: 'engineering',
    icon: Code2,
    title: 'Security Engineering',
    desc: 'Design, build and experiment with advanced security systems.',
  },
];

export default function ResearchSection() {
  return (
    <section
      id="research"
      className="relative bg-[#04060E] text-white py-20 lg:py-24 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-indigo-600/18 blur-[160px]"
      />

      {/* Top 3-Column Research Hero with Sweeping Particle Wave */}
      <div className="relative">
        <ParticleWaveCanvas />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10 pt-4 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-8 bg-indigo-300/60" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
                  Research at AVARAN
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.12]">
                <span className="block text-white">Cybersecurity Research</span>
                <span className="block">
                  <span className="text-white">for a Safer </span>
                  <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                    Digital World
                  </span>
                </span>
              </h2>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] text-white/65 leading-relaxed max-w-[460px]">
                We research, experiment and build advanced security technologies
                to address real-world threats and upcoming challenges in cloud,
                AI and modern infrastructure.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#research-focus"
                  className="h-11 px-5 rounded-full bg-gradient-to-r from-[#5B5CE6] via-[#6C63FF] to-[#8B5CF6] hover:brightness-110 text-white text-[13.5px] font-medium inline-flex items-center gap-2 shadow-[0_0_28px_rgba(108,99,255,0.45)] transition-all"
                >
                  Explore Research Areas <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 px-5 rounded-full border border-white/25 hover:border-white/55 bg-[#080C18]/70 hover:bg-white/[0.08] backdrop-blur-md text-white text-[13.5px] font-medium inline-flex items-center gap-2 transition-all"
                >
                  {/* Real GitHub Octocat Icon */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  View on GitHub
                </a>
              </div>
            </div>

            {/* Center Angled Faceted 3D Glass Prism "A" + Floor Reflection */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
              <div className="relative w-72 h-72 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 w-56 h-8 rounded-full bg-gradient-to-r from-sky-500/45 via-indigo-500/40 to-fuchsia-500/50 blur-xl"
                />
                <svg
                  width="260"
                  height="250"
                  viewBox="0 0 260 250"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="relative z-10 drop-shadow-[0_10px_40px_rgba(99,102,241,0.5)]"
                >
                  <defs>
                    <linearGradient id="glassLeftFace" x1="150" y1="20" x2="60" y2="215" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
                      <stop offset="30%" stopColor="#38BDF8" stopOpacity="0.65" />
                      <stop offset="70%" stopColor="#1E3A8A" stopOpacity="0.72" />
                      <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.9" />
                    </linearGradient>
                    <linearGradient id="glassRightFace" x1="150" y1="20" x2="215" y2="215" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.9" />
                      <stop offset="40%" stopColor="#9333EA" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#E879F9" stopOpacity="0.92" />
                    </linearGradient>
                    <linearGradient id="glassInner" x1="100" y1="80" x2="180" y2="210" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0F172A" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.82" />
                    </linearGradient>
                    <linearGradient id="edgeCyan" x1="150" y1="20" x2="48" y2="215" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="60%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </linearGradient>
                    <linearGradient id="edgeViolet" x1="150" y1="20" x2="222" y2="215" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F5D0FE" />
                      <stop offset="50%" stopColor="#A855F7" />
                      <stop offset="100%" stopColor="#E879F9" />
                    </linearGradient>
                  </defs>
                  {/* Angled 3D Left Extrusion */}
                  <path
                    d="M148 22 L42 206 L82 212 L152 72 Z"
                    fill="url(#glassLeftFace)"
                    stroke="url(#edgeCyan)"
                    strokeWidth="2.2"
                  />
                  {/* Dark Faceted Inner Side */}
                  <path
                    d="M148 22 L82 212 L106 202 L158 92 Z"
                    fill="url(#glassInner)"
                    stroke="rgba(186,230,253,0.3)"
                    strokeWidth="1"
                  />
                  {/* Right Glass Leg */}
                  <path
                    d="M148 22 L222 208 L178 214 L138 118 Z"
                    fill="url(#glassRightFace)"
                    stroke="url(#edgeViolet)"
                    strokeWidth="2.2"
                  />
                  {/* Small Inner Triangular Cutout Highlight */}
                  <path
                    d="M144 166 L124 202 L166 202 Z"
                    fill="#3B0764"
                    fillOpacity="0.65"
                    stroke="rgba(192,132,252,0.5)"
                    strokeWidth="1.2"
                  />
                  {/* Outer Crisp Front Edge Specular */}
                  <path
                    d="M148 22 L178 214"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>

            {/* Right 3 Stacked Pillars (Clean Outline Style) */}
            <div className="lg:col-span-3 space-y-6 lg:border-l lg:border-white/15 lg:pl-8">
              {PILLARS.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="flex items-start gap-4">
                    <Icon
                      className="w-6 h-6 text-white/90 shrink-0 mt-0.5"
                      strokeWidth={1.6}
                    />
                    <div>
                      <div className="text-[15.5px] font-semibold text-white">
                        {p.title}
                      </div>
                      <div className="text-[12.5px] text-white/70 mt-0.5">
                        {p.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Middle & Bottom Container */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10 mt-6">
        {/* Our Research Focus Header with Long Horizontal Divider */}
        <div id="research-focus" className="flex items-center gap-5 mb-6">
          <h3 className="text-[20px] font-semibold text-white whitespace-nowrap">
            Our Research Focus
          </h3>
          <span className="hidden sm:block flex-1 h-px bg-white/15" />
          <span className="hidden md:block text-[13px] text-white/60 whitespace-nowrap">
            Key areas where we explore, analyze and innovate in cybersecurity.
          </span>
        </div>

        {/* 6-Card Research Grid with Unique Artwork */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {RESEARCH_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <a
                key={area.title}
                href="#contact"
                className="group rounded-2xl border border-white/12 bg-[#080C18]/90 hover:border-indigo-400/60 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 shadow-lg"
              >
                <CardArtwork type={area.type} />

                <div className="p-4 pt-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <Icon
                      className="w-5 h-5 text-white/85 group-hover:text-sky-300 transition-colors mb-3"
                      strokeWidth={1.65}
                    />
                    <h4 className="text-[14.5px] font-semibold text-white leading-snug">
                      {area.title}
                    </h4>
                    <p className="mt-1.5 text-[11.5px] text-white/55 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <ArrowRight className="w-3.5 h-3.5 text-white/45 group-hover:text-sky-300 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom: Our Research Philosophy Bar with Mountain Peak Silhouette */}
        <div className="relative mt-8 rounded-2xl border border-indigo-400/25 bg-gradient-to-r from-[#090F20] via-[#0B1124] to-[#0D1128] overflow-hidden p-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Snowy Mountain Peak Silhouette on the Right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 480 120"
            preserveAspectRatio="xMaxYMax slice"
            className="pointer-events-none hidden sm:block absolute right-0 bottom-0 h-full w-[420px] opacity-85"
          >
            <defs>
              <linearGradient id="mtnMain" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#334155" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="mtnShadow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#312E81" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#080C18" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {/* Distant Ridge */}
            <path d="M120 120 L215 62 L270 90 L330 46 L480 120 Z" fill="#1E293B" fillOpacity="0.5" />
            {/* Main Peak Lit Slope */}
            <path d="M235 120 L345 24 L365 50 L348 80 L310 120 Z" fill="url(#mtnMain)" />
            {/* Main Peak Shaded Slope */}
            <path d="M345 24 L480 120 L310 120 L348 80 L365 50 Z" fill="url(#mtnShadow)" />
            {/* Snow Ridge Highlight */}
            <path d="M345 24 L318 54 L335 52 L345 38 L355 56 L368 48 Z" fill="#E0F2FE" fillOpacity="0.7" />
          </svg>

          <div className="relative z-10 flex items-center gap-4 shrink-0">
            <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/25 to-violet-500/25 border border-indigo-400/45 flex items-center justify-center text-indigo-200 shadow-[0_0_20px_rgba(129,140,248,0.25)]">
              <Layers className="w-5 h-5" />
            </span>
            <div className="text-[18px] font-semibold text-white">
              Our Research Philosophy
            </div>
          </div>

          <p className="relative z-10 text-[14px] text-white/75 max-w-xl leading-relaxed md:border-l md:border-white/15 md:pl-6">
            Open, practice-driven and impact-focused research that turns ideas
            into practical security solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
