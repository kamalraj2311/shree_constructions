import { useState } from 'react';

const FALLBACK_SVGS = {
  cement: (
    <svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g-cement" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g-cement)" />
      <rect x="60" y="70" width="90" height="110" rx="10" fill="#d97706" opacity="0.85" />
      <rect x="160" y="55" width="90" height="125" rx="10" fill="#f59e0b" opacity="0.9" />
      <circle cx="310" cy="125" r="48" fill="#94a3b8" opacity="0.3" />
      <path d="M270 155 Q310 95 350 155 Z" fill="#cbd5e1" opacity="0.45" />
    </svg>
  ),
  steel: (
    <svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g-steel)" />
      <g stroke="#60a5fa" strokeWidth="8" strokeLinecap="round" opacity="0.75">
        <line x1="40" y1="180" x2="220" y2="40" />
        <line x1="80" y1="180" x2="260" y2="40" />
        <line x1="120" y1="180" x2="300" y2="40" />
        <line x1="160" y1="180" x2="340" y2="40" />
      </g>
    </svg>
  ),
  'bricks-blocks': (
    <svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g-bricks" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#450a0a" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g-bricks)" />
      <g fill="#f87171" opacity="0.55">
        <rect x="40" y="60" width="95" height="36" rx="4" />
        <rect x="148" y="60" width="95" height="36" rx="4" />
        <rect x="256" y="60" width="95" height="36" rx="4" />
        <rect x="88" y="106" width="95" height="36" rx="4" />
        <rect x="196" y="106" width="95" height="36" rx="4" />
        <rect x="40" y="152" width="95" height="36" rx="4" />
        <rect x="148" y="152" width="95" height="36" rx="4" />
      </g>
    </svg>
  ),
  'sand-aggregates': (
    <svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g-sand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g-sand)" />
      <path d="M20 200 L140 85 L260 200 Z" fill="#10b981" opacity="0.45" />
      <path d="M150 200 L270 70 L390 200 Z" fill="#34d399" opacity="0.35" />
    </svg>
  ),
  plumbing: (
    <svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g-plumb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#083344" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g-plumb)" />
      <path d="M40 90 H210 V160 H360" fill="none" stroke="#67e8f9" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      <circle cx="210" cy="90" r="16" fill="#22d3ee" opacity="0.7" />
    </svg>
  ),
  electrical: (
    <svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g-elec" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g-elec)" />
      <polygon points="215,35 160,120 205,120 185,185 250,95 205,95" fill="#facc15" opacity="0.75" />
    </svg>
  ),
  services: (
    <svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g-serv" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#g-serv)" />
      <rect x="80" y="65" width="75" height="120" fill="#a78bfa" opacity="0.45" />
      <rect x="165" y="40" width="90" height="145" fill="#c4b5fd" opacity="0.55" />
      <rect x="265" y="85" width="65" height="100" fill="#8b5cf6" opacity="0.45" />
    </svg>
  ),
};

export default function CategoryVisual({ category }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed || !category.image) {
    return FALLBACK_SVGS[category.id] || FALLBACK_SVGS.cement;
  }

  return (
    <img
      src={category.image}
      alt={category.name}
      loading="lazy"
      onError={() => setImgFailed(true)}
    />
  );
}
