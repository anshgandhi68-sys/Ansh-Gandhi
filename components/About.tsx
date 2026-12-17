'use client';

import React from 'react';
import { Icon } from '@iconify/react';
import Reveal from './Reveal';

const principles = [
  {
    tag: '01 / Empirical',
    title: 'Real Builds',
    text: 'Working software and verified deployments over speculative presentations.',
  },
  {
    tag: '02 / Rigor',
    title: 'Strategic Depth',
    text: 'Tactical patience and high-dimensional calculation honed at competitive chess boards.',
  },
  {
    tag: '03 / Inquiry',
    title: 'Zero Boundaries',
    text: 'Independent scientific curiosity into dimensions, time, and physical reality.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 border-t border-cream/[0.06]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
        <Reveal className="lg:col-span-5 space-y-5">
          <span className="text-[11px] uppercase tracking-[0.3em] text-ash">About</span>

          <div className="p-6 sm:p-8 rounded-[28px] bg-coal border border-cream/[0.07]">
            <div className="flex items-center gap-4 pb-6 border-b border-cream/[0.07]">
              <img
                src="/images/ansh-gandhi.jpg"
                alt="Ansh Gandhi"
                className="w-14 h-14 rounded-full object-cover object-top border border-cream/10"
              />
              <div>
                <h3 className="text-xl font-medium tracking-tight text-cream">Ansh Gandhi</h3>
                <p className="text-[12px] text-ash mt-0.5">Founder · Builder · Researcher</p>
              </div>
            </div>
            <blockquote className="mt-6 text-lg leading-snug text-cream font-medium border-l-2 border-amber pl-4">
              &ldquo;Ideas into ventures. Curiosity beyond boundaries.&rdquo;
            </blockquote>
            <p className="mt-4 text-[13px] leading-relaxed text-ash">
              Building technology ventures, exploring complex ideas and turning ambitious concepts into meaningful
              projects.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              {['Venture', 'Tech', 'Research'].map((p, i) => (
                <div key={p} className="py-3 rounded-2xl bg-cream/[0.03] border border-cream/[0.06]">
                  <span className="block text-[10px] uppercase tracking-wider text-ash">Pillar 0{i + 1}</span>
                  <span className="block mt-0.5 text-[13px] font-semibold text-cream">{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-[24px] border border-cream/[0.07]">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ash">
              <Icon icon="solar:diploma-linear" className="w-4 h-4 text-amber" />
              Academic &amp; Engineering Foundation
            </div>
            <p className="mt-4 text-[15px] font-semibold text-cream">
              B.Tech, Computer Science &amp; Engineering (AI &amp; ML)
            </p>
            <p className="text-[13px] text-cream/70">Newton School of Technology, S-VYASA University</p>
            <p className="mt-3 text-[13px] leading-relaxed text-ash">
              Focusing on full-stack systems architecture, real-time AI pipelines, cybersecurity, Model Context Protocol
              tooling, and theoretical physics.
            </p>
            <div className="mt-4 pt-3 border-t border-cream/[0.07] flex justify-between text-[12px]">
              <span className="text-ash">Expected Graduation: 2030</span>
              <span className="text-amber font-medium">20+ Hackathons</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7 lg:pt-10">
          <h2 className="text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.92] tracking-[-0.055em] text-cream">
            More than <span className="text-cream/35">a title.</span>
          </h2>

          <div className="mt-10 space-y-6 max-w-2xl">
            <p className="text-lg sm:text-xl leading-relaxed text-cream/90">
              Ansh Gandhi is an entrepreneur, technology builder and independent researcher interested in creating
              impactful products and exploring complex ideas. His work spans startup development, artificial
              intelligence, software engineering and independent exploration of dimensions, time and space.
            </p>
            <p className="text-[15px] leading-relaxed text-ash">
              Driven by a first-principles mindset, Ansh builds software to remove real-world frictions. As founder of{' '}
              <strong className="text-cream font-semibold">flomera.in</strong>{' '}
              <span className="text-xs text-cream/40">(old name: Polyglot)</span>, he engineered a full-duplex
              multilingual calling platform combining LiveKit WebRTC, Gemini Live, and AI4Bharat Indic speech models.
              Through <strong className="text-cream font-semibold">Workivo</strong> (workivo.in), he connects households
              with verified local service professionals.
            </p>
            <p className="text-[15px] leading-relaxed text-ash">
              Across 20+ hackathons and independent engineering sprints, his technical portfolio spans voice-first skill
              verification (<strong className="text-cream font-semibold">Evalipie</strong>), accessible urban routing (
              <strong className="text-cream font-semibold">PATH</strong>), zero-execution OSV supply-chain analysis (
              <strong className="text-cream font-semibold">Supply Chain Sentinel 2.0</strong>), read-only MCP inspection
              (<strong className="text-cream font-semibold">CIVORA</strong>), self-healing runtime defense (
              <strong className="text-cream font-semibold">TraceZero</strong>), and industrial microgrid modeling (
              <strong className="text-cream font-semibold">GridGuard</strong>).
            </p>
          </div>

          <div className="mt-14">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-ash">Core operating principles</h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {principles.map((p) => (
                <div key={p.tag} className="p-5 rounded-2xl bg-coal border border-cream/[0.07]">
                  <span className="text-[11px] uppercase tracking-wider text-amber font-semibold">{p.tag}</span>
                  <h4 className="mt-2 text-[15px] font-semibold text-cream">{p.title}</h4>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ash">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
