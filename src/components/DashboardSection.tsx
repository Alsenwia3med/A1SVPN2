import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Globe,
  Pause,
  Play,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

type TabKey = 'overview' | 'servers' | 'users' | 'billing';
type TimeframeKey = '1H' | '24H' | '7D';
type RegionFilter = 'All' | 'APAC' | 'EU' | 'US' | 'ME';

interface LiveServer {
  id: string;
  city: string;
  zone: Exclude<RegionFilter, 'All'>;
  protocol: string;
  load: number;
  throughput: number;
  latency: number;
  sessions: number;
  status: 'Healthy' | 'Scaling';
}

interface TrafficSeries {
  labels: string[];
  sessions: number[];
  throughput: number[];
}

const BASE_SERVERS: LiveServer[] = [
  { id: 'SG-04', city: 'Singapore', zone: 'APAC', protocol: 'WireGuard', load: 42, throughput: 4.8, latency: 18, sessions: 2840, status: 'Healthy' },
  { id: 'DE-11', city: 'Frankfurt', zone: 'EU', protocol: 'WireGuard', load: 68, throughput: 7.4, latency: 31, sessions: 3120, status: 'Healthy' },
  { id: 'US-22', city: 'New York', zone: 'US', protocol: 'OpenVPN', load: 88, throughput: 9.6, latency: 44, sessions: 3490, status: 'Scaling' },
  { id: 'JP-08', city: 'Tokyo', zone: 'APAC', protocol: 'WireGuard', load: 53, throughput: 5.9, latency: 27, sessions: 1620, status: 'Healthy' },
  { id: 'AE-03', city: 'Dubai', zone: 'ME', protocol: 'IKEv2', load: 36, throughput: 3.1, latency: 22, sessions: 890, status: 'Healthy' },
  { id: 'UK-07', city: 'London', zone: 'EU', protocol: 'WireGuard', load: 59, throughput: 6.2, latency: 29, sessions: 520, status: 'Healthy' },
];

const TRAFFIC_DATA: Record<TimeframeKey, TrafficSeries> = {
  '1H': {
    labels: ['10m', '15m', '20m', '25m', '30m', '35m', '40m', '45m', '50m', '55m', '58m', 'Now'],
    sessions: [9820, 10140, 9960, 10820, 11100, 10680, 11540, 11920, 11410, 12180, 12360, 12480],
    throughput: [26.4, 28.1, 27.3, 30.2, 31.8, 29.7, 32.5, 34.1, 32.0, 35.4, 36.2, 37.0],
  },
  '24H': {
    labels: ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
    sessions: [5420, 6890, 4920, 7450, 6310, 8940, 7780, 10240, 8620, 11380, 12480, 10910],
    throughput: [14.2, 18.4, 13.1, 20.6, 17.8, 25.1, 22.0, 29.4, 24.8, 33.6, 37.0, 31.5],
  },
  '7D': {
    labels: ['Mon', 'Mon PM', 'Tue', 'Tue PM', 'Wed', 'Wed PM', 'Thu', 'Thu PM', 'Fri', 'Sat', 'Sun', 'Today'],
    sessions: [8240, 9620, 8910, 10450, 9820, 11120, 10300, 11840, 12190, 10760, 11480, 12480],
    throughput: [22.1, 26.8, 24.4, 29.0, 27.3, 31.4, 29.2, 33.8, 35.2, 30.1, 32.7, 37.0],
  },
};

const ACTIVITY_EVENTS = [
  { node: 'SG-04', msg: 'Auto-balanced WireGuard peer pool (+420 seats)', time: '2s ago' },
  { node: 'DE-11', msg: 'TLS & key rotation completed seamlessly', time: '14s ago' },
  { node: 'US-22', msg: 'Secondary burst node provisioned in us-east', time: '28s ago' },
  { node: 'AE-03', msg: 'Peak regional throughput reached 3.4 Gbps', time: '41s ago' },
  { node: 'JP-08', msg: 'Low-latency DNS cache synced across 12 POPs', time: '55s ago' },
  { node: 'UK-07', msg: '184 new mobile device keys authorized', time: '1m ago' },
];

const USER_GROWTH_POINTS = [
  { label: 'Jul', users: 24200 },
  { label: 'Aug', users: 28900 },
  { label: 'Sep', users: 33100 },
  { label: 'Oct', users: 38400 },
  { label: 'Nov', users: 43600 },
  { label: 'Dec', users: 48210 },
];

