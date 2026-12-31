import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  CreditCard,
  Eye,
  EyeOff,
  Globe2,
  KeyRound,
  Languages,
  Laptop,
  Layers,
  Lock,
  MoveHorizontal,
  Palette,
  Pause,
  Play,
  Power,
  Radio,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  Type,
  Zap,
} from 'lucide-react';
import { ASSETS, SERVICES, WHITE_LABEL_BRANDS, type ServiceItem } from '../data/content';
import { ScrollReveal } from './ScrollReveal';

type DeviceId = 'laptop' | 'ipad' | 'android' | 'iphone';
type DeviceKey = 'all' | DeviceId;
type CountryCode = 'US' | 'UK' | 'SG' | 'AE' | 'DE' | 'JP';
type ProtocolName = 'WireGuard' | 'IKEv2' | 'OpenVPN';

interface CountryOption {
  code: CountryCode;
  name: string;
  city: string;
  server: string;
  ping: number;
  ip: string;
  mbps: number;
  x: number;
  y: number;
}

const ORIGIN_POINT = { x: 562, y: 278, label: 'Your Device' };

const COUNTRIES: CountryOption[] = [
  { code: 'SG', name: 'Singapore', city: 'Singapore', server: 'SG-04', ping: 18, ip: '103.84.212.14', mbps: 842, x: 758, y: 354 },
  { code: 'AE', name: 'UAE', city: 'Dubai', server: 'AE-01', ping: 22, ip: '185.191.42.19', mbps: 794, x: 620, y: 289 },
  { code: 'JP', name: 'Japan', city: 'Tokyo', server: 'JP-08', ping: 27, ip: '45.77.184.62', mbps: 768, x: 862, y: 239 },
  { code: 'UK', name: 'UK', city: 'London', server: 'UK-09', ping: 29, ip: '194.36.98.11', mbps: 735, x: 456, y: 188 },
  { code: 'DE', name: 'Germany', city: 'Frankfurt', server: 'DE-11', ping: 31, ip: '185.42.198.73', mbps: 816, x: 505, y: 193 },
  { code: 'US', name: 'USA', city: 'New York', server: 'US-22', ping: 44, ip: '198.51.100.89', mbps: 690, x: 254, y: 232 },
];

const PROTOCOLS: ProtocolName[] = ['WireGuard', 'IKEv2', 'OpenVPN'];

function CountryFlag({ code, className = 'h-3 w-4' }: { code: CountryCode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`shrink-0 rounded-[2px] shadow-sm ring-1 ring-white/20 ${className}`}
      aria-hidden="true"
    >
      {code === 'SG' && (
        <>
          <rect width="24" height="8" fill="#EF3340" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <circle cx="6.2" cy="4" r="2.2" fill="#FFFFFF" />
          <circle cx="7" cy="4" r="1.8" fill="#EF3340" />
          <circle cx="8.6" cy="3.1" r="0.55" fill="#FFFFFF" />
          <circle cx="9.8" cy="4.2" r="0.55" fill="#FFFFFF" />
          <circle cx="8.5" cy="5.2" r="0.55" fill="#FFFFFF" />
        </>
      )}
      {code === 'US' && (
        <>
          <rect width="24" height="16" fill="#B22234" />
          <rect y="2" width="24" height="2" fill="#FFFFFF" />
          <rect y="6" width="24" height="2" fill="#FFFFFF" />
          <rect y="10" width="24" height="2" fill="#FFFFFF" />
          <rect y="14" width="24" height="2" fill="#FFFFFF" />
          <rect width="10.5" height="9" fill="#3C3B6E" />
          <circle cx="2.5" cy="2.3" r="0.6" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.3" r="0.6" fill="#FFFFFF" />
          <circle cx="8" cy="2.3" r="0.6" fill="#FFFFFF" />
          <circle cx="3.8" cy="4.6" r="0.6" fill="#FFFFFF" />
          <circle cx="6.6" cy="4.6" r="0.6" fill="#FFFFFF" />
          <circle cx="2.5" cy="6.8" r="0.6" fill="#FFFFFF" />
          <circle cx="5.2" cy="6.8" r="0.6" fill="#FFFFFF" />
          <circle cx="8" cy="6.8" r="0.6" fill="#FFFFFF" />
        </>
      )}
      {code === 'UK' && (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.6" />
        </>
      )}
      {code === 'AE' && (
        <>
          <rect width="24" height="5.34" fill="#00732F" />
          <rect y="5.34" width="24" height="5.33" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#000000" />
          <rect width="6.5" height="16" fill="#FF0000" />
        </>
      )}
      {code === 'DE' && (
        <>
          <rect width="24" height="5.34" fill="#000000" />
          <rect y="5.34" width="24" height="5.33" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </>
      )}
      {code === 'JP' && (
        <>
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.4" fill="#BC002D" />
        </>
      )}
    </svg>
  );
}

interface DeviceState {
  connected: boolean;
  country: CountryCode;
  protocol: ProtocolName;
  killSwitch: boolean;
  mbps: number;
}

const INITIAL_DEVICE_STATES: Record<DeviceId, DeviceState> = {
  laptop: { connected: true, country: 'US', protocol: 'WireGuard', killSwitch: true, mbps: 842 },
  ipad: { connected: true, country: 'UK', protocol: 'WireGuard', killSwitch: true, mbps: 618 },
  android: { connected: true, country: 'SG', protocol: 'IKEv2', killSwitch: true, mbps: 594 },
  iphone: { connected: true, country: 'AE', protocol: 'WireGuard', killSwitch: true, mbps: 635 },
};

