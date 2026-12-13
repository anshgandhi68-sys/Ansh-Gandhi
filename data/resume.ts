export interface ResumeLink {
  label: string;
  url: string;
  oldName?: string;
}

export interface ResumeExperience {
  id: string;
  title: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  url?: string;
  oldName?: string;
  bullets: string[];
}

export interface ResumeProject {
  id: string;
  name: string;
  oldName?: string;
  subtitle: string;
  role: string;
  stack: string[];
  links: ResumeLink[];
  bullets: string[];
  compactBullets: string[];
}

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export const resumeData = {
  header: {
    name: 'ANSH GANDHI',
    headline: 'Computer Science & Engineering (AI & ML) · Software Engineering · Applied AI & Systems',
    location: 'India',
    email: 'anshgandhi68@gmail.com',
    ventureEmail: 'connect@workivo.in',
    website: 'https://ansh-gandhi.vercel.app',
    resumeUrl: 'https://ansh-gandhi.vercel.app/resume',
    github: 'https://github.com/anshgandhi68-sys',
    linkedin: 'https://www.linkedin.com/in/ansh-a-gandhi-76257b420/',
    quickLinks: [
      { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ansh-a-gandhi-76257b420/' },
      { label: 'Portfolio', url: 'https://ansh-gandhi.vercel.app' },
      { label: 'flomera.in', url: 'https://polyglot-one-mauve.vercel.app', oldName: 'Old name: Polyglot' },
      { label: 'Workivo', url: 'https://workivo.in' },
      { label: 'Evalipie', url: 'https://www.evalipie.in' }
    ] as ResumeLink[]
  },
  profile:
    'Computer Science and AI/ML undergraduate and independent builder shipping full-stack products, real-time AI communication systems, cybersecurity tools, and autonomous agent workflows. Founder of flomera.in (old name: Polyglot) and Workivo, with 10+ live deployed web applications and 20+ hackathons across AI, developer tooling, accessibility, fintech, and energy systems.',
  education: [
    {
      degree: 'B.Tech, Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
      institution: 'Newton School of Technology, S-VYASA University',
      period: 'Expected Graduation: 2030',
      focus:
        'Coursework & Independent Focus: Data Structures & Algorithms, Systems Engineering, Applied AI, Operating Systems, Networking, and Cloud Infrastructure.'
    }
  ],
  experience: [
    {
      id: 'exp-flomera',
      title: 'flomera.in',
      organization: 'flomera.in',
      role: 'Founder & Lead Full-Stack / AI Architect',
      period: '2026 – Present',
      location: 'Remote / India',
      url: 'https://polyglot-one-mauve.vercel.app',
      oldName: 'Old name: Polyglot',
      bullets: [
        'Founded and independently architected a full-duplex real-time multilingual voice and video calling platform where each participant speaks in their native tongue and hears live translated speech with synchronized captions.',
        'Engineered a monorepo spanning Next.js 16 web (polyglot-one-mauve.vercel.app), Expo SDK 58 React Native mobile (CallKit/PushKit/Telecom), NestJS + Socket.IO control plane, and LiveKit WebRTC SFU media routing.',
        'Built a per-direction translation worker integrating Gemini Live alongside a self-hosted Indic speech pipeline prototype (AI4Bharat IndicConformer, IndicTrans2, Indic Parler-TTS), verified end-to-end against PostgreSQL, Redis, and LiveKit.'
      ]
    },
    {
      id: 'exp-workivo',
      title: 'Workivo',
      organization: 'Workivo Marketplace',
      role: 'Founder & Full-Stack Builder',
      period: '2026 – Present',
      location: 'India',
      url: 'https://workivo.in',
      bullets: [
        'Founded and built a hyperlocal home-services marketplace (workivo.in) connecting households with verified professionals across 10+ trades including electrical, plumbing, carpentry, grooming, and appliance repair.',
        'Developed web and React Native (Expo Router) mobile applications supporting dual Customer and Worker modes, real-time job scheduling, and geolocation-assisted discovery.',
        'Operated backend services on Node.js/Express, AWS EC2 (Nginx + PM2), Supabase (Auth, PostgreSQL, Realtime), and Razorpay, plus a companion self-hosted UPI/COD checkout prototype (workivo-upi.vercel.app).'
      ]
    }
  ] as ResumeExperience[],
  projects: [
    {
      id: 'proj-flomera',
      name: 'FLOMERA.IN',
      oldName: 'Old name: Polyglot',
      subtitle: 'Real-Time Multilingual Voice & Video Calling Platform',
      role: 'Founder & Lead Architect',
      stack: ['Next.js 16', 'React Native (Expo)', 'NestJS', 'LiveKit / WebRTC', 'Socket.IO', 'Gemini Live', 'AI4Bharat', 'PostgreSQL', 'Redis'],
      links: [
        { label: 'flomera.in', url: 'https://polyglot-one-mauve.vercel.app', oldName: 'Old name: Polyglot' },
        { label: 'Web App', url: 'https://polyglot-one-mauve.vercel.app/app' }
      ],
      bullets: [
        'Architected full-duplex speech-to-speech calling with per-direction STT -> MT -> TTS pipelines, audio ducking/mixing, and live synchronized captions.',
        'Implemented NestJS + PostgreSQL + Redis + Socket.IO signaling and consent workflows paired with LiveKit SFU room orchestration and Gemini Live translation.',
        'Prototyped a self-hosted Indic speech stack using AI4Bharat IndicConformer, IndicTrans2, and Indic Parler-TTS alongside automated API/SFU integration tests.'
      ],
      compactBullets: [
        'Built full-duplex multilingual WebRTC calling across Next.js, Expo React Native, NestJS/Socket.IO, LiveKit SFU, PostgreSQL, and Redis.',
        'Integrated Gemini Live translation and prototyped a self-hosted AI4Bharat Indic speech stack (IndicConformer, IndicTrans2, Indic Parler-TTS).'
      ]
    },
    {
      id: 'proj-workivo',
      name: 'WORKIVO & WORKIVO UPI',
      subtitle: 'Home-Services Marketplace & Checkout R&D',
      role: 'Founder & Full-Stack Builder',
      stack: ['Next.js', 'React Native', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'AWS EC2', 'Razorpay'],
      links: [
        { label: 'workivo.in', url: 'https://workivo.in' },
        { label: 'UPI Gateway', url: 'https://workivo-upi.vercel.app' },
        { label: 'GitHub (UPI)', url: 'https://github.com/anshgandhi68-sys/ANSH-UPI' }
      ],
      bullets: [
        'Designed and deployed a full-stack local services marketplace across web and mobile with dual Customer/Worker mode switching and 10+ service categories.',
        'Built a companion experimental self-hosted UPI & COD checkout gateway (workivo-upi.vercel.app) with dynamic QR codes, WhatsApp OTP, and universal JS checkout.'
      ],
      compactBullets: [
        'Launched home-services marketplace (workivo.in) with Next.js, React Native, Supabase, AWS EC2, and companion UPI checkout sandbox (workivo-upi.vercel.app).'
      ]
    },
    {
      id: 'proj-evalipie',
      name: 'EVALIPIE.IN & EVALIPIE MARKET',
      subtitle: 'Voice-First Skill Verification AI & Hyperlocal Retail OS',
      role: 'Creator & Systems Architect',
      stack: ['Next.js', 'TypeScript', 'Google Gemini', 'WhatsApp AI', 'HMAC-SHA256', 'PostgreSQL', 'Three.js'],
      links: [
        { label: 'evalipie.in', url: 'https://www.evalipie.in' },
        { label: 'Market OS', url: 'https://evalipie-market.vercel.app' },
        { label: '3D Money Pool', url: 'https://evalipie-in.vercel.app' },
        { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/evalipie-hack-1-' }
      ],
      bullets: [
        'Built Evalipie.in (wHACKiest 2026 Track 4): a voice-first WhatsApp AI agent using Google Gemini to assess liveness-checked work videos on a 5-point rubric and issue HMAC-SHA256 signed QR Skill Cards with a Fair Wage Shield.',
        'Engineered Evalipie Market (evalipie-market.vercel.app) featuring a 3D Door-Hero storefront, zero-hallucination conversational product discovery, Transactional Outbox concurrency-safe inventory, and <2s Hindi/Hinglish Voice Khata.',
        'Created Evalipie Money Pool (evalipie-in.vercel.app) with interactive Three.js 3D liquid-capital visualization and Supabase sync.'
      ],
      compactBullets: [
        'Built WhatsApp Gemini AI skill-verification & Fair Wage Shield (evalipie.in) with HMAC-SHA256 QR Skill Cards plus hyperlocal Voice Khata commerce (evalipie-market.vercel.app).'
      ]
    },
    {
      id: 'proj-path',
      name: 'PATH — JOURNEY CONTINUITY ENGINE',
      subtitle: 'Adaptive Accessible Pedestrian Navigation Platform',
      role: 'Creator & Full-Stack Architect',
      stack: ['Next.js', 'TypeScript', 'MapLibre GL JS', 'OpenStreetMap / OSRM', 'Amazon Bedrock', 'Tarjan Graph'],
      links: [
        { label: 'Live Platform', url: 'https://path-omega-sand.vercel.app' },
        { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/Path' }
      ],
      bullets: [
        'Built for Techfest IIT Bombay 2026–27 (Campus to Cloud, AWS): models pedestrian corridors as a connected accessibility graph for manual wheelchairs, powered wheelchairs, and limited-mobility commuters across Bengaluru & Mumbai.',
        'Developed PATH Navigate (MapLibre GL + OSRM routing with GeoJSON/GPX exports), PATH Vision (Amazon Bedrock multimodal barrier reporting), and PATH City Intelligence with Tarjan articulation-point bottleneck detection.'
      ],
      compactBullets: [
        'Built accessibility routing across Bengaluru & Mumbai (Next.js, MapLibre, OSRM, Amazon Bedrock) with Tarjan articulation-point bottleneck analysis.'
      ]
    },
    {
      id: 'proj-sentinel',
      name: 'SUPPLY CHAIN SENTINEL 2.0',
      subtitle: 'Static Dependency-Security & Attack-Graph Workstation',
      role: 'Lead Architect & Builder',
      stack: ['TypeScript', 'Next.js', 'Google OSV API', 'Attack Graph', 'GitHub Actions AST', 'Vitest'],
      links: [
        { label: 'Live Workstation', url: 'https://supply-chain-tau-six.vercel.app' },
        { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/supply-chain' }
      ],
      bullets: [
        'Created a zero-execution static dependency-security workstation parsing manifests, lockfiles, and GitHub Actions definitions strictly as data without installing or executing untrusted code.',
        'Integrated Google OSV (api.osv.dev) SemVer advisories across ecosystems, plausible attack-path blast-radius modeling, tri-part evidence decomposition, and a 113-test Vitest verification suite.'
      ],
      compactBullets: [
        'Built zero-execution lockfile & GitHub Actions security workstation with Google OSV advisories, attack-path blast radius, and a 113-test Vitest suite.'
      ]
    },
    {
      id: 'proj-civora',
      name: 'CIVORA',
      subtitle: 'Zero-Trust Engineering MCP Server & Diagnostic UI',
      role: 'Creator & AI Systems Builder',
      stack: ['Python', 'FastAPI', 'MCP SDK v2', 'React 19', 'TypeScript', 'GitHub App RS256', 'Pytest'],
      links: [
        { label: 'Live Platform', url: 'https://civora-ai-six.vercel.app' },
        { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/CIVORA' }
      ],
      bullets: [
        'Developed a read-only Streamable HTTP Model Context Protocol (MCP) server mounted on FastAPI using the official Python MCP SDK (mcp==2.3.0), exposing GitHub repository, CI workflow, and setup-doc inspection tools.',
        'Implemented constant-time HMAC auth, RS256 GitHub App token caching, path-traversal guards, regex secret redaction, and a React 19 diagnostic UI; 41 automated tests passing in GitHub Actions CI.'
      ],
      compactBullets: [
        'Built read-only FastAPI Streamable HTTP MCP server with RS256 GitHub App auth, secret redaction, path guards, and 41 passing CI tests.'
      ]
    },
    {
      id: 'proj-tracezero',
      name: 'TRACEZERO',
      subtitle: 'Autonomous Self-Healing Production Immune System',
      role: 'Creator & Autonomous Systems Builder',
      stack: ['Python', 'AI Agent Loop', 'AST Twin Scanner', 'Shadow Replay', 'Pytest Sandbox'],
      links: [
        { label: 'Live War Room', url: 'https://hackzero.vercel.app' },
        { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/Hack-2-TraceZero' }
      ],
      bullets: [
        'Engineered an autonomous incident defense loop that raises reversible ~250ms 202 safe-mode shields on runtime crashes, converts failing payloads into sandboxed pytests, and pits Surgeon vs. Breaker AI agents to craft fixes.',
        'Verified patches via byte-for-byte shadow traffic replay, vaccinated AST twin bugs across sibling modules, hot-swapped fixes in memory, and automated full postmortem GitHub PRs.'
      ],
      compactBullets: [
        'Built ~250ms reversible crash shield, adversarial Surgeon vs. Breaker AI repair loop, shadow traffic replay, and AST twin-bug vaccination.'
      ]
    },
    {
      id: 'proj-gridguard',
      name: 'GRIDGUARD',
      subtitle: 'Edge-First Industrial Microgrid Intelligence OS',
      role: 'System Architect & Lead',
      stack: ['Next.js', 'Energy Modeling', 'ROI Simulator', 'Modbus RTU/TCP', 'CAN Telemetry'],
      links: [{ label: 'Product Site', url: 'https://gridguard-one.vercel.app' }],
      bullets: [
        'Designed an edge-first microgrid operating system coordinating grid electricity, rooftop solar, battery storage, and diesel backup for MSME industrial facilities.',
        'Developed an interactive energy-flow and ROI simulator modeling outage scenarios, battery state-of-charge, priority load shedding, and a proposed Modbus RTU/TCP + CAN telemetry edge gateway.'
      ],
      compactBullets: [
        'Built interactive MSME microgrid energy-flow & ROI simulator with outage load shedding and Modbus RTU/TCP + CAN edge telemetry design.'
      ]
    },
    {
      id: 'proj-llm-tools',
      name: 'LLM PLAYGROUND & PIPELINE EXPLORER',
      subtitle: 'Browser-Native Groq Console & Inference Visualizer',
      role: 'Builder',
      stack: ['JavaScript', 'HTML5 / CSS3', 'Groq API', 'LLM Inference'],
      links: [
        { label: 'LLM Playground', url: 'https://llm-playground-virid.vercel.app' },
        { label: 'Pipeline Explorer', url: 'https://snai-game-1.vercel.app' },
        { label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/LLM-playground' }
      ],
      bullets: [
        'Built lightweight browser tools for testing Groq LLM inference parameters and visualizing multi-stage LLM execution pipelines.'
      ],
      compactBullets: [
        'Built browser-native Groq inference console and visual LLM Pipeline Explorer deployed on Vercel.'
      ]
    },
    {
      id: 'proj-systems-labs',
      name: 'DIGITAL DETECTIVE SYSTEMS LABS',
      subtitle: 'Systems, OS, Binary & Networking Portfolio',
      role: 'Student Researcher & Builder',
      stack: ['Python 3.14', 'macOS / Unix', 'TCP/IP Networking', 'Git Internals'],
      links: [{ label: 'GitHub', url: 'https://github.com/anshgandhi68-sys/digital-detective-8009-' }],
      bullets: [
        'Completed and documented 9 systems-engineering missions covering hardware, Unix terminals, OS process execution, binary data representation, Git internals, and TCP/IP networking.'
      ],
      compactBullets: [
        'Completed 9 hands-on systems missions spanning OS internals, binary data, Git architecture, and TCP/IP networking.'
      ]
    }
  ] as ResumeProject[],
  research: {
    title: 'Beyond Three Spatial Dimensions: A Critical Review of Higher-Dimensional Spacetime, Compactification, Experimental Tests, and Quantum Branching',
    period: 'November 2026',
    role: 'Independent Student Researcher',
    summary:
      'Authored a 10-page literature-based critical review synthesizing differential geometry, Kaluza-Klein theory, string compactification, ADD large extra dimensions, and Randall-Sundrum warped models alongside 2026 Particle Data Group and CMS 13.6 TeV experimental bounds, while formulating an exploratory decoherence question on atomic-configuration branching.'
  },
  openSource: [
    'OWASP Ecosystem Exploration: Nettacker, legacy2mcp, and OWASP Nest',
    'Scientific Python & Simulation Exploration: Bokeh, Mesa, Uproot, sktime, and Manim',
    'Kiwix / OpenZIM Offline Knowledge Tooling: ted, devdocs, and zimfarm'
  ],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML5', 'CSS3']
    },
    {
      category: 'Frontend & Mobile',
      items: ['Next.js (14–16)', 'React (18–19)', 'React Native (Expo)', 'Tailwind CSS', 'MapLibre GL JS', 'Three.js', 'GSAP']
    },
    {
      category: 'Backend & Real-Time',
      items: ['FastAPI', 'NestJS', 'Node.js', 'Express', 'Socket.IO', 'LiveKit / WebRTC', 'Model Context Protocol (MCP)', 'REST APIs']
    },
    {
      category: 'AI, Speech & Evaluation',
      items: ['Google Gemini (Gemini Live, 2.5 Flash)', 'Amazon Bedrock', 'Groq', 'AI4Bharat (IndicConformer, IndicTrans2, Indic Parler-TTS)', 'AST Analysis', 'Multi-Agent Systems']
    },
    {
      category: 'Databases, Cloud & Testing',
      items: ['PostgreSQL', 'Redis', 'Supabase', 'AWS EC2', 'Vercel', 'Docker', 'GitHub Actions CI', 'Vitest', 'Pytest', 'Git', 'Linux']
    }
  ] as ResumeSkillGroup[],
  leadershipAndActivities: [
    'Participated in 20+ hackathons (including Techfest IIT Bombay Campus to Cloud, wHACKiest 2026, and Gnani Voice Hackathon), shipping working full-stack software across AI, accessibility, cybersecurity, fintech, and energy systems.',
    'Competitive Chess Champion across tournament circuits, applying tactical foresight and structured decision-making under clock pressure to engineering and venture building.'
  ]
};
