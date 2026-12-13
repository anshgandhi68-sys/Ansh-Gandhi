'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { resumeData } from '@/data/resume';

export default function ResumeView() {
  const [viewMode, setViewMode] = useState<'complete' | 'compact'>('complete');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen pt-28 pb-20 print:pt-0 print:pb-0 print:bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 print:px-0 print:max-w-none">
        {/* Top Action Toolbar (Hidden in print) */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:hidden">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-ink/20 bg-white/70 hover:bg-white text-xs font-medium uppercase tracking-wider text-ink transition-colors"
            >
              <Icon icon="solar:arrow-left-linear" className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>

            <div
              role="group"
              aria-label="Resume detail mode"
              className="inline-flex items-center p-1 rounded-full border border-ink/15 bg-white/60"
            >
              <button
                type="button"
                onClick={() => setViewMode('complete')}
                aria-pressed={viewMode === 'complete'}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  viewMode === 'complete'
                    ? 'bg-ink text-butter'
                    : 'text-ink/70 hover:text-ink'
                }`}
              >
                Complete ({resumeData.projects.length} Projects)
              </button>
              <button
                type="button"
                onClick={() => setViewMode('compact')}
                aria-pressed={viewMode === 'compact'}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  viewMode === 'compact'
                    ? 'bg-ink text-butter'
                    : 'text-ink/70 hover:text-ink'
                }`}
              >
                Compact View
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/Ansh_Gandhi_Resume.pdf"
              download="Ansh_Gandhi_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-butter hover:bg-kelp text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
            >
              <Icon icon="solar:download-minimalistic-bold" className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-ink/25 bg-white/80 hover:bg-white text-ink text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <Icon icon="solar:printer-minimalistic-bold" className="w-4 h-4" />
              <span>Print / Save View</span>
            </button>
          </div>
        </div>

        {/* Main Resume Sheet */}
        <article className="bg-white/95 border border-ink/15 rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl notched-box print:border-0 print:rounded-none print:shadow-none print:p-6">
          {/* Resume Header */}
          <header className="border-b border-ink/15 pb-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-kelp font-semibold block mb-1 print:text-black">
                  Official Curriculum Vitae &amp; Project Record
                </span>
                <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-ink uppercase leading-none">
                  {resumeData.header.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base font-medium text-ink/80">
                  {resumeData.header.headline}
                </p>
              </div>

              <div className="text-xs font-mono text-ink/75 space-y-1 md:text-right">
                <p>
                  <a
                    href={`mailto:${resumeData.header.email}`}
                    className="hover:text-kelp underline decoration-ink/25 underline-offset-2"
                  >
                    {resumeData.header.email}
                  </a>
                </p>
                <p>{resumeData.header.location}</p>
              </div>
            </div>

            {/* Verified Direct Links Bar */}
            <nav
              aria-label="Resume verified profile and product links"
              className="mt-4 pt-4 border-t border-ink/10 flex flex-wrap items-start gap-2"
            >
              {resumeData.header.quickLinks.map((item) => (
                <div key={item.label} className="inline-flex flex-col">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-butter/70 border border-ink/15 hover:border-ink/40 text-xs font-mono text-ink transition-colors print:bg-transparent print:border-ink/30"
                  >
                    <span>{item.label}</span>
                    <Icon icon="solar:arrow-right-up-linear" className="w-3 h-3 text-ink/60 print:hidden" />
                  </a>
                  {item.oldName && (
                    <span className="text-[9px] font-mono text-ink/55 mt-0.5 pl-2">
                      {item.oldName}
                    </span>
                  )}
                </div>
              ))}
            </nav>
          </header>

          {/* Profile Summary */}
          <section aria-labelledby="resume-profile" className="mb-7">
            <h2
              id="resume-profile"
              className="text-xs font-mono uppercase tracking-widest text-kelp font-bold border-b border-ink/10 pb-1.5 mb-3 print:text-black"
            >
              Profile
            </h2>
            <p className="text-sm text-ink/85 leading-relaxed">{resumeData.profile}</p>
          </section>

          {/* Education */}
          <section aria-labelledby="resume-education" className="mb-7">
            <h2
              id="resume-education"
              className="text-xs font-mono uppercase tracking-widest text-kelp font-bold border-b border-ink/10 pb-1.5 mb-3 print:text-black"
            >
              Education
            </h2>
            {resumeData.education.map((edu) => (
              <div key={edu.degree} className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-base font-semibold text-ink tracking-normal">{edu.degree}</h3>
                  <span className="text-xs font-mono text-ink/65">{edu.period}</span>
                </div>
                <p className="text-sm font-medium text-ink/80">{edu.institution}</p>
                <p className="text-xs text-ink/70 leading-relaxed">{edu.focus}</p>
              </div>
            ))}
          </section>

          {/* Experience & Venture Leadership */}
          <section aria-labelledby="resume-experience" className="mb-7">
            <h2
              id="resume-experience"
              className="text-xs font-mono uppercase tracking-widest text-kelp font-bold border-b border-ink/10 pb-1.5 mb-4 print:text-black"
            >
              Venture &amp; Engineering Experience
            </h2>
            <div className="space-y-5">
              {resumeData.experience.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base font-semibold text-ink tracking-normal">
                        {exp.title}
                      </h3>
                      <span className="text-xs text-ink/60">&mdash; {exp.role}</span>
                      {exp.url && (
                        <span className="inline-flex flex-col">
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-kelp hover:underline inline-flex items-center gap-0.5"
                          >
                            <span>{exp.url.replace('https://', '')}</span>
                            <Icon icon="solar:arrow-right-up-linear" className="w-3 h-3 print:hidden" />
                          </a>
                          {exp.oldName && (
                            <span className="text-[10px] font-mono text-ink/55 leading-tight">
                              {exp.oldName}
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono text-ink/65">
                      {exp.period} &middot; {exp.location}
                    </span>
                  </div>
                  <ul className="space-y-1.5 pl-4 list-disc marker:text-apricot">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="text-xs sm:text-[13px] text-ink/80 leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* All Shipped Projects & Live Websites */}
          <section aria-labelledby="resume-projects" className="mb-7">
            <div className="flex items-center justify-between border-b border-ink/10 pb-1.5 mb-4">
              <h2
                id="resume-projects"
                className="text-xs font-mono uppercase tracking-widest text-kelp font-bold print:text-black"
              >
                All Projects &amp; Live Websites ({resumeData.projects.length})
              </h2>
              <span className="text-[11px] font-mono text-ink/55 print:hidden">
                Every live deployment &amp; repo linked
              </span>
            </div>

            <div className="space-y-5">
              {resumeData.projects.map((proj) => {
                const bullets = viewMode === 'compact' ? proj.compactBullets : proj.bullets;
                return (
                  <div
                    key={proj.id}
                    className="p-4 rounded-2xl bg-butter/35 border border-ink/10 print:p-0 print:bg-transparent print:border-0 print:rounded-none"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-ink tracking-normal uppercase">
                          {proj.name}{' '}
                          <span className="font-normal normal-case text-ink/70 text-xs sm:text-sm">
                            &mdash; {proj.subtitle}
                          </span>
                        </h3>
                        <p className="text-[11px] font-mono text-ink/60 mt-0.5">
                          Role: {proj.role}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end">
                        <div className="flex flex-wrap gap-1.5">
                          {proj.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-ink/20 hover:border-kelp text-[11px] font-mono text-kelp hover:underline transition-colors"
                            >
                              <span>{link.label}</span>
                              <Icon icon="solar:arrow-right-up-linear" className="w-3 h-3 print:hidden" />
                            </a>
                          ))}
                        </div>
                        {proj.oldName && (
                          <span className="text-[10px] font-mono text-ink/55 mt-1">
                            {proj.oldName}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-2.5 space-y-1 pl-4 list-disc marker:text-kelp">
                      {bullets.map((b, idx) => (
                        <li key={idx} className="text-xs sm:text-[13px] text-ink/80 leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>

                    {viewMode === 'complete' && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-white/80 border border-ink/10 text-[10px] font-mono text-ink/75"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Technical Skills */}
          <section aria-labelledby="resume-skills" className="mb-7">
            <h2
              id="resume-skills"
              className="text-xs font-mono uppercase tracking-widest text-kelp font-bold border-b border-ink/10 pb-1.5 mb-3 print:text-black"
            >
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {resumeData.skills.map((group) => (
                <div
                  key={group.category}
                  className="p-3 rounded-xl bg-butter/30 border border-ink/10 print:p-0 print:bg-transparent print:border-0"
                >
                  <span className="text-xs font-semibold text-ink block mb-1">
                    {group.category}
                  </span>
                  <p className="text-xs text-ink/80 leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Independent Research */}
          <section aria-labelledby="resume-research" className="mb-7">
            <h2
              id="resume-research"
              className="text-xs font-mono uppercase tracking-widest text-kelp font-bold border-b border-ink/10 pb-1.5 mb-3 print:text-black"
            >
              Independent Research
            </h2>
            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-sm font-semibold text-ink tracking-normal">
                  {resumeData.research.title}
                </h3>
                <span className="text-xs font-mono text-ink/65 shrink-0">
                  {resumeData.research.period}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-ink/80 leading-relaxed">
                {resumeData.research.summary}
              </p>
            </div>
          </section>

          {/* Open-Source Exploration & Leadership */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section aria-labelledby="resume-opensource">
              <h2
                id="resume-opensource"
                className="text-xs font-mono uppercase tracking-widest text-kelp font-bold border-b border-ink/10 pb-1.5 mb-3 print:text-black"
              >
                Open-Source Exploration (GitHub)
              </h2>
              <ul className="space-y-1.5 pl-4 list-disc marker:text-apricot">
                {resumeData.openSource.map((item, i) => (
                  <li key={i} className="text-xs sm:text-[13px] text-ink/80 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="resume-activities">
              <h2
                id="resume-activities"
                className="text-xs font-mono uppercase tracking-widest text-kelp font-bold border-b border-ink/10 pb-1.5 mb-3 print:text-black"
              >
                Leadership, Hackathons &amp; Strategy
              </h2>
              <ul className="space-y-1.5 pl-4 list-disc marker:text-kelp">
                {resumeData.leadershipAndActivities.map((item, i) => (
                  <li key={i} className="text-xs sm:text-[13px] text-ink/80 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