const DEVICE_META: {
  id: DeviceId;
  label: string;
  os: string;
  capability: string;
}[] = [
  {
    id: 'laptop',
    label: 'Laptop',
    os: 'macOS & Windows',
    capability: 'Menu bar app & WireGuard DCO',
  },
  {
    id: 'ipad',
    label: 'iPad',
    os: 'iPadOS Native',
    capability: 'Split-view & low-power tunnel',
  },
  {
    id: 'android',
    label: 'Android',
    os: 'Android 14+ App',
    capability: 'Always-on VPN & split tunnel',
  },
  {
    id: 'iphone',
    label: 'iPhone',
    os: 'iOS Network Ext.',
    capability: 'Face ID & silent 5G handoff',
  },
];

const GUIDED_STEPS: {
  device: DeviceId;
  country: CountryCode;
  protocol: ProtocolName;
  caption: string;
}[] = [
  { device: 'laptop', country: 'DE', protocol: 'WireGuard', caption: 'Laptop switched to Germany (DE-11)' },
  { device: 'ipad', country: 'JP', protocol: 'OpenVPN', caption: 'iPad routed via Tokyo (JP-08)' },
  { device: 'android', country: 'AE', protocol: 'IKEv2', caption: 'Android secured in Dubai (AE-01)' },
  { device: 'iphone', country: 'SG', protocol: 'WireGuard', caption: 'iPhone locked on Singapore (SG-04)' },
];

type StageMode = 'map' | 'xray' | 'device';

