import { useEffect, useState } from 'react';
import {
  Activity,
  Check,
  Globe,
  Home,
  Lock,
  Palette,
  Power,
  Shield,
  Signal,
  Wifi,
  Zap,
} from 'lucide-react';
import { WHITE_LABEL_BRANDS } from '../data/content';
import { ScrollReveal } from './ScrollReveal';

type AppScreen = 'home' | 'servers' | 'speed' | 'theme';

const CUSTOM_ACCENTS = [
  { label: 'Cyan', hex: '#18C6D6', soft: 'rgba(24, 198, 214, 0.18)', bg: '#06151B', glow: '0 0 46px rgba(24, 198, 214, 0.38)' },
  { label: 'Violet', hex: '#A78BFA', soft: 'rgba(167, 139, 250, 0.18)', bg: '#0F0A1E', glow: '0 0 46px rgba(167, 139, 250, 0.38)' },
  { label: 'Amber', hex: '#F59E0B', soft: 'rgba(245, 158, 11, 0.18)', bg: '#171109', glow: '0 0 46px rgba(245, 158, 11, 0.35)' },
  { label: 'Emerald', hex: '#10B981', soft: 'rgba(16, 185, 129, 0.18)', bg: '#061712', glow: '0 0 46px rgba(16, 185, 129, 0.35)' },
  { label: 'Rose', hex: '#F43F5E', soft: 'rgba(244, 63, 94, 0.18)', bg: '#1A0A10', glow: '0 0 46px rgba(244, 63, 94, 0.35)' },
] as const;

const SERVER_NODES = [
  { id: 'sg', code: 'SG-04', city: 'Singapore', country: 'Singapore', flag: 'SG', ping: 18, load: 34 },
  { id: 'ch', code: 'CH-02', city: 'Zurich', country: 'Switzerland', flag: 'CH', ping: 24, load: 41 },
  { id: 'ae', code: 'AE-01', city: 'Dubai', country: 'UAE', flag: 'AE', ping: 29, load: 27 },
  { id: 'de', code: 'DE-11', city: 'Frankfurt', country: 'Germany', flag: 'DE', ping: 31, load: 56 },
  { id: 'us', code: 'US-22', city: 'New York', country: 'United States', flag: 'US', ping: 44, load: 62 },
];

const PROTOCOLS = ['WireGuard', 'IKEv2', 'OpenVPN DCO'] as const;

const SPEED_BARS = [42, 68, 54, 81, 74, 92, 78, 86, 65, 89, 72, 95];