const TOP_COUNTRIES = [
  { name: 'United States', share: 28, count: '13,498' },
  { name: 'Germany', share: 19, count: '9,160' },
  { name: 'Singapore', share: 17, count: '8,195' },
  { name: 'United Arab Emirates', share: 14, count: '6,749' },
  { name: 'Japan', share: 12, count: '5,785' },
];

const RECENT_INVOICES = [
  { plan: 'Annual Shield', channel: 'Web · Stripe', amount: '$59.00', time: 'Just now' },
  { plan: 'Personal Monthly', channel: 'iOS · App Store', amount: '$9.99', time: '1m ago' },
  { plan: 'Team (15 Seats)', channel: 'Web · Invoice', amount: '$149.00', time: '3m ago' },
  { plan: 'Annual Shield', channel: 'Android · Play', amount: '$59.00', time: '6m ago' },
];

const TABS: { key: TabKey; label: string; icon: typeof Activity }[] = [
  { key: 'overview', label: 'Overview', icon: Activity },
  { key: 'servers', label: 'Servers', icon: Server },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'billing', label: 'Billing', icon: CreditCard },
];

function MiniSparkline({
  values,
  color = '#38D9E8',
}: {
  values: number[];
  color?: string;
}) {
  const path = useMemo(() => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = Math.max(1, max - min);
    return values
      .map((v, i) => {
        const x = (i / Math.max(1, values.length - 1)) * 100;
        const y = 26 - ((v - min) / range) * 22;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [values]);

  return (
    <svg
      viewBox="0 0 100 30"
      className="h-7 w-20 overflow-visible"
      aria-hidden="true"
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-700 ease-out"
      />
    </svg>
  );
}

export function DashboardSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('24H');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('All');
  const [billingView, setBillingView] = useState<'monthly' | 'annual'>('monthly');
  const [isLive, setIsLive] = useState(true);
  const [tick, setTick] = useState(0);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredGrowth, setHoveredGrowth] = useState<number | null>(null);
  const [servers, setServers] = useState<LiveServer[]>(BASE_SERVERS);
  const [scalingId, setScalingId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isLive || prefersReduced) return;

    const timer = window.setInterval(() => {
      setTick((t) => t + 1);
      setServers((prev) =>
        prev.map((srv, idx) => {
          const wave = Math.sin((Date.now() / 1600) + idx * 1.4) * 3.5;
          const jitter = (Math.random() - 0.5) * 4;
          const nextLoad = Math.round(Math.min(94, Math.max(22, srv.load + (wave + jitter) * 0.45)));
          const nextThroughput = Number(
            Math.max(1.8, srv.throughput + (Math.random() - 0.5) * 0.35).toFixed(1)
          );
          const nextLatency = Math.round(
            Math.max(14, Math.min(58, srv.latency + (Math.random() - 0.5) * 3))
          );
          const nextSessions = Math.max(
            320,
            Math.round(srv.sessions + (Math.random() - 0.48) * 65)
          );
          return {
            ...srv,
            load: nextLoad,
            throughput: nextThroughput,
            latency: nextLatency,
            sessions: nextSessions,
            status: nextLoad >= 82 ? 'Scaling' : 'Healthy',
          };
        })
      );
    }, 1800);

    return () => window.clearInterval(timer);
  }, [isLive]);

  const totalSessions = useMemo(
    () => servers.reduce((acc, s) => acc + s.sessions, 0),
    [servers]
  );

  const totalThroughput = useMemo(
    () => Number(servers.reduce((acc, s) => acc + s.throughput, 0).toFixed(1)),
    [servers]
  );

  const avgLatency = useMemo(
    () => Math.round(servers.reduce((acc, s) => acc + s.latency, 0) / servers.length),
    [servers]
  );

  const dynamicTraffic = useMemo(() => {
    const base = TRAFFIC_DATA[timeframe];
    return base.labels.map((label, idx) => {
      const wave = Math.round(Math.sin(tick * 0.7 + idx * 0.85) * 460);
      const val = Math.max(2800, base.sessions[idx] + (idx === base.labels.length - 1 ? totalSessions - 12480 : wave));
      const tp = Number(
        Math.max(8, base.throughput[idx] + Math.cos(tick * 0.7 + idx * 0.85) * 1.4).toFixed(1)
      );
      return { label, sessions: val, throughput: tp };
    });
  }, [timeframe, tick, totalSessions]);

  const maxTraffic = useMemo(
    () => Math.max(...dynamicTraffic.map((d) => d.sessions)),
    [dynamicTraffic]
  );

  const areaPaths = useMemo(() => {
    const w = 100;
    const h = 100;
    const pts = dynamicTraffic.map((d, idx) => {
      const x = (idx / (dynamicTraffic.length - 1)) * w;
      const y = h - (d.sessions / maxTraffic) * 86 - 4;
      return [x, y] as const;
    });
    const line = pts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(' ');
    return { line };
  }, [dynamicTraffic, maxTraffic]);

  const filteredServers = useMemo(
    () => (regionFilter === 'All' ? servers : servers.filter((s) => s.zone === regionFilter)),
    [servers, regionFilter]
  );

  const visibleEvents = useMemo(() => {
    const offset = tick % ACTIVITY_EVENTS.length;
    return [0, 1, 2].map((i) => {
      const idx = (offset + i) % ACTIVITY_EVENTS.length;
      return { ...ACTIVITY_EVENTS[idx], key: `${tick}-${idx}` };
    });
  }, [tick]);

  const handleRebalance = (id: string) => {
    setScalingId(id);
    window.setTimeout(() => {
      setServers((prev) =>
        prev.map((srv) =>
          srv.id === id
            ? {
                ...srv,
                load: Math.max(38, srv.load - 26),
                latency: Math.max(18, srv.latency - 7),
                status: 'Healthy',
              }
            : srv
        )
      );
      setScalingId(null);
    }, 650);
  };

  const growthMax = Math.max(...USER_GROWTH_POINTS.map((p) => p.users));
  const growthPath = useMemo(() => {
    const pts = USER_GROWTH_POINTS.map((p, i) => {
      const x = (i / (USER_GROWTH_POINTS.length - 1)) * 100;
      const y = 92 - (p.users / growthMax) * 76;
      return [x, y] as const;
    });
    const line = pts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L100,100 L0,100 Z`;
    return { line, area, pts };
  }, [growthMax]);

  const mrrValue = billingView === 'monthly' ? 142860 + (tick % 5) * 140 : 1714320 + (tick % 5) * 1680;
  const activeBarInfo =
    hoveredBar !== null ? dynamicTraffic[hoveredBar] : dynamicTraffic[dynamicTraffic.length - 1];

  return (
    <section
      id="dashboard"
      data-nav-theme="light"
      className="bg-white py-24 text-[#0B141E] lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-wider text-[#0B6E82]">
                App & Admin Preview
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#0B141E] sm:text-4xl lg:text-5xl text-balance">
                Built for your users. Run by your team.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-slate-600">
              Interact with the live operations console preview below — switch tabs,
              filter regions, rebalance high-load nodes, and watch telemetry update
              in real time.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Live Animated Console Mockup */}
          <ScrollReveal className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#070E16] text-white shadow-2xl shadow-slate-900/15">
              {/* Top Bar with Traffic Chrome, Live Playback Toggle, and Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0A131E] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="hidden h-4 w-px bg-white/10 sm:inline-block" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setIsLive((prev) => !prev)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isLive
                        ? 'border-[#38D9E8]/35 bg-[#0EA5B7]/15 text-[#38D9E8]'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {isLive ? (
                      <Pause className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Play className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{isLive ? 'Live feed on' : 'Paused'}</span>
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label="Dashboard preview tabs"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-white/5 p-1"
                >
                  {TABS.map((tab) => {
                    const selected = activeTab === tab.key;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.key)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                          selected
                            ? 'bg-[#0EA5B7] text-[#060B11] shadow-sm'
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Console Body */}
              <div className="min-h-[470px] p-5 sm:p-6">
                {/* OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* 4 Live Animated KPI Cards with Sparklines */}
                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#38D9E8]/35">
                        <p className="text-[11px] font-medium text-slate-400">Active Sessions</p>
                        <div className="mt-2 flex items-end justify-between gap-2">
                          <p className="font-display text-2xl font-bold text-[#38D9E8] tabular-nums transition-all duration-300">
                            {totalSessions.toLocaleString()}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#38D9E8] tabular-nums">
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            +4.8%
                          </span>
                          <MiniSparkline
                            values={dynamicTraffic.slice(-7).map((d) => d.sessions)}
                            color="#38D9E8"
                          />
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25">
                        <p className="text-[11px] font-medium text-slate-400">Live Throughput</p>
                        <p className="mt-2 font-display text-2xl font-bold text-white tabular-nums transition-all duration-300">
                          {totalThroughput}{' '}
                          <span className="text-xs font-normal text-slate-400">Gbps</span>
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="font-mono text-[10px] text-slate-300 tabular-nums">
                            Burst 42.1
                          </span>
                          <MiniSparkline
                            values={dynamicTraffic.slice(-7).map((d) => d.throughput)}
                            color="#7DD3FC"
                          />
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25">
                        <p className="text-[11px] font-medium text-slate-400">Server Uptime</p>
                        <p className="mt-2 font-display text-2xl font-bold text-white tabular-nums">
                          99.98%
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 text-[10px] text-[#38D9E8]">
                            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                            {servers.length}/6 Online
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25">
                        <p className="text-[11px] font-medium text-slate-400">Avg. Latency</p>
                        <p className="mt-2 font-display text-2xl font-bold text-white tabular-nums transition-all duration-300">
                          {avgLatency}{' '}
                          <span className="text-xs font-normal text-slate-400">ms</span>
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-300 tabular-nums">
                            <Zap className="h-3 w-3 text-[#38D9E8]" aria-hidden="true" />
                            Global avg
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Dual-Layer Animated Bar + Trend Line Chart */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-white">
                            Concurrent connections & throughput trend
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#38D9E8] tabular-nums">
                            {activeBarInfo.label} · {activeBarInfo.sessions.toLocaleString()} sessions ·{' '}
                            {activeBarInfo.throughput} Gbps
                          </p>
                        </div>

                        <div className="flex items-center gap-1 rounded-md bg-white/5 p-0.5">
                          {(['1H', '24H', '7D'] as TimeframeKey[]).map((tf) => (
                            <button
                              key={tf}
                              type="button"
                              onClick={() => setTimeframe(tf)}
                              className={`cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                                timeframe === tf
                                  ? 'bg-white text-[#060B11]'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              {tf}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="relative h-40">
                        {/* Subtle Horizontal Grid Lines */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                        >
                          <div className="border-t border-white/[0.06]" />
                          <div className="border-t border-white/[0.06]" />
                          <div className="border-t border-white/[0.06]" />
                          <div className="border-t border-white/[0.08]" />
                        </div>

                        {/* Interactive Animated Bars */}
                        <div className="relative z-10 flex h-full items-end gap-2 sm:gap-2.5">
                          {dynamicTraffic.map((item, idx) => {
                            const pct = Math.max(12, Math.round((item.sessions / maxTraffic) * 90));
                            const hovered = hoveredBar === idx;
                            return (
                              <button
                                key={item.label}
                                type="button"
                                aria-label={`${item.label}: ${item.sessions.toLocaleString()} sessions`}
                                onMouseEnter={() => setHoveredBar(idx)}
                                onMouseLeave={() => setHoveredBar(null)}
                                onFocus={() => setHoveredBar(idx)}
                                onBlur={() => setHoveredBar(null)}
                                className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end focus:outline-none"
                              >
                                <span
                                  className={`w-full rounded-t-sm transition-all duration-700 ease-out ${
                                    hovered
                                      ? 'bg-[#38D9E8] shadow-[0_0_20px_rgba(56,217,232,0.45)]'
                                      : 'bg-gradient-to-t from-[#0B6E82]/90 to-[#0EA5B7]/75'
                                  }`}
                                  style={{ height: `${pct}%` }}
                                />
                              </button>
                            );
                          })}
                        </div>

                        {/* Smooth SVG Overlay Curve */}
                        <svg
                          viewBox="0 0 100 100"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
                        >
                          <path
                            d={areaPaths.line}
                            fill="none"
                            stroke="#7DD3FC"
                            strokeWidth="1.3"
                            vectorEffect="non-scaling-stroke"
                            strokeOpacity="0.8"
                            className="transition-all duration-700 ease-out"
                          />
                        </svg>
                      </div>

                      <div className="mt-2.5 flex justify-between font-mono text-[10px] text-slate-400">
                        <span>{dynamicTraffic[0].label}</span>
                        <span>{dynamicTraffic[Math.floor(dynamicTraffic.length / 2)].label}</span>
                        <span>{dynamicTraffic[dynamicTraffic.length - 1].label}</span>
                      </div>
                    </div>

                    {/* Split Bottom: Live Load Bars + Rolling Activity Feed */}
                    <div className="grid gap-4 lg:grid-cols-12">
                      {/* Animated Regional Node Load Gauges */}
                      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 lg:col-span-7">
                        <div className="mb-3 flex items-center justify-between text-xs">
                          <span className="font-semibold text-white">Node load monitor</span>
                          <button
                            type="button"
                            onClick={() => setActiveTab('servers')}
                            className="cursor-pointer text-[11px] font-medium text-[#38D9E8] hover:underline"
                          >
                            View all {servers.length}
                          </button>
                        </div>

                        <div className="space-y-3">
                          {servers.slice(0, 3).map((node) => (
                            <div key={node.id} className="space-y-1.5">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-mono text-slate-200">
                                  {node.id}{' '}
                                  <span className="font-sans text-slate-400">· {node.city}</span>
                                </span>
                                <div className="flex items-center gap-3">
                                  <span className="font-mono tabular-nums text-white">
                                    {node.load}%
                                  </span>
                                  <span
                                    className={`w-14 text-right text-[11px] font-medium ${
                                      node.status === 'Healthy'
                                        ? 'text-[#38D9E8]'
                                        : 'text-amber-300'
                                    }`}
                                  >
                                    {node.status}
                                  </span>
                                </div>
                              </div>
                              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                                <div
                                  className={`h-full rounded-full transition-all duration-700 ease-out ${
                                    node.status === 'Scaling'
                                      ? 'bg-gradient-to-r from-amber-500 to-amber-300'
                                      : 'bg-gradient-to-r from-[#0B6E82] to-[#38D9E8]'
                                  }`}
                                  style={{ width: `${node.load}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Rolling Live Operational Event Feed */}
                      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 lg:col-span-5">
                        <p className="mb-3 text-xs font-semibold text-white">
                          Recent cluster events
                        </p>
                        <div className="space-y-2.5 overflow-hidden">
                          {visibleEvents.map((ev) => (
                            <div
                              key={ev.key}
                              className="animate-feed-in flex items-start justify-between gap-2.5 border-b border-white/[0.06] pb-2 last:border-b-0 last:pb-0 text-[11px]"
                            >
                              <div className="min-w-0">
                                <span className="font-mono text-[#38D9E8]">{ev.node}</span>
                                <p className="truncate text-slate-300">{ev.msg}</p>
                              </div>
                              <span className="shrink-0 font-mono text-[10px] text-slate-500 tabular-nums">
                                {ev.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SERVERS TAB */}
                {activeTab === 'servers' && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-white/5 p-1">
                        {(['All', 'APAC', 'EU', 'US', 'ME'] as RegionFilter[]).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setRegionFilter(r)}
                            className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                              regionFilter === r
                                ? 'bg-[#0EA5B7] text-[#060B11]'
                                : 'text-slate-300 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 tabular-nums">
                        <Globe className="h-3.5 w-3.5 text-[#38D9E8]" aria-hidden="true" />
                        {filteredServers.length} nodes shown
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[560px] text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 text-slate-400">
                            <th className="pb-3 font-medium">Node</th>
                            <th className="pb-3 font-medium">Protocol</th>
                            <th className="pb-3 font-medium">Live Load</th>
                            <th className="pb-3 text-right font-medium">Throughput</th>
                            <th className="pb-3 text-right font-medium">Latency</th>
                            <th className="pb-3 text-right font-medium">Status</th>
                            <th className="pb-3 text-right font-medium">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {filteredServers.map((node) => (
                            <tr
                              key={node.id}
                              className="transition-colors hover:bg-white/[0.03]"
                            >
                              <td className="py-3.5">
                                <p className="font-mono font-medium text-white">{node.id}</p>
                                <p className="text-[11px] text-slate-400">{node.city}</p>
                              </td>
                              <td className="py-3.5 text-slate-300">{node.protocol}</td>
                              <td className="py-3.5">
                                <div className="flex items-center gap-2.5">
                                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                                    <div
                                      className={`h-full rounded-full transition-all duration-700 ease-out ${
                                        node.status === 'Scaling'
                                          ? 'bg-amber-400'
                                          : 'bg-[#38D9E8]'
                                      }`}
                                      style={{ width: `${node.load}%` }}
                                    />
                                  </div>
                                  <span className="w-9 font-mono tabular-nums text-white">
                                    {node.load}%
                                  </span>
                                </div>
                              </td>
                              <td className="py-3.5 text-right font-mono tabular-nums text-slate-200">
                                {node.throughput} Gbps
                              </td>
                              <td className="py-3.5 text-right font-mono tabular-nums text-slate-300">
                                {node.latency} ms
                              </td>
                              <td
                                className={`py-3.5 text-right font-medium ${
                                  node.status === 'Healthy'
                                    ? 'text-[#38D9E8]'
                                    : 'text-amber-300'
                                }`}
                              >
                                {node.status}
                              </td>
                              <td className="py-3.5 text-right">
                                <button
                                  type="button"
                                  disabled={scalingId === node.id}
                                  onClick={() => handleRebalance(node.id)}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:border-[#38D9E8]/50 hover:bg-[#0EA5B7]/20 disabled:opacity-60"
                                >
                                  <RefreshCw
                                    className={`h-3 w-3 ${
                                      scalingId === node.id ? 'animate-spin text-[#38D9E8]' : ''
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span>{scalingId === node.id ? 'Scaling' : 'Balance'}</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* USERS TAB */}
                {activeTab === 'users' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-[11px] text-slate-400">Subscribers</p>
                        <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                          {(48210 + (tick % 6) * 14).toLocaleString()}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-[11px] text-slate-400">Active Devices</p>
                        <p className="mt-1 font-display text-2xl font-bold text-[#38D9E8] tabular-nums">
                          {(124890 + (tick % 6) * 28).toLocaleString()}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-[11px] text-slate-400">30d Retention</p>
                        <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                          94.2%
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-[11px] text-slate-400">Avg. Devices</p>
                        <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                          2.6
                        </p>
                      </div>
                    </div>

                    {/* Interactive Subscriber Growth Area Chart */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="mb-3 flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">6-month subscriber growth</span>
                        <span className="font-mono text-[#38D9E8] tabular-nums">
                          {hoveredGrowth !== null
                            ? `${USER_GROWTH_POINTS[hoveredGrowth].label}: ${USER_GROWTH_POINTS[hoveredGrowth].users.toLocaleString()}`
                            : '+99.2% YoY'}
                        </span>
                      </div>
                      <div className="relative h-32">
                        <svg
                          viewBox="0 0 100 100"
                          preserveAspectRatio="none"
                          className="h-full w-full overflow-visible"
                        >
                          <defs>
                            <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#38D9E8" stopOpacity="0.32" />
                              <stop offset="100%" stopColor="#38D9E8" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path d={growthPath.area} fill="url(#growthFill)" />
                          <path
                            d={growthPath.line}
                            fill="none"
                            stroke="#38D9E8"
                            strokeWidth="2"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                        <div className="absolute inset-0 flex">
                          {USER_GROWTH_POINTS.map((p, idx) => (
                            <button
                              key={p.label}
                              type="button"
                              aria-label={`${p.label}: ${p.users.toLocaleString()} users`}
                              onMouseEnter={() => setHoveredGrowth(idx)}
                              onMouseLeave={() => setHoveredGrowth(null)}
                              onFocus={() => setHoveredGrowth(idx)}
                              onBlur={() => setHoveredGrowth(null)}
                              className="h-full flex-1 cursor-pointer focus:outline-none"
                            />
                          ))}
                        </div>
                      </div>
                      <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-400">
                        {USER_GROWTH_POINTS.map((p) => (
                          <span key={p.label}>{p.label}</span>
                        ))}
                      </div>
                    </div>

                    {/* Split Platforms & Top Regions */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                        <p className="text-xs font-semibold text-white">Client platforms</p>
                        {[
                          { label: 'iOS & Android', pct: 72, color: 'bg-[#38D9E8]' },
                          { label: 'macOS & Windows', pct: 21, color: 'bg-[#0EA5B7]' },
                          { label: 'Browser & Router', pct: 7, color: 'bg-slate-400' },
                        ].map((row) => (
                          <div key={row.label}>
                            <div className="mb-1 flex justify-between text-xs">
                              <span className="text-slate-300">{row.label}</span>
                              <span className="font-mono tabular-nums text-white">{row.pct}%</span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                              <div
                                className={`h-full rounded-full transition-all duration-700 ${row.color}`}
                                style={{ width: `${row.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                        <p className="text-xs font-semibold text-white">Top subscriber regions</p>
                        {TOP_COUNTRIES.slice(0, 4).map((c) => (
                          <div key={c.name} className="flex items-center justify-between text-xs">
                            <span className="text-slate-300">{c.name}</span>
                            <span className="font-mono tabular-nums text-white">
                              {c.count} <span className="text-slate-500">({c.share}%)</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* BILLING TAB */}
                {activeTab === 'billing' && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-slate-400">
                          {billingView === 'monthly' ? 'Recurring Revenue (MRR)' : 'Annualized Run Rate (ARR)'}
                        </p>
                        <p className="mt-1 font-display text-3xl font-bold text-[#38D9E8] tabular-nums">
                          ${mrrValue.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1">
                        <button
                          type="button"
                          onClick={() => setBillingView('monthly')}
                          className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                            billingView === 'monthly'
                              ? 'bg-[#0EA5B7] text-[#060B11]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          Monthly
                        </button>
                        <button
                          type="button"
                          onClick={() => setBillingView('annual')}
                          className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                            billingView === 'annual'
                              ? 'bg-[#0EA5B7] text-[#060B11]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          Annual
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {[
                        { name: 'Personal Monthly', price: '$9.99/mo', share: 31, subs: '14,940 subs' },
                        { name: 'Annual Shield', price: '$59.00/yr', share: 54, subs: '26,030 subs' },
                        { name: 'Team & Enterprise', price: 'Custom', share: 15, subs: '7,240 seats' },
                      ].map((tier) => (
                        <div
                          key={tier.name}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <p className="text-xs font-semibold text-white">{tier.name}</p>
                          <p className="mt-1 font-mono text-sm font-medium text-[#38D9E8] tabular-nums">
                            {tier.price}
                          </p>
                          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0B6E82] to-[#38D9E8] transition-all duration-700"
                              style={{ width: `${tier.share}%` }}
                            />
                          </div>
                          <div className="mt-2 flex justify-between text-[11px] text-slate-400">
                            <span>{tier.subs}</span>
                            <span className="font-mono tabular-nums">{tier.share}%</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <p className="mb-3 text-xs font-semibold text-white">
                        Latest subscription events
                      </p>
                      <div className="divide-y divide-white/[0.07] text-xs">
                        {RECENT_INVOICES.map((inv, idx) => (
                          <div
                            key={`${inv.plan}-${idx}`}
                            className="flex items-center justify-between py-2.5"
                          >
                            <div>
                              <p className="font-medium text-white">{inv.plan}</p>
                              <p className="text-[11px] text-slate-400">{inv.channel}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-mono font-medium text-[#38D9E8] tabular-nums">
                                {inv.amount}
                              </p>
                              <p className="text-[10px] text-slate-500">{inv.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Value Summary Column */}
          <ScrollReveal delayMs={100} className="lg:col-span-4 lg:pt-4">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B141E] lg:text-3xl text-balance">
                One dashboard, full operational control.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Monitor server health across regions, track subscriber growth, manage
                billing tiers, and push app updates — without touching a line of
                backend code.
              </p>

              <ul className="mt-8 space-y-5 border-t border-slate-200 pt-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6E82]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B141E]">
                      Live server load & instant rebalancing
                    </p>
                    <p className="text-sm text-slate-500">
                      Spot regional capacity spikes early and trigger scaling directly inside the console.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6E82]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B141E]">
                      Subscriber & device analytics
                    </p>
                    <p className="text-sm text-slate-500">
                      Follow growth curves, platform share, and top regions in real time.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6E82]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B141E]">
                      Revenue and plan analytics in one view
                    </p>
                    <p className="text-sm text-slate-500">
                      Track conversions across web checkout and native store subscriptions.
                    </p>
                  </div>
                </li>
              </ul>

              <p className="mt-8 rounded-xl border border-slate-200 bg-[#F3F6F8] px-4 py-3 text-xs leading-relaxed text-slate-600">
                Try clicking <strong className="text-[#0B141E]">Servers → Balance</strong> or switching timeframes (<strong className="text-[#0B141E]">1H / 24H / 7D</strong>) to explore the live animated preview.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
