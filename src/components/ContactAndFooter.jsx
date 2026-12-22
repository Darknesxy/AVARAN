import React, { useState } from 'react';
import {
  Mail,
  Calendar,
  Users,
  Headphones,
  ArrowRight,
  Send,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Zap,
  ChevronDown,
} from 'lucide-react';
import AvaranLogo from './AvaranLogo';

const CONTACT_CARDS = [
  {
    icon: Mail,
    title: 'Email Us',
    desc: 'Reach out for queries, partnerships or support.',
    inquiry: 'General Inquiry',
    accent: 'from-sky-500/20 to-indigo-500/20 border-sky-400/40 text-sky-300',
  },
  {
    icon: Calendar,
    title: 'Book a Meeting',
    desc: 'Schedule a call with our team.',
    inquiry: 'DRISHTI Demo / Meeting',
    accent: 'from-indigo-500/20 to-violet-500/20 border-indigo-400/40 text-indigo-300',
  },
  {
    icon: Users,
    title: 'Partnerships',
    desc: 'Collaborate on research, products or solutions.',
    inquiry: 'Partnerships',
    accent: 'from-violet-500/20 to-fuchsia-500/20 border-violet-400/40 text-violet-300',
  },
  {
    icon: Headphones,
    title: 'Support',
    desc: 'Get help with our products and platform.',
    inquiry: 'Support',
    accent: 'from-fuchsia-500/20 to-purple-500/20 border-fuchsia-400/40 text-fuchsia-300',
  },
];

function SubtleGlobeBackdrop() {
  const dots = [];
  const cx = 220;
  const cy = 220;
  const r = 175;
  for (let row = -12; row <= 12; row++) {
    const lat = (row / 13) * (Math.PI / 2);
    const ringR = Math.cos(lat) * r;
    const y = cy + Math.sin(lat) * r;
    const count = Math.max(4, Math.floor(Math.cos(lat) * 38));
    for (let col = 0; col < count; col++) {
      const lon = (col / count) * Math.PI * 2;
      const z = Math.sin(lon);
      if (z < -0.15) continue;
      const x = cx + Math.cos(lon) * ringR;
      const op = 0.14 + (z + 0.15) * 0.42;
      const isPurple = x > cx + 20 || y < cy - 40;
      dots.push({
        x,
        y,
        op: Math.min(0.75, op),
        color: isPurple ? '#C084FC' : '#38BDF8',
        size: 1.0 + z * 0.7,
      });
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 440 440"
      className="pointer-events-none hidden lg:block absolute -top-32 right-0 w-[440px] h-[440px] opacity-90"
    >
      <defs>
        <radialGradient id="contactGlobeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#04060E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="220" cy="220" r="205" fill="url(#contactGlobeGlow)" />
      <ellipse
        cx="220"
        cy="220"
        rx="208"
        ry="76"
        fill="none"
        stroke="rgba(168,85,247,0.3)"
        strokeWidth="1"
        transform="rotate(-22 220 220)"
      />
      <ellipse
        cx="220"
        cy="220"
        rx="196"
        ry="64"
        fill="none"
        stroke="rgba(56,189,248,0.28)"
        strokeWidth="1"
        transform="rotate(18 220 220)"
      />
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.size}
          fill={d.color}
          fillOpacity={d.op}
        />
      ))}
    </svg>
  );
}