export function WhiteLabelShowcase() {
  const [selectedId, setSelectedId] = useState(WHITE_LABEL_BRANDS[0].id);
  const [customAccent, setCustomAccent] = useState<string | null>(null);
  const [customBrandName, setCustomBrandName] = useState('');
  const [demoConnected, setDemoConnected] = useState(true);
  const [screen, setScreen] = useState<AppScreen>('home');
  const [nodeId, setNodeId] = useState('sg');
  const [protocol, setProtocol] = useState<(typeof PROTOCOLS)[number]>('WireGuard');
  const [killSwitch, setKillSwitch] = useState(true);
  const [autoConnect, setAutoConnect] = useState(true);
  const [sessionSec, setSessionSec] = useState(258);
  const [tick, setTick] = useState(0);

  const brand =
    WHITE_LABEL_BRANDS.find((b) => b.id === selectedId) || WHITE_LABEL_BRANDS[0];

  const accentObj = CUSTOM_ACCENTS.find((a) => a.hex === customAccent);
  const accentHex = accentObj ? accentObj.hex : brand.accentHex;
  const accentSoft = accentObj ? accentObj.soft : brand.accentSoft;
  const surfaceBg = accentObj ? accentObj.bg : brand.surfaceBg;
  const ringGlow = accentObj ? accentObj.glow : brand.ringGlow;

  const displayBrandName = customBrandName.trim() || brand.name;
  const activeNode = SERVER_NODES.find((n) => n.id === nodeId) || SERVER_NODES[0];

  useEffect(() => {
    if (!demoConnected) return;
    const id = window.setInterval(() => {
      setSessionSec((s) => s + 1);
      setTick((t) => (t + 1) % 100);
    }, 1000);
    return () => window.clearInterval(id);
  }, [demoConnected]);

  const mins = String(Math.floor(sessionSec / 60)).padStart(2, '0');
  const secs = String(sessionSec % 60).padStart(2, '0');
  const liveDown = demoConnected ? 412 + ((tick * 13) % 68) : 0;
  const liveUp = demoConnected ? 186 + ((tick * 9) % 34) : 0;

  const handleSelectBrand = (id: string) => {
    setSelectedId(id);
    setCustomAccent(null);
    if (id === 'novashield') setNodeId('sg');
    if (id === 'violettunnel') setNodeId('ch');
    if (id === 'embernet') setNodeId('ae');
  };

  return (
    <section
      id="white-label"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#060B11] py-24 text-white lg:py-32"
    >
      {/* Dynamic brand-colored ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[560px] w-[560px] -translate-x-1/2 rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: accentSoft }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p
                className="mb-3 text-xs font-semibold tracking-wider transition-colors duration-500"
                style={{ color: accentHex }}
              >
                Interactive White-Label Studio
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
                One technology base. Every brand look.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-slate-300">
              Switch brand themes, repaint accents, rename the app, and click through every
              internal VPN page live inside the device.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          <div
            className="mt-12 grid items-center gap-8 overflow-hidden rounded-3xl border border-white/10 p-6 transition-colors duration-700 lg:grid-cols-12 lg:p-10"
            style={{ backgroundColor: surfaceBg }}
          >
            {/* Left: Interactive Flagship Smartphone App Demo */}
            <div className="flex flex-col items-center justify-center lg:col-span-6">
              <div className="relative w-full max-w-[310px] rounded-[46px] border-[2px] border-white/20 bg-gradient-to-b from-[#1A212B] via-[#0B1118] to-[#121821] p-[9px] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)]">
                {/* Hardware buttons */}
                <span
                  aria-hidden="true"
                  className="absolute -right-[4px] top-[118px] h-14 w-[3px] rounded-r bg-white/25"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[4px] top-[186px] h-9 w-[3px] rounded-r bg-white/20"
                />

                {/* Screen glass */}
                <div
                  className="relative flex h-[585px] flex-col overflow-hidden rounded-[37px] bg-[#05090F] transition-colors duration-500"
                  style={{
                    boxShadow: `inset 0 0 80px ${accentSoft}`,
                  }}
                >
                  {/* Top reactive glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 left-1/2 h-52 w-64 -translate-x-1/2 rounded-full blur-[55px] transition-colors duration-500"
                    style={{ backgroundColor: accentSoft }}
                  />

                  {/* Punch-hole status bar */}
                  <div className="relative z-10 flex items-center justify-between px-6 pb-2 pt-3 text-[11px] font-medium text-slate-300">
                    <span className="font-mono tabular-nums">
                      {new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: false,
                      })}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full bg-black ring-1 ring-white/20"
                    />
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold">
                      <span>5G</span>
                      <Signal className="h-3 w-3" style={{ color: accentHex }} />
                    </span>
                  </div>

                  {/* In-App Brand Header */}
                  <div className="relative z-10 flex items-center justify-between px-5 pb-3 pt-1">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/15 transition-colors duration-500"
                        style={{ backgroundColor: accentSoft }}
                      >
                        <Shield
                          className="h-4 w-4 transition-colors duration-500"
                          style={{ color: accentHex }}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold leading-none text-white">
                          {displayBrandName}
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{protocol}</p>
                      </div>
                    </div>
                    <span
                      className="rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider transition-colors duration-500"
                      style={{
                        borderColor: demoConnected ? `${accentHex}55` : 'rgba(255,255,255,0.12)',
                        backgroundColor: demoConnected ? accentSoft : 'rgba(255,255,255,0.04)',
                        color: demoConnected ? accentHex : '#94A3B8',
                      }}
                    >
                      {demoConnected ? 'Secured' : 'Paused'}
                    </span>
                  </div>

                  {/* Screen Body */}
                  <div className="relative z-10 flex flex-1 flex-col overflow-hidden px-5 pb-2">
                    {screen === 'home' && (
                      <div className="flex h-full flex-col items-center justify-between py-2">
                        {/* Power Dial */}
                        <div className="flex flex-col items-center">
                          <button
                            type="button"
                            onClick={() => setDemoConnected((p) => !p)}
                            aria-label={`Toggle ${displayBrandName} VPN connection`}
                            className="relative flex h-36 w-36 cursor-pointer flex-col items-center justify-center rounded-full border-2 transition-all duration-500 active:scale-95"
                            style={{
                              borderColor: demoConnected ? accentHex : 'rgba(255,255,255,0.16)',
                              backgroundColor: demoConnected ? accentSoft : 'rgba(255,255,255,0.03)',
                              boxShadow: demoConnected ? ringGlow : 'none',
                            }}
                          >
                            {demoConnected && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-2 rounded-full border border-dashed opacity-40"
                                style={{
                                  borderColor: accentHex,
                                  animation: 'orbitReverse 22s linear infinite',
                                }}
                              />
                            )}
                            <Power
                              className="h-9 w-9 transition-colors duration-500"
                              style={{ color: demoConnected ? accentHex : '#94A3B8' }}
                            />
                            <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                              {demoConnected ? 'Connected' : 'Tap to On'}
                            </span>
                          </button>

                          <p className="mt-4 font-display text-lg font-bold tracking-tight text-white">
                            {demoConnected ? brand.tagline : 'Protection Standby'}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                            {demoConnected
                              ? `00:${mins}:${secs} · 198.51.100.${activeNode.ping}`
                              : 'Unprotected local IP'}
                          </p>
                        </div>

                        {/* Live Throughput Mini Strip */}
                        <div className="grid w-full grid-cols-2 gap-2.5">
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                            <p className="text-[10px] text-slate-400">Download</p>
                            <p
                              className="mt-0.5 font-mono text-sm font-bold tabular-nums transition-colors duration-500"
                              style={{ color: demoConnected ? accentHex : '#94A3B8' }}
                            >
                              {liveDown} Mbps
                            </p>
                          </div>
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                            <p className="text-[10px] text-slate-400">Upload</p>
                            <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-white">
                              {liveUp} Mbps
                            </p>
                          </div>
                        </div>

                        {/* Selected Server Row */}
                        <button
                          type="button"
                          onClick={() => setScreen('servers')}
                          className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left transition-colors hover:border-white/25"
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-[#060B11]"
                              style={{ backgroundColor: accentHex }}
                            >
                              {activeNode.flag}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-white">
                                {activeNode.city} · {activeNode.code}
                              </p>
                              <p className="text-[10px] text-slate-400">Tap to switch location</p>
                            </div>
                          </div>
                          <span
                            className="font-mono text-xs font-semibold tabular-nums"
                            style={{ color: accentHex }}
                          >
                            {activeNode.ping} ms
                          </span>
                        </button>

                        {/* Quick Protection Toggles */}
                        <div className="grid w-full grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setKillSwitch((v) => !v)}
                            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-[10px] font-semibold transition-all"
                            style={{
                              borderColor: killSwitch ? `${accentHex}66` : 'rgba(255,255,255,0.1)',
                              backgroundColor: killSwitch ? accentSoft : 'rgba(255,255,255,0.03)',
                              color: killSwitch ? '#FFFFFF' : '#94A3B8',
                            }}
                          >
                            <Lock className="h-3 w-3" style={{ color: killSwitch ? accentHex : '#64748B' }} />
                            Kill Switch
                          </button>
                          <button
                            type="button"
                            onClick={() => setAutoConnect((v) => !v)}
                            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-[10px] font-semibold transition-all"
                            style={{
                              borderColor: autoConnect ? `${accentHex}66` : 'rgba(255,255,255,0.1)',
                              backgroundColor: autoConnect ? accentSoft : 'rgba(255,255,255,0.03)',
                              color: autoConnect ? '#FFFFFF' : '#94A3B8',
                            }}
                          >
                            <Wifi className="h-3 w-3" style={{ color: autoConnect ? accentHex : '#64748B' }} />
                            Auto-Connect
                          </button>
                        </div>
                      </div>
                    )}

                    {screen === 'servers' && (
                      <div className="flex h-full flex-col py-1">
                        <div className="mb-3 flex items-center justify-between">
                          <p className="text-xs font-semibold text-white">Global Server Mesh</p>
                          <span className="font-mono text-[10px] text-slate-400">
                            {SERVER_NODES.length} active regions
                          </span>
                        </div>
                        <div className="space-y-2 overflow-y-auto pr-0.5">
                          {SERVER_NODES.map((srv) => {
                            const isPicked = srv.id === nodeId;
                            return (
                              <button
                                key={srv.id}
                                type="button"
                                onClick={() => {
                                  setNodeId(srv.id);
                                  setDemoConnected(true);
                                  setScreen('home');
                                }}
                                className="flex w-full cursor-pointer items-center justify-between rounded-xl border p-3 text-left transition-all hover:border-white/25"
                                style={{
                                  borderColor: isPicked ? `${accentHex}88` : 'rgba(255,255,255,0.08)',
                                  backgroundColor: isPicked ? accentSoft : 'rgba(255,255,255,0.03)',
                                }}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[10px] font-bold"
                                    style={{
                                      backgroundColor: isPicked ? accentHex : 'rgba(255,255,255,0.1)',
                                      color: isPicked ? '#060B11' : '#E2E8F0',
                                    }}
                                  >
                                    {srv.flag}
                                  </span>
                                  <div>
                                    <p className="text-xs font-semibold text-white">
                                      {srv.city}
                                    </p>
                                    <p className="text-[10px] text-slate-400">
                                      {srv.code} · Load {srv.load}%
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p
                                    className="font-mono text-[11px] font-semibold tabular-nums"
                                    style={{ color: isPicked ? accentHex : '#CBD5E1' }}
                                  >
                                    {srv.ping} ms
                                  </p>
                                  <div className="mt-1 h-1 w-10 overflow-hidden rounded-full bg-white/10">
                                    <div
                                      className="h-full rounded-full"
                                      style={{
                                        width: `${srv.load}%`,
                                        backgroundColor: accentHex,
                                      }}
                                    />
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {screen === 'speed' && (
                      <div className="flex h-full flex-col justify-between py-2">
                        <div>
                          <p className="text-xs font-semibold text-white">Live Tunnel Telemetry</p>
                          <p className="mt-0.5 text-[10px] text-slate-400">
                            Encrypted throughput via {activeNode.city}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                          <div className="flex items-end justify-between gap-1.5 h-36">
                            {SPEED_BARS.map((val, i) => {
                              const animated = demoConnected
                                ? Math.max(24, Math.min(100, val + ((tick + i * 7) % 19) - 9))
                                : 10;
                              return (
                                <div
                                  key={i}
                                  className="flex-1 rounded-t-sm transition-all duration-500"
                                  style={{
                                    height: `${animated}%`,
                                    backgroundColor: demoConnected ? accentHex : 'rgba(255,255,255,0.14)',
                                    opacity: 0.45 + (i / SPEED_BARS.length) * 0.55,
                                  }}
                                />
                              );
                            })}
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-slate-400">
                            <span>Last 60 sec</span>
                            <span className="font-mono font-semibold" style={{ color: accentHex }}>
                              {demoConnected ? `${liveDown} Mbps peak` : 'Paused'}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                            <p className="text-[9px] text-slate-400">Ping</p>
                            <p className="mt-1 font-mono text-xs font-bold text-white tabular-nums">
                              {activeNode.ping}ms
                            </p>
                          </div>
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                            <p className="text-[9px] text-slate-400">Jitter</p>
                            <p className="mt-1 font-mono text-xs font-bold text-white tabular-nums">
                              1.8ms
                            </p>
                          </div>
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                            <p className="text-[9px] text-slate-400">Loss</p>
                            <p
                              className="mt-1 font-mono text-xs font-bold tabular-nums"
                              style={{ color: accentHex }}
                            >
                              0.0%
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[11px] text-slate-300">
                          <div className="flex items-center justify-between">
                            <span>Cipher</span>
                            <span className="font-mono text-white">ChaCha20-Poly1305</span>
                          </div>
                          <div className="mt-1.5 flex items-center justify-between">
                            <span>DNS Leak Shield</span>
                            <span className="font-semibold" style={{ color: accentHex }}>
                              Verified
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {screen === 'theme' && (
                      <div className="flex h-full flex-col justify-between py-2">
                        <div className="space-y-4">
                          <div>
                            <p className="text-xs font-semibold text-white">In-App Brand Tokens</p>
                            <p className="mt-0.5 text-[10px] text-slate-400">
                              Repaint every button, shield & chart live
                            </p>
                          </div>

                          {/* Accent Swatch Picker */}
                          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                            <p className="mb-2.5 text-[10px] font-medium text-slate-400">
                              Accent Color System
                            </p>
                            <div className="flex items-center justify-between gap-2">
                              {CUSTOM_ACCENTS.map((sw) => {
                                const isSel = accentHex === sw.hex;
                                return (
                                  <button
                                    key={sw.hex}
                                    type="button"
                                    onClick={() => setCustomAccent(sw.hex)}
                                    title={sw.label}
                                    aria-label={`Apply ${sw.label} accent color`}
                                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 transition-transform hover:scale-110 ${
                                      isSel ? 'border-white scale-110' : 'border-transparent'
                                    }`}
                                    style={{ backgroundColor: sw.hex }}
                                  >
                                    {isSel && <Check className="h-4 w-4 text-[#060B11]" strokeWidth={3} />}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Protocol Switcher */}
                          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                            <p className="mb-2.5 text-[10px] font-medium text-slate-400">
                              Tunnel Protocol
                            </p>
                            <div className="grid grid-cols-1 gap-1.5">
                              {PROTOCOLS.map((proto) => {
                                const isSel = proto === protocol;
                                return (
                                  <button
                                    key={proto}
                                    type="button"
                                    onClick={() => setProtocol(proto)}
                                    className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-[11px] font-medium transition-colors"
                                    style={{
                                      borderColor: isSel ? `${accentHex}77` : 'rgba(255,255,255,0.08)',
                                      backgroundColor: isSel ? accentSoft : 'transparent',
                                      color: isSel ? '#FFFFFF' : '#94A3B8',
                                    }}
                                  >
                                    <span className="inline-flex items-center gap-1.5">
                                      <Zap className="h-3 w-3" style={{ color: isSel ? accentHex : '#64748B' }} />
                                      {proto}
                                    </span>
                                    {isSel && <Check className="h-3 w-3" style={{ color: accentHex }} />}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                          <p className="font-mono text-[10px] text-slate-400">
                            Active Token · <span style={{ color: accentHex }}>{accentHex}</span>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Persistent In-Phone Bottom Navigation Bar */}
                  <div className="relative z-10 border-t border-white/10 bg-black/50 px-3 pb-4 pt-2 backdrop-blur-md">
                    <div className="grid grid-cols-4 gap-1">
                      {(
                        [
                          { id: 'home', label: 'Home', Icon: Home },
                          { id: 'servers', label: 'Servers', Icon: Globe },
                          { id: 'speed', label: 'Speed', Icon: Activity },
                          { id: 'theme', label: 'Theme', Icon: Palette },
                        ] as const
                      ).map(({ id, label, Icon }) => {
                        const activeTab = screen === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setScreen(id)}
                            className="flex cursor-pointer flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium transition-colors"
                            style={{
                              color: activeTab ? accentHex : '#94A3B8',
                              backgroundColor: activeTab ? accentSoft : 'transparent',
                            }}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <span
                      aria-hidden="true"
                      className="mx-auto mt-2.5 block h-1 w-24 rounded-full bg-white/25"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Brand Identity Cards + Live Color & Name Customizer */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-400">
                  Select a sample white-label identity
                </p>
                {WHITE_LABEL_BRANDS.map((item) => {
                  const selected = item.id === brand.id && !customAccent;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectBrand(item.id)}
                      className="w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      style={{
                        borderColor: selected ? `${item.accentHex}70` : 'rgba(255,255,255,0.1)',
                        backgroundColor: selected ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.02)',
                        boxShadow: selected ? `0 12px 32px -12px ${item.accentSoft}` : 'none',
                      }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15"
                            style={{ backgroundColor: item.accentSoft }}
                          >
                            <Shield
                              className="h-5 w-5"
                              style={{ color: item.accentHex }}
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-semibold text-white">
                              {item.name}
                            </h3>
                            <p className="text-xs text-slate-400">{item.toneLabel}</p>
                          </div>
                        </div>

                        {selected && (
                          <span
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: item.accentHex }}
                          >
                            <Check className="h-3.5 w-3.5 text-[#060B11]" aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>

                      <div className="mt-4 flex items-center gap-2">
                        {item.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-3.5 w-7 rounded-sm border border-white/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Instant Custom Color & Brand Name Live Tester */}
              <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Test your own brand live
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Type a name or pick any color swatch to repaint the app
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {CUSTOM_ACCENTS.map((sw) => {
                      const active = accentHex === sw.hex;
                      return (
                        <button
                          key={sw.hex}
                          type="button"
                          onClick={() => setCustomAccent(sw.hex)}
                          aria-label={`Set theme color to ${sw.label}`}
                          className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 transition-transform hover:scale-110 ${
                            active ? 'border-white scale-110' : 'border-white/15'
                          }`}
                          style={{ backgroundColor: sw.hex }}
                        >
                          {active && <Check className="h-3.5 w-3.5 text-[#060B11]" strokeWidth={3} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <input
                  type="text"
                  maxLength={22}
                  value={customBrandName}
                  onChange={(e) => setCustomBrandName(e.target.value)}
                  placeholder="Enter your VPN brand name (e.g. Apex VPN)…"
                  className="mt-3.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/40 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
