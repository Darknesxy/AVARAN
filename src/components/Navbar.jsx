import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Building2,
  Target,
  Users,
  Briefcase,
  Newspaper,
  Handshake,
} from 'lucide-react';
import AvaranLogo from './AvaranLogo';

const COMPANY_ITEMS = [
  {
    label: 'About AVARAN',
    desc: 'Who we are and what we build',
    href: '#company',
    icon: Building2,
    published: true,
  },
  {
    label: 'Our Mission & Vision',
    desc: 'Our core purpose and direction',
    href: '#/company/mission-vision',
    icon: Target,
    published: true,
  },
  {
    label: 'Leadership & Team',
    desc: 'Executive & engineering leadership',
    href: '#/company/leadership',
    icon: Users,
    published: false,
  },
  {
    label: 'Careers',
    desc: 'Opportunities to build with us',
    href: '#/company/careers',
    icon: Briefcase,
    published: false,
  },
  {
    label: 'News & Updates',
    desc: 'Announcements and releases',
    href: '#/company/news',
    icon: Newspaper,
    published: false,
  },
  {
    label: 'Partners & Collaborations',
    desc: 'Ecosystem & research alliances',
    href: '#/company/partners',
    icon: Handshake,
    published: false,
  },
];

const NAV_ITEMS = [
  { label: 'Products', href: '#products' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Research', href: '#research' },
];

export default function Navbar({ onNavigate }) {
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const openedByHoverRef = useRef(0);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCompanyOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setCompanyOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (!companyOpen) {
      openedByHoverRef.current = Date.now();
    }
    setCompanyOpen(true);
  };

  const handleToggleCompany = () => {
    // If hover just opened the menu right before click, keep it open
    if (companyOpen && Date.now() - openedByHoverRef.current < 350) {
      return;
    }
    setCompanyOpen((prev) => !prev);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setCompanyOpen(false);
    }, 140);
  };

  const handleLink = (e, href) => {
    e.preventDefault();
    setCompanyOpen(false);
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      window.location.hash = href;
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#05070B]/80 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Top-Left: AVARAN Logo */}
          <a
            href="#hero"
            aria-label="AVARAN Home"
            onClick={(e) => handleLink(e, '#hero')}
          >
            <AvaranLogo />
          </a>

          {/* Center: Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {/* Company Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={companyOpen}
                aria-haspopup="menu"
                onClick={handleToggleCompany}
                className={`text-[14px] font-medium inline-flex items-center gap-1.5 py-2 transition-colors cursor-pointer ${
                  companyOpen ? 'text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                Company
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/60 transition-transform duration-200 ${
                    companyOpen ? 'rotate-180 text-sky-400' : ''
                  }`}
                />
              </button>

              {/* Enterprise Dark-Navy Dropdown Panel */}
              <div
                role="menu"
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] transition-all duration-200 ${
                  companyOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
              >
                <div className="rounded-2xl bg-[#070C1B]/96 backdrop-blur-xl border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.75)] p-2.5 overflow-hidden">
                  <div className="px-3 py-2 text-[10.5px] font-mono uppercase tracking-[0.22em] text-sky-400/80 border-b border-white/[0.06] mb-1.5">
                    Company
                  </div>

                  <div className="space-y-0.5">
                    {COMPANY_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          role="menuitem"
                          href={item.href}
                          onClick={(e) => handleLink(e, item.href)}
                          className="group flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-blue-500/10 border border-transparent hover:border-blue-400/20 transition-all"
                        >
                          <span className="mt-0.5 w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-sky-400/40 group-hover:bg-sky-500/15 flex items-center justify-center text-white/70 group-hover:text-sky-300 shrink-0 transition-colors">
                            <Icon className="w-4 h-4" strokeWidth={1.75} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13.5px] font-medium text-white/90 group-hover:text-white transition-colors truncate">
                                {item.label}
                              </span>
                              {!item.published && (
                                <span className="text-[9.5px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/[0.05] text-white/45 shrink-0">
                                  Soon
                                </span>
                              )}
                            </div>
                            <div className="text-[11.5px] text-white/50 group-hover:text-white/65 transition-colors leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="text-[14px] font-medium text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Top-Right: Contact Us */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              onClick={(e) => handleLink(e, '#contact')}
              className="h-10 px-5 rounded-full border border-white/25 hover:border-white/60 bg-white/[0.03] hover:bg-white/[0.08] text-white text-[13.5px] font-medium inline-flex items-center gap-1.5 transition-all"
            >
              Contact Us
              <ArrowUpRight className="w-3.5 h-3.5 text-white/80" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          {!mobileOpen && (
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      {/* Solid Opaque Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[100] bg-[#04060B] text-white p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
              <AvaranLogo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/15 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {/* Mobile Company Accordion */}
              <div className="py-1">
                <button
                  type="button"
                  aria-expanded={mobileCompanyOpen}
                  onClick={() => setMobileCompanyOpen((prev) => !prev)}
                  className="w-full py-3 flex items-center justify-between text-lg font-medium text-white"
                >
                  <span>Company</span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/60 transition-transform duration-200 ${
                      mobileCompanyOpen ? 'rotate-180 text-sky-400' : ''
                    }`}
                  />
                </button>
                {mobileCompanyOpen && (
                  <div className="pb-3 pl-2 space-y-1">
                    {COMPANY_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={(e) => handleLink(e, item.href)}
                          className="flex items-center justify-between gap-3 py-2.5 px-3 rounded-xl hover:bg-white/[0.05] text-white/80 hover:text-white"
                        >
                          <span className="flex items-center gap-3 text-[15px]">
                            <Icon className="w-4 h-4 text-sky-400 shrink-0" />
                            {item.label}
                          </span>
                          {!item.published && (
                            <span className="text-[9.5px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/[0.06] text-white/45">
                              Soon
                            </span>
                          )}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="block py-4 text-lg font-medium text-white/85 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLink(e, '#contact')}
            className="mt-6 w-full py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 text-center text-sm font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            Contact Us <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </>
  );
}