function GlobalTunnelShowcase({
  image,
  imageAlt,
  selected,
  onSelect,
  devices,
  setDevices,
  mode,
  setMode,
}: {
  image: string;
  imageAlt: string;
  selected: DeviceId;
  onSelect: (id: DeviceId) => void;
  devices: Record<DeviceId, DeviceState>;
  setDevices: React.Dispatch<React.SetStateAction<Record<DeviceId, DeviceState>>>;
  mode: StageMode;
  setMode: (m: StageMode) => void;
}) {
  const [autoHop, setAutoHop] = useState(false);
  const [xrayPct, setXrayPct] = useState(52);
  const [isDragging, setIsDragging] = useState(false);

  const activeMeta = DEVICE_META.find((d) => d.id === selected) ?? DEVICE_META[0];
  const activeState = devices[selected];
  const activeCountry = COUNTRIES.find((c) => c.code === activeState.country) ?? COUNTRIES[0];

  useEffect(() => {
    if (!autoHop) return;
    const timer = window.setInterval(() => {
      setDevices((prev) => {
        const curIdx = COUNTRIES.findIndex((c) => c.code === prev[selected].country);
        const nextCountry = COUNTRIES[(curIdx + 1) % COUNTRIES.length];
        return {
          ...prev,
          [selected]: {
            ...prev[selected],
            connected: true,
            country: nextCountry.code,
            mbps: nextCountry.mbps,
          },
        };
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoHop, selected, setDevices]);

  const updateActive = (patch: Partial<DeviceState>) => {
    setAutoHop(false);
    setDevices((prev) => ({
      ...prev,
      [selected]: { ...prev[selected], ...patch },
    }));
  };

  const selectCountry = (c: CountryOption) => {
    updateActive({ country: c.code, connected: true, mbps: c.mbps });
  };

  // Compute graceful quadratic Bézier route arc on 1000×562.5 map viewBox
  const dx = activeCountry.x - ORIGIN_POINT.x;
  const dy = activeCountry.y - ORIGIN_POINT.y;
  const dist = Math.hypot(dx, dy);
  const midX = (ORIGIN_POINT.x + activeCountry.x) / 2;
  const lift = Math.max(58, Math.min(148, dist * 0.34));
  const midY = Math.min(ORIGIN_POINT.y, activeCountry.y) - lift;
  const arcPath = `M ${ORIGIN_POINT.x} ${ORIGIN_POINT.y} Q ${midX} ${midY} ${activeCountry.x} ${activeCountry.y}`;

  const updateXrayFromClientX = (rect: DOMRect, clientX: number) => {
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setXrayPct(Math.max(12, Math.min(88, pct)));
  };

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-[#050B12]">
      {/* Slim Top 3-Mode Segmented Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#070E18] px-3.5 py-2.5">
        <div className="flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5">
          {[
            { id: 'map' as StageMode, label: 'Tunnel Map', icon: Globe2 },
            { id: 'xray' as StageMode, label: 'Privacy X-Ray', icon: Eye },
            { id: 'device' as StageMode, label: 'App View', icon: Smartphone },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                  active
                    ? 'bg-[#0EA5B7] text-[#050B12] shadow-sm'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <TabIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[11px]">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: activeState.connected ? '#38D9E8' : '#F43F5E' }}
          />
          <span className="font-mono text-[10px] font-medium text-slate-300">
            {activeState.connected
              ? `${activeMeta.label} · Protected`
              : `${activeMeta.label} · Exposed`}
          </span>
        </div>
      </div>

      {/* Main Interactive Visual Stage */}
      <div className="relative h-[300px] w-full flex-1 overflow-hidden bg-[#050B13] sm:h-[370px] lg:h-[395px]">
        {/* MODE 1: Live Global Tunnel Map */}
        {mode === 'map' && (
          <div className="relative h-full w-full">
            <img
              src={ASSETS.globalMap || image}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-all duration-500"
              style={{
                filter: activeState.connected
                  ? 'brightness(1.06) saturate(1.1)'
                  : 'brightness(0.72) saturate(0.45)',
              }}
            />

            {/* Subtle Ocean Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B13] via-transparent to-[#050B13]/40"
            />

            {/* Animated SVG Route Arc Layer (Exact 16:9 Alignment) */}
            <svg
              viewBox="0 0 1000 562.5"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <filter id="arcGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft ambient baseline connections between hubs */}
              {activeState.connected &&
                COUNTRIES.filter((c) => c.code !== activeCountry.code).map((c) => (
                  <line
                    key={c.code}
                    x1={ORIGIN_POINT.x}
                    y1={ORIGIN_POINT.y}
                    x2={c.x}
                    y2={c.y}
                    stroke="#38D9E8"
                    strokeOpacity="0.11"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />
                ))}

              {/* Active Curved Tunnel Route */}
              {activeState.connected ? (
                <>
                  <path
                    d={arcPath}
                    fill="none"
                    stroke="#0EA5B7"
                    strokeWidth="4.5"
                    strokeOpacity="0.28"
                    filter="url(#arcGlow)"
                  />
                  <path
                    d={arcPath}
                    fill="none"
                    stroke="#38D9E8"
                    strokeWidth="2.2"
                    strokeDasharray="8 10"
                    className="animate-tunnel-dash"
                  />
                </>
              ) : (
                <path
                  d={arcPath}
                  fill="none"
                  stroke="#F43F5E"
                  strokeWidth="1.6"
                  strokeOpacity="0.45"
                  strokeDasharray="4 8"
                />
              )}

              {/* Origin Device Point */}
              <circle
                cx={ORIGIN_POINT.x}
                cy={ORIGIN_POINT.y}
                r="13"
                fill={activeState.connected ? '#38D9E8' : '#F43F5E'}
                fillOpacity="0.16"
              />
              <circle
                cx={ORIGIN_POINT.x}
                cy={ORIGIN_POINT.y}
                r="5.5"
                fill={activeState.connected ? '#FFFFFF' : '#F43F5E'}
                stroke={activeState.connected ? '#0EA5B7' : '#881337'}
                strokeWidth="2.5"
              />
            </svg>

            {/* Interactive Clickable Country Hub Pins directly on the Map */}
            {COUNTRIES.map((c) => {
              const isSelected = activeCountry.code === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => selectCountry(c)}
                  style={{
                    left: `${(c.x / 1000) * 100}%`,
                    top: `${(c.y / 562.5) * 100}%`,
                  }}
                  aria-label={`Route VPN through ${c.city} (${c.ping} ms)`}
                  className={`group/pin absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-200 focus-visible:outline-none ${
                    isSelected ? 'z-20 scale-105' : 'z-10 hover:z-20 hover:scale-105'
                  }`}
                >
                  {isSelected && activeState.connected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -m-2 rounded-full bg-[#38D9E8]/25 blur-[6px]"
                    />
                  )}
                  <span
                    className={`relative flex items-center gap-1.5 rounded-full border px-1.5 py-0.5 shadow-lg backdrop-blur-md transition-all sm:px-2 sm:py-1 ${
                      isSelected
                        ? activeState.connected
                          ? 'border-[#38D9E8] bg-[#061823]/95 text-white'
                          : 'border-rose-400 bg-[#1F0B12]/95 text-white'
                        : 'border-white/15 bg-[#07121E]/85 text-slate-300 group-hover/pin:border-[#38D9E8]/60 group-hover/pin:text-white'
                    }`}
                  >
                    <CountryFlag code={c.code} className="h-2.5 w-3.5" />
                    <span
                      className={`text-[9px] font-semibold tracking-tight sm:text-[10px] ${
                        isSelected ? 'inline' : 'hidden sm:inline'
                      }`}
                    >
                      {c.city}
                    </span>
                  </span>
                </button>
              );
            })}

            {/* Bottom Glass Readout Bar */}
            <div className="absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/12 bg-[#06101B]/88 px-3.5 py-2.5 backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-2.5">
                <CountryFlag code={activeCountry.code} className="h-3.5 w-5" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {activeState.connected
                      ? `${activeCountry.city} · ${activeCountry.server}`
                      : 'Local ISP · Unprotected'}
                  </p>
                  <p className="font-mono text-[10px] tabular-nums text-slate-300">
                    {activeState.connected ? (
                      <>
                        <span>IP {activeCountry.ip}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span className="text-[#38D9E8]">{activeCountry.ping} ms</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span>{activeState.mbps} Mbps</span>
                      </>
                    ) : (
                      <span className="text-rose-400">Real IP 94.205.118.42 visible</span>
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAutoHop((h) => !h)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${
                  autoHop
                    ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                    : 'border-white/15 bg-white/[0.06] text-slate-200 hover:border-[#38D9E8]/50 hover:text-white'
                }`}
              >
                {autoHop ? (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Stop Tour</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#38D9E8]" aria-hidden="true" />
                    <span>Auto Hop</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* MODE 2: Interactive Draggable Privacy X-Ray (Without VPN vs With A1S VPN) */}
        {mode === 'xray' && (
          <div
            role="presentation"
            className="relative h-full w-full select-none overflow-hidden touch-none"
            onPointerDown={(e) => {
              setIsDragging(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              updateXrayFromClientX(e.currentTarget.getBoundingClientRect(), e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDragging) return;
              updateXrayFromClientX(e.currentTarget.getBoundingClientRect(), e.clientX);
            }}
            onPointerUp={() => setIsDragging(false)}
          >
            {/* Subtle Map Texture Underneath */}
            <img
              src={ASSETS.globalMap || image}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            />

            {/* RIGHT LAYER (Full base): WITH A1S VPN — Encrypted Ocean-Teal Shield */}
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#061A25]/95 via-[#071521]/92 to-[#040B13]/95 p-5 sm:p-7">
              <div className="flex items-center justify-end gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#38D9E8]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>With A1S VPN · Encrypted</span>
                </span>
              </div>

              <div className="ml-auto w-full max-w-[260px] space-y-2.5 text-right sm:max-w-[300px]">
                <div className="rounded-xl border border-[#38D9E8]/25 bg-[#08222F]/75 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-slate-400">Visible IP Address</p>
                  <p className="mt-0.5 flex items-center justify-end gap-1.5 font-mono text-xs font-bold text-[#38D9E8] tabular-nums">
                    <CountryFlag code={activeCountry.code} className="h-2.5 w-3.5" />
                    <span>{activeCountry.ip}</span>
                  </p>
                </div>
                <div className="rounded-xl border border-[#38D9E8]/25 bg-[#08222F]/75 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-slate-400">Tunnel Encryption</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                    {activeState.protocol} · 256-bit
                  </p>
                </div>
                <div className="rounded-xl border border-[#38D9E8]/25 bg-[#08222F]/75 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-slate-400">DNS & Wi-Fi Privacy</p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    Zero leaks · Shield Locked
                  </p>
                </div>
              </div>

              <p className="text-right font-mono text-[10px] text-[#38D9E8]/80">
                Zero-logs RAM-only tunnel · {activeCountry.city}
              </p>
            </div>

            {/* LEFT LAYER (Clipped): WITHOUT VPN — Exposed ISP View */}
            <div
              className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#230E15]/96 via-[#160B11]/94 to-[#0B0609]/96 p-5 sm:p-7"
              style={{ clipPath: `inset(0 ${100 - xrayPct}% 0 0)` }}
            >
              <div className="flex items-center justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-rose-400">
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                  <span>Without VPN · Exposed</span>
                </span>
              </div>

              <div className="mr-auto w-full max-w-[260px] space-y-2.5 text-left sm:max-w-[300px]">
                <div className="rounded-xl border border-rose-500/25 bg-[#2A1018]/75 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-rose-200/70">Real IP Address</p>
                  <p className="mt-0.5 font-mono text-xs font-bold text-rose-300 tabular-nums">
                    94.205.118.42 (Visible)
                  </p>
                </div>
                <div className="rounded-xl border border-rose-500/25 bg-[#2A1018]/75 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-rose-200/70">ISP & Network Logs</p>
                  <p className="mt-0.5 text-xs font-semibold text-rose-100">
                    Browsing domains exposed
                  </p>
                </div>
                <div className="rounded-xl border border-rose-500/25 bg-[#2A1018]/75 p-3 backdrop-blur-sm">
                  <p className="text-[10px] text-rose-200/70">Public Wi-Fi & DNS</p>
                  <p className="mt-0.5 text-xs font-semibold text-rose-100">
                    Unencrypted plaintext traffic
                  </p>
                </div>
              </div>

              <p className="font-mono text-[10px] text-rose-300/80">
                Trackers & ISP see your live activity
              </p>
            </div>

            {/* Draggable Glass Curtain Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 flex flex-col items-center justify-center"
              style={{ left: `${xrayPct}%` }}
            >
              <div className="h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-white/30 via-[#38D9E8] to-white/30 shadow-[0_0_14px_rgba(56,217,232,0.75)]" />
              <span className="absolute flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-white/40 bg-[#071421]/95 text-[#38D9E8] shadow-xl">
                <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            {/* Subtle Instruction + Keyboard Range Accessibility */}
            <input
              type="range"
              min={12}
              max={88}
              value={Math.round(xrayPct)}
              onChange={(e) => setXrayPct(Number(e.target.value))}
              aria-label="Drag to compare exposed ISP traffic vs encrypted A1S VPN tunnel"
              className="sr-only"
            />
            <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-3 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">
              Drag handle to compare
            </span>
          </div>
        )}

        {/* MODE 3: Spacious Single-Device Native App Preview */}
        {mode === 'device' && (
          <div className="relative flex h-full w-full flex-col items-center justify-center px-5 py-4">
            <img
              src={ASSETS.globalMap || image}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B13]/65 via-[#050B13]/55 to-[#050B13]/90"
            />

            {/* Single Focused Platform Frame */}
            <div
              className={`relative z-10 flex w-full flex-col justify-between overflow-hidden border border-white/15 bg-[#071420]/95 p-4 text-white shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-md transition-all duration-300 sm:p-5 ${
                selected === 'laptop'
                  ? 'max-w-[490px] rounded-xl aspect-[16/10]'
                  : selected === 'ipad'
                    ? 'max-w-[380px] rounded-2xl aspect-[4/3]'
                    : 'max-w-[260px] rounded-[26px] border-2 border-[#3A4A5C]'
              }`}
              style={{
                boxShadow: activeState.connected
                  ? '0 24px 60px rgba(0,0,0,0.85), 0 0 42px rgba(14,165,183,0.18)'
                  : '0 24px 60px rgba(0,0,0,0.85)',
              }}
            >
              {/* App Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <img
                    src={ASSETS.logo}
                    alt=""
                    className="h-5 w-5 rounded object-contain"
                  />
                  <div>
                    <p className="text-xs font-bold leading-none text-white">A1S VPN</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {activeMeta.label} · {activeMeta.os}
                    </p>
                  </div>
                </div>
                <span
                  className="font-mono text-[10px] font-semibold"
                  style={{ color: activeState.connected ? '#38D9E8' : '#FB7185' }}
                >
                  {activeState.protocol}
                </span>
              </div>

              {/* Center Giant Tappable Power Button */}
              <div className="my-3 flex flex-col items-center justify-center text-center">
                <button
                  type="button"
                  onClick={() => updateActive({ connected: !activeState.connected })}
                  className="group/btn flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-full border-2 transition-all duration-300 hover:scale-105 focus-visible:outline-none sm:h-24 sm:w-24"
                  style={{
                    borderColor: activeState.connected ? '#38D9E8' : '#F43F5E',
                    backgroundColor: activeState.connected
                      ? 'rgba(14,165,183,0.16)'
                      : 'rgba(244,63,94,0.12)',
                    boxShadow: activeState.connected
                      ? '0 0 32px rgba(56,217,232,0.32)'
                      : 'none',
                  }}
                >
                  {activeState.connected ? (
                    <ShieldCheck className="h-8 w-8 text-[#38D9E8] sm:h-9 sm:w-9" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-8 w-8 text-rose-400 sm:h-9 sm:w-9" aria-hidden="true" />
                  )}
                  <span
                    className="mt-1 font-mono text-[9px] font-bold tracking-wider"
                    style={{ color: activeState.connected ? '#38D9E8' : '#FB7185' }}
                  >
                    {activeState.connected ? 'ON' : 'OFF'}
                  </span>
                </button>

                <div className="mt-3 flex items-center gap-2">
                  <CountryFlag code={activeCountry.code} className="h-3.5 w-5" />
                  <span className="text-sm font-bold text-white">
                    {activeState.connected ? activeCountry.city : 'Disconnected'}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] tabular-nums text-slate-300">
                  {activeState.connected
                    ? `${activeCountry.ip} · ${activeCountry.ping} ms · ${activeState.mbps} Mbps`
                    : 'Tap shield to encrypt connection'}
                </p>
              </div>

              {/* App Footer Status */}
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3 text-[#38D9E8]" aria-hidden="true" />
                  <span>{activeState.killSwitch ? 'Kill Switch ON' : 'Kill Switch OFF'}</span>
                </span>
                <span className="font-mono text-slate-400">{activeCountry.server}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ultra-Clean 2-Row Control Footer — Zero Clutter */}
      <div className="flex flex-col gap-2.5 border-t border-white/10 bg-[#060D16] p-3.5 text-white">
        {/* Row 1: 6 Country Hub Switcher with Crisp SVG Flags */}
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {COUNTRIES.map((c) => {
            const isPicked = activeCountry.code === c.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => selectCountry(c)}
                className={`flex cursor-pointer items-center justify-between gap-1 rounded-lg border px-2 py-1.5 text-left transition-all ${
                  isPicked
                    ? 'border-[#38D9E8] bg-[#0EA5B7]/20 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <CountryFlag code={c.code} className="h-2.5 w-3.5" />
                  <span className="truncate text-[10px] font-semibold">{c.name}</span>
                </span>
                <span className="hidden font-mono text-[9px] text-[#38D9E8] tabular-nums sm:inline">
                  {c.ping}
                </span>
              </button>
            );
          })}
        </div>

        {/* Row 2: Protocol Segmented Switch + Kill Switch + Master Power */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {PROTOCOLS.map((proto) => {
              const isProto = activeState.protocol === proto;
              return (
                <button
                  key={proto}
                  type="button"
                  onClick={() => updateActive({ protocol: proto })}
                  className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${
                    isProto
                      ? 'border-[#38D9E8]/60 bg-[#0EA5B7]/20 text-[#38D9E8]'
                      : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                  }`}
                >
                  {proto}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateActive({ killSwitch: !activeState.killSwitch })}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${
                activeState.killSwitch
                  ? 'border-[#38D9E8]/40 bg-[#0EA5B7]/15 text-[#38D9E8]'
                  : 'border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="h-3 w-3" aria-hidden="true" />
              <span>Kill Switch</span>
            </button>
            <button
              type="button"
              onClick={() => updateActive({ connected: !activeState.connected })}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-[11px] font-bold transition-all ${
                activeState.connected
                  ? 'border-[#38D9E8] bg-[#0EA5B7] text-[#050B12]'
                  : 'border-rose-400/60 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30'
              }`}
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeState.connected ? 'VPN ON' : 'Connect'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function WhiteLabelTriadDemo({
  image,
  imageAlt,
  activeIdx,
  setActiveIdx,
  brandName,
  setBrandName,
  powered,
  setPowered,
}: {
  image: string;
  imageAlt: string;
  activeIdx: number;
  setActiveIdx: (idx: number) => void;
  brandName: string;
  setBrandName: (name: string) => void;
  powered: boolean;
  setPowered: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const selected = WHITE_LABEL_BRANDS[activeIdx];
  const displayName = brandName.trim() || selected.name;

  // Approximate horizontal anchor centers over the 3 floating phones in image_f54d1e34
  const phoneZones = [
    { left: '6%', width: '29%' },
    { left: '35.5%', width: '29%' },
    { left: '65%', width: '29%' },
  ];

  return (
    <div className="relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#edf1f4]">
      {/* Clickable 3-Phone Studio Image Stage */}
      <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-700 ease-out"
          style={{
            transform: `scale(1.04) translate3d(${activeIdx === 0 ? '2%' : activeIdx === 2 ? '-2%' : '0%'}, 0, 0)`,
          }}
        />

        {/* Subtle interactive focus spotlight behind the active phone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 w-[32%] rounded-full blur-2xl transition-all duration-500"
          style={{
            left: activeIdx === 0 ? '5%' : activeIdx === 1 ? '34%' : '63%',
            backgroundColor: powered ? selected.accentSoft : 'transparent',
          }}
        />

        {/* Direct clickable hot-zones on each of the 3 phones */}
        {phoneZones.map((zone, idx) => {
          const b = WHITE_LABEL_BRANDS[idx];
          const isSelected = idx === activeIdx;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Preview ${b.name} identity`}
              style={{ left: zone.left, width: zone.width }}
              className="group absolute inset-y-4 z-10 cursor-pointer rounded-2xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B141E]"
            >
              <span
                className={`absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold backdrop-blur-md transition-all duration-300 ${
                  isSelected
                    ? 'bg-[#060B11]/90 text-white shadow-lg scale-100'
                    : 'bg-white/75 text-[#0B141E] opacity-80 group-hover:opacity-100 scale-95'
                }`}
              >
                {isSelected ? `${displayName} · ${powered ? 'ON' : 'OFF'}` : b.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Interactive Brand Customizer Strip right below the 3 phones */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 bg-[#070E16] px-3.5 py-2.5 text-white">
        <div className="flex items-center gap-1.5">
          {WHITE_LABEL_BRANDS.map((b, idx) => {
            const selectedItem = idx === activeIdx;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                title={b.name}
                className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border px-2 text-[10px] font-medium transition-all ${
                  selectedItem
                    ? 'border-white/40 bg-white/12 text-white'
                    : 'border-white/10 bg-transparent text-slate-400 hover:text-white'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: b.accentHex }}
                />
                <span className="hidden sm:inline">{b.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <input
            type="text"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="Type your brand…"
            aria-label="Preview your custom VPN brand name"
            className="h-7 w-full max-w-[140px] rounded-md border border-white/15 bg-white/[0.06] px-2.5 text-[11px] text-white placeholder:text-slate-400 focus:border-[#38D9E8] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setPowered((p) => !p)}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2.5 text-[10px] font-semibold text-[#060B11] transition-all"
            style={{ backgroundColor: powered ? selected.accentHex : '#64748B' }}
          >
            <Power className="h-3 w-3" aria-hidden="true" />
            <span>{powered ? 'Active' : 'Off'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ServiceVisualBox({
  service,
  selectedDevice,
  onSelectDevice,
  devices,
  setDevices,
  stageMode,
  setStageMode,
  wlActiveIdx,
  setWlActiveIdx,
  wlBrandName,
  setWlBrandName,
  wlPowered,
  setWlPowered,
}: {
  service: ServiceItem;
  selectedDevice: DeviceId;
  onSelectDevice: (id: DeviceId) => void;
  devices: Record<DeviceId, DeviceState>;
  setDevices: React.Dispatch<React.SetStateAction<Record<DeviceId, DeviceState>>>;
  stageMode: StageMode;
  setStageMode: (m: StageMode) => void;
  wlActiveIdx: number;
  setWlActiveIdx: (idx: number) => void;
  wlBrandName: string;
  setWlBrandName: (name: string) => void;
  wlPowered: boolean;
  setWlPowered: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  if (service.visualType === 'photo-hand' && service.image) {
    return (
      <GlobalTunnelShowcase
        image={service.image}
        imageAlt={service.imageAlt || service.title}
        selected={selectedDevice}
        onSelect={onSelectDevice}
        devices={devices}
        setDevices={setDevices}
        mode={stageMode}
        setMode={setStageMode}
      />
    );
  }

  if (service.visualType === 'photo-materials' && service.image) {
    return (
      <WhiteLabelTriadDemo
        image={service.image}
        imageAlt={service.imageAlt || service.title}
        activeIdx={wlActiveIdx}
        setActiveIdx={setWlActiveIdx}
        brandName={wlBrandName}
        setBrandName={setWlBrandName}
        powered={wlPowered}
        setPowered={setWlPowered}
      />
    );
  }

  if (service.image) {
    return (
      <div className="relative h-full min-h-[240px] w-full overflow-hidden rounded-xl bg-slate-200">
        <img
          src={service.image}
          alt={service.imageAlt || service.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  if (service.visualType === 'console') {
    return (
      <div className="flex h-full min-h-[240px] flex-col justify-between rounded-xl bg-[#0B141E] p-5 text-white">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">Operations Console</span>
          <span className="font-mono text-[11px] text-[#38D9E8] tabular-nums">99.98% Uptime</span>
        </div>

        <div className="my-5 flex h-24 items-end gap-2">
          {[38, 62, 48, 76, 58, 92, 70, 84].map((val, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#0B6E82] to-[#38D9E8] transition-all duration-300 group-hover:brightness-110"
              style={{ height: `${val}%` }}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-3 text-[11px]">
          <div>
            <p className="text-slate-400">Sessions</p>
            <p className="font-mono font-medium text-white tabular-nums">12,480</p>
          </div>
          <div>
            <p className="text-slate-400">Nodes</p>
            <p className="font-mono font-medium text-white tabular-nums">42 Active</p>
          </div>
          <div>
            <p className="text-slate-400">Region</p>
            <p className="font-mono font-medium text-[#38D9E8]">Global</p>
          </div>
        </div>
      </div>
    );
  }

  // Billing & API Integration bespoke visual
  return (
    <div className="flex h-full min-h-[240px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#0B141E]">Revenue & Auth Flow</span>
        <SlidersHorizontal className="h-4 w-4 text-[#0B6E82]" aria-hidden="true" />
      </div>

      <div className="my-4 space-y-2.5">
        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F4F7F9] px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <CreditCard className="h-4 w-4 text-[#0B6E82]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#0B141E]">Stripe & App Store Billing</span>
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-500">Webhooks</span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F4F7F9] px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <KeyRound className="h-4 w-4 text-[#0B6E82]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#0B141E]">SSO & Device Token Auth</span>
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-500">OAuth 2.0</span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F4F7F9] px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <Layers className="h-4 w-4 text-[#0B6E82]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#0B141E]">Tiered Seat Provisioning</span>
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-500">REST API</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 text-[#0B6E82]" aria-hidden="true" />
          <span>Signed Entitlements</span>
        </span>
        <span className="font-mono tabular-nums text-[#0B141E]">Automated</span>
      </div>
    </div>
  );
}

const WHITE_LABEL_LAYERS = [
  { icon: Sparkles, title: 'Brand Identity', detail: 'Logos, app icon & splash screen' },
  { icon: Palette, title: 'Color & Themes', detail: 'Light, dark & accent token sets' },
  { icon: Type, title: 'Typography & UI', detail: 'Custom fonts & component radius' },
  { icon: Languages, title: 'Copy & Locales', detail: 'RTL/LTR & onboarding messaging' },
];

const WHITE_LABEL_PIPELINE = [
  { step: '01', label: 'Design Token Swap', timing: '24 hrs' },
  { step: '02', label: 'iOS & Android Re-Build', timing: 'Automated' },
  { step: '03', label: 'Store Release Prep', timing: 'Dedicated' },
];

export function ServicesSection() {
  const [selectedDevice, setSelectedDevice] = useState<DeviceId>('laptop');
  const [stageMode, setStageMode] = useState<StageMode>('map');
  const [devices, setDevices] = useState<Record<DeviceId, DeviceState>>(INITIAL_DEVICE_STATES);
  const [wlActiveIdx, setWlActiveIdx] = useState(0);
  const [wlBrandName, setWlBrandName] = useState('');
  const [wlPowered, setWlPowered] = useState(true);

  const activeWlBrand = WHITE_LABEL_BRANDS[wlActiveIdx];
  const displayWlName = wlBrandName.trim() || activeWlBrand.name;
  const protectedCount = Object.values(devices).filter((d) => d.connected).length;

  return (
    <section
      id="services"
      data-nav-theme="light"
      className="relative bg-[#F3F6F8] py-24 text-[#0B141E] lg:py-32 studio-grid"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-slate-300/70 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-wider text-[#0B6E82]">
                What We Build
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#0B141E] sm:text-4xl lg:text-5xl text-balance">
                VPN development services, end to end.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-slate-600">
              From the first wireframe to a production-ready release, A1S VPN delivers
              every layer of a modern VPN product.
            </p>
          </div>
        </ScrollReveal>

        {/* Asymmetric Editorial Showcase Grid — Every Part with Its Own Interactive Visual Box */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const isFeatured = idx === 0 || idx === 3;
            return (
              <ScrollReveal
                key={service.number}
                delayMs={(idx % 2) * 80}
                className={isFeatured ? 'md:col-span-2' : 'col-span-1'}
              >
                <article
                  className={`group grid h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-[#0B6E82]/40 hover:shadow-lg hover:shadow-slate-900/[0.04] ${
                    isFeatured
                      ? 'md:grid-cols-12 items-stretch'
                      : 'grid-cols-1'
                  }`}
                >
                  {/* Visual Box */}
                  <div
                    className={`p-3 ${
                      isFeatured
                        ? idx === 3
                          ? 'md:col-span-7 md:order-2'
                          : 'md:col-span-7'
                        : 'aspect-[16/10]'
                    }`}
                  >
                    <ServiceVisualBox
                      service={service}
                      selectedDevice={selectedDevice}
                      onSelectDevice={setSelectedDevice}
                      devices={devices}
                      setDevices={setDevices}
                      stageMode={stageMode}
                      setStageMode={setStageMode}
                      wlActiveIdx={wlActiveIdx}
                      setWlActiveIdx={setWlActiveIdx}
                      wlBrandName={wlBrandName}
                      setWlBrandName={setWlBrandName}
                      wlPowered={wlPowered}
                      setWlPowered={setWlPowered}
                    />
                  </div>

                  {/* Narrative Copy */}
                  <div
                    className={`flex flex-col justify-between p-6 lg:p-7 ${
                      isFeatured
                        ? idx === 3
                          ? 'md:col-span-5 md:order-1'
                          : 'md:col-span-5'
                        : 'flex-1'
                    }`}
                  >
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-medium text-[#0B6E82] tabular-nums">
                          {service.number}
                        </span>
                        <span className="text-slate-400">
                          {service.deliverable}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-[#0B141E] lg:text-[28px] lg:leading-[1.15]">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                        {service.summary}
                      </p>

                      {/* Service 01 — Rich Live-Synced Platform Matrix & Specs Filling All Space */}
                      {idx === 0 && (
                        <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
                          {/* Interactive 4-Platform Cards Synced With Left Console */}
                          <div className="grid grid-cols-2 gap-2.5">
                            {DEVICE_META.map((dev) => {
                              const st = devices[dev.id];
                              const country =
                                COUNTRIES.find((c) => c.code === st.country) ?? COUNTRIES[0];
                              const isSel = selectedDevice === dev.id;
                              const Icon =
                                dev.id === 'laptop'
                                  ? Laptop
                                  : dev.id === 'ipad'
                                    ? Tablet
                                    : Smartphone;

                              return (
                                <button
                                  key={dev.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedDevice(dev.id);
                                    setStageMode('device');
                                  }}
                                  className={`flex cursor-pointer flex-col rounded-xl border p-3 text-left transition-all ${
                                    isSel
                                      ? 'border-[#0B6E82] bg-[#0B6E82]/[0.07] shadow-sm'
                                      : 'border-slate-200 bg-[#F7F9FA] hover:border-slate-300'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                                        isSel
                                          ? 'bg-[#0B6E82] text-white'
                                          : 'bg-white text-[#0B6E82] ring-1 ring-slate-200'
                                      }`}
                                    >
                                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                    </span>
                                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tabular-nums text-slate-600">
                                      <CountryFlag code={country.code} className="h-2.5 w-3.5" />
                                      <span
                                        className="h-1.5 w-1.5 rounded-full"
                                        style={{
                                          backgroundColor: st.connected ? '#0EA5B7' : '#94A3B8',
                                        }}
                                      />
                                    </span>
                                  </div>
                                  <p className="mt-2.5 text-xs font-bold text-[#0B141E]">
                                    {dev.label}
                                  </p>
                                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                                    {dev.capability}
                                  </p>
                                </button>
                              );
                            })}
                          </div>

                          {/* Core Architecture Highlights */}
                          <div className="space-y-2 rounded-xl border border-slate-200/80 bg-[#F7F9FA] p-3.5">
                            <div className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#0B6E82] ring-1 ring-slate-200/80">
                                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <div>
                                <p className="text-xs font-semibold text-[#0B141E]">
                                  Hardware Kill Switch & Leak Shield
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  Instant packet lock across DNS, IPv6, and WebRTC drops.
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#0B6E82] ring-1 ring-slate-200/80">
                                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <div>
                                <p className="text-xs font-semibold text-[#0B141E]">
                                  Real-Time Cross-Device Sync
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  Favorites, policies, and subscription seats mirror automatically.
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#0B6E82] ring-1 ring-slate-200/80">
                                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <div>
                                <p className="text-xs font-semibold text-[#0B141E]">
                                  Native Protocol Engine
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  WireGuard DCO, IKEv2, and OpenVPN with zero-lag switching.
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Dark Engineering Specs Strip */}
                          <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl bg-[#071019] px-3 py-3 text-white">
                            <div className="pr-2 text-center">
                              <p className="font-mono text-sm font-bold text-[#38D9E8] tabular-nums">
                                {protectedCount}/4
                              </p>
                              <p className="mt-0.5 text-[10px] text-slate-400">Active Sync</p>
                            </div>
                            <div className="px-2 text-center">
                              <p className="font-mono text-sm font-bold text-white tabular-nums">
                                &lt;400ms
                              </p>
                              <p className="mt-0.5 text-[10px] text-slate-400">Handshake</p>
                            </div>
                            <div className="pl-2 text-center">
                              <p className="font-mono text-sm font-bold text-white tabular-nums">
                                60 fps
                              </p>
                              <p className="mt-0.5 text-[10px] text-slate-400">Native UI</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Service 04 — Rich Live-Synced White-Label Layer Cards & Rebrand Pipeline */}
                      {idx === 3 && (
                        <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
                          {/* 4 Customizable Layers Grid */}
                          <div className="grid grid-cols-2 gap-2.5">
                            {WHITE_LABEL_LAYERS.map((layer) => {
                              const LayerIcon = layer.icon;
                              return (
                                <div
                                  key={layer.title}
                                  className="flex flex-col rounded-xl border border-slate-200 bg-[#F7F9FA] p-3"
                                >
                                  <span
                                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-white ring-1 ring-slate-200/80"
                                    style={{ color: activeWlBrand.accentHex }}
                                  >
                                    <LayerIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                  </span>
                                  <p className="mt-2.5 text-xs font-bold text-[#0B141E]">
                                    {layer.title}
                                  </p>
                                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                                    {layer.detail}
                                  </p>
                                </div>
                              );
                            })}
                          </div>

                          {/* Live Active Identity Readout Card */}
                          <div
                            className="rounded-xl border border-white/10 bg-[#071019] p-3.5 text-white transition-colors duration-300"
                            style={{
                              boxShadow: wlPowered
                                ? `inset 0 0 0 1px ${activeWlBrand.accentHex}44`
                                : undefined,
                            }}
                          >
                            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                                  style={{
                                    backgroundColor: wlPowered
                                      ? activeWlBrand.accentHex
                                      : '#64748B',
                                  }}
                                />
                                <p className="truncate text-xs font-bold text-white">
                                  {displayWlName}
                                </p>
                              </div>
                              <span
                                className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold"
                                style={{
                                  backgroundColor: `${activeWlBrand.accentHex}22`,
                                  color: activeWlBrand.accentHex,
                                }}
                              >
                                {activeWlBrand.toneLabel}
                              </span>
                            </div>
                            <div className="mt-2.5 grid grid-cols-3 gap-2 text-[10px]">
                              <div>
                                <p className="text-slate-400">Primary Hub</p>
                                <p className="mt-0.5 truncate font-mono font-semibold text-white">
                                  {activeWlBrand.node.split(' · ')[0]}
                                </p>
                              </div>
                              <div>
                                <p className="text-slate-400">Protocol</p>
                                <p className="mt-0.5 truncate font-mono font-semibold text-white">
                                  {activeWlBrand.protocol.split(' ')[0]}
                                </p>
                              </div>
                              <div>
                                <p className="text-slate-400">Status</p>
                                <p
                                  className="mt-0.5 font-mono font-semibold"
                                  style={{
                                    color: wlPowered ? activeWlBrand.accentHex : '#94A3B8',
                                  }}
                                >
                                  {wlPowered ? 'Active Build' : 'Paused'}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Rebrand Delivery Pipeline */}
                          <div className="space-y-2 rounded-xl border border-slate-200/80 bg-[#F7F9FA] p-3">
                            {WHITE_LABEL_PIPELINE.map((item) => (
                              <div
                                key={item.step}
                                className="flex items-center justify-between text-xs"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] font-bold text-[#0B6E82] tabular-nums">
                                    {item.step}
                                  </span>
                                  <span className="font-medium text-[#0B141E]">{item.label}</span>
                                </div>
                                <span className="font-mono text-[10px] font-semibold text-slate-500">
                                  {item.timing}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B141E] transition-colors hover:text-[#0B6E82]"
                      >
                        <span>Discuss this capability</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                      {idx === 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                          <Radio className="h-3 w-3 text-[#0B6E82]" aria-hidden="true" />
                          <span>Synced with demo</span>
                        </span>
                      )}
                      {idx === 3 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                          <ShieldCheck className="h-3 w-3 text-[#0B6E82]" aria-hidden="true" />
                          <span>Zero reseller badges</span>
                        </span>
                      )}
                      {idx !== 0 && idx !== 3 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                          <Globe2 className="h-3 w-3 text-[#0B6E82]" aria-hidden="true" />
                          <span>Full ownership</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
