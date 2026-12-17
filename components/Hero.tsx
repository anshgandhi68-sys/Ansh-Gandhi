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

/**
 * Black-and-white cut-out standing on the bottom edge of the hero.
 * It rises out of the floor on load, breathes slowly, and turns a little toward the cursor.
 */
function HeroPortrait() {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const tilt = tiltRef.current;
    if (!tilt) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = tilt.getBoundingClientRect();
      // -1 … 1 relative to the portrait's head, clamped so far-away cursors don't over-rotate
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / (window.innerHeight / 2)));
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    const loop = () => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      tilt.style.transform = `translateX(${cx * 10}px) rotateY(${cx * 8}deg) rotateX(${cy * -3}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="relative z-[5] mt-auto mx-auto w-[92%] max-w-[460px] aspect-[1008/1024] pointer-events-none select-none
        lg:absolute lg:mt-0 lg:mx-0 lg:bottom-0 lg:right-[max(1rem,calc((100vw-1400px)/2+1rem))] lg:w-auto lg:max-w-none lg:h-[70%] xl:h-[84%] lg:max-h-[860px]"
    >
      {/* Soft wall light behind the shoulders, so the dark suit still reads against the dark room */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[8%] -translate-x-1/2 w-[120%] h-[95%]"
        style={{ background: 'radial-gradient(closest-side, rgba(243,237,228,0.085), rgba(243,237,228,0.03) 55%, transparent)' }}
      />

      <div className="portrait-rise absolute inset-0 [perspective:1200px]">
        <div ref={tiltRef} className="absolute inset-0 origin-bottom will-change-transform">
          <div className="portrait-breathe absolute inset-0 origin-bottom">
            <img
              src="/images/ansh-gandhi-cutout.webp"
              alt="Ansh Gandhi — Founder, Technology Builder and Independent Researcher"
              width={1008}
              height={1024}
              fetchPriority="high"
              draggable={false}
              className="absolute inset-0 w-full h-full object-contain object-bottom"
              // nudged down a hair so the cut-out's hard bottom edge sits below the hero's edge
              style={{ filter: 'grayscale(1) contrast(1.08) brightness(1.06)', transform: 'translateY(1%)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const typed = useTypewriter(PHRASES);

  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col overflow-hidden">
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

      <div className="relative z-10 flex-1 flex items-center w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-12 lg:pb-24">
        {/* Copy */}
        <div className="w-full lg:w-[58%]">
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
      </div>

      <HeroPortrait />

    </section>
  );
}
