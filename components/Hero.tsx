'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { toggleHeroTheme, useHeroTheme } from './heroTheme';

const ROLES = ['Founder', 'Tech Builder', 'Researcher', 'MCP Agent Builder', 'Chess Strategist'];
const FLIP_EVERY = 2300;

const pad = (n: number) => String(n).padStart(2, '0');

/** One sheet of the desk calendar. */
function Sheet({ word, n, className = '' }: { word: string; n: number; className?: string }) {
  return (
    <div
      className={`relative rounded-[0.17em] bg-[#FBFAF7] px-[0.42em] pt-[0.36em] pb-[0.26em] shadow-[inset_0_-1px_0_rgba(0,0,0,0.06)] [backface-visibility:visible] ${className}`}
    >
      <span className="block whitespace-nowrap font-semibold leading-none tracking-[-0.035em] text-[#151311]">
        {word}
      </span>
      <span className="absolute right-[0.55em] bottom-[0.3em] text-[0.14em] tracking-[0.08em] tabular-nums text-[#a19c95]">
        {pad(n + 1)} / {pad(ROLES.length)}
      </span>
    </div>
  );
}

/** Spiral-bound flip card: every couple of seconds the top sheet flips up over the rings. */
function FlipCard({ dark }: { dark: boolean }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<{ i: number; key: number } | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let key = 0;
    let current = 0;
    const id = setInterval(() => {
      const prev = current;
      current = (current + 1) % ROLES.length;
      if (!reduced) setLeaving({ i: prev, key: ++key });
      setIndex(current);
    }, FLIP_EVERY);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mt-[0.42em] w-[10.6em] max-w-full" aria-hidden="true">
      {/* Dark block the pad sits on, then the pages underneath */}
      <div className="absolute inset-0 translate-x-[0.07em] translate-y-[0.15em] rounded-[0.19em] bg-[#1d1b19]" />
      <div className="absolute inset-0 translate-y-[0.1em] rounded-[0.18em] bg-[#d9d5ce]" />
      <div className="absolute inset-0 translate-y-[0.05em] rounded-[0.18em] bg-[#ebe8e2]" />

      <div
        className={`relative rounded-[0.17em] transition-shadow duration-700 ${
          dark
            ? 'shadow-[0_0_0.6em_rgba(255,244,228,0.22),0_0_1.6em_rgba(255,244,228,0.08)]'
            : 'shadow-[0_0.25em_0.5em_rgba(20,16,12,0.14)]'
        }`}
      >
        <Sheet word={ROLES[index]} n={index} />
      </div>

      {/* The sheet being flipped over the top */}
      {leaving && (
        <div
          key={leaving.key}
          className="absolute inset-0 z-10 [perspective:6em]"
          onAnimationEnd={() => setLeaving((l) => (l?.key === leaving.key ? null : l))}
        >
          <Sheet word={ROLES[leaving.i]} n={leaving.i} className="page-flip" />
        </div>
      )}

      {/* Spiral binding */}
      <div className="absolute z-20 -top-[0.17em] inset-x-[0.34em] flex justify-between pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="relative flex flex-col items-center">
            <span className="block w-[0.09em] h-[0.3em] rounded-full border-[0.028em] border-[#34312d] bg-gradient-to-b from-[#f3f1ec] to-[#c9c5be]" />
            <span className="block -mt-[0.06em] w-[0.06em] h-[0.06em] rounded-full bg-[#b9b4ac]" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Pull cord hanging from the ceiling — tug it to switch the lights. */
function PullCord({ dark }: { dark: boolean }) {
  const [pulls, setPulls] = useState(0);

  const pull = () => {
    setPulls((p) => p + 1);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(toggleHeroTheme, reduced ? 0 : 260);
  };

  return (
    <button
      type="button"
      onClick={pull}
      aria-pressed={dark}
      aria-label={dark ? 'Pull the cord to switch the lights on' : 'Pull the cord to switch the lights off'}
      title={dark ? 'Lights on' : 'Lights off'}
      className="absolute top-0 right-[60px] lg:right-[3.2vw] z-40 w-8 flex justify-center cursor-grab active:cursor-grabbing"
    >
      <span key={pulls} className={`flex flex-col items-center origin-top ${pulls ? 'cord-pull' : ''}`}>
        <span
          className={`block w-[1.5px] h-[84px] lg:h-[clamp(150px,26vh,260px)] transition-colors duration-500 ${
            dark ? 'bg-gradient-to-b from-[#6d6862] to-[#cfc9c0]' : 'bg-gradient-to-b from-[#c9c3ba] to-[#8f897f]'
          }`}
        />
        <span className="block -mt-px w-[9px] h-[15px] rounded-[45%_45%_50%_50%/40%_40%_60%_60%] bg-gradient-to-b from-[#e2c08a] via-[#b98a4c] to-[#7d5a2c] shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
      </span>
    </button>
  );
}

export default function Hero() {
  const theme = useHeroTheme();
  const dark = theme === 'dark';

  return (
    <section
      id="home"
      className={`relative min-h-[100svh] flex flex-col overflow-hidden transition-colors duration-700 ${
        dark ? 'bg-night text-cream' : 'bg-[#ECE9E4] text-[#151311]'
      }`}
    >
      <PullCord dark={dark} />

      <div className="relative z-10 flex-1 flex items-center w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[5vw] pt-28 pb-12 lg:pb-28">
        <div className="w-full lg:w-[56%]">
          <p
            className={`hero-rise flex items-center gap-2 text-[12px] transition-colors duration-700 ${
              dark ? 'text-cream/70' : 'text-[#5f5a53]'
            }`}
          >
            <span className={`w-1 h-1 rounded-full ${dark ? 'bg-cream/70' : 'bg-[#5f5a53]'}`} />
            Founder · Technology Builder
          </p>

          <h1
            style={{ animationDelay: '120ms' }}
            className={`hero-rise mt-5 text-[clamp(44px,6.4vw,96px)] font-semibold leading-[1.02] tracking-[-0.028em] transition-[color,text-shadow] duration-700 ${
              dark ? 'text-[#F7F3EC] [text-shadow:0_0_28px_rgba(255,244,228,0.18)]' : 'text-[#151311]'
            }`}
          >
            Hi, I&apos;m Ansh.{' '}
            <span className={`block transition-colors duration-700 ${dark ? 'text-cream/45' : 'text-[#a8a39c]'}`}>
              I am a
            </span>
            <span className="sr-only"> founder, technology builder, independent researcher and MCP agent builder.</span>
          </h1>

          <div style={{ animationDelay: '260ms' }} className="hero-rise text-[clamp(32px,4.5vw,66px)]">
            <FlipCard dark={dark} />
          </div>

          <div style={{ animationDelay: '400ms' }} className="hero-rise mt-12 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className={`group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors duration-500 ${
                dark ? 'bg-[#F3EDE4] text-[#151311] hover:bg-white' : 'bg-[#151311] text-white hover:bg-black'
              }`}
            >
              Start a project
              <span
                className={`w-8 h-8 rounded-full grid place-items-center transition-[transform,background-color,color] duration-500 group-hover:translate-x-0.5 ${
                  dark ? 'bg-[#151311] text-white' : 'bg-white text-[#151311]'
                }`}
              >
                <Icon icon="solar:arrow-right-linear" className="w-4 h-4" />
              </span>
            </a>
            <Link
              href="/resume"
              className={`inline-flex items-center gap-2 px-5 py-[11px] rounded-full text-[13px] font-semibold border transition-colors duration-500 ${
                dark
                  ? 'border-cream/25 text-cream hover:bg-cream/[0.08]'
                  : 'border-[#151311]/20 text-[#151311] hover:bg-[#151311]/[0.05]'
              }`}
            >
              <Icon icon="solar:document-text-linear" className="w-4 h-4" />
              Live resume
            </Link>
            <a
              href="#ventures"
              className={`px-3 py-3 text-[13px] font-medium underline-offset-4 hover:underline transition-colors duration-500 ${
                dark ? 'text-cream/75 hover:text-cream' : 'text-[#3b3732] hover:text-[#151311]'
              }`}
            >
              See my work
            </a>
          </div>
        </div>
      </div>

      {/* Portrait — in colour with the lights on, black and white with them off.
          It stands on the bottom edge and fades into the floor instead of ending in a hard line. */}
      <div
        className="portrait-rise relative z-[5] mt-auto mx-auto w-[94%] max-w-[460px] aspect-[1008/1024]
          lg:absolute lg:mt-0 lg:mx-0 lg:bottom-0 lg:right-[5vw] lg:w-auto lg:max-w-none lg:h-[80%]"
      >
        {/* Studio backdrop disc behind head and shoulders */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[4%] -translate-x-1/2 w-[84%] aspect-square rounded-full transition-[background] duration-700"
          style={{
            background: dark
              ? 'radial-gradient(circle at 50% 42%, rgba(243,237,228,0.075), rgba(243,237,228,0.035) 58%, rgba(243,237,228,0) 71%)'
              : 'radial-gradient(circle at 50% 42%, #DCD7CF, #E1DDD6 58%, rgba(236,233,228,0) 71%)',
          }}
        />
        <img
          src="/images/ansh-gandhi-portrait.webp"
          alt="Ansh Gandhi — Founder, Technology Builder and Independent Researcher"
          width={1008}
          height={1024}
          fetchPriority="high"
          draggable={false}
          className="absolute inset-0 w-full h-full object-contain object-bottom select-none transition-[filter] duration-700"
          style={{
            filter: dark
              ? 'grayscale(1) contrast(1.06) brightness(1.04)'
              : 'drop-shadow(0 18px 28px rgba(40, 28, 16, 0.14))',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 68%, transparent 99%)',
            maskImage: 'linear-gradient(to bottom, #000 68%, transparent 99%)',
          }}
        />
      </div>

      {/* Bottom strip */}
      <div
        className={`hidden lg:flex absolute z-10 inset-x-0 bottom-5 px-[5vw] items-center justify-center text-[10.5px] uppercase tracking-[0.22em] transition-colors duration-700 ${
          dark ? 'text-cream/60' : 'text-[#6b665f]'
        }`}
      >
        <span>Based in India · Building worldwide</span>
        <a href="#ventures" className="absolute left-[5vw] flex items-center gap-1.5 hover:opacity-70 transition-opacity">
          Scroll to explore
          <Icon icon="solar:arrow-down-linear" className="w-3 h-3" />
        </a>
      </div>
    </section>
  );
}
