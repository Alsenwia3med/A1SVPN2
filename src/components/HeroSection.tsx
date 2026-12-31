import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Globe,
  Lock,
  Pause,
  Play,
  Power,
  ShieldCheck,
  Split,
  Wifi,
} from 'lucide-react';
import { ASSETS } from '../data/content';
import { BrandMark } from './BrandMark';

type DemoPhase = 'fingerprint' | 'connecting' | 'secured';

const HERO_NODES = [
  { id: 'SG-04', city: 'Singapore', latency: 18, note: 'Fastest available', ip: '103.84.212.14' },
  { id: 'DE-11', city: 'Frankfurt', latency: 31, note: 'Low-latency EU', ip: '185.42.198.73' },
  { id: 'US-22', city: 'New York', latency: 44, note: 'Americas gateway', ip: '198.51.100.89' },
];

export function HeroSection() {
  const [phase, setPhase] = useState<DemoPhase>('fingerprint');
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [speedMbps, setSpeedMbps] = useState(842);
  const [parallaxY, setParallaxY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [liveTime, setLiveTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  );
  const [killSwitch, setKillSwitch] = useState(true);
  const [splitTunnel, setSplitTunnel] = useState(false);
  const [autoConnect, setAutoConnect] = useState(true);

  // Live device clock inside phone status bar
  useEffect(() => {
    const updateClock = () => {
      setLiveTime(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll parallax
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    if (mq.matches) {
      setPhase('secured');
      return () => mq.removeEventListener('change', onMq);
    }

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setParallaxY(Math.min(260, window.scrollY));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      mq.removeEventListener('change', onMq);
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Automatic cinematic demo loop (pauses cleanly when user hovers or interacts!)
  useEffect(() => {
    if (isHovered || reducedMotion) return;

    const delay =
      phase === 'fingerprint' ? 1600 : phase === 'connecting' ? 1400 : 4800;

    const timer = window.setTimeout(() => {
      if (phase === 'fingerprint') {
        setPhase('connecting');
      } else if (phase === 'connecting') {
        setPhase('secured');
      } else {
        setSelectedNodeIdx((prev) => (prev + 1) % HERO_NODES.length);
        setPhase('fingerprint');
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, isHovered, reducedMotion]);

  // Subtle live speed counter while Earth globe is active
  useEffect(() => {
    if (phase !== 'secured' || isHovered || reducedMotion) return;
    const interval = window.setInterval(() => {
      setSpeedMbps((prev) => {
        const next = prev + Math.round((Math.random() - 0.45) * 42);
        return Math.min(980, Math.max(680, next));
      });
    }, 900);
    return () => window.clearInterval(interval);
  }, [phase, isHovered, reducedMotion]);

  const handleDialClick = () => {
    if (phase === 'secured') {
      setPhase('fingerprint');
    } else if (phase === 'fingerprint') {
      setPhase('connecting');
      window.setTimeout(() => setPhase('secured'), 900);
    }
  };

  const currentNode = HERO_NODES[selectedNodeIdx];
  const isSecured = phase === 'secured';
  const isConnecting = phase === 'connecting';

  return (
    <section
      id="top"
      data-nav-theme="dark"
      className="relative min-h-screen overflow-hidden bg-[#060B11] text-white"
    >
      {/* Full-bleed dark studio commercial photograph backdrop */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={ASSETS.heroMonolith}
          alt=""
          referrerPolicy="no-referrer"
          style={{
            transform: `translate3d(0, ${parallaxY * 0.28}px, 0) scale(${1.02 + parallaxY * 0.0003})`,
          }}
          className="h-full w-full object-cover object-center opacity-50 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060B11] via-[#060B11]/86 to-[#060B11]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060B11] via-transparent to-[#060B11]/65" />
        <div className="absolute inset-0 cinema-grain opacity-70" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1280px] flex-col justify-between px-6 pt-28 pb-12 lg:px-10 lg:pt-32 lg:pb-14">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <p className="mb-5 text-xs font-medium tracking-wider text-[#38D9E8]">
              White-Label & Custom VPN Engineering · Senior Dev Team
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-white text-balance">
              Your VPN Brand.
              <br />
              Your Vision.
              <br />
              <span className="bg-gradient-to-r from-[#38D9E8] via-[#0EA5B7] to-[#7DD3FC] bg-clip-text text-transparent">
                Our Technology.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base lg:text-lg leading-relaxed text-slate-300">
              A1S VPN builds white-label VPN platforms and 100% custom products from
              scratch — mobile apps, hardened server infrastructure, and admin consoles
              engineered by our dedicated senior team.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0EA5B7] px-6 text-sm font-semibold text-[#060B11] transition-all duration-200 hover:bg-[#38D9E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38D9E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B11]"
              >
                <span>Start Your VPN Brand</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#film"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/18 bg-white/5 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38D9E8]"
              >
                <Play className="h-3.5 w-3.5 text-[#38D9E8]" aria-hidden="true" />
                <span>Watch Product Film</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Holographic Phone Stage */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocusCapture={() => setIsHovered(true)}
              onBlurCapture={() => setIsHovered(false)}
              style={{
                transform: `translate3d(0, ${-parallaxY * 0.14}px, 0)`,
              }}
              className="relative flex w-full max-w-[520px] items-center justify-center will-change-transform"
            >
              {/* Soft optical aura reactive to secured Earth state */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-10 rounded-full blur-[90px] transition-all duration-700 ${
                  isSecured
                    ? 'bg-[#38D9E8]/22 scale-105'
                    : isConnecting
                      ? 'bg-[#0EA5B7]/18 scale-100'
                      : 'bg-[#0B6E82]/10 scale-90'
                }`}
              />

              {/* RADIATING DATA CARDS — Emerge outward from inside the phone when secured */}
              {/* Top-Left Card: Encryption */}
              <div
                aria-hidden={!isSecured}
                className={`pointer-events-none hidden sm:flex absolute left-0 top-14 z-20 flex-col rounded-xl border border-[#38D9E8]/30 bg-[#08131D]/90 px-3.5 py-2.5 shadow-xl shadow-black/50 backdrop-blur-md transition-all duration-700 ease-out ${
                  isSecured
                    ? 'opacity-100 translate-x-0 scale-100 animate-chip-hover'
                    : 'opacity-0 translate-x-16 scale-75'
                }`}
              >
                <span className="text-[10px] font-medium text-slate-400">
                  Tunnel Cipher
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#38D9E8]">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  256-bit AES
                </span>
              </div>

              {/* Bottom-Left Card: Live Speed */}
              <div
                aria-hidden={!isSecured}
                style={{ animationDelay: '0.8s' }}
                className={`pointer-events-none hidden sm:flex absolute left-2 bottom-20 z-20 flex-col rounded-xl border border-[#38D9E8]/30 bg-[#08131D]/90 px-3.5 py-2.5 shadow-xl shadow-black/50 backdrop-blur-md transition-all duration-700 delay-150 ease-out ${
                  isSecured
                    ? 'opacity-100 translate-x-0 scale-100 animate-chip-hover'
                    : 'opacity-0 translate-x-16 scale-75'
                }`}
              >
                <span className="text-[10px] font-medium text-slate-400">
                  Live Throughput
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-white tabular-nums">
                  <ArrowDown className="h-3 w-3 text-[#38D9E8]" aria-hidden="true" />
                  {speedMbps} Mbps
                </span>
              </div>

              {/* Top-Right Card: Virtual IP */}
              <div
                aria-hidden={!isSecured}
                style={{ animationDelay: '1.4s' }}
                className={`pointer-events-none hidden sm:flex absolute right-0 top-24 z-20 flex-col rounded-xl border border-white/15 bg-[#08131D]/90 px-3.5 py-2.5 shadow-xl shadow-black/50 backdrop-blur-md transition-all duration-700 delay-100 ease-out ${
                  isSecured
                    ? 'opacity-100 translate-x-0 scale-100 animate-chip-hover'
                    : 'opacity-0 -translate-x-16 scale-75'
                }`}
              >
                <span className="text-[10px] font-medium text-slate-400">
                  Masked IP
                </span>
                <span className="mt-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                  {currentNode.ip}
                </span>
              </div>

              {/* Bottom-Right Card: Leak Verification */}
              <div
                aria-hidden={!isSecured}
                style={{ animationDelay: '2.1s' }}
                className={`pointer-events-none hidden sm:flex absolute right-2 bottom-16 z-20 flex-col rounded-xl border border-[#38D9E8]/30 bg-[#08131D]/90 px-3.5 py-2.5 shadow-xl shadow-black/50 backdrop-blur-md transition-all duration-700 delay-200 ease-out ${
                  isSecured
                    ? 'opacity-100 translate-x-0 scale-100 animate-chip-hover'
                    : 'opacity-0 -translate-x-16 scale-75'
                }`}
              >
                <span className="text-[10px] font-medium text-slate-400">
                  DNS & WebRTC
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#38D9E8]">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  0 Leaks Found
                </span>
              </div>

              {/* Center Interactive Sleek Tall Flagship Android Handset */}
              <div className="relative z-10 w-full max-w-[294px] animate-device-float">
                {/* Hardware Side Buttons (Volume Rocker & Power) */}
                <span
                  aria-hidden="true"
                  className="absolute -right-[3px] top-24 h-14 w-[3px] rounded-r-sm bg-gradient-to-b from-slate-500 via-slate-300 to-slate-600 shadow-sm"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[3px] top-44 h-9 w-[3px] rounded-r-sm bg-gradient-to-b from-slate-400 via-[#38D9E8]/70 to-slate-600 shadow-sm"
                />

                {/* Razor-thin Brushed Titanium Chassis */}
                <div className="rounded-[24px] bg-gradient-to-br from-slate-400/55 via-slate-700/45 to-slate-900 p-[2px] shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)]">
                  <div className="rounded-[22px] bg-[#04070B] p-[5px]">
                    <div className="relative overflow-hidden rounded-[18px] bg-gradient-to-b from-[#0C1926] via-[#071019] to-[#04080D] px-4 pt-3 pb-3">
                      {/* Top Status Bar with Centered Android Punch-Hole Camera */}
                      <div className="relative flex items-center justify-between text-[10px] font-medium text-slate-300 tabular-nums">
                        <span aria-label="Current time">{liveTime}</span>
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-0.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15"
                        />
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-300">
                          <span>5G</span>
                          <span className="inline-flex h-2 w-4 items-center rounded-[2px] border border-slate-400/70 p-[1px]">
                            <span className="h-full w-3/4 rounded-[1px] bg-[#38D9E8]" />
                          </span>
                        </div>
                      </div>

                      {/* Mini App Header Bar with A1S Shield Logo & Auto-Demo Badge */}
                      <div className="mt-4 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                        <div className="inline-flex items-center gap-2">
                          <div className="scale-[0.72] origin-left -mr-2">
                            <BrandMark tone="dark" size="sm" />
                          </div>
                          <div className="leading-none">
                            <p className="font-display text-xs font-semibold tracking-wide text-white">
                              A1S <span className="font-light tracking-[0.14em] text-[#7DD3FC]">VPN</span>
                            </p>
                            <p className="mt-0.5 text-[9px] text-slate-400">
                              {isSecured ? 'Protected' : isConnecting ? 'Connecting…' : 'Standby'}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9px] text-slate-300">
                          {isHovered ? (
                            <>
                              <Pause className="h-2.5 w-2.5 text-amber-300" aria-hidden="true" />
                              <span>Paused</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-2.5 w-2.5 text-[#38D9E8]" aria-hidden="true" />
                              <span>Auto</span>
                            </>
                          )}
                        </span>
                      </div>

                      {/* Dynamic Headline Status */}
                      <div className="mt-4 text-center">
                        <p className="font-display text-[17px] font-semibold tracking-tight text-white transition-all duration-300">
                          {isSecured
                            ? 'Global Tunnel Active'
                            : isConnecting
                              ? 'Establishing Tunnel…'
                              : 'Ready to Connect'}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-slate-400 tabular-nums">
                          {isSecured ? `${speedMbps} Mbps · ${currentNode.latency} ms` : 'Encrypted WireGuard Core'}
                        </p>
                      </div>

                      {/* Central Interactive Morphing Dial: Tap to Connect → Scan → Rotating Earth Globe */}
                      <div className="my-5 flex justify-center">
                        <button
                          type="button"
                          onClick={handleDialClick}
                          aria-label={
                            isSecured
                              ? 'Disconnect demo tunnel'
                              : 'Connect demo tunnel'
                          }
                          className="group relative flex h-36 w-36 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38D9E8]"
                        >
                          {/* Outer Counter-Rotating Orbital Ring */}
                          <span
                            aria-hidden="true"
                            className={`absolute inset-0 rounded-full border border-dashed transition-all duration-700 ${
                              isSecured
                                ? 'border-[#38D9E8]/55 animate-orbit-reverse opacity-100 scale-105'
                                : isConnecting
                                  ? 'border-[#38D9E8]/75 animate-spin opacity-100 scale-100'
                                  : 'border-white/15 opacity-60 scale-95'
                            }`}
                          />

                          {/* Solid Glowing Rim */}
                          <span
                            aria-hidden="true"
                            className={`absolute inset-2 rounded-full border transition-all duration-500 ${
                              isSecured
                                ? 'border-[#38D9E8] shadow-[0_0_42px_rgba(56,217,232,0.45)]'
                                : isConnecting
                                  ? 'border-[#0EA5B7] shadow-[0_0_26px_rgba(14,165,183,0.35)]'
                                  : 'border-white/20 bg-white/[0.03]'
                            }`}
                          />

                          {/* Inner Circular Aperture */}
                          <span className="relative flex h-[118px] w-[118px] items-center justify-center overflow-hidden rounded-full bg-[#04090E]">
                            {/* TAP TO CONNECT STATE */}
                            <span
                              className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0B6E82]/45 to-[#06121A] transition-all duration-500 ${
                                isSecured
                                  ? 'opacity-0 scale-75 pointer-events-none'
                                  : 'opacity-100 scale-100'
                              }`}
                            >
                              <Power
                                className={`h-11 w-11 transition-colors duration-300 ${
                                  isConnecting
                                    ? 'text-[#38D9E8]'
                                    : 'text-[#38D9E8] group-hover:text-white'
                                }`}
                                aria-hidden="true"
                              />
                              {isConnecting && (
                                <span
                                  aria-hidden="true"
                                  className="animate-scan-sweep absolute inset-x-3 h-0.5 bg-[#38D9E8] shadow-[0_0_12px_#38D9E8]"
                                />
                              )}
                              <span className="mt-2 text-[10px] font-semibold tracking-wide text-slate-100">
                                {isConnecting ? 'Connecting…' : 'Tap to Connect'}
                              </span>
                            </span>

                            {/* ROTATING UPLOADED CYAN EARTH GLOBE STATE */}
                            <span
                              className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
                                isSecured
                                  ? 'opacity-100 scale-100'
                                  : 'opacity-0 scale-125 pointer-events-none'
                              }`}
                            >
                              <img
                                src={ASSETS.earthGlobe}
                                alt="Rotating encrypted Earth network globe"
                                referrerPolicy="no-referrer"
                                className="h-full w-full rounded-full object-cover mix-blend-screen animate-globe-spin"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 rounded-full bg-radial from-transparent via-transparent to-[#04090E]/55"
                              />
                              <span className="absolute bottom-2 inline-flex items-center gap-1 rounded-full border border-[#38D9E8]/50 bg-[#060B11]/85 px-2 py-0.5 text-[9px] font-semibold text-[#38D9E8] backdrop-blur-sm">
                                <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                                <span>Secured</span>
                              </span>
                            </span>
                          </span>
                        </button>
                      </div>

                      {/* Compact Quick-Action Control Buttons */}
                      <div className="mb-3.5 grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setKillSwitch((v) => !v)}
                          aria-pressed={killSwitch}
                          className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border py-2 text-[9px] font-medium transition-colors ${
                            killSwitch
                              ? 'border-[#38D9E8]/40 bg-[#0EA5B7]/14 text-[#38D9E8]'
                              : 'border-white/8 bg-white/[0.02] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kill Switch</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSplitTunnel((v) => !v)}
                          aria-pressed={splitTunnel}
                          className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border py-2 text-[9px] font-medium transition-colors ${
                            splitTunnel
                              ? 'border-[#38D9E8]/40 bg-[#0EA5B7]/14 text-[#38D9E8]'
                              : 'border-white/8 bg-white/[0.02] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Split className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Split</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setAutoConnect((v) => !v)}
                          aria-pressed={autoConnect}
                          className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border py-2 text-[9px] font-medium transition-colors ${
                            autoConnect
                              ? 'border-[#38D9E8]/40 bg-[#0EA5B7]/14 text-[#38D9E8]'
                              : 'border-white/8 bg-white/[0.02] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Auto-On</span>
                        </button>
                      </div>

                      {/* Interactive Server Node Selector */}
                      <div className="space-y-1.5">
                        {HERO_NODES.map((node, idx) => {
                          const active = idx === selectedNodeIdx;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => {
                                setSelectedNodeIdx(idx);
                                setPhase('secured');
                              }}
                              className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-2 text-left transition-all duration-200 ${
                                active
                                  ? 'border-[#38D9E8]/45 bg-[#0EA5B7]/14 text-white'
                                  : 'border-white/8 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="truncate text-[11px] font-semibold">
                                  {node.city} · {node.id}
                                </p>
                                <p className="text-[9px] text-slate-400">
                                  {node.note}
                                </p>
                              </div>
                              <div className="flex shrink-0 items-center gap-1.5">
                                <span className="font-mono text-[10px] tabular-nums text-[#38D9E8]">
                                  {node.latency} ms
                                </span>
                                {active && (
                                  <Check className="h-3 w-3 text-[#38D9E8]" aria-hidden="true" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Quiet Protocol Footer inside Android Handset */}
                      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[9px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Lock className="h-2.5 w-2.5 text-[#38D9E8]" aria-hidden="true" />
                          <span>WireGuard 256-bit</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Globe className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>{currentNode.id}</span>
                        </span>
                      </div>

                      {/* Sleek Android Navigation Gesture Pill */}
                      <div className="mt-2.5 flex justify-center" aria-hidden="true">
                        <span className="h-[3px] w-20 rounded-full bg-white/25" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile-Exclusive Radiating Holographic Data Cards (mirrors desktop experience on phones!) */}
          <div
            aria-hidden={!isSecured}
            className={`sm:hidden col-span-full grid grid-cols-2 gap-2.5 px-1 transition-all duration-700 ease-out ${
              isSecured
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-40 translate-y-2 scale-[0.98]'
            }`}
          >
            <div className="flex flex-col rounded-xl border border-[#38D9E8]/30 bg-[#08131D]/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
              <span className="text-[10px] font-medium text-slate-400">Tunnel Cipher</span>
              <span className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#38D9E8]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                256-bit AES
              </span>
            </div>
            <div className="flex flex-col rounded-xl border border-[#38D9E8]/30 bg-[#08131D]/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
              <span className="text-[10px] font-medium text-slate-400">Live Throughput</span>
              <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-white tabular-nums">
                <ArrowDown className="h-3 w-3 text-[#38D9E8]" aria-hidden="true" />
                {speedMbps} Mbps
              </span>
            </div>
            <div className="flex flex-col rounded-xl border border-white/15 bg-[#08131D]/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
              <span className="text-[10px] font-medium text-slate-400">Masked IP</span>
              <span className="mt-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                {currentNode.ip}
              </span>
            </div>
            <div className="flex flex-col rounded-xl border border-[#38D9E8]/30 bg-[#08131D]/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
              <span className="text-[10px] font-medium text-slate-400">DNS & WebRTC</span>
              <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#38D9E8]">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                0 Leaks Found
              </span>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Proof Strip below the Hero Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 lg:grid-cols-4 lg:gap-10">
          <div>
            <p className="font-display text-2xl font-bold text-white tabular-nums lg:text-3xl">
              100%
            </p>
            <p className="mt-1 text-xs font-medium text-slate-400 lg:text-sm">
              White-label or built from zero
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white lg:text-3xl">
              Senior Team
            </p>
            <p className="mt-1 text-xs font-medium text-slate-400 lg:text-sm">
              Mobile · Backend · Security
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white lg:text-3xl">
              Full Stack
            </p>
            <p className="mt-1 text-xs font-medium text-slate-400 lg:text-sm">
              App · Server · Admin console
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white tabular-nums lg:text-3xl">
              6 Weeks
            </p>
            <p className="mt-1 text-xs font-medium text-slate-400 lg:text-sm">
              Typical brief to store release
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
