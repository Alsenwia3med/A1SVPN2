import { useState } from 'react';
import {
  Activity,
  BadgeCheck,
  Code2,
  Cpu,
  CreditCard,
  FileText,
  Fingerprint,
  Globe2,
  Layers,
  LayoutDashboard,
  Palette,
  Radar,
  RefreshCw,
  Rocket,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';
import { ScrollReveal } from './ScrollReveal';

const DELIVERABLE_META: Record<
  string,
  { Icon: LucideIcon; tag: string; tint: string }
> = {
  // Phase 01 — Discovery & Branding
  'Product requirement specification': {
    Icon: FileText,
    tag: 'Spec',
    tint: 'from-[#0B6E82]/18 to-[#38D9E8]/10 text-[#0B6E82]',
  },
  'Brand color & typography map': {
    Icon: Palette,
    tag: 'Tokens',
    tint: 'from-violet-500/16 to-indigo-400/10 text-violet-700',
  },
  'Target region capacity plan': {
    Icon: Globe2,
    tag: 'Topology',
    tint: 'from-emerald-500/16 to-teal-400/10 text-emerald-700',
  },
  // Phase 02 — UI/UX Design
  'iOS & Android component system': {
    Icon: Layers,
    tag: 'UI Kit',
    tint: 'from-[#0B6E82]/18 to-cyan-400/10 text-[#0B6E82]',
  },
  'Interactive Figma prototype': {
    Icon: Smartphone,
    tag: 'Prototype',
    tint: 'from-sky-500/16 to-blue-400/10 text-sky-700',
  },
  'Admin console wireframes': {
    Icon: LayoutDashboard,
    tag: 'Console',
    tint: 'from-slate-600/14 to-slate-400/10 text-slate-700',
  },
  // Phase 03 — Core Development
  'Cross-platform VPN client': {
    Icon: Code2,
    tag: 'Client',
    tint: 'from-[#0B6E82]/18 to-cyan-400/10 text-[#0B6E82]',
  },
  'Protocol & kill-switch engine': {
    Icon: ShieldCheck,
    tag: 'Tunnel',
    tint: 'from-emerald-500/16 to-teal-400/10 text-emerald-700',
  },
  'Management dashboard build': {
    Icon: ServerCog,
    tag: 'Backend',
    tint: 'from-indigo-500/16 to-sky-400/10 text-indigo-700',
  },
  // Phase 04 — Integration
  'Subscription & payment webhooks': {
    Icon: CreditCard,
    tag: 'Billing',
    tint: 'from-amber-500/18 to-orange-400/10 text-amber-700',
  },
  'SSO / biometric auth flows': {
    Icon: Fingerprint,
    tag: 'Auth',
    tint: 'from-[#0B6E82]/18 to-cyan-400/10 text-[#0B6E82]',
  },
  'Usage telemetry pipeline': {
    Icon: Activity,
    tag: 'Metrics',
    tint: 'from-violet-500/16 to-fuchsia-400/10 text-violet-700',
  },
  // Phase 05 — Testing & Hardening
  'DNS & WebRTC leak audits': {
    Icon: Radar,
    tag: 'Security',
    tint: 'from-emerald-500/16 to-teal-400/10 text-emerald-700',
  },
  'Multi-device failover testing': {
    Icon: RefreshCw,
    tag: 'QA Pass',
    tint: 'from-sky-500/16 to-cyan-400/10 text-sky-700',
  },
  'Store submission compliance check': {
    Icon: BadgeCheck,
    tag: 'Stores',
    tint: 'from-indigo-500/16 to-blue-400/10 text-indigo-700',
  },
  // Phase 06 — Launch & Support
  'Production release handover': {
    Icon: Rocket,
    tag: 'Release',
    tint: 'from-[#0B6E82]/18 to-cyan-400/10 text-[#0B6E82]',
  },
  'Team operational onboarding': {
    Icon: Users,
    tag: 'Enablement',
    tint: 'from-amber-500/18 to-yellow-400/10 text-amber-700',
  },
  'Ongoing OS & protocol updates': {
    Icon: Cpu,
    tag: 'Care',
    tint: 'from-slate-700/15 to-slate-400/10 text-slate-800',
  },
};

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx];

  return (
    <section
      id="process"
      data-nav-theme="light"
      className="bg-[#F3F6F8] py-24 text-[#0B141E] lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-wider text-[#0B6E82]">
                How We Work
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#0B141E] sm:text-4xl lg:text-5xl text-balance">
                From brief to launch.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-slate-600">
              A focused, transparent build process designed to get your VPN brand to
              market quickly. Select any phase to inspect deliverables.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive 6-Stage Horizontal Timeline */}
        <ScrollReveal delayMs={80}>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS_STEPS.map((step, idx) => {
              const selected = idx === activeIdx;
              const completed = idx < activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={selected}
                  className={`group flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E82] ${
                    selected
                      ? 'border-[#0B6E82] bg-[#0B141E] text-white shadow-lg shadow-slate-900/12'
                      : 'border-slate-200 bg-white text-[#0B141E] hover:border-[#0B6E82]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          selected
                            ? 'text-[#38D9E8]'
                            : completed
                              ? 'text-[#0B6E82]'
                              : 'text-slate-400'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          selected ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {step.timeline}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold leading-snug">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        selected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {step.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Active Stage Deliverables Strip with Custom Emblem Icons */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-[#0B6E82]">
                Phase {current.number} · {current.timeline}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0B141E]">
                {current.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{current.summary}</p>
            </div>

            <div className="lg:col-span-8">
              <p className="mb-3 text-xs font-medium text-slate-400">
                Concrete deliverables handed over
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {current.deliverables.map((item) => {
                  const meta = DELIVERABLE_META[item] ?? {
                    Icon: ShieldCheck,
                    tag: 'Included',
                    tint: 'from-[#0B6E82]/18 to-[#38D9E8]/10 text-[#0B6E82]',
                  };
                  const Icon = meta.Icon;
                  return (
                    <div
                      key={item}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200/90 bg-gradient-to-br from-[#F8FAFB] to-[#F1F5F8] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0B6E82]/35 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
                    >
                      <span
                        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/[0.06] bg-gradient-to-br shadow-inner transition-transform duration-300 group-hover:scale-105 ${meta.tint}`}
                        aria-hidden="true"
                      >
                        <Icon className="h-[17px] w-[17px]" strokeWidth={2.1} />
                        <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/60" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {meta.tag}
                        </span>
                        <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-[#0B141E]">
                          {item}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
