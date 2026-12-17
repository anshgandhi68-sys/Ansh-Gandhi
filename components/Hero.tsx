'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';

const PHRASES = ['REAL-TIME AI', 'VENTURES', 'SECURITY TOOLS', 'MCP AGENTS', 'THINGS THAT SHIP'];

function useTypewriter(words: string[]) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return;
    }
    const word = words[index % words.length];
    let delay = deleting ? 45 : 95;
    if (!deleting && text === word) delay = 1600;
    if (deleting && text === '') delay = 350;

    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, words]);

  return text;
}

const stats = [
  { value: '10+', label: 'Live apps shipped' },
  { value: '20+', label: 'Hackathons' },
  { value: '2', label: 'Ventures founded' },
];

/** Cut-out portrait: rises in, floats, follows the cursor, and catches the lamp light. */
function HeroPortrait() {
  const tiltRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tilt = tiltRef.current;
    const halo = haloRef.current;
    if (!tilt || !halo) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      // Scroll drift only where the portrait sits beside the copy; on phones it would slide off the section.
      const scroll = window.innerWidth >= 1024 ? Math.min(window.scrollY, window.innerHeight) : 0;
      tilt.style.transform = `translate3d(${cx * -22}px, ${cy * -14 + scroll * 0.14}px, 0) rotateY(${cx * 9}deg) rotateX(${cy * -6}deg)`;
      halo.style.transform = `translate3d(${cx * 30}px, ${cy * 20 + scroll * 0.06}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[520px] aspect-[1008/1024] [perspective:1200px]">
      {/* Lamp-lit halo + slow ring behind the head */}
      <div ref={haloRef} aria-hidden="true" className="absolute inset-0 will-change-transform">
        <div
          className="absolute left-1/2 top-[38%] w-[78%] aspect-square rounded-full halo-breathe"
          style={{
            background:
              'radial-gradient(circle, rgba(255,196,120,0.38) 0%, rgba(255,170,90,0.14) 38%, transparent 68%)',
          }}
        />
        <div className="absolute left-1/2 top-[38%] w-[70%] aspect-square -translate-x-1/2 -translate-y-1/2">
        <div
          className="w-full h-full rounded-full animate-[spin-slow_40s_linear_infinite] opacity-70"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(255,213,154,0.55) 40deg, transparent 110deg, transparent 200deg, rgba(255,213,154,0.25) 250deg, transparent 320deg)',
            WebkitMask: 'radial-gradient(circle, transparent 68.5%, #000 69%, #000 70%, transparent 70.5%)',
            mask: 'radial-gradient(circle, transparent 68.5%, #000 69%, #000 70%, transparent 70.5%)',
          }}
        />
        </div>
      </div>

      {/* Floor glow + contact shadow */}
      <div aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 bottom-[-4%] w-[90%] h-[12%] rounded-[50%] bg-amber/[0.10] blur-2xl" />

      <div className="portrait-in absolute inset-0">
        <div ref={tiltRef} className="absolute inset-0 will-change-transform [transform-style:preserve-3d]">
          <div className="float-y absolute inset-0">
            <img
              src="/images/ansh-gandhi-cutout.webp"
              alt="Ansh Gandhi — Founder, Technology Builder and Independent Researcher"
              width={1008}
              height={1024}
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-contain select-none"
              draggable={false}
              style={{
                filter:
                  'drop-shadow(0 0 1px rgba(255,214,160,0.55)) drop-shadow(-6px -4px 18px rgba(255,190,120,0.18)) drop-shadow(0 30px 40px rgba(0,0,0,0.55))',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 66%, transparent 96%)',
                maskImage: 'linear-gradient(to bottom, #000 66%, transparent 96%)',
              }}
            />
            {/* Light sweep that only touches the person */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{
                WebkitMaskImage: 'url(/images/ansh-gandhi-cutout.webp)',
                maskImage: 'url(/images/ansh-gandhi-cutout.webp)',
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
              }}
            >
              <div className="light-sweep absolute -inset-y-10 left-0 w-1/3 bg-gradient-to-r from-transparent via-[rgba(255,226,180,0.22)] to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const typed = useTypewriter(PHRASES);

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16">
      {/* Wall panels + floor */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(243,237,228,0.025) 0 1px, transparent 1px 160px)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-night via-[#1b1511]/70 to-transparent" />
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[120vw] h-72 rounded-[50%] bg-amber/[0.05] blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="hero-rise inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cream/10 bg-cream/[0.03] text-[11.5px] text-ash mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" />
            Founder · Technology Builder · Independent Researcher
          </div>

          <h1 style={{ animationDelay: '120ms' }} className="hero-rise text-[clamp(48px,8.5vw,124px)] font-medium leading-[0.92] tracking-[-0.055em] text-cream">
            Hi, I&apos;m Ansh.
            <span className="block text-cream/35">I build</span>
          </h1>

          <div
            style={{ animationDelay: '260ms' }}
            className="hero-rise mt-4 h-[clamp(34px,4.6vw,64px)] flex items-center text-[clamp(22px,3.6vw,48px)] font-semibold tracking-[0.18em] text-amber"
            aria-live="polite"
          >
            <span className="sr-only">I build real-time AI, ventures, security tools and MCP agents.</span>
            <span aria-hidden="true" className="whitespace-nowrap">
              {typed}
            </span>
            <span aria-hidden="true" className="caret ml-1 inline-block w-[3px] h-[0.9em] bg-amber" />
          </div>

          <p style={{ animationDelay: '380ms' }} className="hero-rise mt-8 max-w-xl text-[15px] sm:text-base leading-relaxed text-ash">
            Founder of <strong className="font-semibold text-cream">flomera.in</strong>{' '}
            <span className="text-xs text-cream/40">(old name: Polyglot)</span> and{' '}
            <strong className="font-semibold text-cream">Workivo</strong>. B.Tech CSE (AI &amp; ML) builder shipping
            real-time AI, cybersecurity tools, MCP agents and accessible mobility products — and asking hard questions
            about dimensions, time and space.
          </p>

          <div style={{ animationDelay: '500ms' }} className="hero-rise mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#ventures"
              className="group inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full bg-cream text-night text-[13px] font-semibold hover:bg-lamp transition-colors"
            >
              Open the doors
              <span className="w-8 h-8 rounded-full bg-night text-cream grid place-items-center group-hover:translate-x-0.5 transition-transform">
                <Icon icon="solar:arrow-right-linear" className="w-4 h-4" />
              </span>
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-cream/15 text-cream text-[13px] font-medium hover:bg-cream/[0.06] transition-colors"
            >
              <Icon icon="solar:document-text-linear" className="w-4 h-4" />
              Live resume
            </Link>
          </div>

          <dl style={{ animationDelay: '640ms' }} className="hero-rise mt-14 grid grid-cols-3 max-w-md gap-6 border-t border-cream/10 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-medium tracking-tight text-cream">{s.value}</dd>
                <dd className="mt-1 text-[11.5px] text-ash">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Portrait */}
        <div className="lg:col-span-5 relative">
          <HeroPortrait />
        </div>
      </div>

      <a
        href="#ventures"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2 text-[10.5px] uppercase tracking-[0.25em] text-ash hover:text-cream transition-colors"
      >
        Scroll
        <span className="w-px h-8 bg-gradient-to-b from-cream/40 to-transparent" />
      </a>
    </section>
  );
}
