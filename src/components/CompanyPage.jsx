import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Target,
  Users,
  Briefcase,
  Newspaper,
  Handshake,
  Clock,
} from 'lucide-react';

const PAGE_META = {
  'mission-vision': {
    eyebrow: 'Company • Mission & Vision',
    title: 'Our Mission & Vision',
    icon: Target,
    published: true,
    body: 'Build trusted, intelligent and secure digital solutions for an evolving world.',
    sub: 'AVARAN is an independent technology company focused on intelligent software, deterministic security review, and cloud-native resilience.',
  },
  leadership: {
    eyebrow: 'Company • Unpublished',
    title: 'Leadership & Team',
    icon: Users,
    published: false,
    body: 'This page is currently unpublished and will be updated once verified leadership profiles are ready to share.',
    sub: 'No placeholder or fictional team members are listed.',
  },
  careers: {
    eyebrow: 'Company • Unpublished',
    title: 'Careers at AVARAN',
    icon: Briefcase,
    published: false,
    body: 'Open roles are not published yet. Reach out directly if you are interested in working on cybersecurity, AI, or cloud engineering.',
    sub: 'No active public job postings at this time.',
  },
  news: {
    eyebrow: 'Company • Unpublished',
    title: 'News & Updates',
    icon: Newspaper,
    published: false,
    body: 'Official announcements and research updates will appear here as they are published.',
    sub: 'No press releases or announcements published yet.',
  },
  partners: {
    eyebrow: 'Company • Unpublished',
    title: 'Partners & Collaborations',
    icon: Handshake,
    published: false,
    body: 'Partner and collaboration listings are currently unavailable and will be published once formally announced.',
    sub: 'For collaboration inquiries, contact our team directly.',
  },
};

export default function CompanyPage({ slug, onBackHome }) {
  const page = PAGE_META[slug];
  if (!page) return null;

  const Icon = page.icon;

  return (
    <section className="min-h-screen bg-[#04060B] text-white pt-32 pb-24 px-6 lg:px-10 relative overflow-hidden">
      {/* Subtle Ambient Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[560px] h-[320px] rounded-full bg-blue-600/15 blur-[150px]"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <button
          type="button"
          onClick={() => onBackHome('#hero')}
          className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="rounded-3xl border border-white/12 bg-[#070C1B]/90 backdrop-blur-xl p-8 sm:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
            <span className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400">
              <Icon className="w-6 h-6" strokeWidth={1.75} />
            </span>

            {!page.published && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 text-[11px] font-mono uppercase tracking-wider text-white/65">
                <Clock className="w-3 h-3 text-sky-400" />
                Coming Soon
              </span>
            )}
          </div>

          <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-sky-400 mb-3">
            {page.eyebrow}
          </div>

          <h1 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-white">
            {page.title}
          </h1>

          <p className="mt-5 text-[16px] sm:text-[17px] text-white/80 leading-relaxed">
            {page.body}
          </p>

          <p className="mt-3 text-sm text-white/50 leading-relaxed">
            {page.sub}
          </p>

          <div className="mt-9 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onBackHome('#hero')}
              className="h-11 px-5 rounded-full border border-white/20 hover:border-white/45 bg-white/[0.03] hover:bg-white/[0.07] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Homepage
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('#contact');
              }}
              className="h-11 px-5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-500 hover:to-sky-500 text-white text-sm font-medium inline-flex items-center gap-1.5 transition-all"
            >
              Contact Us
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
