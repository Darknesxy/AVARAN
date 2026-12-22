import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function FloatingBar({ onBookDemo, onContactSales }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const nearBottom = scrollY + winHeight > docHeight - 600;
      setVisible(scrollY > 380 && !nearBottom);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center gap-2 px-2.5 py-2 rounded-full bg-[#111215]/95 border border-white/15 shadow-2xl backdrop-blur-md">
        <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xs font-bold text-emerald-400">
          A
        </div>
        <button
          type="button"
          onClick={onContactSales}
          className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-gray-300 hover:text-white transition-colors cursor-pointer"
        >
          Contact sales
        </button>
        <button
          type="button"
          onClick={onBookDemo}
          className="px-4 py-1.5 rounded-full bg-white text-[#08080A] hover:bg-gray-200 text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          Book a demo <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
