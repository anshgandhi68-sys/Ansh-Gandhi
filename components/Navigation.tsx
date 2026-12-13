'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@iconify/react';

const navItems = [
  { name: 'About', href: '/#about', sectionId: 'about' },
  { name: 'Projects', href: '/#ventures', sectionId: 'ventures' },
  { name: 'Research', href: '/#research', sectionId: 'research' },
  { name: 'Milestones', href: '/#achievements', sectionId: 'achievements' },
  { name: 'Journey', href: '/#journey', sectionId: 'journey' },
  { name: 'Resume', href: '/resume', sectionId: 'resume' },
  { name: 'Contact', href: '/#contact', sectionId: 'contact' },
];

export default function Navigation() {
  const pathname = usePathname();
  const isResumePage = pathname === '/resume';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (isResumePage) {
      setActiveSection('resume');
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'ventures', 'research', 'achievements', 'journey', 'contact'];
      for (const sectionId of [...sections].reverse()) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isResumePage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-5 md:top-7 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2.5rem)] max-w-6xl transition-all duration-300 ${
          scrolled ? 'glass-nav-scrolled py-2.5 px-4 md:px-6 rounded-full' : 'glass-nav py-3 px-5 md:px-7 rounded-full'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-ink hover:text-kelp transition-colors"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-apricot group-hover:scale-125 transition-transform" />
            <span className="font-semibold tracking-tight text-sm uppercase text-ink">
              ANSH GANDHI
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center space-x-1 lg:space-x-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-ink text-butter shadow-sm'
                      : 'text-ink/75 hover:text-ink hover:bg-ink/[0.04]'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <Link
              href={isResumePage ? '/#ventures' : '/resume'}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 bg-ink text-butter hover:bg-kelp text-[12px] font-medium uppercase tracking-wider rounded-full transition-all duration-200 group shadow-sm hover:shadow"
            >
              <span>{isResumePage ? 'ALL PROJECTS' : 'LIVE RESUME'}</span>
              <Icon
                icon="solar:arrow-right-up-linear"
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-ink hover:bg-ink/[0.05] rounded-full transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Icon
                icon={mobileMenuOpen ? 'solar:close-square-linear' : 'solar:hamburger-menu-linear'}
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-md md:hidden pt-24 px-6 pb-12 flex flex-col justify-between"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-butter border border-ink/15 rounded-2xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-ink/10 pb-3">
              <span className="text-xs uppercase tracking-widest text-ink/50 font-mono">Navigation</span>
              <span className="text-xs font-medium text-apricot">Ansh Gandhi</span>
            </div>
            <nav aria-label="Mobile navigation links" className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-base font-medium text-ink hover:bg-ink/[0.04] rounded-lg transition-colors flex items-center justify-between"
                >
                  <span>{item.name}</span>
                  <Icon icon="solar:arrow-right-linear" className="w-4 h-4 text-ink/40" />
                </Link>
              ))}
            </nav>
            <div className="pt-2 border-t border-ink/10">
              <Link
                href="/resume"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 bg-ink text-butter flex items-center justify-center gap-2 rounded-xl text-xs uppercase tracking-wider font-medium hover:bg-kelp transition-colors"
              >
                <span>OPEN LIVE RESUME</span>
                <Icon icon="solar:arrow-right-up-linear" className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="text-center text-xs text-butter/80">
            &copy; {new Date().getFullYear()} Ansh Gandhi &middot; Digital Identity
          </div>
        </div>
      )}
    </>
  );
}
