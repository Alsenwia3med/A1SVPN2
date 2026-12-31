import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  Code2,
  CreditCard,
  Fingerprint,
  Gauge,
  Layers,
  Lock,
  Network,
  Palette,
  Radar,
  Rocket,
  Server,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FILM_SCENES } from '../data/content';

interface CraftThemeOption {
  id: string;
  label: string;
  orbBg: string;
  accent: string;
  accentText: string;
  isDarkCanvas: boolean;
  tintOverlay: string;
  imageFilter: string;
}

const CRAFT_THEMES: CraftThemeOption[] = [
  {
    id: 'teal',
    label: 'Ocean Teal',
    orbBg: 'radial-gradient(circle at 30% 28%, #5CE6F5 0%, #0EA5B7 45%, #06424E 100%)',
    accent: '#0B6E82',
    accentText: '#0B6E82',
    isDarkCanvas: false,
    tintOverlay: 'rgba(14, 165, 183, 0.08)',
    imageFilter: 'saturate(1.06)',
  },
  {
    id: 'obsidian',
    label: 'Obsidian Dark',
    orbBg: 'radial-gradient(circle at 30% 28%, #475569 0%, #111D2C 45%, #02050A 100%)',
    accent: '#38D9E8',
    accentText: '#38D9E8',
    isDarkCanvas: true,
    tintOverlay: 'rgba(6, 11, 17, 0.45)',
    imageFilter: 'brightness(0.84) contrast(1.12) saturate(1.1)',
  },
  {
    id: 'frost',
    label: 'Frost Light',
    orbBg: 'radial-gradient(circle at 30% 28%, #FFFFFF 0%, #E2E8F0 55%, #94A3B8 100%)',
    accent: '#0EA5B7',
    accentText: '#0B6E82',
    isDarkCanvas: false,
    tintOverlay: 'rgba(241, 245, 249, 0.28)',
    imageFilter: 'brightness(1.06) contrast(0.96) saturate(0.92)',
  },
  {
    id: 'amber',
    label: 'Solar Amber',
    orbBg: 'radial-gradient(circle at 30% 28%, #FDE68A 0%, #F59E0B 48%, #78350F 100%)',
    accent: '#F59E0B',
    accentText: '#D97706',
    isDarkCanvas: true,
    tintOverlay: 'rgba(245, 158, 11, 0.16)',
    imageFilter: 'sepia(0.28) hue-rotate(-14deg) saturate(1.35) brightness(0.9)',
  },
];

const HIGHLIGHT_ICONS: Record<string, LucideIcon> = {
  '60 fps native feel': Gauge,
  'Biometric unlock flow': Fingerprint,
  'Smart kill-switch logic': ShieldAlert,
  '256-bit ChaCha20 / AES': Lock,
  'Multi-region failover': Network,
  'DNS & WebRTC leak protection': Radar,
  'Dedicated senior engineers': Users,
  'Custom backend & APIs': Server,
  'Full source-code handover': Code2,
  'Custom tokens & typography': Palette,
  'Direct billing ownership': CreditCard,
  'Store release & QA care': Rocket,
};