export default function ContactAndFooter() {
  const [submitted, setSubmitted] = useState(false);
  const [inquiryType, setInquiryType] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20 relative bg-[#04060E] text-white pt-20 lg:pt-24 pb-10 overflow-hidden border-t border-white/[0.06]"
      >
        {/* Ambient Bottom Waves Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-[420px] h-[220px] rounded-full bg-indigo-600/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[460px] h-[220px] rounded-full bg-blue-600/18 blur-[130px]"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 lg:px-10">
          {/* Top 2-Column Contact Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Column: Heading + 4 Action Cards */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-8 bg-indigo-400/70" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/80">
                  Get in Touch
                </span>
              </div>

              <h2 className="text-[36px] sm:text-[44px] lg:text-[48px] font-semibold tracking-[-0.025em] leading-[1.1]">
                <span className="block text-white">Let&apos;s Build a More</span>
                <span className="block">
                  <span className="text-white">Secure </span>
                  <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                    Digital World
                  </span>
                </span>
              </h2>

              <p className="mt-4 text-[15px] text-white/65 leading-relaxed max-w-[440px]">
                Have a question, collaboration idea or a security challenge?
                We&apos;d love to hear from you.
              </p>

              {/* 4 Action Cards */}
              <div className="mt-8 space-y-3.5">
                {CONTACT_CARDS.map((card) => {
                  const Icon = card.icon;
                  const isSelected = inquiryType === card.inquiry;
                  return (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => setInquiryType(card.inquiry)}
                      className={`group w-full text-left rounded-2xl border p-4 flex items-center justify-between gap-4 transition-all cursor-pointer backdrop-blur-md ${
                        isSelected
                          ? 'bg-indigo-500/15 border-sky-400/60 shadow-[0_0_24px_rgba(56,189,248,0.18)]'
                          : 'bg-[#080E1E]/85 border-sky-500/20 hover:border-indigo-400/50 hover:bg-[#0B1328]/90'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br border flex items-center justify-center shrink-0 ${card.accent}`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </span>
                        <div>
                          <div className="text-[15.5px] font-semibold text-white">
                            {card.title}
                          </div>
                          <div className="text-[12.5px] text-white/60 mt-0.5">
                            {card.desc}
                          </div>
                        </div>
                      </div>

                      <span className="w-8 h-8 rounded-lg border border-white/20 group-hover:border-sky-400/60 group-hover:bg-sky-500/10 flex items-center justify-center text-white/70 group-hover:text-white transition-all shrink-0">
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Cyber Globe Backdrop + Gradient-Bordered Form Card */}
            <div className="lg:col-span-7 relative lg:pt-16">
              <SubtleGlobeBackdrop />

              {/* Gradient-Border Outer Shell */}
              <div className="relative z-10 rounded-3xl p-[1px] bg-gradient-to-br from-sky-400/55 via-indigo-500/40 to-fuchsia-500/60 shadow-[0_20px_70px_rgba(15,23,42,0.75)]">
                <div className="rounded-[23px] bg-[#070B18]/92 backdrop-blur-xl p-7 sm:p-9">
                  <h3 className="text-[24px] sm:text-[26px] font-semibold text-white tracking-tight">
                    Send Us a Message
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-white/60">
                    Fill out the form and our team will get back to you soon.
                  </p>

                  {submitted ? (
                    <div className="py-12 text-center space-y-4">
                      <CheckCircle2 className="w-12 h-12 text-sky-400 mx-auto" />
                      <h4 className="text-xl font-semibold text-white">
                        Message Sent Successfully
                      </h4>
                      <p className="text-sm text-white/65 max-w-sm mx-auto">
                        Thank you for reaching out to AVARAN. Our team will get
                        back to you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setInquiryType('');
                        }}
                        className="mt-2 h-10 px-5 rounded-full border border-white/25 hover:border-sky-400/60 bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-medium transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      {/* Row 1 */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[12px] font-medium text-white/85 mb-1.5">
                            Full Name <span className="text-rose-400">*</span>
                          </label>
                          <input
                            required
                            type="text"
                            placeholder="Enter your name"
                            className="w-full h-11 px-4 rounded-xl bg-[#0D1428]/90 border border-white/15 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-sky-400 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-[12px] font-medium text-white/85 mb-1.5">
                            Email Address <span className="text-rose-400">*</span>
                          </label>
                          <input
                            required
                            type="email"
                            placeholder="you@example.com"
                            className="w-full h-11 px-4 rounded-xl bg-[#0D1428]/90 border border-white/15 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-sky-400 transition-colors"
                          />
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                        <div>
                          <label className="block text-[12px] leading-4 font-medium text-white/85 mb-1.5">
                            Organization (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="Your organization"
                            className="w-full h-11 px-4 rounded-xl bg-[#0D1428]/90 border border-white/15 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-sky-400 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-[12px] leading-4 font-medium text-white/85 mb-1.5">
                            Inquiry Type <span className="text-rose-400">*</span>
                          </label>
                          <div className="relative">
                            <select
                              required
                              value={inquiryType}
                              onChange={(e) => setInquiryType(e.target.value)}
                              style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                              className={`w-full h-11 pl-4 pr-10 rounded-xl bg-[#0D1428]/90 border border-white/15 text-[13.5px] leading-normal focus:outline-none focus:border-sky-400 transition-colors cursor-pointer ${
                                inquiryType ? 'text-white' : 'text-white/40'
                              }`}
                            >
                              <option value="" disabled className="bg-[#080C18] text-white/50">
                                Select an option
                              </option>
                              <option value="General Inquiry" className="bg-[#080C18] text-white">
                                General Inquiry
                              </option>
                              <option value="DRISHTI Demo / Meeting" className="bg-[#080C18] text-white">
                                DRISHTI Demo / Meeting
                              </option>
                              <option value="Partnerships" className="bg-[#080C18] text-white">
                                Partnerships
                              </option>
                              <option value="Support" className="bg-[#080C18] text-white">
                                Support
                              </option>
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                          </div>
                        </div>
                      </div>

                      {/* Row 3 */}
                      <div>
                        <label className="block text-[12px] font-medium text-white/85 mb-1.5">
                          Message <span className="text-rose-400">*</span>
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Tell us about your requirement, idea or question..."
                          className="w-full p-4 rounded-xl bg-[#0D1428]/90 border border-white/15 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-sky-400 transition-colors resize-none"
                        />
                      </div>

                      {/* Compact Gradient Submit Button */}
                      <div className="pt-1">
                        <button
                          type="submit"
                          className="h-11 px-7 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#3B82F6] hover:brightness-110 text-white text-[13.5px] font-medium inline-flex items-center gap-2 shadow-[0_0_24px_rgba(99,102,241,0.45)] transition-all cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Send Message
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Gradient-Bordered Info Strip Bar */}
          <div className="mt-14 rounded-2xl p-[1px] bg-gradient-to-r from-sky-400/45 via-indigo-500/35 to-fuchsia-500/45">
            <div className="rounded-[15px] bg-[#070C1B]/95 backdrop-blur-md px-6 sm:px-10 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-center">
              {/* Col 1: Brand */}
              <div className="flex items-center">
                <AvaranLogo />
              </div>

              {/* Col 2: Location */}
              <div className="flex items-center gap-3.5 lg:border-l lg:border-white/15 lg:pl-7">
                <span className="w-10 h-10 rounded-full bg-indigo-500/10 border border-sky-400/30 flex items-center justify-center text-sky-300 shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[14px] font-semibold text-white">
                    Jaipur, Rajasthan
                  </div>
                  <div className="text-[12px] text-white/55">India</div>
                </div>
              </div>

              {/* Col 3: Security First */}
              <div className="flex items-center gap-3.5 lg:border-l lg:border-white/15 lg:pl-7">
                <span className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[14px] font-semibold text-white">
                    Security First
                  </div>
                  <div className="text-[12px] text-white/55">
                    In everything we build
                  </div>
                </div>
              </div>

              {/* Col 4: Quick Response */}
              <div className="flex items-center gap-3.5 lg:border-l lg:border-white/15 lg:pl-7">
                <span className="w-10 h-10 rounded-full bg-violet-500/10 border border-violet-400/35 flex items-center justify-center text-violet-300 shrink-0">
                  <Zap className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[14px] font-semibold text-white">
                    Quick Response
                  </div>
                  <div className="text-[12px] text-white/55">
                    We value your time
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <span>© {new Date().getFullYear()} AVARAN®. All rights reserved.</span>
              <span className="hidden sm:inline text-white/20">•</span>
              <a
                href="mailto:contact@avaran.tech"
                className="text-sky-400/80 hover:text-sky-300 transition-colors"
              >
                contact@avaran.tech
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <a href="#company" className="hover:text-white transition-colors">
                Company
              </a>
              <a href="#products" className="hover:text-white transition-colors">
                Products
              </a>
              <a href="#solutions" className="hover:text-white transition-colors">
                Solutions
              </a>
              <a href="#research" className="hover:text-white transition-colors">
                Research
              </a>
              <span className="hidden sm:inline text-white/20">|</span>
              <a href="#contact" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Disclosure
              </a>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
