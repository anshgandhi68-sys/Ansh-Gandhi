'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { smoothScrollTo } from './SmoothScroll';

/* ─────────────────────────── Data ─────────────────────────── */

interface Milestone {
  id: string;
  role: string;
  label: string; // big label in the corner
  title: string;
  org: string;
  period: string;
  headline: string;
  bullets: string[];
  planet: { size: number; orbit: number; angle: number; style: React.CSSProperties; ring?: boolean };
}

const MILESTONES: Milestone[] = [
  {
    id: 'strategist',
    role: 'Strategist',
    label: 'Early years',
    title: 'Competitive Chess Champion',
    org: 'Tournament circuits · Open, Classical & Rapid',
    period: 'Competitive record',
    headline: 'Calculated foresight honed across competitive chess battlegrounds.',
    bullets: [
      'Deep tree calculation under strict clock pressure',
      'Asymmetric positional evaluation and prophylactic defense',
      'Strategic patience paired with decisive tactical execution',
    ],
    planet: {
      size: 20,
      orbit: 0.17,
      angle: 205,
      style: { background: 'radial-gradient(circle at 32% 30%, #f0a37a, #b4532e 55%, #4a1d0f 100%)' },
    },
  },
  {
    id: 'student',
    role: 'Student',
    label: 'Class of 2030',
    title: 'B.Tech, CSE (AI & ML)',
    org: 'Newton School of Technology, S-VYASA University',
    period: 'Expected graduation: 2030',
    headline: 'Building the engineering foundation under everything else.',
    bullets: [
      'Data Structures & Algorithms, Systems Engineering, Applied AI',
      'Operating Systems, Networking and Cloud Infrastructure',
      '9 documented systems missions: OS, binary, Git internals, TCP/IP',
    ],
    planet: {
      size: 24,
      orbit: 0.25,
      angle: 320,
      style: {
        background:
          'radial-gradient(circle at 30% 28%, #bfe6ff, #3c86c9 40%, #1d4f86 70%, #0b1d36 100%)',
      },
    },
  },
  {
    id: 'founder',
    role: 'Founder',
    label: '2026 →',
    title: 'Founder — flomera.in & Workivo',
    org: 'flomera.in (old name: Polyglot) · workivo.in',
    period: '2026 – Present',
    headline: 'Transforming high-conviction ideas into operating enterprises.',
    bullets: [
      'flomera.in: full-duplex multilingual voice & video calling with live translated speech',
      'Workivo: home-services marketplace across 10+ trades, web + mobile',
      'Problem validation, marketplace economics and end-to-end delivery',
    ],
    planet: {
      size: 46,
      orbit: 0.34,
      angle: 55,
      style: {
        background:
          'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.35), transparent 45%), repeating-linear-gradient(170deg, #d9a66b 0 6%, #b9773f 6% 11%, #e8c48f 11% 15%, #9c5f33 15% 20%)',
        boxShadow: 'inset -14px -10px 24px rgba(0,0,0,0.65)',
      },
    },
  },
  {
    id: 'builder',
    role: 'Builder',
    label: '20+ builds',
    title: 'Builder — 20+ Hackathons',
    org: 'Techfest IIT Bombay · wHACKiest 2026 · Gnani Voice Hackathon',
    period: '2026 – Present',
    headline: 'Engineering practical software and intelligent agent pipelines.',
    bullets: [
      '10+ live deployed web applications across AI, security, fintech and energy',
      'PATH for Techfest IIT Bombay (Campus to Cloud), Evalipie for wHACKiest 2026',
      'Autonomous agents, MCP servers and supply-chain security tooling',
    ],
    planet: {
      size: 32,
      orbit: 0.42,
      angle: 165,
      ring: true,
      style: {
        background: 'radial-gradient(circle at 30% 28%, #fff1c7, #e1b86a 45%, #8a6430 80%, #3b2810 100%)',
      },
    },
  },
  {
    id: 'explorer',
    role: 'Explorer',
    label: 'Nov 2026',
    title: 'Beyond Three Spatial Dimensions',
    org: 'Independent research · 10-page critical review manuscript',
    period: 'November 2026',
    headline: 'Interrogating fundamental questions about the nature of reality.',
    bullets: [
      'Kaluza-Klein, string compactification, ADD & Randall-Sundrum models',
      '2026 PDG / CMS 13.6 TeV experimental constraints',
      'Exploratory question on atomic-configuration decoherence branching',
    ],
    planet: {
      size: 22,
      orbit: 0.5,
      angle: 285,
      style: {
        background:
          'radial-gradient(circle at 30% 28%, #e9e4ff, #9a8fd6 40%, #4b3f8f 75%, #1a1440 100%)',
      },
    },
  },
];

