'use client';

import React, { useEffect, useState } from 'react';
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
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cream/10 bg-cream/[0.03] text-[11.5px] text-ash mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" />
            Founder · Technology Builder · Independent Researcher
          </div>

          <h1 className="text-[clamp(48px,8.5vw,124px)] font-medium leading-[0.92] tracking-[-0.055em] text-cream">
            Hi, I&apos;m Ansh.
            <span className="block text-cream/35">I build</span>
          </h1>

          <div
            className="mt-4 h-[clamp(34px,4.6vw,64px)] flex items-center text-[clamp(22px,3.6vw,48px)] font-semibold tracking-[0.18em] text-amber"
            aria-live="polite"
          >
            <span className="sr-only">I build real-time AI, ventures, security tools and MCP agents.</span>
            <span aria-hidden="true" className="whitespace-nowrap">
              {typed}
            </span>
            <span aria-hidden="true" className="caret ml-1 inline-block w-[3px] h-[0.9em] bg-amber" />
          </div>

          <p className="mt-8 max-w-xl text-[15px] sm:text-base leading-relaxed text-ash">
            Founder of <strong className="font-semibold text-cream">flomera.in</strong>{' '}
            <span className="text-xs text-cream/40">(old name: Polyglot)</span> and{' '}
            <strong className="font-semibold text-cream">Workivo</strong>. B.Tech CSE (AI &amp; ML) builder shipping
            real-time AI, cybersecurity tools, MCP agents and accessible mobility products — and asking hard questions
            about dimensions, time and space.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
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

          <dl className="mt-14 grid grid-cols-3 max-w-md gap-6 border-t border-cream/10 pt-6">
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
          <div className="relative mx-auto w-full max-w-[440px] aspect-[4/5]">
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-b from-amber/20 via-amber/[0.04] to-transparent blur-2xl" />
            <div className="relative h-full rounded-[36px] overflow-hidden border border-cream/10 bg-coal">
              <img
                src="/images/ansh-gandhi.jpg"
                alt="Ansh Gandhi — Founder, Technology Builder and Independent Researcher"
                className="w-full h-full object-cover object-[50%_20%] saturate-[0.85] contrast-[1.05]"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 62%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 62%, transparent 100%)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-night/50 via-transparent to-amber/10 mix-blend-multiply" />
            </div>

            <a
              href="https://polyglot-one-mauve.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -left-4 sm:-left-10 top-[18%] flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-2xl bg-night/85 backdrop-blur border border-cream/10 shadow-2xl hover:border-amber/40 transition-colors"
            >
              <span className="w-8 h-8 rounded-xl bg-[#FF6F61]/15 text-[#FF8F84] grid place-items-center">
                <Icon icon="solar:chat-round-call-bold-duotone" className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block text-[12.5px] font-semibold text-cream leading-tight">flomera.in</span>
                <span className="block text-[10px] text-ash leading-tight">Old name: Polyglot · Founder</span>
              </span>
            </a>

            <a
              href="https://workivo.in"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -right-3 sm:-right-8 bottom-[22%] flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-2xl bg-night/85 backdrop-blur border border-cream/10 shadow-2xl hover:border-amber/40 transition-colors"
            >
              <span className="w-8 h-8 rounded-xl bg-amber/15 text-amber grid place-items-center">
                <Icon icon="solar:shop-bold-duotone" className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block text-[12.5px] font-semibold text-cream leading-tight">workivo.in</span>
                <span className="block text-[10px] text-ash leading-tight">Home-services marketplace</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#ventures"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[10.5px] uppercase tracking-[0.25em] text-ash hover:text-cream transition-colors"
      >
        Scroll
        <span className="w-px h-8 bg-gradient-to-b from-cream/40 to-transparent" />
      </a>
    </section>
  );
}
