import { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Globe2,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  Radio,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { ASSETS, WHY_PILLARS } from '../data/content';
import { ScrollReveal } from './ScrollReveal';

interface AudienceShowcaseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  kicker: string;
  headlineMetric: string;
  metricLabel: string;
  demoType: 'telecom' | 'cyber' | 'agency' | 'enterprise' | 'founder' | 'regional';
}

const AUDIENCE_ITEMS: AudienceShowcaseItem[] = [
  {
    id: 'telecom',
    number: '01',
    title: 'Telecom & ISPs',
    description: 'Add a branded VPN offering to an existing connectivity product line.',
    image: ASSETS.audTelecom,
    imageAlt: '5G fiber router protected by glowing cyan encrypted VPN shield rings connected to four smartphones',
    kicker: 'ISP Add-On Revenue',
    headlineMetric: '1.4M+',
    metricLabel: 'Subscriber lines ready',
    demoType: 'telecom',
  },
  {
    id: 'cyber',
    number: '02',
    title: 'Cybersecurity Startups',
    description: 'Extend a security product suite with a privacy-first VPN app.',
    image: ASSETS.audCyber,
    imageAlt: 'Glowing cyan padlock VPN shield blocking malware and data breach attacks while sending encrypted traffic to a smartphone',
    kicker: 'Zero-Trust Extension',
    headlineMetric: '0 Leaks',
    metricLabel: 'DNS · IPv6 · WebRTC audited',
    demoType: 'cyber',
  },
  {
    id: 'agency',
    number: '03',
    title: 'Digital Agencies',
    description: 'Offer a white-label VPN product to agency clients under their own brand.',
    image: ASSETS.audAgency,
    imageAlt: 'Dark minimalist digital agency desk featuring three titanium smartphones with distinct cyan, violet, and amber VPN padlock emblems',
    kicker: 'Multi-Client Delivery',
    headlineMetric: '3× Faster',
    metricLabel: 'Re-branded client launches',
    demoType: 'agency',
  },
  {
    id: 'enterprise',
    number: '04',
    title: 'Enterprises',
    description: 'Deploy an internal or customer-facing private VPN under your own governance.',
    image: ASSETS.audEnterprise,
    imageAlt: 'Four corporate matte-black laptops linked via glowing cyan encrypted VPN arcs to a central glass fortress padlock core',
    kicker: 'Private Mesh Governance',
    headlineMetric: '99.98%',
    metricLabel: 'Dedicated node SLA',
    demoType: 'enterprise',
  },
  {
    id: 'founder',
    number: '05',
    title: 'Entrepreneurs',
    description: 'Launch a new VPN brand into the market without an in-house engineering team.',
    image: ASSETS.audFounder,
    imageAlt: 'Floating titanium VPN smartphone over a basalt shield plinth alongside glowing revenue growth and 5-star App Store rating cards',
    kicker: 'Turnkey Launchpad',
    headlineMetric: '6 Weeks',
    metricLabel: 'From brief to store release',
    demoType: 'founder',
  },
  {
    id: 'regional',
    number: '06',
    title: 'Regional Brands',
    description: 'Build a VPN tailored to local languages, pricing, and server regions.',
    image: ASSETS.audRegional,
    imageAlt: 'Precision-etched smoked-glass planetary globe glowing with golden and cyan fiber routes across Middle East, Asia, and Europe',
    kicker: 'Localized Markets',
    headlineMetric: '40+ Hubs',
    metricLabel: 'RTL & multi-currency ready',
    demoType: 'regional',
  },
];

const AGENCY_CLIENTS = [
  { name: 'NordPulse', color: '#18C6D6' },
  { name: 'AuraVault', color: '#A78BFA' },
  { name: 'SolaceNet', color: '#F59E0B' },
];

const REGIONAL_LOCALES = [
  { code: 'EN', label: 'London · EU-04', ping: '21 ms', price: '$9.99/mo' },
  { code: 'AR', label: 'Dubai · AE-01', ping: '19 ms', price: '36 SAR/mo' },
  { code: 'MY', label: 'Kuala Lumpur · MY-02', ping: '14 ms', price: 'RM 29/mo' },
];

