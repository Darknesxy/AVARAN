import React from 'react';

export default function AvaranLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Metallic Chrome-Blue "A" Prism + Orbital Swoosh */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="avaranSilver" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="avaranBlue" x1="28" y1="24" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="60%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <linearGradient id="avaranSwoosh" x1="8" y1="48" x2="56" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="40%" stopColor="#60A5FA" />
            <stop offset="75%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Left leg of A */}
        <path d="M32 8L10 54H21L32 28V8Z" fill="url(#avaranSilver)" />
        {/* Right leg of A with blue glow */}
        <path d="M32 8L54 54H43L32 28V8Z" fill="url(#avaranBlue)" />
        {/* Inner shadow */}
        <path d="M32 28L23 48H41L32 28Z" fill="#05070B" fillOpacity="0.65" />
        {/* Orbital blue-white swoosh */}
        <path
          d="M8 44C18 32 42 26 56 30"
          stroke="url(#avaranSwoosh)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      {/* AVARAN® Wordmark */}
      <span className="text-[19px] font-semibold tracking-[0.18em] text-white flex items-start">
        AVARAN
        <span className="text-[9px] font-normal tracking-normal text-white/70 ml-0.5 mt-0.5">
          ®
        </span>
      </span>
    </div>
  );
}
