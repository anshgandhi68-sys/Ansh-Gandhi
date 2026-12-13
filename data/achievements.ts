export interface Achievement {
  id: string;
  category: 'CHESS' | 'VENTURE' | 'TECHNOLOGY' | 'RESEARCH' | 'HACKATHON';
  title: string;
  roleOrHonor: string;
  year: string;
  details: string;
  competitionName?: string;
  division?: string;
  featured?: boolean;
  certificatePlaceholder?: boolean;
}

export const achievementsData: Achievement[] = [
  {
    id: 'chess-champion',
    category: 'CHESS',
    title: 'Competitive Chess Champion',
    roleOrHonor: 'Championship Title',
    year: 'Competitive Record',
    details:
      'Demonstrated tactical foresight, rigorous endgame calculation, and strategic positioning across competitive tournament circuits. Chess forms the core foundation of Ansh\'s analytical thinking and disciplined decision-making under high-pressure stakes.',
    competitionName: 'Competitive Tournament Circuit',
    division: 'Open, Classical & Rapid Divisions',
    featured: true,
    certificatePlaceholder: true
  },
  {
    id: 'flomera-venture',
    category: 'VENTURE',
    title: 'Founder & Lead Architect — flomera.in (Old name: Polyglot)',
    roleOrHonor: 'Founder',
    year: 'Active Platform',
    details:
      'Founded and engineered a full-duplex multilingual voice & video calling system spanning Next.js web, Expo React Native mobile, NestJS/Socket.IO, LiveKit WebRTC, Gemini Live, and an AI4Bharat Indic speech pipeline.',
    featured: true
  },
  {
    id: 'workivo-launch',
    category: 'VENTURE',
    title: 'Founder & Venture Builder — Workivo',
    roleOrHonor: 'Founder',
    year: 'Active Operation',
    details:
      'Conceived, architected, and launched Workivo (workivo.in), an integrated home-services marketplace with dual Customer/Worker workflows, AWS EC2 infrastructure, Supabase Realtime, and digital checkout.',
    featured: true
  },
  {
    id: 'hackathons-20-plus',
    category: 'HACKATHON',
    title: '20+ Hackathons & Rapid Prototyping',
    roleOrHonor: 'Builder & Competitor',
    year: '2026–Present',
    details:
      'Participated in 20+ hackathons including Techfest IIT Bombay (Campus to Cloud — PATH), wHACKiest 2026 (Evalipie.in WhatsApp AI), and Gnani Voice Hackathon (Voice Khata), shipping working full-stack prototypes.',
    featured: true
  },
  {
    id: 'cybersecurity-sentinel',
    category: 'TECHNOLOGY',
    title: 'Supply Chain Sentinel 2.0 & CIVORA MCP',
    roleOrHonor: 'Lead Architect',
    year: 'Production Builds',
    details:
      'Engineered a zero-execution OSV supply-chain workstation (113 Vitest tests) and CIVORA, a zero-trust FastAPI Streamable HTTP MCP inspection server (41 CI tests).',
    featured: false
  },
  {
    id: 'theoretical-inquiry',
    category: 'RESEARCH',
    title: 'Beyond Three Spatial Dimensions (Review Manuscript)',
    roleOrHonor: 'Independent Researcher',
    year: 'Nov 2026',
    details:
      'Authored a 10-page literature-based critical review synthesizing Kaluza-Klein, string compactification, ADD/Randall-Sundrum brane-worlds, 2026 PDG/CMS 13.6 TeV constraints, and exploratory decoherence branching.',
    featured: false
  }
];
