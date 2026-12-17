export type ProjectGroup =
  | 'Ventures'
  | 'AI & Agents'
  | 'Security & DevOps'
  | 'Mobility & CleanTech'
  | 'Tools & Labs';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'app' | 'github';
}

export interface Project {
  id: string;
  number: string;
  title: string;
  role: string;
  tagline: string;
  description: string;
  details: {
    problem: string;
    solution: string;
    architecture: string;
    impact: string;
  };
  category: string;
  group: ProjectGroup;
  tech: string[];
  websiteUrl?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  githubUrl?: string;
  oldName?: string;
  links?: ProjectLink[];
  isExternalLink?: boolean;
  featured: boolean;
  accentColor: string;
  badge: string;
}

export const projects: Project[] = [
  {
    id: 'flomera',
    number: '01',
    title: 'FLOMERA.IN',
    oldName: 'Polyglot',
    role: 'Founder & Lead Architect',
    tagline: 'Real-Time Multilingual Voice & Video Calling Platform',
    description:
      'A full-duplex multilingual calling platform (formerly Polyglot) where each participant speaks in their native language and hears live translated speech in their preferred language with synchronized real-time captions.',
    details: {
      problem:
        'Cross-lingual voice and video conversations break down when participants lack a shared language, and existing translation tools rely on turn-taking text delays rather than natural real-time audio.',
      solution:
        'Built an end-to-end calling platform spanning Next.js web, React Native mobile, NestJS/Socket.IO signaling, LiveKit WebRTC media rooms, Gemini Live translation, and a self-hosted Indic speech pipeline prototype.',
      architecture:
        'Monorepo control plane (NestJS, PostgreSQL, Redis, Socket.IO), LiveKit SFU translation worker performing per-direction STT -> MT -> TTS with audio ducking, Expo SDK 58 custom dev client (CallKit/PushKit/Telecom), and AI4Bharat IndicConformer/IndicTrans2/Indic Parler-TTS.',
      impact:
        'Deployed live web product at polyglot-one-mauve.vercel.app (rebranding to flomera.in) with automated backend E2E verification across PostgreSQL, Redis, and LiveKit SFU.'
    },
    category: 'AI & Real-Time Comms',
    group: 'Ventures',
    tech: [
      'Next.js 16',
      'React Native (Expo)',
      'NestJS',
      'LiveKit / WebRTC',
      'Socket.IO',
      'Gemini Live',
      'AI4Bharat',
      'PostgreSQL',
      'Redis'
    ],
    websiteUrl: 'https://polyglot-one-mauve.vercel.app',
    secondaryUrl: 'https://polyglot-one-mauve.vercel.app/app',
    secondaryLabel: 'Launch App',
    links: [
      { label: 'flomera.in', url: 'https://polyglot-one-mauve.vercel.app', kind: 'live' },
      { label: 'Web App', url: 'https://polyglot-one-mauve.vercel.app/app', kind: 'app' }
    ],
    isExternalLink: true,
    featured: true,
    accentColor: '#FF6F61',
    badge: 'Flagship Venture'
  },
  {
    id: 'workivo',
    number: '02',
    title: 'WORKIVO',
    role: 'Founder & Full-Stack Builder',
    tagline: 'Home-Services Marketplace Platform',
    description:
      'A home-services marketplace connecting households and businesses with verified service professionals across 10+ local categories, making domestic and commercial services transparent and dependable.',
    details: {
      problem:
        'The fragmented local home-services sector suffers from erratic pricing, unvetted service providers, and lack of scheduling accountability.',
      solution:
        'Built an end-to-end platform bridging customers with vetted technicians across 10+ trades, providing structured pricing, scheduled appointments, Customer/Worker mobile modes, and integrated digital checkout.',
      architecture:
        'Next.js web platform and React Native (Expo Router) mobile apps backed by Node.js/Express on AWS EC2 (Nginx + PM2), Supabase (Auth, PostgreSQL, Realtime), Razorpay, and a companion self-hosted UPI/COD checkout prototype.',
      impact:
        'Operating digital venture live at workivo.in alongside companion payment gateway research at workivo-upi.vercel.app.'
    },
    category: 'Venture & Marketplace',
    group: 'Ventures',
    tech: ['Next.js', 'React Native (Expo)', 'Node.js', 'PostgreSQL', 'Supabase', 'AWS EC2', 'Razorpay'],
    websiteUrl: 'https://workivo.in',
    secondaryUrl: 'https://workivo-upi.vercel.app',
    secondaryLabel: 'UPI Gateway',
    links: [
      { label: 'Workivo Site', url: 'https://workivo.in', kind: 'live' },
      { label: 'UPI Gateway', url: 'https://workivo-upi.vercel.app', kind: 'app' }
    ],
    isExternalLink: true,
    featured: true,
    accentColor: '#FF9F5A',
    badge: 'Active Venture'
  },
  {
    id: 'evalipie',
    number: '03',
    title: 'EVALIPIE',
    role: 'Creator & Systems Architect',
    tagline: 'Voice-First Skill Verification AI & Hyperlocal Commerce OS',
    description:
      'Dual-product platform under evalipie.in: a voice-first WhatsApp AI agent verifying blue-collar skills with cryptographic QR Skill Cards & Fair Wage Shield, plus a hyperlocal multi-merchant retail OS with Voice Khata.',
    details: {
      problem:
        'Skilled blue-collar workers lack verifiable proof of current craft, while local kirana and retail merchants lack accessible AI discovery, voice ledgers, and concurrency-safe online storefronts.',
      solution:
        'Built Evalipie.in (wHACKiest 2026 Track 4) for WhatsApp voice onboarding, liveness-checked video rubric grading, HMAC-SHA256 signed QR Skill Cards, and Fair Wage Shield matching—paired with Evalipie Market for hyperlocal retail and <2s Hindi/Hinglish Voice Khata.',
      architecture:
        'Next.js, TypeScript, Google Gemini (multimodal voice & video rubric evaluation), HMAC-SHA256 cryptographic signing, Haversine worker-job ranking, Transactional Outbox inventory safety, and Three.js 3D UI.',
      impact:
        'Live across evalipie.in, evalipie-market.vercel.app, and evalipie-in.vercel.app with end-to-end interactive studio demos.'
    },
    category: 'Artificial Intelligence & Commerce',
    group: 'AI & Agents',
    tech: ['Next.js', 'Google Gemini', 'WhatsApp AI', 'HMAC-SHA256', 'Voice Khata', 'PostgreSQL', 'Three.js'],
    websiteUrl: 'https://www.evalipie.in',
    secondaryUrl: 'https://evalipie-market.vercel.app',
    secondaryLabel: 'Evalipie Market',
    githubUrl: 'https://github.com/anshgandhi68-sys/evalipie-hack-1-',
    links: [
      { label: 'Evalipie.in', url: 'https://www.evalipie.in', kind: 'live' },
      { label: 'Market OS', url: 'https://evalipie-market.vercel.app', kind: 'app' },
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/evalipie-hack-1-', kind: 'github' }
    ],
    isExternalLink: true,
    featured: true,
    accentColor: '#E76F51',
    badge: 'Live AI Ecosystem'
  },
  {
    id: 'path',
    number: '04',
    title: 'PATH',
    role: 'Creator & Full-Stack Architect',
    tagline: 'Journey Continuity Engine & Accessible Urban Navigation',
    description:
      'Accessibility intelligence and adaptive pedestrian navigation platform for wheelchair users and limited-mobility commuters across Bengaluru and Mumbai (Techfest IIT Bombay 2026–27 · Campus to Cloud).',
    details: {
      problem:
        'Standard maps optimize for shortest distance and average away curb cuts, broken footpaths, and missing ramps—leaving wheelchair and limited-mobility commuters stranded mid-journey.',
      solution:
        'Modeled pedestrian corridors as a connected accessibility graph across 3 mobility profiles (PATH Navigate), paired with PATH Vision multimodal barrier reporting and PATH City Intelligence for urban planners.',
      architecture:
        'Next.js, TypeScript, MapLibre GL JS, OpenStreetMap Nominatim + OSRM routing, GeoJSON/GPX exports, Amazon Bedrock multimodal adapter with manual fallback, Tarjan articulation-bridge bottleneck analysis, and RBAC city moderation.',
      impact:
        'Live interactive deployment at path-omega-sand.vercel.app covering 60+ Bengaluru & Mumbai metropolitan hubs.'
    },
    category: 'Mobility & Accessibility',
    group: 'Mobility & CleanTech',
    tech: ['Next.js', 'TypeScript', 'MapLibre GL', 'OpenStreetMap / OSRM', 'Amazon Bedrock', 'Tarjan Graph'],
    websiteUrl: 'https://path-omega-sand.vercel.app',
    githubUrl: 'https://github.com/anshgandhi68-sys/Path',
    links: [
      { label: 'Live Platform', url: 'https://path-omega-sand.vercel.app', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/Path', kind: 'github' }
    ],
    isExternalLink: true,
    featured: true,
    accentColor: '#2F6B4F',
    badge: 'IIT Bombay Techfest'
  },
  {
    id: 'gridguard',
    number: '05',
    title: 'GRIDGUARD',
    role: 'System Architect & Lead',
    tagline: 'Edge-First Industrial Microgrid Operating System',
    description:
      'An edge-first industrial microgrid operating system and interactive simulator coordinating grid power, rooftop solar, battery storage, and diesel backup for India’s industrial MSME sector.',
    details: {
      problem:
        'Industrial MSMEs suffer costly downtime during grid outages and heavy diesel expense without coordinated telemetry across solar generation, battery banks, and priority manufacturing loads.',
      solution:
        'Designed an edge-first microgrid concept with an interactive energy-flow and ROI simulator modeling outage scenarios, battery state-of-charge, and priority-based load management.',
      architecture:
        'Interactive web telemetry simulator paired with a proposed industrial edge gateway architecture utilizing Modbus RTU/TCP and CAN bus telemetry.',
      impact:
        'Live interactive demonstration and pitch platform at gridguard-one.vercel.app.'
    },
    category: 'CleanTech & Energy Systems',
    group: 'Mobility & CleanTech',
    tech: ['Next.js', 'Energy Modeling', 'ROI Simulator', 'Modbus RTU/TCP', 'CAN Telemetry', 'IoT Edge'],
    websiteUrl: 'https://gridguard-one.vercel.app',
    links: [{ label: 'Live Site', url: 'https://gridguard-one.vercel.app', kind: 'live' }],
    isExternalLink: true,
    featured: true,
    accentColor: '#D4A017',
    badge: 'Microgrid OS'
  },
  {
    id: 'civora',
    number: '06',
    title: 'CIVORA',
    role: 'Creator & AI Systems Builder',
    tagline: 'Zero-Trust Engineering MCP Server & Repository Diagnostics',
    description:
      'A read-only engineering inspection engine and Streamable HTTP Model Context Protocol (MCP) server built with FastAPI and the official Python MCP SDK, paired with a React 19 diagnostic interface.',
    details: {
      problem:
        'Autonomous coding assistants often drift from repository reality or introduce security risk when granted unrestricted shell and write permissions against production repositories.',
      solution:
        'Built a zero-trust, strictly read-only MCP server mounted natively on FastAPI (/mcp) that exposes GitHub repository inspection, CI check-run diagnostics, and untrusted setup-doc parsing without shell execution.',
      architecture:
        'Python FastAPI + Official MCP SDK v2 (mcp==2.3.0 Streamable HTTP), React 19 + TypeScript + Vite frontend, constant-time HMAC header auth, RS256 GitHub App token caching, path-traversal guards, regex secret redaction, and 41 passing CI tests.',
      impact:
        'Live at civora-ai-six.vercel.app with verified CI test suite and zero-trust least-privilege design.'
    },
    category: 'AI Engineering & Agents',
    group: 'AI & Agents',
    tech: ['Python', 'FastAPI', 'MCP SDK v2', 'React 19', 'TypeScript', 'GitHub App RS256', 'Pytest (41 Tests)'],
    websiteUrl: 'https://civora-ai-six.vercel.app',
    githubUrl: 'https://github.com/anshgandhi68-sys/CIVORA',
    links: [
      { label: 'Live Platform', url: 'https://civora-ai-six.vercel.app', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/CIVORA', kind: 'github' }
    ],
    isExternalLink: true,
    featured: true,
    accentColor: '#2A1F14',
    badge: 'MCP Server · AI'
  },
  {
    id: 'supply-chain-sentinel',
    number: '07',
    title: 'SUPPLY CHAIN SENTINEL 2.0',
    role: 'Lead Architect & Builder',
    tagline: 'Evidence-Driven Software Supply-Chain Security Workstation',
    description:
      'Zero-execution software supply-chain security workstation transforming dependency manifests, lockfiles, and GitHub Actions workflows into interactive spatial attack graphs and verified remediation proposals.',
    details: {
      problem:
        'Modern applications inherit thousands of transitive dependencies and CI workflow permissions, exposing teams to malicious packages and CVE exploits when static checks execute untrusted install scripts.',
      solution:
        'Engineered a read-only static analysis workstation that parses lockfiles and GitHub Actions ASTs strictly as data, resolves Google OSV advisories, and decomposes findings into Observed Facts, Inferred Risks, and Unknowns.',
      architecture:
        'TypeScript and Next.js workstation integrating Google OSV API (api.osv.dev) SemVer boundaries across npm/PyPI/Go/crates.io/Maven, plausible attack-path blast-radius modeling, and a 113-test Vitest verification suite.',
      impact:
        'Live security workstation at supply-chain-tau-six.vercel.app enforcing honest absence reporting without executing untrusted code.'
    },
    category: 'Cybersecurity & DevSecOps',
    group: 'Security & DevOps',
    tech: ['TypeScript', 'Next.js', 'Google OSV API', 'Attack Graph', 'GitHub Actions AST', 'Vitest (113 Tests)'],
    websiteUrl: 'https://supply-chain-tau-six.vercel.app',
    githubUrl: 'https://github.com/anshgandhi68-sys/supply-chain',
    links: [
      { label: 'Live Workstation', url: 'https://supply-chain-tau-six.vercel.app', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/supply-chain', kind: 'github' }
    ],
    isExternalLink: true,
    featured: false,
    accentColor: '#1E4D3B',
    badge: 'Security Platform'
  },
  {
    id: 'tracezero',
    number: '08',
    title: 'TRACEZERO',
    role: 'Creator & Autonomous Systems Builder',
    tagline: 'Autonomous Self-Healing Immune System for Production Code',
    description:
      'Autonomous incident defense platform that detects runtime crashes, raises reversible ~250ms safe-mode shields, runs adversarial Surgeon vs. Breaker AI repair loops, replays shadow traffic, and opens postmortem PRs.',
    details: {
      problem:
        'Production crashes trigger cascading 500 errors while manual debugging, regression verification, and hotfix rollouts leave users exposed and sibling functions unpatched.',
      solution:
        'Engineered a closed-loop immune pipeline: instant reversible 202 safe-mode shield, automatic failing pytest generation, adversarial Surgeon vs. Breaker agent rounds, byte-for-byte shadow traffic replay, and AST twin-bug vaccination.',
      architecture:
        'Python runtime shield middleware, isolated temp-dir pytest sandbox, AST pattern scanner for twin-bug vaccination, in-memory hot-deploy module swap, and automated GitHub postmortem PR generation.',
      impact:
        'Live War Room demonstration at hackzero.vercel.app with open source code at Hack-2-TraceZero.'
    },
    category: 'AI Reliability & DevOps',
    group: 'Security & DevOps',
    tech: ['Python', 'Surgeon vs Breaker AI', 'Shadow Replay', 'AST Twin Scanner', 'Pytest Sandbox', 'Zero-Downtime Hotfix'],
    websiteUrl: 'https://hackzero.vercel.app',
    githubUrl: 'https://github.com/anshgandhi68-sys/Hack-2-TraceZero',
    links: [
      { label: 'Live War Room', url: 'https://hackzero.vercel.app', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/Hack-2-TraceZero', kind: 'github' }
    ],
    isExternalLink: true,
    featured: false,
    accentColor: '#C84B31',
    badge: 'Self-Healing AI'
  },
  {
    id: 'llm-playground',
    number: '09',
    title: 'LLM PLAYGROUND & PIPELINE EXPLORER',
    role: 'Builder',
    tagline: 'Interactive Groq Inference Console & Visual Pipeline Explorer',
    description:
      'Browser-native AI developer tools combining a fast Groq-powered LLM Playground console with an interactive LLM Pipeline Explorer for inspecting multi-stage inference architectures.',
    details: {
      problem:
        'Developers and students learning LLM engineering need lightweight, zero-setup visual interfaces to inspect prompt routing, inference parameters, and pipeline stages.',
      solution:
        'Built two fast browser tools: LLM Playground for live Groq model experimentation and LLM Pipeline Explorer (SnAi) for step-by-step architectural visualization.',
      architecture:
        'Zero-build static HTML5/CSS/JavaScript web applications deployed globally on Vercel edge CDN.',
      impact:
        'Live interactive tools at llm-playground-virid.vercel.app and snai-game-1.vercel.app.'
    },
    category: 'AI Developer Tools',
    group: 'Tools & Labs',
    tech: ['JavaScript', 'HTML5 / CSS3', 'Groq API', 'LLM Pipelines', 'Vercel Edge'],
    websiteUrl: 'https://llm-playground-virid.vercel.app',
    secondaryUrl: 'https://snai-game-1.vercel.app',
    secondaryLabel: 'Pipeline Explorer',
    githubUrl: 'https://github.com/anshgandhi68-sys/LLM-playground',
    links: [
      { label: 'LLM Playground', url: 'https://llm-playground-virid.vercel.app', kind: 'live' },
      { label: 'Pipeline Explorer', url: 'https://snai-game-1.vercel.app', kind: 'app' },
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/LLM-playground', kind: 'github' }
    ],
    isExternalLink: true,
    featured: false,
    accentColor: '#4A5568',
    badge: 'AI Tooling'
  },
  {
    id: 'ansh-upi',
    number: '10',
    title: 'WORKIVO UPI GATEWAY (ANSH-UPI)',
    role: 'Systems Integrator & R&D',
    tagline: 'Experimental Self-Hosted UPI & COD Checkout Gateway',
    description:
      'Experimental self-hosted UPI & COD payment gateway customization (based on YOUPI PG V2) exploring zero per-transaction platform fees, dynamic QR generation, WhatsApp OTP, and universal JS checkout.',
    details: {
      problem:
        'Early-stage marketplaces and micro-merchants face steep per-transaction gateway commissions when prototyping direct-to-bank UPI and COD checkout flows.',
      solution:
        'Customized and deployed an experimental self-hosted gateway featuring dynamic UPI QR codes, WhatsApp pre-checkout OTP authentication, and a drop-in JavaScript checkout integration for Workivo R&D.',
      architecture:
        'Node.js and JavaScript payment orchestration layer with dynamic QR URI generation and observer-based verification prototypes.',
      impact:
        'Deployed live R&D sandbox at workivo-upi.vercel.app.'
    },
    category: 'FinTech & Payments R&D',
    group: 'Tools & Labs',
    tech: ['JavaScript', 'Node.js', 'Dynamic UPI QR', 'WhatsApp OTP', 'Checkout SDK'],
    websiteUrl: 'https://workivo-upi.vercel.app',
    githubUrl: 'https://github.com/anshgandhi68-sys/ANSH-UPI',
    links: [
      { label: 'Live Demo', url: 'https://workivo-upi.vercel.app', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/ANSH-UPI', kind: 'github' }
    ],
    isExternalLink: true,
    featured: false,
    accentColor: '#3B7A57',
    badge: 'Payments R&D'
  },
  {
    id: 'evalipie-pool',
    number: '11',
    title: 'EVALIPIE MONEY POOL',
    role: 'Creator & Developer',
    tagline: '3D Interactive Personal Finance & Budgeting Platform',
    description:
      'Privacy-first personal wealth and money-pool interface featuring a real-time Three.js 3D fluid pool visualization, budget envelopes, and Supabase cloud sync.',
    details: {
      problem:
        'Conventional budgeting spreadsheets feel static and disconnected from real-time liquid cash flow.',
      solution:
        'Built an interactive 3D fluid money pool representing liquid capital alongside smart budget envelopes, transaction categorization, and cash-flow insights.',
      architecture:
        'Vite, Vanilla JavaScript, Three.js 3D rendering, and Supabase real-time cloud persistence.',
      impact:
        'Live web application deployed at evalipie-in.vercel.app.'
    },
    category: 'FinTech & 3D Web',
    group: 'Tools & Labs',
    tech: ['Three.js', 'Supabase', 'Vite', 'JavaScript', 'CSS3'],
    websiteUrl: 'https://evalipie-in.vercel.app',
    links: [{ label: 'Live App', url: 'https://evalipie-in.vercel.app', kind: 'live' }],
    isExternalLink: true,
    featured: false,
    accentColor: '#0E7490',
    badge: '3D Finance UI'
  },
  {
    id: 'digital-detective',
    number: '12',
    title: 'DIGITAL DETECTIVE SYSTEMS LABS',
    role: 'Student Researcher & Builder',
    tagline: '9-Mission Computer Systems, OS, Binary & Networking Portfolio',
    description:
      'Hands-on systems-engineering documentation series tracing how software executes from macOS/Apple Silicon hardware and Unix terminals through operating systems, binary encoding, Git internals, and TCP/IP networking.',
    details: {
      problem:
        'High-level web frameworks often obscure how operating systems, memory, binary encodings, Git objects, and network packets operate beneath the surface.',
      solution:
        'Completed and documented 9 reproducible engineering missions with captured terminal traces, packet checks, and systems diagnostics.',
      architecture:
        'Unix/macOS systems tooling, Python 3.14, Git internals, and networking inspection workflows.',
      impact:
        'Open technical repository at github.com/anshgandhi68-sys/digital-detective-8009-.'
    },
    category: 'Systems & CS Foundations',
    group: 'Tools & Labs',
    tech: ['Python 3.14', 'Unix / macOS', 'Operating Systems', 'TCP/IP Networking', 'Git Internals'],
    githubUrl: 'https://github.com/anshgandhi68-sys/digital-detective-8009-',
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/anshgandhi68-sys/digital-detective-8009-', kind: 'github' }
    ],
    isExternalLink: true,
    featured: false,
    accentColor: '#5B4B3A',
    badge: 'Systems CS'
  }
];

export const openSourceExploration = [
  {
    ecosystem: 'OWASP Security & AI Tooling',
    repos: ['Nettacker', 'legacy2mcp', 'Nest'],
    focus: 'Automated vulnerability scanning, legacy codebase-to-MCP conversion, and OWASP project infrastructure.'
  },
  {
    ecosystem: 'Scientific Python & Visualization',
    repos: ['bokeh', 'mesa', 'uproot', 'sktime', 'manim'],
    focus: 'Agent-based modeling, time-series ML, ROOT physics I/O, interactive visualization, and math animations.'
  },
  {
    ecosystem: 'Kiwix / OpenZIM Offline Knowledge',
    repos: ['ted', 'devdocs', 'zimfarm'],
    focus: 'Offline knowledge packaging, documentation scrapers, and distributed ZIM harvesting pipelines.'
  }
];
