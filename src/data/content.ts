export const ASSETS = {
  logo: '/assets/aistudio/image_a69945ed.png',
  earthGlobe: '/assets/aistudio/image_8bb0a3ed.png',
  heroMonolith: '/src/assets/images/hero_vpn_monolith_1798687213526.jpg',
  filmFiber: '/src/assets/images/film_global_fiber_1798687213821.jpg',
  filmStudio: '/src/assets/images/vpn_launch_global_shield_1798688157701.jpg',
  serviceHand: '/src/assets/images/vpn_global_map_canvas_1798692392594.jpg',
  globalMap: '/src/assets/images/vpn_global_map_canvas_1798692392594.jpg',
  stageVault: '/src/assets/images/vpn_stage_vault_1798691836960.jpg',
  stageAtrium: '/src/assets/images/vpn_stage_atrium_1798691837922.jpg',
  serviceMaterials: '/src/assets/images/vpn_whitelabel_brand_suite_1798688155627.jpg',
  boardroom: '/src/assets/images/vpn_enterprise_network_hub_1798688157323.jpg',
  filmLuxuryGlobe: '/src/assets/images/film_luxury_global_core_1798687869068.jpg',
  filmLuxuryEngineering: '/src/assets/images/vpn_dashboards_servers_command_1798688359621.jpg',
  filmLuxuryAtelier: '/src/assets/images/vpn_flagship_shield_tunnel_1798688155977.jpg',
  audTelecom: '/src/assets/images/vpn_story_telecom_1798689617508.jpg',
  audCyber: '/src/assets/images/vpn_story_cyber_1798689616502.jpg',
  audAgency: '/src/assets/images/aud_digital_agency_1798689112174.jpg',
  audEnterprise: '/src/assets/images/vpn_story_enterprise_1798689616896.jpg',
  audFounder: '/src/assets/images/vpn_story_founder_v2_1798689656972.jpg',
  audRegional: '/src/assets/images/aud_regional_brands_1798689112631.jpg',
  whyOwnership: '/src/assets/images/why_vpn_ownership_1798690639332.jpg',
} as const;

export interface FilmScene {
  id: string;
  index: string;
  chapter: string;
  theme: 'light' | 'dark';
  headline: string;
  copy: string;
  detailLabel: string;
  detailValue: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  badge?: string;
}

