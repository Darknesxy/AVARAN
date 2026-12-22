import React, { useState } from 'react';
import { Plus, X, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import ParticleEmblem from './ParticleEmblem';

const FAQS = [
  {
    q: 'What is AVARAN and how does DRISHTI fit in?',
    a: 'AVARAN is our security engineering company. DRISHTI is our flagship Configuration Risk Review Workspace focused on deterministic AWS IAM policy JSON review.',
    cat: 'Product',
  },
  {
    q: 'Does DRISHTI store our AWS IAM policy files?',
    a: 'No. Raw config retention is OFF by default and enforced at the engine level. Only scan metadata and rule-matched evidence are retained.',
    cat: 'Privacy',
  },
  {
    q: 'Why deterministic rules instead of AI risk scores?',
    a: 'AI can hallucinate or give inconsistent results. Deterministic rules guarantee that the same policy input always produces the exact same, auditable findings.',
    cat: 'Product',
  },
  {
    q: 'Does DRISHTI automatically modify our AWS permissions?',
    a: 'Never. DRISHTI is a human-in-the-loop review tool — it surfaces evidence-linked findings so your engineers make the final decision.',
    cat: 'Privacy',
  },
  {
    q: 'Can we integrate AVARAN into our CI/CD pipeline?',
    a: 'Yes, API and CLI support are on our active roadmap so teams can run deterministic IAM checks before deployment.',
    cat: 'Integrations',
  },
  {
    q: 'How can we book a demo or request custom rulesets?',
    a: 'Use the Contact & Demo form below to schedule a walkthrough of DRISHTI or discuss custom enterprise rulesets.',
    cat: 'Commercial',
  },
];

const CATEGORIES = ['All', 'Product', 'Privacy', 'Integrations', 'Commercial'];

export default function FaqAndContact({ contactMode, setContactMode }) {
  const [activeCat, setActiveCat] = useState('All');
  const [openIndex, setOpenIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const filtered =
    activeCat === 'All' ? FAQS : FAQS.filter((f) => f.cat === activeCat);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      {/* FAQ Section (Light) */}
      <section
        id="faq"
        data-theme="light"
        className="bg-[#F8F8F6] text-[#111827] py-20 sm:py-28 border-b border-black/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
              Have questions? <span className="text-gray-500">Find answers.</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => {
              const pressed = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => {
                    setActiveCat(cat);
                    setOpenIndex(0);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    pressed
                      ? 'bg-[#111827] text-white'
                      : 'bg-white border border-black/10 text-gray-600 hover:text-black'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Single-open Accordion */}
          <div className="bg-white rounded-2xl border border-black/10 divide-y divide-black/10 shadow-sm">
            {filtered.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="px-6 py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="font-medium text-base text-gray-900">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact / Demo Section (Midnight Navy -> Dark) */}
      <section
        id="contact"
        className="bg-gradient-to-b from-[#051326] to-[#08080A] text-white py-20 sm:py-28 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              GET IN TOUCH
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]">
              See AVARAN &amp; DRISHTI in action.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
              Book a live walkthrough of DRISHTI, or reach out to our
              engineering team for custom deterministic rulesets and enterprise
              deployments.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white text-[#111827] rounded-2xl p-6 sm:p-8 shadow-2xl">
              {/* Segmented Toggle */}
              <div className="inline-flex p-1 rounded-full bg-gray-100 mb-6">
                <button
                  type="button"
                  onClick={() => setContactMode('demo')}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    contactMode === 'demo'
                      ? 'bg-[#111827] text-white'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  Book a demo
                </button>
                <button
                  type="button"
                  onClick={() => setContactMode('sales')}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    contactMode === 'sales'
                      ? 'bg-[#111827] text-white'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  Talk to sales
                </button>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <div className="text-lg font-semibold">Request received!</div>
                  <p className="text-sm text-gray-600">
                    The AVARAN team will reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Full name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Alex Rivera"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Work email
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      {contactMode === 'demo'
                        ? 'What would you like to review in DRISHTI?'
                        : 'How can AVARAN help your team?'}
                    </label>
                    <textarea
                      rows={3}
                      placeholder="AWS IAM policy review, custom rulesets, CI/CD integration..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#111827] hover:bg-black text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {contactMode === 'demo' ? 'Book a demo' : 'Send to sales'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Dark) */}
      <footer className="bg-[#08080A] text-white pt-16 pb-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 font-semibold text-base mb-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                AVARAN
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Deterministic cloud security &amp; configuration risk review.
              </p>
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                Product
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#bento" className="hover:text-white">
                    DRISHTI Workspace
                  </a>
                </li>
                <li>
                  <a href="#policy" className="hover:text-white">
                    Rule Engine
                  </a>
                </li>
                <li>
                  <a href="#virtual-file" className="hover:text-white">
                    Virtual Risk File
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                Solutions
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#use-cases" className="hover:text-white">
                    Cloud Security
                  </a>
                </li>
                <li>
                  <a href="#use-cases" className="hover:text-white">
                    Platform &amp; DevOps
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="hover:text-white">
                    Before vs After
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                Company
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#faq" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Book a Demo
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Contact Sales
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <span>© {new Date().getFullYear()} AVARAN. All rights reserved.</span>
            <span>DRISHTI • Zero-Retention Security</span>
          </div>

          <div className="mt-8 flex justify-center opacity-75">
            <ParticleEmblem letter="A" width={260} height={180} />
          </div>
        </div>
      </footer>
    </>
  );
}