const PHASES = MILESTONES.length + 2; // overview + planets + finale
const TILT = 0.58; // orbits are drawn as ellipses for a 3/4 view

/* ─────────────────── Constellation ("ANSH") ─────────────────── */

type Pt = [number, number];
const LETTERS: Pt[][][] = [
  // A
  [
    [[0, 4], [1, 0], [2, 4]],
    [[0.5, 2.3], [1.5, 2.3]],
  ],
  // N
  [[[0, 4], [0, 0], [2, 4], [2, 0]]],
  // S
  [[[2, 0.45], [1.15, 0], [0.25, 0.4], [0.1, 1.3], [1, 1.95], [1.9, 2.65], [1.75, 3.6], [0.85, 4], [0, 3.6]]],
  // H
  [
    [[0, 0], [0, 4]],
    [[2, 0], [2, 4]],
    [[0, 2], [2, 2]],
  ],
];
const U = 38;
const GAP = 1.3;

function Constellation({ on }: { on: boolean }) {
  const width = (LETTERS.length * 2 + (LETTERS.length - 1) * GAP) * U + 24;
  let lineIndex = 0;
  return (
    <svg
      viewBox={`-12 -12 ${width} ${4 * U + 24}`}
      className={`w-[min(86vw,560px)] h-auto overflow-visible ${on ? 'constellation-on' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <filter id="star-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {LETTERS.map((strokes, li) => {
        const ox = li * (2 + GAP) * U;
        return (
          <g key={li} transform={`translate(${ox} 0)`}>
            {strokes.map((pts, si) => {
              const delay = 0.25 * lineIndex++;
              return (
                <g key={si}>
                  <polyline
                    points={pts.map(([x, y]) => `${x * U},${y * U}`).join(' ')}
                    pathLength={600}
                    className="constellation-line"
                    style={{ animationDelay: `${delay}s` }}
                    fill="none"
                    stroke="rgba(214,224,255,0.55)"
                    strokeWidth={1.1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {pts.map(([x, y], pi) => (
                    <circle
                      key={pi}
                      cx={x * U}
                      cy={y * U}
                      r={pi % 3 === 0 ? 3.2 : 2.3}
                      fill="#f4f6ff"
                      filter="url(#star-glow)"
                      style={{
                        opacity: on ? 1 : 0,
                        transition: `opacity 0.6s ease ${delay + 0.1 * pi}s`,
                      }}
                    />
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/* ──────────────────────── Starfield ──────────────────────── */

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      const rand = mulberry32(7);
      const count = Math.round((w * h) / 2600);
      for (let i = 0; i < count; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = rand() < 0.92 ? rand() * 0.8 + 0.2 : rand() * 1.3 + 0.8;
        const a = rand() * 0.7 + 0.2;
        const tint = rand();
        ctx.fillStyle =
          tint < 0.15 ? `rgba(255,214,170,${a})` : tint < 0.3 ? `rgba(180,200,255,${a})` : `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}

function Twinkles() {
  const stars = useMemo(() => {
    const rand = mulberry32(42);
    return Array.from({ length: 36 }, () => ({
      left: rand() * 100,
      top: rand() * 100,
      size: rand() * 2 + 1.5,
      delay: rand() * 4,
      dur: rand() * 3 + 2.5,
    }));
  }, []);
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.7)]"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [view, setView] = useState({ w: 1440, h: 900 });
  const [spin, setSpin] = useState(0);
  const spinRef = useRef(0);

  // Viewport size
  useEffect(() => {
    const onResize = () => setView({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Scroll → phase
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setProgress(p);
      setPhase(Math.min(PHASES - 1, Math.floor(p * PHASES)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Slow orbital drift while in the overview
  useEffect(() => {
    if (phase !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = now - last;
      if (dt > 33) {
        spinRef.current = (spinRef.current + dt * 0.004) % 360;
        setSpin(spinRef.current);
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const isMobile = view.w < 768;
  const S = Math.min(view.w * (isMobile ? 1.6 : 1.05), view.h * (isMobile ? 1.1 : 1.45));

  const positions = MILESTONES.map((m, i) => {
    // inner planets orbit faster
    const a = ((m.planet.angle + spin * (1.6 - i * 0.22)) * Math.PI) / 180;
    const r = m.planet.orbit * S;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r * TILT, size: m.planet.size * (S / 900) };
  });

  const focusIndex = phase >= 1 && phase <= MILESTONES.length ? phase - 1 : -1;
  const finale = phase === PHASES - 1;

  // Overview sits a little low so the title above it stays clear of the outer orbits
  let camera = `translate(0px, ${view.h * (isMobile ? 0.12 : 0.14)}px) scale(${isMobile ? 0.85 : 0.88})`;
  if (focusIndex >= 0) {
    const p = positions[focusIndex];
    const k = (isMobile ? 120 : 210) / p.size;
    const tx = isMobile ? 0 : -view.w * 0.22;
    const ty = isMobile ? -view.h * 0.26 : -view.h * 0.04;
    camera = `translate(${tx - p.x * k}px, ${ty - p.y * k}px) scale(${k})`;
  } else if (finale) {
    camera = 'translate(0px, 0px) scale(0.55)';
  }

  const goTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    smoothScrollTo(top + ((i + 0.5) / PHASES) * total);
  };

  const m = focusIndex >= 0 ? MILESTONES[focusIndex] : null;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-space"
      style={{ height: `${PHASES * 100}vh` }}
      aria-labelledby="journey-title"
    >
      {/* Screen-reader version of the whole timeline */}
      <div className="sr-only">
        <h2 id="journey-title">Journey</h2>
        <ol>
          {MILESTONES.map((ms) => (
            <li key={ms.id}>
              {ms.role}: {ms.title}, {ms.org}, {ms.period}. {ms.headline} {ms.bullets.join('. ')}
            </li>
          ))}
        </ol>
      </div>

      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
        {/* Sky */}
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${progress * -60}px)`,
            transition: 'transform 0.2s linear',
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(50vw 40vh at 75% 30%, rgba(70,60,150,0.28), transparent 70%), radial-gradient(45vw 35vh at 20% 75%, rgba(40,90,160,0.22), transparent 70%), radial-gradient(30vw 30vh at 55% 55%, rgba(150,70,110,0.10), transparent 70%)',
            }}
          />
          <Starfield />
          <Twinkles />
        </div>

        {/* Edge fades into the warm room above/below */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-night/80 to-transparent z-10" />

        {/* Solar system */}
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: S,
            height: S,
            marginLeft: -S / 2,
            marginTop: -S / 2,
            transform: camera,
            opacity: finale ? 0 : 1,
            transition: 'transform 1.4s cubic-bezier(0.65, 0, 0.25, 1), opacity 1s ease',
            willChange: 'transform',
          }}
        >
          <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox={`${-S / 2} ${-S / 2} ${S} ${S}`}>
            {MILESTONES.map((ms, i) => (
              <ellipse
                key={ms.id}
                cx={0}
                cy={0}
                rx={ms.planet.orbit * S}
                ry={ms.planet.orbit * S * TILT}
                fill="none"
                stroke={focusIndex === i ? 'rgba(242,178,102,0.55)' : 'rgba(255,255,255,0.12)'}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* Sun */}
          <div
            className="absolute rounded-full sun-pulse"
            style={{
              width: S * 0.085,
              height: S * 0.085,
              left: S / 2 - (S * 0.085) / 2,
              top: S / 2 - (S * 0.085) / 2,
              background: 'radial-gradient(circle at 40% 38%, #fff4c9, #ffc164 30%, #ff8a2b 65%, #c2410c 100%)',
            }}
          />

          {/* Planets */}
          {MILESTONES.map((ms, i) => {
            const p = positions[i];
            const active = focusIndex === i;
            return (
              <div
                key={ms.id}
                className="absolute"
                style={{
                  width: p.size,
                  height: p.size,
                  left: S / 2 + p.x - p.size / 2,
                  top: S / 2 + p.y - p.size / 2,
                }}
              >
                {ms.planet.ring && (
                  <div
                    className="absolute left-1/2 top-1/2 rounded-[50%] border-[1.5px] border-[#e6c98f]/70"
                    style={{
                      width: p.size * 2.1,
                      height: p.size * 0.62,
                      transform: 'translate(-50%, -50%) rotate(-18deg)',
                      boxShadow: '0 0 6px rgba(230,201,143,0.35)',
                    }}
                  />
                )}
                <div
                  className="relative w-full h-full rounded-full"
                  style={{
                    ...ms.planet.style,
                    boxShadow: [
                      ms.planet.style.boxShadow ?? 'inset -6px -5px 12px rgba(0,0,0,0.6)',
                      active ? '0 0 30px 4px rgba(255,214,160,0.25)' : '0 0 10px rgba(255,255,255,0.08)',
                    ].join(', '),
                  }}
                />
                {phase === 0 && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] tracking-[0.18em] uppercase text-white/60"
                    style={{ top: p.size + 8 }}
                  >
                    {ms.role}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Overview title */}
        <div
          className="absolute inset-x-0 top-[12%] text-center px-6 transition-all duration-700 z-20"
          style={{ opacity: phase === 0 ? 1 : 0, transform: phase === 0 ? 'none' : 'translateY(-20px)' }}
        >
          <span className="text-[11px] uppercase tracking-[0.35em] text-white/50">The journey</span>
          <p className="mt-4 text-[clamp(32px,5vw,68px)] font-medium leading-[0.95] tracking-[-0.05em] text-white">
            Every planet is a chapter.
          </p>
          <p className="mt-3 text-[14px] text-white/50">Keep scrolling to travel through it.</p>
        </div>

        {/* Milestone card */}
        {m && (
          <div
            key={m.id}
            className={`absolute z-20 ${
              isMobile
                ? 'left-4 right-10 bottom-8'
                : 'right-[7vw] top-1/2 -translate-y-1/2 w-[min(460px,40vw)]'
            }`}
          >
            <div className="animate-[card-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both] p-6 sm:p-7 rounded-3xl bg-[#0b0d16]/75 backdrop-blur-xl border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
              <div className="flex items-start justify-between gap-4 text-[11px] uppercase tracking-[0.22em]">
                <span className="text-amber">{m.role}</span>
                <span className="text-white/40 text-right">{m.period}</span>
              </div>
              <h3 className="mt-4 text-[clamp(22px,2.4vw,32px)] font-medium leading-tight tracking-[-0.03em] text-white">
                {m.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] text-white/50">{m.org}</p>
              <p className="mt-5 text-[14.5px] leading-relaxed text-white/80">{m.headline}</p>
              <ul className="mt-5 space-y-2.5">
                {m.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[13px] leading-snug text-white/65">
                    <Icon icon="solar:star-fall-minimalistic-2-bold" className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber/80" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Big corner label */}
        <div
          className={`absolute left-5 sm:left-10 bottom-6 sm:bottom-10 z-20 pointer-events-none ${
            m && isMobile ? 'hidden' : ''
          }`}
        >
          <div
            key={m ? m.id : finale ? 'end' : 'start'}
            className="animate-[card-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <span className="block text-[clamp(40px,6vw,88px)] font-medium leading-none tracking-[-0.05em] text-white">
              {m ? m.label : finale ? 'Now' : 'Start'}
            </span>
            <span className="mt-2 block text-[11px] uppercase tracking-[0.3em] text-white/40">
              {m ? `Chapter ${focusIndex + 1} of ${MILESTONES.length}` : finale ? 'The story so far' : 'Ansh Gandhi · Journey'}
            </span>
          </div>
        </div>

        {/* Finale: the constellation */}
        <div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 transition-opacity duration-1000"
          style={{ opacity: finale ? 1 : 0 }}
        >
          <Constellation on={finale} />
          <p className="mt-10 text-[clamp(24px,3vw,40px)] font-medium tracking-[-0.03em] text-white text-center">
            That&apos;s the journey so far.
          </p>
          <p className="mt-2 text-[14px] text-white/50 text-center">The next chapter is still being written.</p>
        </div>

        </div>
        <style>{`@keyframes card-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; } }`}</style>

        {/* Chapter dots (outside the aria-hidden layer so they stay usable) */}
        <nav
          aria-label="Journey chapters"
          className="absolute z-30 right-3 sm:right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3"
        >
          {Array.from({ length: PHASES }, (_, i) => {
            const label = i === 0 ? 'Overview' : i === PHASES - 1 ? 'The story so far' : MILESTONES[i - 1].role;
            return (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${label}`}
                aria-current={phase === i ? 'step' : undefined}
                className="group relative flex items-center justify-end w-6 h-4"
              >
                <span className="absolute right-6 whitespace-nowrap text-[10.5px] uppercase tracking-[0.2em] text-white/0 group-hover:text-white/60 transition-colors">
                  {label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    phase === i ? 'w-2.5 h-2.5 bg-amber shadow-[0_0_10px_rgba(242,178,102,0.8)]' : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-white/70'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
