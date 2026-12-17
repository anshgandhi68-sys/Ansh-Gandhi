'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { socialLinks, contactDetails } from '@/data/social-links';
import { smoothScrollTo } from './SmoothScroll';

const columns = [
  {
    title: 'Navigate',
    links: [
      { label: 'Projects', href: '/#ventures' },
      { label: 'About', href: '/#about' },
      { label: 'Journey', href: '/#journey' },
      { label: 'Research', href: '/#research' },
      { label: 'Milestones', href: '/#achievements' },
      { label: 'Resume', href: '/resume' },
    ],
  },
  {
    title: 'Ventures',
    links: socialLinks
      .filter((s) => s.category === 'venture')
      .map((s) => ({ label: s.note ? `${s.name} (${s.note.replace('Old name: ', 'old name: ')})` : s.name, href: s.url })),
  },
  {
    title: 'Elsewhere',
    links: socialLinks
      .filter((s) => s.category !== 'venture')
      .map((s) => ({ label: s.name, href: s.url })),
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-night text-cream border-t border-cream/[0.06] print:hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] uppercase tracking-[0.25em] text-ash">{col.title}</h4>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => {
                  const external = l.href.startsWith('http');
                  return (
                    <li key={l.label}>
                      {external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13.5px] text-cream/75 hover:text-lamp transition-colors"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="text-[13.5px] text-cream/75 hover:text-lamp transition-colors">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-ash">Say hello</h4>
            <a
              href={`mailto:${contactDetails.email}`}
              className="mt-5 block text-[13.5px] text-cream/75 hover:text-lamp transition-colors break-all"
            >
              {contactDetails.email}
            </a>
            <p className="mt-2 text-[13px] text-ash">
              {contactDetails.location} · {contactDetails.timezone}
            </p>
          </div>
        </div>

        <div className="mt-20 select-none" aria-hidden="true">
          <p className="whitespace-nowrap pb-[0.08em] text-[clamp(44px,13.2vw,232px)] font-semibold leading-[0.9] tracking-[-0.055em] bg-gradient-to-b from-cream via-cream/80 to-cream/25 bg-clip-text text-transparent">
            Ansh Gandhi
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-cream/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-ash">
          <p>© {new Date().getFullYear()} Ansh Gandhi. Designed &amp; built by hand.</p>
          <button
            type="button"
            onClick={() => smoothScrollTo(0)}
            className="inline-flex items-center gap-1.5 text-[12px] font-normal hover:text-cream transition-colors"
          >
            Back to top <Icon icon="solar:arrow-up-linear" className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
