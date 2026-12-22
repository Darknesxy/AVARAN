import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import SolutionsSection from './components/SolutionsSection';
import ResearchSection from './components/ResearchSection';
import ContactAndFooter from './components/ContactAndFooter';
import CompanyPage from './components/CompanyPage';
import CyberToolsBackdrop from './components/CyberToolsBackdrop';

function getCompanySlugFromHash(hash) {
  if (hash && hash.startsWith('#/company/')) {
    return hash.replace('#/company/', '').trim();
  }
  return null;
}

export default function App() {
  const [companySlug, setCompanySlug] = useState(() =>
    getCompanySlugFromHash(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      setCompanySlug(getCompanySlugFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (target) => {
    const href = typeof target === 'string' ? target : '#hero';
    if (href.startsWith('#/company/')) {
      window.location.hash = href;
      setCompanySlug(getCompanySlugFromHash(href));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const wasSubPage = companySlug !== null;
    setCompanySlug(null);
    window.location.hash = href;

    // Wait a tick for homepage sections to mount if coming from a sub-page
    setTimeout(
      () => {
        if (href === '#hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      },
      wasSubPage ? 40 : 0
    );
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-white relative">
      <CyberToolsBackdrop />
      <Navbar onNavigate={handleNavigate} />
      <main className="relative z-10">
        {companySlug ? (
          <CompanyPage
            slug={companySlug}
            onBackHome={(target = '#hero') => handleNavigate(target)}
          />
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <ProductsSection />
            <SolutionsSection />
            <ResearchSection />
            <ContactAndFooter />
          </>
        )}
      </main>
    </div>
  );
}
