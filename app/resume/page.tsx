import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ResumeView from '@/components/ResumeView';

export const metadata: Metadata = {
  title: 'Resume — Ansh Gandhi | flomera.in, Workivo, AI & Full-Stack Engineering',
  description:
    'Complete interactive resume and live project directory of Ansh Gandhi — B.Tech CSE (AI & ML), Founder of flomera.in (old name: Polyglot) and Workivo, spanning full-stack web, real-time AI, cybersecurity, and MCP engineering.',
  alternates: {
    canonical: 'https://ansh-gandhi.vercel.app/resume',
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen relative overflow-x-hidden paper print:bg-white">
      <div className="print:hidden">
        <Navigation />
      </div>
      <main id="main-content" tabIndex={-1}>
        <ResumeView />
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