function HighlightBadge({
  text,
  light,
  accentColor,
}: {
  text: string;
  light: boolean;
  accentColor?: string;
}) {
  const Icon = HIGHLIGHT_ICONS[text] ?? ShieldCheck;
  return (
    <span
      className={`group/hl inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
        light
          ? 'border-slate-200/90 bg-slate-50/90 text-[#0B141E] shadow-sm hover:border-[#0B6E82]/40 hover:bg-white'
          : 'border-white/15 bg-white/[0.06] text-white backdrop-blur-md hover:border-[#38D9E8]/45 hover:bg-white/[0.11]'
      }`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover/hl:scale-110 ${
          light ? 'bg-[#0B6E82]/12 text-[#0B6E82]' : 'bg-[#38D9E8]/18 text-[#38D9E8]'
        }`}
        style={
          accentColor
            ? {
                backgroundColor: `${accentColor}22`,
                color: accentColor,
              }
            : undefined
        }
        aria-hidden="true"
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
      </span>
      <span>{text}</span>
    </span>
  );
}

function DesignDirectionOrbCard({
  activeThemeId,
  onSelect,
  compact = false,
}: {
  activeThemeId: string;
  onSelect: (id: string) => void;
  compact?: boolean;
}) {
  const current =
    CRAFT_THEMES.find((t) => t.id === activeThemeId) ?? CRAFT_THEMES[0];
  const cardDark = current.isDarkCanvas;

  return (
    <div
      className={`rounded-2xl border transition-all duration-500 backdrop-blur-xl shadow-2xl ${
        compact ? 'p-4' : 'px-5 py-4'
      } ${
        cardDark
          ? 'border-white/18 bg-[#060B11]/86 text-white'
          : 'border-slate-200/90 bg-white/90 text-[#0B141E]'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p
            className="text-[10px] font-semibold tracking-wider transition-colors duration-300"
            style={{ color: current.accentText }}
          >
            Design Direction · Live
          </p>
          <p className="mt-0.5 font-display text-sm font-bold">
            {current.label} System
          </p>
        </div>
        <span
          className={`rounded-md px-2 py-0.5 font-mono text-[9px] font-semibold uppercase ${
            cardDark ? 'bg-white/10 text-slate-300' : 'bg-slate-100 text-slate-600'
          }`}
        >
          Tap Orb
        </span>
      </div>

      {/* 3D Floating Interactive Color Orbs */}
      <div className="mt-3.5 flex items-center gap-3">
        {CRAFT_THEMES.map((theme, idx) => {
          const isSelected = theme.id === activeThemeId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelect(theme.id)}
              title={`Preview ${theme.label} theme`}
              aria-label={`Switch scene identity to ${theme.label}`}
              aria-pressed={isSelected}
              style={{
                background: theme.orbBg,
                animationDelay: `${idx * 0.55}s`,
                boxShadow: isSelected
                  ? `0 8px 20px -4px ${theme.accent}99, inset -3px -4px 8px rgba(0,0,0,0.35), inset 2px 3px 6px rgba(255,255,255,0.45)`
                  : '0 6px 14px -4px rgba(0,0,0,0.32), inset -2px -3px 6px rgba(0,0,0,0.28), inset 2px 2px 5px rgba(255,255,255,0.38)',
              }}
              className={`animate-orb-3d relative h-8 w-8 cursor-pointer rounded-full border-2 transition-transform duration-300 hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38D9E8] ${
                isSelected ? 'scale-115 border-white' : 'border-white/40'
              }`}
            >
              {/* Glossy 3D sphere reflection */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1.5 top-1 h-2 w-2.5 rounded-full bg-white/65 blur-[1px]"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CinematicScrollFilm() {
  const containerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [craftThemeId, setCraftThemeId] = useState<string>('teal');
  const [mobileSceneIdx, setMobileSceneIdx] = useState<number>(0);

  const craftTheme =
    CRAFT_THEMES.find((t) => t.id === craftThemeId) ?? CRAFT_THEMES[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handleMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handleMq);

    let rafId = 0;
    const calc = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(calc);
    };

    calc();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      mq.removeEventListener('change', handleMq);
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const totalScenes = FILM_SCENES.length;
  const activeIndex = Math.min(
    totalScenes - 1,
    Math.floor(progress * totalScenes)
  );
  const activeScene = FILM_SCENES[activeIndex];
  const isLight =
    activeScene.id === 'craft'
      ? !craftTheme.isDarkCanvas
      : activeScene.theme === 'light';

  const jumpToScene = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.2) / totalScenes;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + scrollable * targetProgress,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const mobileScene = FILM_SCENES[mobileSceneIdx];
  const mobileLight =
    mobileScene.id === 'craft'
      ? !craftTheme.isDarkCanvas
      : mobileScene.theme === 'light';

  return (
    <section
      id="film"
      ref={containerRef}
      data-nav-theme={isLight ? 'light' : 'dark'}
      aria-label="A1S VPN luxury cinematic scroll film"
      className="relative lg:h-[400vh]"
    >
      {/* Mobile & Tablet Cinematic Interactive Film Experience */}
      <div
        className={`block lg:hidden px-5 py-16 transition-colors duration-500 ${
          mobileLight ? 'bg-white text-[#0B141E]' : 'bg-[#060B11] text-white'
        }`}
      >
        <div className="mx-auto max-w-2xl">
          {/* Header Indicator */}
          <div className="flex items-center justify-between text-xs font-medium">
            <span
              className={mobileLight ? 'text-[#0B6E82]' : 'text-[#38D9E8]'}
              style={
                mobileScene.id === 'craft' ? { color: craftTheme.accentText } : undefined
              }
            >
              Brand Film · Chapter {mobileScene.index}
            </span>
            <span
              className={`font-mono tabular-nums ${
                mobileLight ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {mobileScene.index} / 0{totalScenes}
            </span>
          </div>

          {/* Cinematic Framed Visual + Live Theme Tint + Floating Card */}
          <div className="relative mt-5 overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#04080D]">
              <img
                src={mobileScene.image}
                alt={mobileScene.imageAlt}
                referrerPolicy="no-referrer"
                style={
                  mobileScene.id === 'craft'
                    ? { filter: craftTheme.imageFilter }
                    : undefined
                }
                className="h-full w-full object-cover transition-all duration-500"
              />
              {mobileScene.id === 'craft' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-colors duration-500"
                  style={{ backgroundColor: craftTheme.tintOverlay }}
                />
              )}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t ${
                  mobileLight
                    ? 'from-white via-white/45 to-transparent'
                    : 'from-[#060B11] via-[#060B11]/55 to-transparent'
                }`}
              />

              {/* Overlay Badge */}
              {mobileScene.badge && (
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                  {mobileScene.badge}
                </span>
              )}
            </div>

            {/* Interactive Scene-Specific Glass Card on Mobile */}
            <div
              className={`p-4 ${
                mobileLight ? 'bg-white/95' : 'bg-[#09121B]/95'
              }`}
            >
              {mobileScene.id === 'craft' && (
                <DesignDirectionOrbCard
                  compact
                  activeThemeId={craftThemeId}
                  onSelect={setCraftThemeId}
                />
              )}

              {mobileScene.id === 'backbone' && (
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4 text-white">
                  <div className="mb-3 flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#38D9E8]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Active Backbone
                    </span>
                    <span className="font-mono text-slate-400">4 Regions</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px] tabular-nums">
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                      <span className="text-slate-400">SG-04</span>
                      <span className="float-right text-[#38D9E8]">18 ms</span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                      <span className="text-slate-400">DE-11</span>
                      <span className="float-right text-[#38D9E8]">31 ms</span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                      <span className="text-slate-400">US-22</span>
                      <span className="float-right text-white">44 ms</span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                      <span className="text-slate-400">AE-03</span>
                      <span className="float-right text-[#38D9E8]">22 ms</span>
                    </div>
                  </div>
                </div>
              )}

              {mobileScene.id === 'scratch' && (
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] p-3 text-white">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#38D9E8]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold">White-Label Core</p>
                      <p className="text-[11px] text-slate-300">Fast launch in ~6 weeks.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#38D9E8]/35 bg-[#0EA5B7]/12 p-3 text-white">
                    <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38D9E8]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold">Custom From Scratch</p>
                      <p className="text-[11px] text-slate-200">Built from zero by senior devs.</p>
                    </div>
                  </div>
                </div>
              )}

              {mobileScene.id === 'ownership' && (
                <a
                  href="#white-label"
                  className="flex w-full items-center justify-center rounded-xl bg-[#0B141E] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0B6E82]"
                >
                  Try Interactive Brand Switcher
                </a>
              )}
            </div>
          </div>

          {/* Mobile Story Copy & Expressive Highlight Pills */}
          <div className="mt-7">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance">
              {mobileScene.headline}
            </h2>
            <p
              className={`mt-3 text-sm leading-relaxed sm:text-base ${
                mobileLight ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              {mobileScene.copy}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {mobileScene.highlights.map((h) => (
                <HighlightBadge
                  key={h}
                  text={h}
                  light={mobileLight}
                  accentColor={
                    mobileScene.id === 'craft' ? craftTheme.accentText : undefined
                  }
                />
              ))}
            </div>

            {/* Mobile Glass Chapter Dock */}
            <div
              className={`mt-7 flex flex-wrap items-center gap-1.5 rounded-xl border p-1.5 backdrop-blur-xl ${
                mobileLight
                  ? 'border-slate-200 bg-slate-100/90'
                  : 'border-white/15 bg-white/[0.06]'
              }`}
            >
              {FILM_SCENES.map((scene, idx) => {
                const selected = idx === mobileSceneIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setMobileSceneIdx(idx)}
                    className={`flex-1 whitespace-nowrap cursor-pointer rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-all ${
                      selected
                        ? mobileLight
                          ? 'bg-[#0B141E] text-white'
                          : 'bg-[#0EA5B7] text-[#060B11]'
                        : mobileLight
                          ? 'text-slate-700 hover:bg-white'
                          : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {scene.index}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Luxury Commercial Scroll Film */}
      <div
        className={`hidden lg:flex sticky top-0 h-screen w-full flex-col justify-between overflow-hidden transition-colors duration-700 ${
          isLight ? 'bg-white text-[#0B141E]' : 'bg-[#060B11] text-white'
        }`}
      >
        {/* Full-bleed cross-fading visual layers with scrubbed parallax, zoom & live theme grading */}
        <div className="absolute inset-0">
          {FILM_SCENES.map((scene, idx) => {
            const sceneStart = idx / totalScenes;
            const sceneEnd = (idx + 1) / totalScenes;
            const localProgress = (progress - sceneStart) / (sceneEnd - sceneStart);
            const clamped = Math.min(1, Math.max(0, localProgress));

            const isActive = idx === activeIndex;
            const scale = reducedMotion ? 1 : 1.02 + clamped * 0.09;
            const translateY = reducedMotion ? 0 : (0.5 - clamped) * 32;
            const translateX = reducedMotion ? 0 : (clamped - 0.5) * -18;
            const sceneDark =
              scene.id === 'craft'
                ? craftTheme.isDarkCanvas
                : scene.theme === 'dark';

            return (
              <div
                key={scene.id}
                aria-hidden={!isActive}
                className="absolute inset-0 transition-opacity duration-700 ease-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? 'auto' : 'none',
                }}
              >
                <div className="grid h-full w-full grid-cols-12 items-center">
                  <div className="col-span-5 h-full" />

                  <div className="relative col-span-7 h-full overflow-hidden">
                    <img
                      src={scene.image}
                      alt={scene.imageAlt}
                      referrerPolicy="no-referrer"
                      style={{
                        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
                        filter:
                          scene.id === 'craft'
                            ? craftTheme.imageFilter
                            : undefined,
                      }}
                      className="h-full w-full object-cover will-change-transform transition-all duration-500 ease-out"
                    />

                    {/* Reactive color-grading overlay when user clicks 3D orbs on Chapter 01 */}
                    {scene.id === 'craft' && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 transition-colors duration-700"
                        style={{ backgroundColor: craftTheme.tintOverlay }}
                      />
                    )}

                    {/* Seamless directional blend into narrative canvas */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-48 bg-gradient-to-r transition-colors duration-700 ${
                        sceneDark
                          ? 'from-[#060B11] via-[#060B11]/82 to-transparent'
                          : 'from-white via-white/80 to-transparent'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t transition-colors duration-700 ${
                        sceneDark
                          ? 'from-[#060B11]/90 to-transparent'
                          : 'from-white/80 to-transparent'
                      }`}
                    />

                    {/* Chapter-Specific Floating Glass Architectural Story Card */}
                    {scene.id === 'backbone' && (
                      <div className="absolute right-10 bottom-24 z-10 w-72 rounded-2xl border border-white/15 bg-[#060B11]/82 p-5 text-white shadow-2xl backdrop-blur-md">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#38D9E8]">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Active Backbone</span>
                          </span>
                          <span className="font-mono text-slate-400 tabular-nums">4 Regions</span>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-[11px] tabular-nums">
                          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                            <p className="text-slate-400">SG-04</p>
                            <p className="text-[#38D9E8]">18 ms</p>
                          </div>
                          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                            <p className="text-slate-400">DE-11</p>
                            <p className="text-[#38D9E8]">31 ms</p>
                          </div>
                          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                            <p className="text-slate-400">US-22</p>
                            <p className="text-white">44 ms</p>
                          </div>
                          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                            <p className="text-slate-400">AE-03</p>
                            <p className="text-[#38D9E8]">22 ms</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {scene.id === 'scratch' && (
                      <div className="absolute right-10 bottom-24 z-10 w-80 rounded-2xl border border-white/15 bg-[#060B11]/86 p-5 text-white shadow-2xl backdrop-blur-md">
                        <p className="mb-3 text-[11px] font-semibold tracking-wide text-[#38D9E8]">
                          Two Ways to Launch With Us
                        </p>
                        <div className="space-y-2.5">
                          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#38D9E8]" aria-hidden="true" />
                            <div>
                              <p className="text-xs font-semibold text-white">White-Label Core</p>
                              <p className="text-[11px] text-slate-300">Fast launch under your brand in ~6 weeks.</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3 rounded-xl border border-[#38D9E8]/35 bg-[#0EA5B7]/12 p-3">
                            <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38D9E8]" aria-hidden="true" />
                            <div>
                              <p className="text-xs font-semibold text-white">Custom From Scratch</p>
                              <p className="text-[11px] text-slate-200">
                                Dedicated senior dev team builds custom architecture & code from zero.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {scene.id === 'craft' && (
                      <div className="absolute right-10 bottom-24 z-10">
                        <DesignDirectionOrbCard
                          activeThemeId={craftThemeId}
                          onSelect={setCraftThemeId}
                        />
                      </div>
                    )}

                    {scene.id === 'ownership' && (
                      <div className="absolute right-10 bottom-24 z-10 flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3 text-[#0B141E] shadow-xl backdrop-blur-md">
                        <a
                          href="#white-label"
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B141E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B6E82]"
                        >
                          <span>Try Interactive Brand Switcher</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Top Quiet Film Reel Indicator */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-between px-10 pt-24">
          <div className="flex items-center gap-3 text-xs font-medium tracking-wide">
            <span
              className={isLight ? 'text-[#0B6E82]' : 'text-[#38D9E8]'}
              style={
                activeScene.id === 'craft'
                  ? { color: craftTheme.accentText }
                  : undefined
              }
            >
              Brand Film
            </span>
            <span
              className={isLight ? 'text-slate-300' : 'text-white/25'}
              aria-hidden="true"
            >
              ·
            </span>
            <span
              className={`font-mono tabular-nums ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {activeScene.index} / 0{totalScenes}
            </span>
          </div>
        </div>

        {/* Left Narrative Story Column */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-12 items-center px-10">
          <div className="col-span-6 pr-12">
            <div className="relative min-h-[320px]">
              {FILM_SCENES.map((scene, idx) => {
                const isActive = idx === activeIndex;
                const sceneLight =
                  scene.id === 'craft'
                    ? !craftTheme.isDarkCanvas
                    : scene.theme === 'light';
                const sceneAccent =
                  scene.id === 'craft' ? craftTheme.accentText : undefined;
                return (
                  <div
                    key={scene.id}
                    aria-hidden={!isActive}
                    className={`transition-all duration-700 ease-out ${
                      isActive
                        ? 'relative opacity-100 translate-y-0'
                        : 'pointer-events-none absolute inset-x-0 top-0 opacity-0 translate-y-7'
                    }`}
                  >
                    <p
                      className={`mb-4 font-mono text-xs font-medium tracking-wider transition-colors duration-500 ${
                        sceneLight ? 'text-[#0B6E82]' : 'text-[#38D9E8]'
                      }`}
                      style={sceneAccent ? { color: sceneAccent } : undefined}
                    >
                      Chapter {scene.index} — {scene.chapter}
                    </p>
                    <h2 className="font-display text-4xl xl:text-[50px] font-bold leading-[1.07] tracking-tight text-balance">
                      {scene.headline}
                    </h2>
                    <p
                      className={`mt-5 max-w-lg text-base xl:text-lg leading-relaxed transition-colors duration-500 ${
                        sceneLight ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {scene.copy}
                    </p>

                    {/* Expressive Interactive Capability Buttons (no plain checkmarks!) */}
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {scene.highlights.map((item) => (
                        <HighlightBadge
                          key={item}
                          text={item}
                          light={sceneLight}
                          accentColor={sceneAccent}
                        />
                      ))}
                    </div>

                    <div
                      className={`mt-7 flex max-w-md items-center justify-between border-t pt-4 text-sm transition-colors duration-500 ${
                        sceneLight ? 'border-slate-200' : 'border-white/15'
                      }`}
                    >
                      <span
                        className={
                          sceneLight ? 'text-slate-500' : 'text-slate-400'
                        }
                      >
                        {scene.detailLabel}
                      </span>
                      <span className="font-mono text-xs font-medium tabular-nums">
                        {scene.detailValue}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Frosted Glass Chapter Dock & Timeline Scrubber */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-10 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div
              className={`inline-flex items-center gap-1 rounded-xl border p-1 backdrop-blur-xl transition-colors duration-500 ${
                isLight
                  ? 'border-slate-900/10 bg-white/60 shadow-lg shadow-slate-900/[0.05]'
                  : 'border-white/12 bg-[#060B11]/55 shadow-lg shadow-black/30'
              }`}
            >
              {FILM_SCENES.map((scene, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    className={`whitespace-nowrap shrink-0 cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      selected
                        ? isLight
                          ? 'bg-[#0B141E] text-white shadow-sm'
                          : 'bg-[#0EA5B7] text-[#060B11] shadow-sm'
                        : isLight
                          ? 'text-slate-700 hover:bg-slate-900/5 hover:text-[#0B141E]'
                          : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {scene.index}. {scene.chapter}
                  </button>
                );
              })}
            </div>

            <a
              href="#services"
              className={`inline-flex shrink-0 items-center gap-2 text-xs font-medium transition-colors ${
                isLight
                  ? 'text-slate-600 hover:text-[#0B141E]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Continue to services</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <span className="font-mono text-[11px] tabular-nums opacity-60">
              {Math.round(progress * 100)}%
            </span>
            <div
              className={`h-[2px] flex-1 overflow-hidden rounded-full ${
                isLight ? 'bg-slate-200' : 'bg-white/15'
              }`}
            >
              <div
                className="h-full origin-left bg-gradient-to-r from-[#0B6E82] to-[#38D9E8] transition-colors duration-500"
                style={{
                  transform: `scaleX(${Math.max(0.03, progress)})`,
                  background:
                    activeScene.id === 'craft'
                      ? `linear-gradient(to right, ${craftTheme.accent}, #38D9E8)`
                      : undefined,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