export const FILM_SCENES: FilmScene[] = [
  {
    id: 'craft',
    index: '01',
    chapter: 'Flagship Craft',
    theme: 'light',
    headline: 'Engineered to look and move like a global leader.',
    copy: 'Every screen, gesture, and micro-interaction is crafted as bespoke industrial design — one-tap tunnel connection, silent background handoff, and crisp native speed.',
    detailLabel: 'Client Platforms',
    detailValue: 'iOS · Android · macOS · Windows',
    image: ASSETS.filmLuxuryAtelier,
    imageAlt: 'Crystal-glass cybersecurity shield enclosing a glowing ocean-teal encrypted fiber tunnel flowing from a titanium smartphone',
    highlights: ['60 fps native feel', 'Biometric unlock flow', 'Smart kill-switch logic'],
    badge: 'Industrial Grade UI',
  },
  {
    id: 'backbone',
    index: '02',
    chapter: 'Planetary Network',
    theme: 'dark',
    headline: 'An encrypted orbital backbone built for zero-lag scale.',
    copy: 'Smoked-glass clarity meets hardened network engineering — automated regional failover, modern WireGuard & OpenVPN routing, and low-latency paths tuned for your target markets.',
    detailLabel: 'Core Protocols',
    detailValue: 'WireGuard · OpenVPN · IKEv2',
    image: ASSETS.filmLuxuryGlobe,
    imageAlt: 'Smoked glass and titanium planetary sphere sculpture floating above basalt stone with ocean-teal orbital light arcs',
    highlights: ['256-bit ChaCha20 / AES', 'Multi-region failover', 'DNS & WebRTC leak protection'],
    badge: 'Global Topology',
  },
  {
    id: 'scratch',
    index: '03',
    chapter: 'Built From Scratch',
    theme: 'dark',
    headline: 'Need it engineered from zero? Our senior team builds it.',
    copy: 'A1S VPN is powered by a dedicated full-stack developer team — whether you want rapid white-label deployment or a 100% custom VPN platform architected from scratch with full source ownership.',
    detailLabel: 'Engineering Track',
    detailValue: 'White-Label or Custom Build',
    image: ASSETS.filmLuxuryEngineering,
    imageAlt: 'Dark obsidian VPN command dashboard wall showing global node arcs and traffic charts beside brushed aluminum server racks',
    highlights: ['Dedicated senior engineers', 'Custom backend & APIs', 'Full source-code handover'],
    badge: 'Elite Dev Team',
  },
  {
    id: 'ownership',
    index: '04',
    chapter: 'Brand Freedom',
    theme: 'light',
    headline: 'One unshakable core. Infinite luxury brand expressions.',
    copy: 'Keep your brand identity, pricing tiers, subscriber data, and long-term roadmap completely independent — zero reseller badges, zero platform lock-in.',
    detailLabel: 'Delivery Model',
    detailValue: '100% Brand Ownership',
    image: ASSETS.serviceMaterials,
    imageAlt: 'Three floating smartphones displaying teal, violet, and amber glowing VPN padlock shields representing customizable white-label brands',
    highlights: ['Custom tokens & typography', 'Direct billing ownership', 'Store release & QA care'],
    badge: 'True White-Label',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
  visualType: 'photo-hand' | 'console' | 'photo-fiber' | 'photo-materials' | 'billing' | 'photo-studio';
  image?: string;
  imageAlt?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Mobile & Cross-Platform VPN Apps',
    summary:
      'Unified iOS, Android, iPadOS, and desktop VPN applications with one-tap connect, smart server sync, kill-switch logic, and a luxury UI built around your brand.',
    deliverable: 'iOS · Android · iPad · Desktop',
    visualType: 'photo-hand',
    image: ASSETS.globalMap,
    imageAlt: 'Interactive obsidian world map showing live encrypted VPN routing arcs across six global server hubs',
  },
  {
    number: '02',
    title: 'Admin & Management Dashboards',
    summary:
      'A central console to manage users, servers, subscriptions, and usage analytics — built for your operations team, not ours.',
    deliverable: 'Web console with role permissions',
    visualType: 'console',
  },
  {
    number: '03',
    title: 'Secure Architecture Design',
    summary:
      'Server topology, protocol selection, and encryption design decisions planned around your scale, region strategy, and compliance needs.',
    deliverable: 'Blueprints & hardened node templates',
    visualType: 'photo-fiber',
    image: ASSETS.filmFiber,
    imageAlt: 'Architectural datacenter corridor with matte charcoal server racks',
  },
  {
    number: '04',
    title: 'White-Label Customization',
    summary:
      'Swap logos, color systems, typography, app naming, and onboarding copy — one technology base, infinite brand presentations.',
    deliverable: 'Tokenized design & branding system',
    visualType: 'photo-materials',
    image: ASSETS.serviceMaterials,
    imageAlt: 'Three floating smartphones displaying teal, violet, and amber glowing VPN padlock shields representing customizable white-label brands',
  },
  {
    number: '05',
    title: 'API & Billing Integrations',
    summary:
      'Connect payment processors, subscription tiers, and third-party APIs so your VPN brand runs as a real, monetizable product.',
    deliverable: 'Webhooks, subscriptions & auth flows',
    visualType: 'billing',
  },
  {
    number: '06',
    title: 'Launch & Ongoing Support',
    summary:
      'Deployment guidance, QA passes across devices, and a support channel for updates as your product grows.',
    deliverable: 'Cross-device QA & post-launch care',
    visualType: 'photo-studio',
    image: ASSETS.filmStudio,
    imageAlt: 'Brushed silver and teal padlock shield hovering above a translucent global server network sphere',
  },
];