function AudienceMiniDemo({ active }: { active: AudienceShowcaseItem }) {
  const [bundleOn, setBundleOn] = useState(true);
  const [agencyIdx, setAgencyIdx] = useState(0);
  const [ssoEnforced, setSsoEnforced] = useState(true);
  const [localeIdx, setLocaleIdx] = useState(1);

  if (active.demoType === 'telecom') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs">
          <Radio className="h-4 w-4 text-[#38D9E8]" />
          <span className="text-slate-300">
            5G Fiber Plan + VPN Add-On:{' '}
            <strong className="font-mono text-white">
              {bundleOn ? 'Active ($4.99/line)' : 'Standby'}
            </strong>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setBundleOn((v) => !v)}
          className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
            bundleOn
              ? 'border-[#38D9E8]/60 bg-[#38D9E8]/15 text-[#38D9E8]'
              : 'border-white/15 bg-white/5 text-slate-300'
          }`}
        >
          {bundleOn ? 'Bundle Live' : 'Enable Bundle'}
        </button>
      </div>
    );
  }

  if (active.demoType === 'cyber') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          {['DNS Audit', 'IPv6 Lock', 'RAM-Only'].map((chk) => (
            <span key={chk} className="inline-flex items-center gap-1 text-slate-200">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              {chk}
            </span>
          ))}
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#38D9E8]">
          ChaCha20 · Verified
        </span>
      </div>
    );
  }

  if (active.demoType === 'agency') {
    const client = AGENCY_CLIENTS[agencyIdx];
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <Sparkles className="h-4 w-4" style={{ color: client.color }} />
          <span className="text-slate-300">Client build:</span>
          <strong className="text-white">{client.name} VPN</strong>
        </div>
        <div className="flex items-center gap-1.5">
          {AGENCY_CLIENTS.map((c, idx) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setAgencyIdx(idx)}
              className={`cursor-pointer rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-all ${
                idx === agencyIdx ? 'border-white/60 text-white' : 'border-white/10 text-slate-400'
              }`}
              style={{
                backgroundColor: idx === agencyIdx ? `${c.color}28` : 'transparent',
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (active.demoType === 'enterprise') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <Building2 className="h-4 w-4 text-[#38D9E8]" />
          <span className="text-slate-300">
            SAML SSO & Audit Logs:{' '}
            <strong className="text-white">{ssoEnforced ? 'Enforced' : 'Optional'}</strong>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSsoEnforced((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
            ssoEnforced
              ? 'border-[#38D9E8]/60 bg-[#38D9E8]/15 text-[#38D9E8]'
              : 'border-white/15 bg-white/5 text-slate-300'
          }`}
        >
          <Lock className="h-3 w-3" />
          {ssoEnforced ? 'Policy Active' : 'Enforce SSO'}
        </button>
      </div>
    );
  }

  if (active.demoType === 'founder') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-200">
          <Rocket className="h-4 w-4 text-[#38D9E8]" />
          <span>Full source, iOS/Android stores & admin console ready</span>
        </div>
        <a
          href="#contact"
          className="rounded-full bg-[#38D9E8] px-3 py-1 text-[11px] font-bold text-[#060B11] transition-opacity hover:opacity-90"
        >
          Plan My Launch
        </a>
      </div>
    );
  }

  const loc = REGIONAL_LOCALES[localeIdx];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs">
        <Globe2 className="h-4 w-4 text-amber-400" />
        <span className="text-white font-semibold">{loc.label}</span>
        <span className="font-mono text-[11px] text-amber-300">{loc.ping}</span>
        <span className="text-slate-400">· {loc.price}</span>
      </div>
      <div className="flex items-center gap-1">
        {REGIONAL_LOCALES.map((item, idx) => (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocaleIdx(idx)}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
              idx === localeIdx
                ? 'border-amber-400/70 bg-amber-400/20 text-amber-200'
                : 'border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {item.code}
          </button>
        ))}
      </div>
    </div>
  );
}

