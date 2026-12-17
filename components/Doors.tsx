'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { projects, openSourceExploration, Project } from '@/data/projects';
import ProjectRoom from './ProjectRoom';
import Reveal from './Reveal';
import { lockScroll } from './SmoothScroll';

/** Paint for each featured project's door. */
const DOOR_PAINT: Record<string, { paint: string; dark: string }> = {
  flomera: { paint: '#A8553C', dark: '#6E3424' },
  workivo: { paint: '#A87634', dark: '#6B4A1E' },
  evalipie: { paint: '#5A3550', dark: '#381F31' },
  path: { paint: '#2F5A45', dark: '#1B3829' },
  gridguard: { paint: '#27354F', dark: '#161F31' },
  civora: { paint: '#34312F', dark: '#1D1B1A' },
};
const FALLBACK_PAINT = { paint: '#3A3430', dark: '#211D1A' };

function shortTitle(p: Project) {
  if (p.id === 'supply-chain-sentinel') return 'SENTINEL 2.0';
  return p.title;
}

function Door({
  project,
  open,
  onEnter,
}: {
  project: Project;
  open: boolean;
  onEnter: (p: Project, el: HTMLButtonElement) => void;
}) {
  const { paint, dark } = DOOR_PAINT[project.id] ?? FALLBACK_PAINT;
  return (
    <button
      type="button"
      onClick={(e) => onEnter(project, e.currentTarget)}
      className={`door-stage group relative flex flex-col items-center text-left focus:outline-none ${open ? 'is-open' : ''}`}
      aria-label={`Enter ${project.title} — ${project.tagline}`}
    >
      {/* Stone frame */}
      <div className="door-arch relative w-full aspect-[1/2] p-[7px] bg-gradient-to-b from-[#4a443e] via-[#34302b] to-[#26221f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] group-focus-visible:ring-2 group-focus-visible:ring-amber">
        {/* The room behind the door */}
        <div className="door-opening door-arch relative w-full h-full overflow-hidden bg-[#120e0b]">
          <div
            className="door-glow absolute inset-0 opacity-60 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(120% 70% at 50% 100%, rgba(255,196,120,0.55), rgba(255,170,90,0.12) 55%, transparent 80%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-[14%] text-center px-2">
            <span className="block text-[9px] uppercase tracking-[0.3em] text-lamp/70">Step in</span>
            <Icon icon="solar:arrow-right-linear" className="mx-auto mt-1 w-4 h-4 text-lamp/80" />
          </div>

          {/* The door leaf */}
          <div
            className="door-leaf door-arch absolute inset-0"
            style={{
              background: `linear-gradient(100deg, ${dark} 0%, ${paint} 22%, ${paint} 70%, ${dark} 100%)`,
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06), inset -10px 0 24px rgba(0,0,0,0.35)',
            }}
          >
            {/* Raised panels */}
            <div className="door-arch absolute left-[14%] right-[14%] top-[9%] h-[40%] border border-black/25 shadow-[inset_1px_1px_0_rgba(255,255,255,0.08)]" />
            <div className="absolute left-[14%] right-[14%] top-[55%] bottom-[7%] rounded-[4px] border border-black/25 shadow-[inset_1px_1px_0_rgba(255,255,255,0.08)]" />
            {/* Brass nameplate */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[27%] w-[66%] px-1.5 py-1 rounded-[3px] bg-gradient-to-b from-[#e9cf93] to-[#b68f4c] shadow-[0_2px_6px_rgba(0,0,0,0.45)] text-center">
              <span className="block text-[8px] leading-none text-[#3b2a12]/70 tabular-nums">No. {project.number}</span>
              <span className="block mt-0.5 text-[clamp(7.5px,0.75vw,10px)] font-semibold leading-tight tracking-[0.06em] text-[#2b1d0b] truncate">
                {shortTitle(project)}
              </span>
            </div>
            {/* Knob */}
            <div className="absolute right-[11%] top-[54%] w-[9px] h-[9px] rounded-full bg-gradient-to-br from-[#f2d896] to-[#8f6a2c] shadow-[0_1px_3px_rgba(0,0,0,0.6)]" />
            <div className="absolute right-[9.5%] top-[58.5%] w-[13px] h-[3px] rounded-full bg-[#a9853f]/80" />
          </div>
        </div>
      </div>

      {/* Floor shadow */}
      <div className="w-[115%] h-4 -mt-1 rounded-[50%] bg-black/60 blur-md" aria-hidden="true" />

      <div className="mt-4 w-full">
        <span className="block text-[10.5px] uppercase tracking-[0.2em] text-ash">{project.badge}</span>
        <span className="mt-1 block text-[15px] font-semibold tracking-tight text-cream group-hover:text-lamp transition-colors">
          {project.title}
        </span>
        {project.oldName && <span className="block text-[10.5px] text-cream/40">Old name: {project.oldName}</span>}
        <span className="mt-1 block text-[12px] leading-snug text-ash line-clamp-2">{project.tagline}</span>
      </div>
    </button>
  );
}

export default function Doors() {
  const featured = projects.filter((p) => p.featured);
  const hallway = projects.filter((p) => !p.featured);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [entering, setEntering] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const [viaDoor, setViaDoor] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  /**
   * Walking through a door:
   * 1. the other doors fall into darkness and the camera pushes toward the chosen one,
   * 2. the door swings open and warm light pours out,
   * 3. the light from the doorway grows until it fills the screen,
   * 4. the room fades in behind it.
   */
  const enter = useCallback((p: Project, el: HTMLElement, swing: boolean) => {
    returnFocus.current = el;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!swing || reduced) {
      setViaDoor(false);
      setActive(p);
      return;
    }

    const opening = el.querySelector<HTMLElement>('.door-opening');
    const grid = gridRef.current;
    if (!opening || !grid) {
      setViaDoor(false);
      setActive(p);
      return;
    }

    lockScroll(true);
    setEntering(true);
    setOpeningId(p.id);

    // Camera push toward the door
    const g = grid.getBoundingClientRect();
    const r0 = opening.getBoundingClientRect();
    grid.style.transformOrigin = `${r0.left + r0.width / 2 - g.left}px ${r0.top + r0.height / 2 - g.top}px`;
    grid.style.transition = 'transform 1.1s cubic-bezier(0.65, 0, 0.35, 1)';
    grid.style.transform = 'scale(1.14)';

    later(() => {
      const r = opening.getBoundingClientRect();
      const light = document.createElement('div');
      light.setAttribute('aria-hidden', 'true');
      Object.assign(light.style, {
        position: 'fixed',
        zIndex: '90',
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        borderRadius: '999px 999px 6px 6px',
        pointerEvents: 'none',
        background: '#0E0C0B',
        overflow: 'hidden',
      } as CSSStyleDeclaration);
      const glow = document.createElement('div');
      Object.assign(glow.style, {
        position: 'absolute',
        inset: '0',
        background:
          'radial-gradient(120% 85% at 50% 100%, rgba(255,222,180,1), rgba(255,160,80,0.85) 35%, rgba(150,70,25,0.45) 70%, rgba(40,20,10,0.1) 100%)',
      } as CSSStyleDeclaration);
      light.appendChild(glow);
      document.body.appendChild(light);

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const grow = light.animate(
        [
          { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: '999px 999px 6px 6px' },
          {
            left: `${-vw * 0.15}px`,
            top: `${-vh * 0.25}px`,
            width: `${vw * 1.3}px`,
            height: `${vh * 1.5}px`,
            borderRadius: `${vw}px ${vw}px 0px 0px`,
          },
        ],
        { duration: 900, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'forwards' }
      );
      glow.animate(
        [{ opacity: 1, filter: 'brightness(1)' }, { opacity: 1, filter: 'brightness(1.12)', offset: 0.5 }, { opacity: 0 }],
        { duration: 900, easing: 'ease-in-out', fill: 'forwards' }
      );

      grow.onfinish = () => {
        setViaDoor(true);
        setActive(p);
        // the room is now mounted underneath; let the light settle away
        requestAnimationFrame(() => {
          const fade = light.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 500,
            easing: 'ease-out',
            fill: 'forwards',
          });
          fade.onfinish = () => light.remove();
        });
        // reset the hallway behind the room
        grid.style.transition = 'none';
        grid.style.transform = '';
        setEntering(false);
      };
    }, 520);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    lockScroll(false);
    // the door swings shut once you're back in the hallway
    later(() => setOpeningId(null), 250);
    requestAnimationFrame(() => returnFocus.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <section id="ventures" className="relative py-28 md:py-36 overflow-hidden">
      {/* Back wall + floorboards */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-night via-[#15110e] to-[#1c1611]" />
        <div
          className="absolute inset-x-0 bottom-0 h-[38%] opacity-60"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 120px), linear-gradient(to bottom, #241a12, #160f0a)',
            maskImage: 'linear-gradient(to bottom, transparent, black 40%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 40%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.3em] text-ash">Projects · {projects.length} rooms</span>
          <h2 className="mt-5 text-[clamp(38px,6vw,84px)] font-medium leading-[0.95] tracking-[-0.05em] text-cream">
            Pick a door. <span className="text-cream/35">Step inside.</span>
          </h2>
          <p className="mt-5 text-[15px] text-ash max-w-xl mx-auto">
            Every door opens into a live product — the problem, how it&apos;s built, and the link to try it yourself.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-16 md:mt-20 max-w-6xl mx-auto">
          <div
            ref={gridRef}
            className={`grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-x-6 sm:gap-x-8 lg:gap-x-10 gap-y-14 will-change-transform ${
              entering ? 'doors-entering' : ''
            }`}
          >
          {featured.map((p) => (
            <Door
              key={p.id}
              project={p}
              open={openingId === p.id}
              onEnter={(proj, el) => enter(proj, el, true)}
            />
          ))}
          </div>
        </Reveal>

        {/* Hallway: the remaining rooms */}
        <Reveal className="mt-28 max-w-5xl mx-auto">
          <div className="flex items-end justify-between gap-6 border-b border-cream/10 pb-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-ash">Further down the hall</span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-cream">More rooms</h3>
            </div>
            <span className="text-[12px] text-ash tabular-nums">{hallway.length} projects</span>
          </div>
          <ul>
            {hallway.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={(e) => enter(p, e.currentTarget, false)}
                  className="group w-full grid grid-cols-[auto_1fr_auto] sm:grid-cols-[3rem_1.2fr_1fr_auto] items-center gap-4 sm:gap-6 py-5 border-b border-cream/[0.07] text-left hover:bg-cream/[0.02] transition-colors"
                >
                  <span className="text-[12px] text-ash tabular-nums">{p.number}</span>
                  <span>
                    <span className="block text-[15px] font-semibold tracking-tight text-cream group-hover:text-lamp transition-colors">
                      {p.title}
                    </span>
                    <span className="block text-[12.5px] text-ash">{p.tagline}</span>
                  </span>
                  <span className="hidden sm:block text-[12px] text-ash">{p.category}</span>
                  <span className="w-9 h-9 rounded-full border border-cream/10 grid place-items-center text-cream/70 group-hover:bg-cream group-hover:text-night transition-colors">
                    <Icon icon="solar:arrow-right-up-linear" className="w-4 h-4" />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
            {openSourceExploration.map((item) => (
              <div key={item.ecosystem} className="p-5 rounded-2xl border border-cream/[0.08] bg-cream/[0.02]">
                <span className="text-[10.5px] uppercase tracking-[0.2em] text-ash">Open-source exploration</span>
                <h4 className="mt-2 text-[14px] font-semibold text-cream">{item.ecosystem}</h4>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ash">{item.focus}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.repos.map((r) => (
                    <span key={r} className="px-2 py-0.5 rounded-full bg-cream/[0.06] text-[11px] text-cream/80">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {active && (
        <ProjectRoom
          project={active}
          viaDoor={viaDoor}
          onClose={close}
          onNavigate={(p) => setActive(p)}
        />
      )}
    </section>
  );
}
