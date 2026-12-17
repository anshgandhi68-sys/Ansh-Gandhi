'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@iconify/react';
import { projects, Project } from '@/data/projects';
import { lockScroll } from './SmoothScroll';

const LINK_ICON: Record<string, string> = {
  live: 'solar:global-linear',
  app: 'solar:widget-5-linear',
  github: 'mdi:github',
};

const DETAIL_BLOCKS: { key: keyof Project['details']; label: string; icon: string }[] = [
  { key: 'problem', label: 'The problem', icon: 'solar:danger-circle-linear' },
  { key: 'solution', label: 'What I built', icon: 'solar:lightbulb-bolt-linear' },
  { key: 'architecture', label: 'Under the hood', icon: 'solar:layers-linear' },
  { key: 'impact', label: 'Where it stands', icon: 'solar:graph-up-linear' },
];

interface ProjectRoomProps {
  project: Project;
  /** Arrived through a door: the doorway light already did the fade, so skip the room's own. */
  viaDoor?: boolean;
  onClose: () => void;
  onNavigate: (p: Project) => void;
}

/** Full-screen "room" behind a door: the project's own page. */
export default function ProjectRoom({ project, viaDoor = false, onClose, onNavigate }: ProjectRoomProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const idx = projects.findIndex((p) => p.id === project.id);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  const closing = useRef(false);

  useEffect(() => {
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });
    return () => lockScroll(false);
  }, []);

  /** Fade + sink the room away, then hand back to the hallway. */
  const requestClose = useCallback(() => {
    const el = dialogRef.current;
    if (closing.current) return;
    closing.current = true;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }
    const anim = el.animate(
      [
        { opacity: 1, transform: 'none', filter: 'brightness(1)' },
        { opacity: 0, transform: 'scale(0.97)', filter: 'brightness(0.5)' },
      ],
      { duration: 420, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
    );
    anim.onfinish = onClose;
  }, [onClose]);

  useEffect(() => {
    dialogRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
      if (e.key === 'ArrowRight') onNavigate(next);
      if (e.key === 'ArrowLeft') onNavigate(prev);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [requestClose, onNavigate, next, prev]);

  const links =
    project.links ??
    [
      project.websiteUrl && { label: 'Live site', url: project.websiteUrl, kind: 'live' as const },
      project.githubUrl && { label: 'GitHub', url: project.githubUrl, kind: 'github' as const },
    ].filter(Boolean);

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-title"
      data-lenis-prevent
      className={`fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-night ${
        viaDoor ? '' : 'animate-[room-in_0.9s_cubic-bezier(0.22,1,0.36,1)]'
      }`}
    >
      <style>{`@keyframes room-in { from { opacity: 0; transform: scale(1.04); filter: brightness(1.8) saturate(0.7); } to { opacity: 1; transform: none; filter: none; } }`}</style>

      {/* Warm light spilling in from the door you just walked through */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(60vw 50vh at 15% 0%, rgba(255,200,130,0.10), transparent 70%), radial-gradient(50vw 40vh at 100% 100%, rgba(255,160,90,0.06), transparent 70%)',
        }}
      />

      <div className="sticky top-0 z-10 bg-night/80 backdrop-blur-xl border-b border-cream/[0.06]">
        <div className="max-w-[1200px] mx-auto h-16 px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            className="inline-flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full border border-cream/15 text-[12.5px] text-cream hover:bg-cream/[0.06] transition-colors"
          >
            <span className="w-6 h-6 rounded-full bg-cream text-night grid place-items-center">
              <Icon icon="solar:arrow-left-linear" className="w-3.5 h-3.5" />
            </span>
            Back to the doors
          </button>
          <span className="text-[12px] text-ash tabular-nums">
            Room {project.number} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <article key={project.id} className="room-stagger relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24">
        <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-ash">
          <span className="px-2.5 py-1 rounded-full border border-cream/10">{project.category}</span>
          <span className="px-2.5 py-1 rounded-full border border-cream/10">{project.role}</span>
          <span className="px-2.5 py-1 rounded-full bg-amber/15 text-amber">{project.badge}</span>
        </div>

        <h2
          id="room-title"
          aria-label={project.title}
          className="mt-8 text-[clamp(44px,9vw,128px)] font-medium leading-[0.9] tracking-[-0.055em] text-cream break-words"
        >
          {project.title.split(' ').map((word, wi, words) => {
            const before = words.slice(0, wi).join('').length;
            return (
              <React.Fragment key={wi}>
                <span aria-hidden="true" className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]">
                  {[...word].map((ch, ci) => (
                    <span
                      key={ci}
                      className="room-letter"
                      style={{ animationDelay: `${0.12 + (before + ci) * 0.035}s` }}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
                {wi < words.length - 1 && ' '}
              </React.Fragment>
            );
          })}
        </h2>
        {project.oldName && <p className="mt-3 text-sm text-cream/45">Old name: {project.oldName}</p>}
        <p className="mt-6 text-xl sm:text-2xl tracking-tight text-cream/60 max-w-3xl">{project.tagline}</p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="text-[16px] sm:text-lg leading-relaxed text-cream/85">{project.description}</p>
            {links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((l, i) =>
                  l ? (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium transition-colors ${
                        i === 0
                          ? 'bg-cream text-night hover:bg-lamp'
                          : 'border border-cream/15 text-cream hover:bg-cream/[0.06]'
                      }`}
                    >
                      <Icon icon={LINK_ICON[l.kind] ?? 'solar:link-linear'} className="w-4 h-4" />
                      {l.label}
                      <Icon icon="solar:arrow-right-up-linear" className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  ) : null
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.25em] text-ash">Built with</span>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-full bg-cream/[0.05] border border-cream/[0.08] text-[12.5px] text-cream/85">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-4">
          {DETAIL_BLOCKS.map((b, i) => (
            <section
              key={b.key}
              className="p-6 sm:p-8 rounded-3xl bg-coal border border-cream/[0.07] hover:border-cream/15 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-ash">
                  <Icon icon={b.icon} className="w-4 h-4 text-amber" />
                  {b.label}
                </span>
                <span className="text-[12px] text-cream/25 tabular-nums">0{i + 1}</span>
              </div>
              <p className="mt-5 text-[14.5px] leading-relaxed text-cream/80">{project.details[b.key]}</p>
            </section>
          ))}
        </div>

        <nav aria-label="Other rooms" className="mt-20 grid grid-cols-2 gap-4 border-t border-cream/10 pt-8">
          <button
            type="button"
            onClick={() => onNavigate(prev)}
            className="group text-left p-5 rounded-2xl hover:bg-cream/[0.03] transition-colors"
          >
            <span className="flex items-center gap-1.5 text-[11.5px] text-ash">
              <Icon icon="solar:arrow-left-linear" className="w-3.5 h-3.5" /> Previous room
            </span>
            <span className="mt-2 block text-lg sm:text-2xl font-medium tracking-tight text-cream group-hover:text-lamp transition-colors">
              {prev.title}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(next)}
            className="group text-right p-5 rounded-2xl hover:bg-cream/[0.03] transition-colors"
          >
            <span className="flex items-center justify-end gap-1.5 text-[11.5px] text-ash">
              Next room <Icon icon="solar:arrow-right-linear" className="w-3.5 h-3.5" />
            </span>
            <span className="mt-2 block text-lg sm:text-2xl font-medium tracking-tight text-cream group-hover:text-lamp transition-colors">
              {next.title}
            </span>
          </button>
        </nav>
      </article>
    </div>,
    document.body
  );
}
