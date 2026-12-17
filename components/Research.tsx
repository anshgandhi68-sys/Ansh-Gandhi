'use client';

import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { researchPillars, researchNotes } from '@/data/research';
import Reveal from './Reveal';

export default function Research() {
  const [activeId, setActiveId] = useState(researchPillars[0].id);
  const active = researchPillars.find((p) => p.id === activeId) ?? researchPillars[0];

  return (
    <section id="research" className="relative py-28 md:py-36 border-t border-cream/[0.06]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.3em] text-ash">Independent research</span>
            <h2 className="mt-5 text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.92] tracking-[-0.055em] text-cream">
              Dimensions, time <span className="text-cream/35">&amp; space.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-relaxed text-ash">
            Self-directed theoretical exploration — always with a clear line between established physics and exploratory
            hypotheses.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-14">
          <div role="tablist" aria-label="Research pillars" className="flex flex-wrap gap-2">
            {researchPillars.map((p) => (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={p.id === activeId}
                aria-controls={`research-panel-${p.id}`}
                onClick={() => setActiveId(p.id)}
                className={`px-4 py-2 rounded-full text-[12.5px] font-medium tracking-wide transition-colors ${
                  p.id === activeId ? 'bg-cream text-night' : 'border border-cream/15 text-ash hover:text-cream'
                }`}
              >
                {p.tag}
              </button>
            ))}
          </div>

          <div
            id={`research-panel-${active.id}`}
            role="tabpanel"
            className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4"
          >
            <div className="lg:col-span-5 p-7 sm:p-9 rounded-[28px] bg-coal border border-cream/[0.07]">
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-cream">{active.title}</h3>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ash">{active.description}</p>
              <h4 className="mt-8 text-[11px] uppercase tracking-[0.22em] text-ash">Key questions</h4>
              <ul className="mt-4 space-y-3">
                {active.keyQuestions.map((q) => (
                  <li key={q} className="flex gap-3 text-[13.5px] leading-snug text-cream/80">
                    <Icon icon="solar:question-circle-linear" className="w-4 h-4 mt-0.5 shrink-0 text-amber" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-7 rounded-[28px] border border-emerald-300/15 bg-emerald-300/[0.03]">
                <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-emerald-300/80">
                  <Icon icon="solar:verified-check-linear" className="w-4 h-4" /> Grounded physics
                </span>
                <p className="mt-5 text-[14px] leading-relaxed text-cream/80">{active.groundedPhysics}</p>
              </div>
              <div className="p-7 rounded-[28px] border border-amber/20 bg-amber/[0.04]">
                <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-amber">
                  <Icon icon="solar:telescope-linear" className="w-4 h-4" /> Exploratory hypothesis
                </span>
                <p className="mt-5 text-[14px] leading-relaxed text-cream/80">{active.exploratoryHypothesis}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="text-[11px] uppercase tracking-[0.3em] text-ash">Notes &amp; manuscripts</h3>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            {researchNotes.map((n) => (
              <article key={n.id} className="p-6 rounded-3xl bg-coal border border-cream/[0.07] flex flex-col">
                <div className="flex items-center justify-between text-[11px] text-ash">
                  <span>{n.date}</span>
                  <span className="px-2 py-0.5 rounded-full bg-cream/[0.06] text-cream/70">{n.status}</span>
                </div>
                <h4 className="mt-5 text-[17px] font-semibold leading-snug tracking-tight text-cream">{n.title}</h4>
                <p className="mt-3 text-[13px] leading-relaxed text-ash">{n.excerpt}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