export interface WhiteLabelBrand {
  id: string;
  name: string;
  tagline: string;
  description: string;
  accentHex: string;
  accentSoft: string;
  accentGradient: string;
  surfaceBg: string;
  ringGlow: string;
  swatches: string[];
  node: string;
  latency: string;
  toneLabel: string;
  protocol: string;
}

export const WHITE_LABEL_BRANDS: WhiteLabelBrand[] = [
  {
    id: 'novashield',
    name: 'NovaShield VPN',
    tagline: 'Protected & Ready',
    description: 'Cyan / teal identity — tech-forward, consumer focused.',
    accentHex: '#18C6D6',
    accentSoft: 'rgba(24, 198, 214, 0.16)',
    accentGradient: 'linear-gradient(135deg, #0B6E82 0%, #18C6D6 100%)',
    surfaceBg: '#06151B',
    ringGlow: '0 0 60px rgba(24, 198, 214, 0.28)',
    swatches: ['#18C6D6', '#0B6E82', '#0B161C'],
    node: 'Singapore · SG-04',
    latency: '18 ms',
    toneLabel: 'Consumer Tech',
    protocol: 'WireGuard 256-bit',
  },
  {
    id: 'violettunnel',
    name: 'Violet Tunnel',
    tagline: 'Private Enterprise Mesh',
    description: 'Violet / indigo identity — premium, enterprise tone.',
    accentHex: '#A78BFA',
    accentSoft: 'rgba(167, 139, 250, 0.16)',
    accentGradient: 'linear-gradient(135deg, #5B21B6 0%, #A78BFA 100%)',
    surfaceBg: '#0F0A1E',
    ringGlow: '0 0 60px rgba(167, 139, 250, 0.28)',
    swatches: ['#A78BFA', '#6D28D9', '#141022'],
    node: 'Zurich · CH-02',
    latency: '24 ms',
    toneLabel: 'Enterprise',
    protocol: 'IKEv2 / ChaCha20',
  },
  {
    id: 'embernet',
    name: 'EmberNet VPN',
    tagline: 'Regional Shield Active',
    description: 'Amber / graphite identity — bold, regional-market tone.',
    accentHex: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    accentGradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 100%)',
    surfaceBg: '#171109',
    ringGlow: '0 0 60px rgba(245, 158, 11, 0.26)',
    swatches: ['#F59E0B', '#92400E', '#191410'],
    node: 'Dubai · AE-01',
    latency: '29 ms',
    toneLabel: 'Regional Brand',
    protocol: 'OpenVPN DCO',
  },
];

export interface ServerNodeRow {
  id: string;
  region: string;
  protocol: string;
  load: number;
  latency: string;
  status: 'Healthy' | 'Scaling';
}

export const DASHBOARD_SERVERS: ServerNodeRow[] = [
  { id: 'SG-04', region: 'Singapore', protocol: 'WireGuard', load: 42, latency: '18 ms', status: 'Healthy' },
  { id: 'DE-11', region: 'Frankfurt', protocol: 'WireGuard', load: 68, latency: '31 ms', status: 'Healthy' },
  { id: 'US-22', region: 'New York', protocol: 'OpenVPN', load: 89, latency: '44 ms', status: 'Scaling' },
  { id: 'JP-08', region: 'Tokyo', protocol: 'WireGuard', load: 53, latency: '27 ms', status: 'Healthy' },
  { id: 'AE-03', region: 'Dubai', protocol: 'IKEv2', load: 36, latency: '22 ms', status: 'Healthy' },
];

