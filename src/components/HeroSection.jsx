import React from 'react';
import { ArrowUpRight, Play, Cpu, ShieldCheck, Cloud, ArrowDown } from 'lucide-react';
import InfinitySculpture3D from './InfinitySculpture3D';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen lg:h-screen lg:overflow-hidden bg-[#04060B] text-white flex flex-col justify-between overflow-x-hidden pt-20 pb-0"
    >
      {/* Ambient Atmospheric Glow behind the Right Sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[6%] w-[520px] h-[520px] rounded-full bg-blue-600/20 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] right-[16%] w-[300px] h-[300px] rounded-full bg-sky-400/15 blur-[100px]"
      />

      {/* Sweeping Silver-Blue Upper-Right Backdrop Arc & Soft Grounded Terrain */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <radialGradient id="shoulderLight" cx="86%" cy="42%" r="32%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#04060B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="terrainSlope" x1="50%" y1="45%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#020408" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M900 470 Q1190 420 1440 240 L1440 520 Z"
          fill="url(#shoulderLight)"
        />
        <path
          d="M640 860 Q1080 680 1440 540 L1440 900 L640 900 Z"
          fill="url(#terrainSlope)"
        />
      </svg>

      {/* Main 2-Column Hero Content */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 lg:px-10 my-auto py-2 lg:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 relative">
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
                Independent Technology Company
              </span>
              <span className="h-px w-20 bg-white/30" />
            </div>

            {/* Headline + Subtle Vertical Blue Accent Line */}
            <div className="relative pl-5 border-l border-blue-400/50">
              <h1 className="text-[38px] sm:text-[50px] lg:text-[56px] xl:text-[60px] font-semibold tracking-[-0.025em] leading-[1.08]">
                <span className="block text-white">Engineering Intelligence.</span>
                <span className="block bg-gradient-to-r from-[#7CB5FF] via-[#5A9BFF] to-[#3B82F6] bg-clip-text text-transparent">
                  Securing Tomorrow.
                </span>
              </h1>

              <p className="mt-5 text-[15px] sm:text-[17px] text-white/65 max-w-[440px] leading-[1.6]">
                Building intelligent software and security solutions for an
                evolving digital world.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#company"
                className="h-12 px-6 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white text-[14px] font-medium inline-flex items-center gap-2 shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all"
              >
                Explore AVARAN
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#products"
                className="h-12 px-5 rounded-xl border border-white/20 hover:border-blue-400/60 bg-white/[0.03] hover:bg-white/[0.07] text-white text-[14px] font-medium inline-flex items-center gap-2 transition-all"
              >
                Explore DRISHTI
                <ArrowUpRight className="w-4 h-4 text-sky-400" />
              </a>
            </div>

            {/* Bottom Capability Labels (no dangling dividers on mobile wrap) */}
            <div className="mt-9 lg:mt-11 pt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2.5 text-[13px] text-white/80">
                <Cpu className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Artificial Intelligence</span>
              </div>
              <span className="hidden sm:block h-4 w-px bg-white/15" aria-hidden="true" />
              <div className="flex items-center gap-2.5 text-[13px] text-white/80">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Cybersecurity</span>
              </div>
              <span className="hidden sm:block h-4 w-px bg-white/15" aria-hidden="true" />
              <div className="flex items-center gap-2.5 text-[13px] text-white/80">
                <Cloud className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Cloud Security</span>
              </div>
            </div>
          </div>

          {/* Right Column: Real-Time Smooth Glass-Chrome 3D Infinity Ribbon */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <InfinitySculpture3D />
          </div>
        </div>
      </div>

      {/* Bottom Curved Horizon Glow & Scroll Indicator */}
      <div className="relative z-10 w-full flex flex-col items-center justify-end pt-10 pb-5">
        {/* Soft atmospheric radial glow centered cleanly on the arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-[560px] max-w-[90vw] h-32 rounded-[100%] bg-blue-600/20 blur-[60px]"
        />

        {/* Crisp SVG curved horizon line + dark foreground */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 w-full h-24 sm:h-32"
        >
          <defs>
            <linearGradient id="horizonStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="22%" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#E0F2FE" stopOpacity="1" />
              <stop offset="78%" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,120 L0,108 Q720,4 1440,108 L1440,120 Z" fill="#04060B" />
          <path
            d="M0,108 Q720,4 1440,108"
            fill="none"
            stroke="url(#horizonStroke)"
            strokeWidth="2.4"
          />
        </svg>

        <a
          href="#company"
          className="relative z-10 flex flex-col items-center text-white/65 hover:text-white transition-colors"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.3em]">
            Scroll
          </span>
          <ArrowDown className="w-3.5 h-3.5 mt-1 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
