import { useState } from 'react';
import { Shield } from 'lucide-react';
import { ASSETS } from '../data/content';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({ tone = 'dark', size = 'md' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'lg'
        ? 'h-12 w-12'
        : 'h-10 w-10';

  if (imgFailed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-xl ${dims} ${
          tone === 'dark'
            ? 'bg-white/10 text-[#38D9E8]'
            : 'bg-[#0B6E82]/10 text-[#0B6E82]'
        }`}
      >
        <Shield className="h-5 w-5" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={`animate-shield-breath relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105 ${dims} ${
        tone === 'dark'
          ? 'bg-white ring-1 ring-[#38D9E8]/35 shadow-[0_0_18px_rgba(56,217,232,0.18)]'
          : 'bg-transparent'
      }`}
    >
      {/* Subtle diagonal specular sheen sweeping smoothly across the shield badge */}
      {tone === 'dark' && (
        <span
          aria-hidden="true"
          className="animate-logo-sheen pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />
      )}
      <img
        src={ASSETS.logo}
        alt="A1S VPN shield emblem"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full scale-[1.52] object-contain ${
          tone === 'light' ? 'mix-blend-multiply' : ''
        }`}
      />
    </span>
  );
}

interface BrandLockupProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export function BrandLockup({ tone = 'dark', size = 'md' }: BrandLockupProps) {
  return (
    <span className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
      <BrandMark tone={tone} size={size === 'sm' ? 'sm' : 'md'} />
      <span className="inline-flex items-baseline gap-1.5 font-display leading-none">
        <span
          className={`text-[19px] font-semibold tracking-[0.06em] ${
            tone === 'dark'
              ? 'animate-brand-shimmer-dark'
              : 'animate-brand-shimmer-light'
          }`}
        >
          A1S
        </span>
        <span
          className={`text-[13px] font-light tracking-[0.24em] transition-colors duration-300 ${
            tone === 'dark' ? 'text-[#7DD3FC]/90 group-hover:text-[#38D9E8]' : 'text-[#0B6E82]'
          }`}
        >
          VPN
        </span>
      </span>
    </span>
  );
}