export const DASHBOARD_TRAFFIC_BARS = [
  { label: '01:00', sessions: 3420, height: 34 },
  { label: '03:00', sessions: 5890, height: 56 },
  { label: '05:00', sessions: 4120, height: 42 },
  { label: '07:00', sessions: 7450, height: 70 },
  { label: '09:00', sessions: 5310, height: 50 },
  { label: '11:00', sessions: 8940, height: 83 },
  { label: '13:00', sessions: 6780, height: 61 },
  { label: '15:00', sessions: 10240, height: 92 },
  { label: '17:00', sessions: 7120, height: 65 },
  { label: '19:00', sessions: 9380, height: 80 },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  timeline: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Branding',
    summary: 'Define your brand, target market, and product scope.',
    timeline: 'Week 1',
    deliverables: ['Product requirement specification', 'Brand color & typography map', 'Target region capacity plan'],
  },
  {
    number: '02',
    title: 'UI/UX Design',
    summary: 'White-label interface design across app and dashboard.',
    timeline: 'Week 2',
    deliverables: ['iOS & Android component system', 'Interactive Figma prototype', 'Admin console wireframes'],
  },
  {
    number: '03',
    title: 'Core Development',
    summary: 'Build the app, server architecture, and admin console.',
    timeline: 'Weeks 3–4',
    deliverables: ['Cross-platform VPN client', 'Protocol & kill-switch engine', 'Management dashboard build'],
  },
  {
    number: '04',
    title: 'Integration',
    summary: 'Connect billing, APIs, and authentication layers.',
    timeline: 'Week 5',
    deliverables: ['Subscription & payment webhooks', 'SSO / biometric auth flows', 'Usage telemetry pipeline'],
  },
  {
    number: '05',
    title: 'Testing & Hardening',
    summary: 'Security review and cross-device quality assurance.',
    timeline: 'Week 6',
    deliverables: ['DNS & WebRTC leak audits', 'Multi-device failover testing', 'Store submission compliance check'],
  },
  {
    number: '06',
    title: 'Launch & Support',
    summary: 'Release to stores, then ongoing updates and support.',
    timeline: 'Post-Launch',
    deliverables: ['Production release handover', 'Team operational onboarding', 'Ongoing OS & protocol updates'],
  },
];

export const AUDIENCES = [
  {
    title: 'Telecom & ISPs',
    description: 'Add a branded VPN offering to an existing connectivity product line.',
  },
  {
    title: 'Cybersecurity Startups',
    description: 'Extend a security product suite with a privacy-first VPN app.',
  },
  {
    title: 'Digital Agencies',
    description: 'Offer a white-label VPN product to agency clients under their own brand.',
  },
  {
    title: 'Enterprises',
    description: 'Deploy an internal or customer-facing private VPN under your own governance.',
  },
  {
    title: 'Entrepreneurs',
    description: 'Launch a new VPN brand into the market without an in-house engineering team.',
  },
  {
    title: 'Regional Brands',
    description: 'Build a VPN tailored to local languages, pricing, and server regions.',
  },
];

export const WHY_PILLARS = [
  {
    index: '01',
    title: 'White-Label or Built From Scratch',
    description: 'Launch fast on our proven core, or commission our senior developer team to architect a custom VPN platform from zero.',
  },
  {
    index: '02',
    title: 'Fast, Focused Delivery',
    description: 'A streamlined build process gets you from brief to store release efficiently.',
  },
  {
    index: '03',
    title: 'Security-First Engineering',
    description: 'Architecture and encryption decisions planned around your scale and compliance needs.',
  },
  {
    index: '04',
    title: 'Dedicated Senior Developers',
    description: 'Work directly with experienced mobile, backend, and infrastructure engineers who own every layer.',
  },
  {
    index: '05',
    title: 'Operational Dashboard Included',
    description: 'Every build ships with an admin console to run the product day-to-day.',
  },
  {
    index: '06',
    title: 'Support Beyond Launch',
    description: 'Continued guidance, feature expansions, and updates as your VPN brand grows.',
  },
];

export const INQUIRY_OPTIONS = [
  'White-Label VPN App',
  'Custom VPN Built From Scratch',
  'Admin & Management Dashboard',
  'Secure Server Architecture',
  'Full End-to-End VPN Brand',
  'Enterprise Custom Deployment',
];
