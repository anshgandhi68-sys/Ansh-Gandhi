'use client';

import React from 'react';
import { Icon } from '@iconify/react';
import Reveal from './Reveal';

const pillars = [
  {
    title: 'Build',
    subtitle: 'Execution & Architecture',
    statement: 'Turning concepts into working technology.',
    description:
      'Ideas without execution remain abstract speculation. Whether designing marketplace infrastructure at Workivo or parsing ASTs for AI code agents, the commitment is always to working, dependable software.',
    icon: 'solar:code-square-bold-duotone',
    href: '#ventures',
    cta: 'Explore Builds',
  },
  {
    title: 'Explore',
    subtitle: 'Inquiry & Physics',
    statement: 'Learning, investigating and asking difficult questions.',
    description:
      'Refusing intellectual complacency. Pursuing independent questions into multidimensional geometry, relativistic time flow, and the fabric of spacetime, while maintaining strict adherence to empirical truth.',
    icon: 'solar:planet-bold-duotone',
    href: '#research',
    cta: 'Explore Research',
  },
  {
    title: 'Compete',
    subtitle: 'Strategy & Focus',
    statement: 'Developing discipline, strategy and focus through chess and challenges.',
    description:
      'Every chess position demands honesty, precision, and forward calculation. Competitive mastery instills the resilience and strategic patience necessary to navigate high-stakes venture building.',
    icon: 'solar:crown-bold-duotone',
    href: '#achievements',
    cta: 'View Milestones',
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative py-28 md:py-36 border-t border-cream/[0.06]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <span className="text-[11px] uppercase tracking-[0.3em] text-ash">Philosophy</span>
          <h2 className="mt-5 text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.92] tracking-[-0.055em] text-cream">
            Build with <span className="text-amber">purpose.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group h-full p-7 sm:p-8 rounded-[28px] bg-coal border border-cream/[0.07] hover:border-amber/30 transition-colors flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-2xl bg-amber/10 text-amber grid place-items-center">
                    <Icon icon={p.icon} className="w-6 h-6" />
                  </span>
                  <span className="text-[12px] text-cream/25 tabular-nums">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-4xl font-medium tracking-[-0.04em] text-cream">{p.title}</h3>
                <p className="mt-1 text-[11.5px] uppercase tracking-[0.2em] text-ash">{p.subtitle}</p>
                <p className="mt-6 text-[16px] font-medium leading-snug text-cream/90">{p.statement}</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ash flex-1">{p.description}</p>
                <a
                  href={p.href}
                  className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium text-cream group-hover:text-lamp transition-colors"
                >
                  {p.cta}
                  <Icon icon="solar:arrow-right-linear" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
