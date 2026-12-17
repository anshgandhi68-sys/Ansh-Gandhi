'use client';

import React from 'react';
import { Icon } from '@iconify/react';
import { achievementsData } from '@/data/achievements';
import Reveal from './Reveal';

const CATEGORY_ICON: Record<string, string> = {
  CHESS: 'solar:crown-minimalistic-bold-duotone',
  VENTURE: 'solar:rocket-2-bold-duotone',
  TECHNOLOGY: 'solar:shield-keyhole-bold-duotone',
  RESEARCH: 'solar:planet-3-bold-duotone',
  HACKATHON: 'solar:cup-star-bold-duotone',
};

export default function Achievements() {
  const [lead, ...rest] = achievementsData;

  return (
    <section id="achievements" className="relative py-28 md:py-36 border-t border-cream/[0.06]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <span className="text-[11px] uppercase tracking-[0.3em] text-ash">Milestones</span>
          <h2 className="mt-5 text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.92] tracking-[-0.055em] text-cream">
            Along <span className="text-cream/35">the way.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Featured: chess, on a board */}
          <Reveal className="lg:col-span-5">
            <article className="relative h-full p-7 sm:p-9 rounded-[28px] overflow-hidden bg-[#1a1512] border border-amber/20">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage: 'repeating-conic-gradient(#F3EDE4 0 25%, transparent 0 50%)',
                  backgroundSize: '56px 56px',
                }}
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-amber">
                  <Icon icon={CATEGORY_ICON[lead.category]} className="w-4 h-4" />
                  Featured · Competitive Strategy
                </span>
                <h3 className="mt-6 text-3xl sm:text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-cream">
                  {lead.title}
                </h3>
                <p className="mt-5 text-[14.5px] leading-relaxed text-cream/75">{lead.details}</p>
                <dl className="mt-8 grid grid-cols-2 gap-3 text-[12.5px]">
                  <div className="p-4 rounded-2xl bg-night/60 border border-cream/[0.07]">
                    <dt className="text-ash">Championship / Event</dt>
                    <dd className="mt-1 text-cream font-medium">{lead.competitionName}</dd>
                  </div>
                  <div className="p-4 rounded-2xl bg-night/60 border border-cream/[0.07]">
                    <dt className="text-ash">Category / Division</dt>
                    <dd className="mt-1 text-cream font-medium">{lead.division}</dd>
                  </div>
                  <div className="p-4 rounded-2xl bg-night/60 border border-cream/[0.07]">
                    <dt className="text-ash">Recognition</dt>
                    <dd className="mt-1 text-amber font-medium">Champion Title</dd>
                  </div>
                  <div className="p-4 rounded-2xl bg-night/60 border border-cream/[0.07]">
                    <dt className="text-ash">Certificate</dt>
                    <dd className="mt-1 text-cream font-medium">Archived on Record</dd>
                  </div>
                </dl>
              </div>
            </article>
          </Reveal>

          <div className="lg:col-span-7 space-y-4">
          {rest.map((a, i) => (
            <Reveal key={a.id} delay={80 * i}>
              <article className="group h-full p-6 sm:p-7 rounded-[24px] bg-coal border border-cream/[0.07] hover:border-cream/15 transition-colors grid grid-cols-[auto_1fr] gap-5">
                <span className="w-11 h-11 rounded-2xl bg-cream/[0.05] grid place-items-center text-amber">
                  <Icon icon={CATEGORY_ICON[a.category] ?? 'solar:star-bold-duotone'} className="w-5 h-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-ash">
                    <span>{a.category}</span>
                    <span className="text-cream/20">·</span>
                    <span>{a.year}</span>
                  </div>
                  <h3 className="mt-2 text-[17px] sm:text-lg font-semibold leading-snug tracking-tight text-cream">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ash">{a.details}</p>
                  <p className="mt-3 text-[12px] text-cream/50">Role: {a.roleOrHonor}</p>
                </div>
              </article>
            </Reveal>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
