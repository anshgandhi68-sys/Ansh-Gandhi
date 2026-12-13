import type { Metadata, Viewport } from 'next';
import './globals.css';
import FrameGuide from '@/components/FrameGuide';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  metadataBase: new URL('https://ansh-gandhi.vercel.app'),
  title: 'Ansh Gandhi — Founder · flomera.in & Workivo · Technology Builder & Researcher',
  description:
    'Official digital identity platform and live project directory of Ansh Gandhi. Founder of flomera.in (old name: Polyglot) and Workivo, B.Tech CSE (AI & ML) builder across real-time AI, cybersecurity, MCP agents, accessible mobility, and theoretical physics.',
  keywords: [
    'Who is Ansh Gandhi',
    'Ansh Gandhi',
    'Ansh A Gandhi',
    'Ansh Gandhi Resume',
    'Ansh Gandhi flomera.in',
    'flomera.in',
    'Ansh Gandhi Polyglot',
    'Polyglot Call',
    'Ansh Gandhi Workivo',
    'Workivo',
    'Evalipie',
    'Supply Chain Sentinel',
    'CIVORA MCP',
    'PATH Journey Continuity Engine',
    'GridGuard',
    'TraceZero',
    'Newton School of Technology',
    'Beyond Three Spatial Dimensions'
  ],
  authors: [{ name: 'Ansh Gandhi', url: 'https://ansh-gandhi.vercel.app' }],
  creator: 'Ansh Gandhi',
  publisher: 'Ansh Gandhi',
  alternates: {
    canonical: 'https://ansh-gandhi.vercel.app',
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: 'https://ansh-gandhi.vercel.app',
    title: 'Ansh Gandhi — Founder · Technology Builder · Independent Researcher',
    description:
      'Official portfolio & live project directory of Ansh Gandhi — Founder of flomera.in (old name: Polyglot) and Workivo, shipping full-stack AI, security, and systems products.',
    siteName: 'Ansh Gandhi Official Website',
    images: [
      {
        url: 'https://ansh-gandhi.vercel.app/images/ansh-gandhi.jpg',
        width: 1024,
        height: 1024,
        alt: 'Ansh Gandhi — Founder, Technology Builder and Independent Researcher',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ansh Gandhi — Founder · Technology Builder · Independent Researcher',
    description:
      'Official portfolio & live project directory of Ansh Gandhi — flomera.in (old name: Polyglot), Workivo, Evalipie, PATH, Supply Chain Sentinel 2.0, CIVORA, GridGuard & TraceZero.',
    images: ['https://ansh-gandhi.vercel.app/images/ansh-gandhi.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'kGezqfW0xtHP9n7QyZO00aUiwoU7QR1CBsZwHFs8QWk',
  },
};

export const viewport: Viewport = {
  themeColor: '#FFF8E6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* MANDATORY STRICT REQUIREMENT: Load only Plus Jakarta Sans */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body className="bg-butter text-ink antialiased selection:bg-selection selection:text-ink font-sans font-normal relative min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ink focus:text-butter focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>
        <StructuredData />
        {/* Fixed Frame Inset 16px with Vertical Guide Lines */}
        <div className="print:hidden">
          <FrameGuide />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
