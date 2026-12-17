'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@iconify/react';
import { lockScroll } from './SmoothScroll';

const navItems = [
  { name: 'Home', href: '/#home', sectionId: 'home' },
  { name: 'Projects', href: '/#ventures', sectionId: 'ventures' },
  { name: 'About', href: '/#about', sectionId: 'about' },
  { name: 'Journey', href: '/#journey', sectionId: 'journey' },
  { name: 'Research', href: '/#research', sectionId: 'research' },
  { name: 'Milestones', href: '/#achievements', sectionId: 'achievements' },
  { name: 'Contact', href: '/#contact', sectionId: 'contact' },
];

const LAMP_RIGHT = 'clamp(150px, 24vw, 340px)';

function useIstClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/** Pendant lamp hanging from the top bar. Click it to switch the room light. */
function PendantLamp({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      aria-label={on ? 'Switch the lamp off' : 'Switch the lamp on'}
      title={on ? 'Lights off' : 'Lights on'}
      className="lamp-swing absolute top-0 hidden md:flex flex-col items-center cursor-pointer"
      style={{ right: LAMP_RIGHT }}
    >
      <span className="block w-px h-10 bg-gradient-to-b from-cream/5 to-cream/50" />
      <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" className="-mt-px">
        <defs>
          <linearGradient id="lamp-shade" x1="0" x2="1">
            <stop offset="0" stopColor="#2b2520" />
            <stop offset="0.5" stopColor="#5a4b3e" />
            <stop offset="1" stopColor="#221d19" />
          </linearGradient>
        </defs>
        <rect x="14" y="0" width="6" height="5" rx="1" fill="#3a322b" />
        <path d="M9 5 H25 L33 22 Q17 26 1 22 Z" fill="url(#lamp-shade)" />
        <path d="M1 22 Q17 26 33 22" stroke="#7a6a5a" strokeWidth="0.8" fill="none" />
      </svg>
      <span
        className={`-mt-2 block w-3.5 h-3.5 rounded-full transition-all duration-500 ${
          on
            ? 'bg-lamp shadow-[0_0_14px_6px_rgba(255,213,154,0.75),0_0_60px_22px_rgba(255,190,110,0.35)]'
            : 'bg-cream/20'
        }`}
      />
    </button>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const isResumePage = pathname === '/resume';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [lightOn, setLightOn] = useState(true);
  const time = useIstClock();

  useEffect(() => {
    if (isResumePage) return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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

  return (
    <>
      {/* The lamp's warm light cone, and a dimmer for "lights off" */}
      {!isResumePage && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-700 print:hidden"
            style={{
              opacity: lightOn ? 1 : 0,
              background: `radial-gradient(70vw 75vh at calc(100% - ${LAMP_RIGHT} - 17px) 0%, rgba(255, 200, 130, 0.11), rgba(255, 200, 130, 0.035) 45%, transparent 72%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[45] bg-black transition-opacity duration-700 print:hidden"
            style={{ opacity: lightOn ? 0 : 0.4 }}
          />
        </>
      )}

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 print:hidden ${
          scrolled || isResumePage
            ? 'bg-night/80 backdrop-blur-xl border-b border-cream/[0.06]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="relative max-w-[1400px] mx-auto h-14 sm:h-16 px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-cream" aria-label="Ansh Gandhi — home">
            <span className="w-7 h-7 rounded-full bg-cream text-night grid place-items-center text-[11px] font-semibold tracking-tight">
              AG
            </span>
            <span className="hidden sm:block text-[13px] font-medium tracking-tight">Ansh Gandhi</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const active = !isResumePage && activeSection === item.sectionId;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full text-[12.5px] transition-colors ${
                    active ? 'text-cream bg-cream/[0.08]' : 'text-ash hover:text-cream'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {!isResumePage && <PendantLamp on={lightOn} onToggle={() => setLightOn((v) => !v)} />}

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-full border border-cream/10 bg-night/60 backdrop-blur text-[11.5px] text-ash">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-emerald-400/60 animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-cream/90">Open to work</span>
              {time && (
                <>
                  <span className="text-cream/20">·</span>
                  <span className="tabular-nums">{time} IST</span>
                </>
              )}
            </div>
            <Link
              href={isResumePage ? '/#ventures' : '/resume'}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream text-night text-[12px] font-semibold hover:bg-lamp transition-colors"
            >
              {isResumePage ? 'Projects' : 'Resume'}
              <Icon icon="solar:arrow-right-up-linear" className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-9 h-9 rounded-full border border-cream/15 bg-night/60 grid place-items-center text-cream"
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
          {[...navItems, { name: 'Resume', href: '/resume', sectionId: 'resume' }].map((item, i) => (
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
