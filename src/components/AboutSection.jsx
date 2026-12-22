import React from 'react';
import { ArrowUpRight, Target, Cpu, ShieldCheck, Cloud } from 'lucide-react';
import AvaranLogo from './AvaranLogo';

const FOCUS_ITEMS = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence',
    desc: 'Intelligent systems that solve real problems.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    desc: 'Security solutions that protect what matters.',
  },
  {
    icon: Cloud,
    title: 'Cloud Security',
    desc: 'Scalable, secure and reliable cloud infrastructure.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="company"
      className="relative bg-[#05070B] text-white py-20 lg:py-28 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Subtle ambient blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[480px] h-[480px] rounded-full bg-blue-600/10 blur-[150px]"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Top 2-Column About Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5 mb-6">
              <span className="h-px w-8 bg-white/35" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
                About AVARAN
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-semibold tracking-[-0.025em] leading-[1.12]">
              <span className="block text-white">A Technology Company</span>
              <span className="block">
                <span className="text-white">Building a </span>
                <span className="bg-gradient-to-r from-indigo-300 via-blue-400 to-sky-300 bg-clip-text text-transparent">
                  Safer,
                </span>
              </span>
              <span className="block">
                <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Smarter
                </span>
                <span className="text-white"> Digital World.</span>
              </span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-[16.5px] text-white/65 max-w-[490px] leading-[1.65]">
              AVARAN builds intelligent software, security solutions, and
              cloud-native systems to solve real-world digital challenges and
              create a more resilient digital future.
            </p>

            {/* Primary CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="h-12 px-6 rounded-xl bg-gradient-to-r from-[#E2E8F0] via-[#DBEAFE] to-[#BFDBFE] hover:from-white hover:to-[#DBEAFE] text-[#05070B] text-[14px] font-semibold inline-flex items-center gap-2 transition-all shadow-lg"
              >
                Explore Products
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Approved AVARAN Digital Ecosystem Visual */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#080C16] shadow-2xl aspect-[16/10]">
              <img
                src={`${import.meta.env.BASE_URL}about-avaran.jpg`}
                alt="AVARAN Digital Ecosystem and Mission"
                className="w-full h-full object-cover brightness-105 contrast-105"
              />
            </div>
          </div>
        </div>

        {/* Bottom Capability Section: OUR FOCUS — What We Build */}
        <div className="mt-20 pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10 items-start">
          {/* Col 1: Heading */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
                Our Focus
              </span>
              <span className="h-px w-12 bg-white/20" />
            </div>
            <h3 className="text-[28px] sm:text-[32px] font-semibold tracking-tight leading-[1.12] bg-gradient-to-r from-indigo-300 via-blue-400 to-sky-300 bg-clip-text text-transparent">
              What We
              <br />
              Build
            </h3>
          </div>

          {/* Cols 2-4: 3 Focus Pillars */}
          {FOCUS_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="lg:border-l lg:border-white/10 lg:pl-9 space-y-2.5"
              >
                <Icon className="w-6 h-6 text-sky-400" strokeWidth={1.75} />
                <h4 className="text-[16px] font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-[13.5px] text-white/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