export function AudienceAndWhySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AUDIENCE_ITEMS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [isPaused]);

  const active = AUDIENCE_ITEMS[activeIdx];

  return (
    <>
      {/* Dark Act: Who We Build For — Interactive Hover-to-Swap Showcase */}
      <section
        id="audience"
        data-nav-theme="dark"
        className="bg-[#060B11] py-24 text-white lg:py-32"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-semibold tracking-wider text-[#38D9E8]">
                  Who We Build For
                </p>
                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
                  Designed for brands entering the VPN space.
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-slate-300">
                Hover or select any segment to inspect its tailored infrastructure,
                visual identity, and live capability preview.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Cross-Fading Bespoke Visual Stage + Live Mini-Demo */}
            <ScrollReveal className="lg:col-span-6">
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B141E] shadow-2xl shadow-black/50">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#04080D]">
                  {AUDIENCE_ITEMS.map((item, idx) => (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
                        idx === activeIdx
                          ? 'z-10 opacity-100'
                          : 'z-0 opacity-0 pointer-events-none'
                      }`}
                    />
                  ))}

                  {/* Subtle cinematic bottom scrim for crisp legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/5 bg-gradient-to-t from-[#060B11] via-[#060B11]/65 to-transparent"
                  />

                  {/* Top Kicker & Live Stat Overlay */}
                  <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#38D9E8]" />
                      {active.kicker}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] font-semibold text-[#38D9E8] backdrop-blur-md tabular-nums">
                      {active.number} / 06
                    </span>
                  </div>

                  {/* Bottom Scene Identity */}
                  <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {active.title}
                      </h3>
                      <p className="mt-1 max-w-sm text-sm text-slate-300">
                        {active.description}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-display text-2xl font-bold text-[#38D9E8] tabular-nums">
                        {active.headlineMetric}
                      </p>
                      <p className="text-[11px] text-slate-300">{active.metricLabel}</p>
                    </div>
                  </div>
                </div>

                {/* Tailored Interactive Mini-Demo Footer */}
                <div className="border-t border-white/10 bg-[#060B11]/95 px-5 py-4">
                  <AudienceMiniDemo active={active} />
                </div>

                {/* Cinematic Segment Architecture & Deployment Blueprint filling the full card height */}
                <div className="relative flex flex-1 flex-col justify-between gap-4 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#08121B] via-[#060E16] to-[#04090F] px-5 py-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 right-4 h-32 w-56 rounded-full bg-[#38D9E8]/[0.08] blur-2xl"
                  />

                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    <span>Deployment Architecture</span>
                    <span className="text-[#38D9E8]">{active.title}</span>
                  </div>

                  {/* 3-Stage Connected Pipeline */}
                  <div className="relative z-10 grid grid-cols-3 gap-2.5">
                    {(
                      active.demoType === 'telecom'
                        ? [
                            { step: '01', label: 'Billing Sync', sub: 'ISP API Hook' },
                            { step: '02', label: '5G Tunnel', sub: 'Auto Provision' },
                            { step: '03', label: 'Subscriber App', sub: 'Branded Shield' },
                          ]
                        : active.demoType === 'cyber'
                          ? [
                              { step: '01', label: 'Leak Audit', sub: 'DNS & WebRTC' },
                              { step: '02', label: 'Zero-Trust Core', sub: 'ChaCha20 RAM' },
                              { step: '03', label: 'Threat Shield', sub: 'Live Filtering' },
                            ]
                          : active.demoType === 'agency'
                            ? [
                                { step: '01', label: 'Token Theme', sub: 'Logo & Palette' },
                                { step: '02', label: 'Client Builds', sub: 'iOS · Android' },
                                { step: '03', label: 'Handover', sub: 'Store Ready' },
                              ]
                            : active.demoType === 'enterprise'
                              ? [
                                  { step: '01', label: 'SAML / SSO', sub: 'Role Policies' },
                                  { step: '02', label: 'Private Mesh', sub: 'Dedicated IPs' },
                                  { step: '03', label: 'Governance', sub: 'Audit Console' },
                                ]
                              : active.demoType === 'founder'
                                ? [
                                    { step: '01', label: 'Brand & UI', sub: 'Weeks 1–2' },
                                    { step: '02', label: 'Engine & Pay', sub: 'Weeks 3–5' },
                                    { step: '03', label: 'Store Launch', sub: 'Week 6 Live' },
                                  ]
                                : [
                                    { step: '01', label: 'RTL & Copy', sub: 'Local UX' },
                                    { step: '02', label: 'Geo Pricing', sub: 'Multi-Currency' },
                                    { step: '03', label: 'Edge Nodes', sub: 'Low Ping Hubs' },
                                  ]
                    ).map((stage) => (
                      <div
                        key={stage.step}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 transition-colors hover:border-[#38D9E8]/35"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-semibold text-[#38D9E8]">
                            {stage.step}
                          </span>
                          <span className="h-1 w-6 rounded-full bg-gradient-to-r from-[#0EA5B7] to-[#38D9E8]/40" />
                        </div>
                        <p className="mt-1.5 truncate text-xs font-semibold text-white">
                          {stage.label}
                        </p>
                        <p className="truncate text-[10px] text-slate-400">
                          {stage.sub}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Quiet Bottom Live Telemetry Strip */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 text-[11px]">
                    <div className="flex items-center gap-4">
                      <span className="text-slate-400">
                        Protocol:{' '}
                        <strong className="font-mono text-slate-200">WireGuard</strong>
                      </span>
                      <span className="text-slate-400">
                        Uptime:{' '}
                        <strong className="font-mono text-[#38D9E8]">99.98%</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[45, 72, 58, 88, 64, 96, 78].map((h, i) => (
                        <span
                          key={i}
                          className="w-1 rounded-full bg-gradient-to-t from-[#0B6E82] to-[#38D9E8]"
                          style={{ height: `${Math.max(6, Math.round((h / 100) * 18))}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Interactive 6-Segment Selector Grid */}
            <ScrollReveal delayMs={100} className="lg:col-span-6 flex items-stretch">
              <div className="grid w-full gap-3 sm:grid-cols-2">
                {AUDIENCE_ITEMS.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      aria-pressed={selected}
                      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38D9E8] ${
                        selected
                          ? 'border-[#38D9E8]/60 bg-gradient-to-br from-[#0E222E] to-[#0B141E] shadow-lg shadow-cyan-950/30'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]'
                      }`}
                    >
                      {/* Active top hairline accent */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[2px] bg-[#38D9E8] transition-transform duration-300 origin-left ${
                          selected ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />

                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                              selected ? 'text-[#38D9E8]' : 'text-slate-400 group-hover:text-[#38D9E8]'
                            }`}
                          >
                            {item.number}
                          </span>
                          <span className="h-9 w-12 overflow-hidden rounded-md border border-white/15 opacity-70 transition-opacity group-hover:opacity-100">
                            <img
                              src={item.image}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full object-cover"
                            />
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                        <span className="text-slate-400">{item.kicker}</span>
                        <span
                          className={`font-mono font-semibold tabular-nums ${
                            selected ? 'text-[#38D9E8]' : 'text-slate-300'
                          }`}
                        >
                          {item.headlineMetric}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Pure White Act: Why A1S VPN — Cinematic Architectural Ownership Showcase */}
      <section
        id="why"
        data-nav-theme="light"
        className="relative overflow-hidden bg-white py-24 text-[#0B141E] lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-24 h-[460px] w-[460px] rounded-full bg-[#0EA5B7]/[0.06] blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
          {/* Cinematic Top Header + Bespoke Industrial Photography */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal className="lg:col-span-5">
              <p className="mb-3 text-xs font-semibold tracking-wider text-[#0B6E82]">
                Why A1S VPN
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#0B141E] sm:text-4xl lg:text-[46px] text-balance">
                Built for brands that want their own product, not a reseller badge.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Own your design language, backend architecture, pricing tiers, and direct
                customer relationship from day one.
              </p>

              <div className="mt-7 flex flex-wrap gap-6 border-t border-slate-200 pt-6">
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B141E] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-slate-500">Brand Ownership</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B6E82] tabular-nums">
                    0%
                  </p>
                  <p className="text-xs text-slate-500">Reseller Badges</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0B141E] tabular-nums">
                    Full IP
                  </p>
                  <p className="text-xs text-slate-500">Source Option</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80} className="lg:col-span-7">
              <div className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F3F6F8] shadow-[0_24px_60px_-24px_rgba(11,20,30,0.18)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={ASSETS.whyOwnership}
                    alt="Sculpted matte-obsidian VPN padlock cube on brushed aluminum rails beside a titanium smartphone and glass design token layers"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060B11]/65 via-[#060B11]/20 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#060B11]/80 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#38D9E8]" aria-hidden="true" />
                      Dedicated Core · Owned By Your Brand
                    </span>
                    <span className="rounded-full border border-white/20 bg-[#060B11]/75 px-3 py-1 font-mono text-[10px] font-medium text-[#38D9E8] backdrop-blur-md">
                      White-Label or From Scratch
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Interactive 3x2 Expressive Icon Pillar Cards */}
          <ScrollReveal delayMs={120}>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {WHY_PILLARS.map((pillar, idx) => {
                const configs = [
                  { Icon: Layers, tag: 'Flexible Core' },
                  { Icon: Zap, tag: '~6 Weeks' },
                  { Icon: ShieldCheck, tag: 'Zero-Log' },
                  { Icon: Users, tag: 'Direct Team' },
                  { Icon: LayoutDashboard, tag: 'Included' },
                  { Icon: LifeBuoy, tag: 'Post-Launch' },
                ];
                const { Icon, tag } = configs[idx] ?? { Icon: ShieldCheck, tag: 'Verified' };

                return (
                  <article
                    key={pillar.index}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-[#F7FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0B6E82]/50 hover:shadow-[0_20px_45px_-20px_rgba(11,110,130,0.22)] lg:p-7"
                  >
                    {/* Animated top hairline accent */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0B141E] via-[#0B6E82] to-[#38D9E8] transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B141E] text-[#38D9E8] shadow-md shadow-slate-900/15 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0B6E82] group-hover:text-white"
                          aria-hidden="true"
                        >
                          <Icon className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0B6E82]">
                            {tag}
                          </span>
                          <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                            {pillar.index}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#0B141E]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
