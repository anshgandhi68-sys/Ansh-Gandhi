'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@iconify/react';
import { lockScroll } from './SmoothScroll';
import { useHeroTheme } from './heroTheme';

const navItems = [
  { name: 'Home', href: '/#home', sectionId: 'home' },
  { name: 'Projects', href: '/#ventures', sectionId: 'ventures' },
  { name: 'About', href: '/#about', sectionId: 'about' },
  { name: 'Journey', href: '/#journey', sectionId: 'journey' },
  { name: 'Research', href: '/#research', sectionId: 'research' },
  { name: 'Milestones', href: '/#achievements', sectionId: 'achievements' },
  { name: 'Contact', href: '/#contact', sectionId: 'contact' },
  { name: 'Resume', href: '/resume', sectionId: 'resume' },
];

/** Local time and date in India, e.g. "4:26pm" and "17 December, 2026". */
function useIstClock() {
  const [now, setNow] = useState<{ time: string; date: string } | null>(null);
  useEffect(() => {
    const t = new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    });
    const d = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    });
    const tick = () => {
      const date = new Date();
      const parts = d.formatToParts(date);
      const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
      setNow({
        time: t.format(date).replace(/\s/g, '').toLowerCase(),
        date: `${get('day')} ${get('month')}, ${get('year')}`,
      });
    };
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Navigation() {
  const pathname = usePathname();
  const isResumePage = pathname === '/resume';
  const heroTheme = useHeroTheme();
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const now = useIstClock();

  useEffect(() => {
    if (isResumePage) return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const hero = document.getElementById('home');
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > 64);
      for (const item of [...navItems].reverse()) {
        const el = document.getElementById(item.sectionId);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(item.sectionId);
          return;
        }
      }
      setActiveSection('home');
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isResumePage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    lockScroll(true);
    return () => lockScroll(false);
  }, [mobileMenuOpen]);

  // Over the lit first page the bar turns ink-on-paper; everywhere else it stays cream-on-dark.
  const light = !isResumePage && overHero && heroTheme === 'light' && !mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,color] duration-500 print:hidden ${
          !scrolled && !isResumePage
            ? 'bg-transparent border-b border-transparent'
            : light
              ? 'bg-[#ECE9E4]/80 backdrop-blur-xl border-b border-black/[0.06]'
              : 'bg-night/80 backdrop-blur-xl border-b border-cream/[0.06]'
        }`}
      >
        <div className="relative max-w-[1440px] mx-auto h-14 sm:h-16 px-5 sm:px-8 lg:px-[5vw] flex items-center justify-between gap-6">
          <Link
            href="/"
            className={`lg:hidden text-[14px] font-semibold tracking-tight transition-colors duration-500 ${
              light ? 'text-[#151311]' : 'text-cream'
            }`}
          >
            Ansh Gandhi
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-[1.6vw]">
            {navItems.map((item) => {
              const active = isResumePage ? item.sectionId === 'resume' : activeSection === item.sectionId;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`text-[13px] transition-colors duration-300 ${
                    light
                      ? active
                        ? 'text-[#151311] font-semibold'
                        : 'text-[#5f5a53] hover:text-[#151311]'
                      : active
                        ? 'text-cream font-semibold'
                        : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {now && (
              <div
                className={`hidden md:flex items-center gap-5 text-[11.5px] tabular-nums transition-colors duration-500 ${
                  light ? 'text-[#5f5a53]' : 'text-cream/60'
                }`}
              >
                <span
                  className={`flex items-center gap-2 rounded-full transition-[border-color,padding] duration-500 ${
                    light ? 'border border-transparent' : 'border border-cream/15 px-3 py-1'
                  }`}
                >
                  Local time
                  <span className={light ? 'text-[#151311] font-medium' : 'text-cream font-medium'}>{now.time}</span>
                </span>
                <span>{now.date}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden w-9 h-9 rounded-full border grid place-items-center transition-colors duration-500 ${
                light ? 'border-black/15 text-[#151311]' : 'border-cream/15 bg-night/60 text-cream'
              }`}
            >
              <Icon
                icon={mobileMenuOpen ? 'solar:close-circle-linear' : 'solar:hamburger-menu-linear'}
                className="w-5 h-5"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 z-[48] bg-night/95 backdrop-blur-xl transition-opacity duration-300 print:hidden ${
          mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav aria-label="Mobile navigation" className="pt-24 px-6 flex flex-col">
          {navItems.map((item, i) => (
            <Link
              key={item.name}
              href={item.href}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-baseline gap-4 py-3 border-b border-cream/[0.07] text-3xl font-medium tracking-tight text-cream"
            >
              <span className="text-xs text-ash tabular-nums">0{i + 1}</span>
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
