import React from 'react';

const TOOL_LOGOS = {
  nmap: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-8 h-8">
      <path d="M3 18C7.5 11.5 12.8 8.5 18 8.5C23.2 8.5 28.5 11.5 33 18C28.5 24.5 23.2 27.5 18 27.5C12.8 27.5 7.5 24.5 3 18Z" />
      <circle cx="18" cy="18" r="5.5" />
      <circle cx="18" cy="18" r="2" fill="currentColor" stroke="none" />
      <line x1="18" y1="8.5" x2="18" y2="12.5" />
      <line x1="18" y1="23.5" x2="18" y2="27.5" />
    </svg>
  ),
  wireshark: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M5 24H12C13 15 17 10 24 8C21 13.5 21 19 23.5 24H31" />
      <path d="M5 28H31" strokeOpacity="0.45" />
    </svg>
  ),
  burp: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="w-8 h-8">
      <path d="M18 4L10 13H17L10 22H18V32L26 23H19L26 14H18V4Z" />
    </svg>
  ),
  metasploit: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="w-8 h-8">
      <path d="M18 4L30 9V18C30 25 24.8 30 18 32C11.2 30 6 25 6 18V9L18 4Z" />
      <path d="M12.5 22.5V13.5L18 19L23.5 13.5V22.5" strokeLinecap="round" />
    </svg>
  ),
  owasp: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-8 h-8">
      <polygon points="18,4 30,11 30,25 18,32 6,25 6,11" />
      <circle cx="18" cy="18" r="5" />
      <line x1="18" y1="9" x2="18" y2="13" />
      <line x1="18" y1="23" x2="18" y2="27" />
    </svg>
  ),
  vault: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="w-8 h-8">
      <path d="M5 7H31L18 31L5 7Z" />
      <circle cx="18" cy="14" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="21.5" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="18" cy="18" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  ),
  terminal: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <rect x="4" y="7" width="28" height="22" rx="4" />
      <path d="M11 14L16 18L11 22" />
      <line x1="19" y1="22" x2="25" y2="22" />
    </svg>
  ),
  radar: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <circle cx="18" cy="18" r="13" strokeOpacity="0.65" />
      <circle cx="18" cy="18" r="8" strokeOpacity="0.55" />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" stroke="none" />
      <line x1="18" y1="18" x2="27" y2="9" strokeWidth="1.8" />
    </svg>
  ),
  cloudLock: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="w-8 h-8">
      <path d="M10 26H26C29.3 26 32 23.5 32 20.4C32 17.6 29.8 15.3 27 14.9C26.2 10.7 22.5 7.5 18 7.5C13.8 7.5 10.2 10.3 9.2 14.2C6.2 14.7 4 17.2 4 20.2C4 23.4 6.7 26 10 26Z" />
      <rect x="14.5" y="17.5" width="7" height="5.5" rx="1.2" />
      <path d="M16 17.5V15.8C16 14.7 16.9 13.8 18 13.8C19.1 13.8 20 14.7 20 15.8V17.5" />
    </svg>
  ),
  fingerprint: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-8 h-8">
      <path d="M18 6C11.9 6 7 10.9 7 17" />
      <path d="M29 17C29 10.9 24.1 6 18 6" strokeOpacity="0.65" />
      <path d="M11 17C11 13.1 14.1 10 18 10C21.9 10 25 13.1 25 17C25 22.5 23.5 26 21 29.5" />
      <path d="M15 17C15 15.3 16.3 14 18 14C19.7 14 21 15.3 21 17C21 21 19.8 24.5 17.5 28" />
      <path d="M11 21C11 24 10.2 26.5 9 28.5" strokeOpacity="0.65" />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <circle cx="18" cy="8" r="3" />
      <circle cx="8" cy="26" r="3" />
      <circle cx="28" cy="26" r="3" />
      <circle cx="18" cy="20" r="2.2" fill="currentColor" stroke="none" />
      <line x1="18" y1="11" x2="18" y2="18" />
      <line x1="16.2" y1="21.2" x2="10.4" y2="24.6" />
      <line x1="19.8" y1="21.2" x2="25.6" y2="24.6" />
    </svg>
  ),
  key: (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <circle cx="12.5" cy="18" r="6" />
      <circle cx="12.5" cy="18" r="1.5" fill="currentColor" stroke="none" />
      <path d="M18.5 18H31V22.5" />
      <line x1="26" y1="18" x2="26" y2="22" />
    </svg>
  ),
};

const ROWS = [
  {
    items: ['nmap', 'wireshark', 'burp', 'metasploit', 'owasp', 'vault'],
    direction: 'left',
    duration: '64s',
    top: '15%',
  },
  {
    items: ['cloudLock', 'radar', 'fingerprint', 'terminal', 'network', 'key'],
    direction: 'right',
    duration: '78s',
    top: '46%',
  },
  {
    items: ['owasp', 'nmap', 'terminal', 'wireshark', 'metasploit', 'vault'],
    direction: 'left',
    duration: '72s',
    top: '76%',
  },
];

export default function CyberToolsBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[20] overflow-hidden select-none"
    >
      {ROWS.map((row) => (
        <div
          key={row.top}
          style={{ top: row.top }}
          className="absolute left-0 right-0 flex overflow-hidden"
        >
          <div
            style={{
              animationName:
                row.direction === 'left'
                  ? 'avaran-drift-left'
                  : 'avaran-drift-right',
              animationDuration: row.duration,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
            }}
            className="flex shrink-0 items-center gap-36 pr-36 will-change-transform"
          >
            {[...row.items, ...row.items].map((key, i) => (
              <span
                key={`${key}-${i}`}
                className="text-sky-300/[0.085] drop-shadow-[0_0_12px_rgba(56,189,248,0.08)]"
              >
                {TOOL_LOGOS[key]}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
