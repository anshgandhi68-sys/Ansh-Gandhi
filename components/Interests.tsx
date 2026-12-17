'use client';

import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { interestItems } from '@/data/interests';
import Reveal from './Reveal';

export default function Interests() {
  const [open, setOpen] = useState(interestItems[0].id);

  return (
    <section id="interests" className="relative py-28 md:py-36 border-t border-cream/[0.06]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-ash">Selected interests</span>
          <h2 className="mt-5 text-[clamp(36px,5vw,72px)] font-medium leading-[0.95] tracking-[-0.05em] text-cream">
            What keeps <span className="text-cream/35">me up at night.</span>
          </h2>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <ul className="border-t border-cream/10">
            {interestItems.map((item) => {
              const isOpen = open === item.id;
              return (
                <li key={item.id} className="border-b border-cream/10">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`interest-${item.id}`}
                    className="group w-full grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 text-left"
                  >
                    <span className="text-[12px] text-ash tabular-nums">{item.number}</span>
                    <span>
                      <span className="block text-xl sm:text-2xl font-medium tracking-tight text-cream group-hover:text-lamp transition-colors">
                        {item.title}
                      </span>
                      <span className="block mt-0.5 text-[12px] text-ash">
                        {item.category} · {item.tag}
                      </span>
                    </span>
                    <Icon
                      icon="solar:add-circle-linear"
                      className={`w-6 h-6 text-cream/50 transition-transform duration-300 ${isOpen ? 'rotate-45 text-amber' : ''}`}
                    />
                  </button>
                  <div
                    id={`interest-${item.id}`}
                    className="grid transition-[grid-template-rows] duration-500 ease-accordion"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="pl-16 pb-7 pr-4 grid sm:grid-cols-[auto_1fr] gap-5 items-start">
                        <span className="w-12 h-12 rounded-2xl bg-amber/10 text-amber grid place-items-center">
                          <Icon icon={item.icon} className="w-6 h-6" />
                        </span>
                        <div>
                          <p className="text-[16px] font-medium italic text-cream/90">{item.quote}</p>
                          <p className="mt-2 text-[13.5px] leading-relaxed text-ash">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
