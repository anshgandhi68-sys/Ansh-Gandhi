'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { projects, openSourceExploration, Project, ProjectGroup } from '@/data/projects';
import ProjectModal from './ProjectModal';

const filterGroups: ('All' | ProjectGroup)[] = [
  'All',
  'Ventures',
  'AI & Agents',
  'Security & DevOps',
  'Mobility & CleanTech',
  'Tools & Labs'
];

export default function Ventures() {
  const featuredProjects = projects.filter((p) => p.featured);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedGroup, setSelectedGroup] = useState<'All' | ProjectGroup>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedGroup === 'All' ? projects : projects.filter((p) => p.group === selectedGroup);

  const handleCardKeyDown = (e: React.KeyboardEvent, idx: number, proj: Project) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (activeProjectIndex === idx) {
        setSelectedProject(proj);
      } else {
        setActiveProjectIndex(idx);
      }
    }
  };

  return (
    <section id="ventures" className="py-24 md:py-32 relative border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-apricot" />
              <span className="text-xs font-mono uppercase tracking-widest text-ink/60">
                02 / Ventures, Systems &amp; Live Websites
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tighter text-ink uppercase leading-[0.95]">
              IDEAS, BUILT <br />
              <span className="text-apricot">INTO REALITY.</span>
            </h2>
            <p className="text-sm sm:text-base text-ink/75 leading-relaxed">
              Every build is directly accessible—from live startups like flomera.in (old name: Polyglot) and Workivo to AI agents, security workstations, and accessible mobility engines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-ink/70">
            <span className="hidden lg:inline-flex px-3 py-1.5 rounded-full border border-ink/15 bg-white/40">
              Flagship Gallery &middot; Hover or focus to expand
            </span>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-ink text-butter hover:bg-kelp font-medium uppercase tracking-wider transition-colors"
            >
              <span>View Full Resume</span>
              <Icon icon="solar:arrow-right-up-linear" className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Desktop Interactive Expanding Gallery (Top 6 Flagship Projects) */}
        <div className="hidden lg:flex gap-3 h-[560px] w-full">
          {featuredProjects.map((proj, idx) => {
            const isActive = activeProjectIndex === idx;
            return (
              <div
                key={proj.id}
                onMouseEnter={() => setActiveProjectIndex(idx)}
                onFocus={() => setActiveProjectIndex(idx)}
                onClick={() => setActiveProjectIndex(idx)}
                onKeyDown={(e) => handleCardKeyDown(e, idx, proj)}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`Project ${proj.title}: ${proj.tagline}`}
                className={`relative rounded-3xl border border-ink/15 p-6 md:p-7 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] notched-box ${
                  isActive
                    ? 'flex-[4.2] bg-white shadow-xl border-ink/30'
                    : 'flex-[1] bg-white/40 hover:bg-white/70 shadow-xs'
                }`}
              >
                {/* Subtle accent corner glow */}
                <div
                  className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none transition-opacity duration-500"
                  style={{ backgroundColor: proj.accentColor }}
                />

                {/* Top Bar */}
                <div className="flex items-center justify-between border-b border-ink/10 pb-4 z-10">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-ink/50">
                      {proj.number}
                    </span>
                    {isActive && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-ink/5 text-ink/80">
                        {proj.badge}
                      </span>
                    )}
                  </div>
                  <span
                    className="w-3 h-3 rounded-full transition-transform duration-500"
                    style={{
                      backgroundColor: proj.accentColor,
                      transform: isActive ? 'scale(1.2)' : 'scale(1)',
                    }}
                  />
                </div>

                {/* Compressed View Content (when inactive) */}
                {!isActive && (
                  <div className="my-auto py-8 flex flex-col items-center justify-center text-center">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-ink/50 writing-vertical-lr rotate-180 mb-6">
                      {proj.category}
                    </p>
                    <h3 className="font-medium text-base text-ink uppercase tracking-tight writing-vertical-lr rotate-180">
                      {proj.title}
                    </h3>
                  </div>
                )}

                {/* Expanded View Content (when active) */}
                {isActive && (
                  <div className="my-auto py-4 space-y-4 animate-fadeIn z-10 max-w-xl">
                    <div className="space-y-1">
                      <span className="text-xs font-mono uppercase tracking-widest text-ink/60 block">
                        Role: {proj.role}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-ink uppercase">
                        {proj.title}
                      </h3>
                      <p className="text-xs font-mono text-ink/60 uppercase">
                        {proj.tagline}
                      </p>
                    </div>

                    <p className="text-sm md:text-base text-ink/80 leading-relaxed font-normal">
                      {proj.description}
                    </p>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.tech.slice(0, 7).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-ink/5 border border-ink/10 rounded-lg text-xs font-mono text-ink/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Bar & Action Buttons */}
                <div className="pt-4 border-t border-ink/10 flex items-center justify-between z-10">
                  {isActive ? (
                    <div className="flex flex-wrap items-center gap-2.5 w-full justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(proj);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink hover:text-kelp transition-colors"
                      >
                        <span>Deep Dive Spec</span>
                        <Icon icon="solar:round-alt-arrow-right-linear" className="w-4 h-4" />
                      </button>

                      <div className="flex flex-col items-end">
                        <div className="flex flex-wrap items-center gap-2">
                          {(proj.links && proj.links.length > 0
                            ? proj.links
                            : [
                                ...(proj.websiteUrl ? [{ label: 'Live Site', url: proj.websiteUrl, kind: 'live' as const }] : []),
                                ...(proj.githubUrl ? [{ label: 'GitHub', url: proj.githubUrl, kind: 'github' as const }] : []),
                              ]
                          ).map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-colors ${
                                link.kind === 'github' || link.kind === 'app'
                                  ? 'border border-ink/20 bg-white hover:border-ink text-ink'
                                  : 'bg-ink text-butter hover:bg-kelp'
                              }`}
                            >
                              <span>{link.label}</span>
                              <Icon icon="solar:arrow-right-up-linear" className="w-3.5 h-3.5" />
                            </a>
                          ))}
                        </div>
                        {proj.oldName && (
                          <span className="text-[10px] font-mono text-ink/55 mt-1">
                            Old name: {proj.oldName}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full flex justify-center">
                      <Icon
                        icon="solar:arrow-right-linear"
                        className="w-4 h-4 text-ink/40 transition-colors"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Stacking (Tap-to-Expand for Flagship) */}
        <div className="lg:hidden space-y-4">
          {featuredProjects.map((proj, idx) => {
            const isExpanded = activeProjectIndex === idx;
            return (
              <div
                key={proj.id}
                className="bg-white border border-ink/15 rounded-2xl p-6 shadow-xs notched-box transition-all"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  className="w-full flex items-center justify-between text-left"
                  onClick={() => setActiveProjectIndex(isExpanded ? -1 : idx)}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-ink/50">
                      {proj.number}
                    </span>
                    <div>
                      <h3 className="font-medium text-lg text-ink uppercase tracking-tight">
                        {proj.title}
                      </h3>
                      <p className="text-[11px] font-mono text-ink/60">
                        {proj.role}
                      </p>
                    </div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-ink/5 flex items-center justify-center text-ink shrink-0">
                    <Icon
                      icon={isExpanded ? 'solar:alt-arrow-up-linear' : 'solar:alt-arrow-down-linear'}
                      className="w-4 h-4"
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-ink/10 space-y-4 animate-fadeIn">
                    <p className="text-xs text-ink/75 leading-relaxed">
                      {proj.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 bg-ink/5 border border-ink/10 rounded text-[11px] font-mono text-ink/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-butter text-xs font-medium uppercase tracking-wider"
                      >
                        <span>System Spec</span>
                        <Icon icon="solar:round-alt-arrow-right-linear" className="w-4 h-4" />
                      </button>

                      {proj.websiteUrl && (
                        <div className="inline-flex flex-col">
                          <a
                            href={proj.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-ink/20 text-ink text-xs font-medium uppercase tracking-wider"
                          >
                            <span>{proj.oldName ? 'flomera.in' : 'Live Site'}</span>
                            <Icon icon="solar:arrow-right-up-linear" className="w-3.5 h-3.5" />
                          </a>
                          {proj.oldName && (
                            <span className="text-[10px] font-mono text-ink/55 mt-0.5 pl-1">
                              Old name: {proj.oldName}
                            </span>
                          )}
                        </div>
                      )}

                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-ink/20 text-ink text-xs font-medium uppercase tracking-wider"
                        >
                          <span>GitHub</span>
                          <Icon icon="solar:arrow-right-up-linear" className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Complete Projects & Live Websites Directory (All 12 Builds) */}
        <div id="all-projects" className="mt-16 pt-12 border-t border-ink/10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-kelp font-semibold block mb-2">
                Complete Live Ecosystem &middot; {projects.length} Shipped Systems
              </span>
              <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-ink uppercase">
                All Projects &amp; Websites Directory
              </h3>
              <p className="text-xs sm:text-sm text-ink/70 mt-1.5 max-w-2xl">
                Direct access to every deployed product website, web application, GitHub repository, and architecture specification.
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {filterGroups.map((group) => {
                const count =
                  group === 'All'
                    ? projects.length
                    : projects.filter((p) => p.group === group).length;
                const active = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedGroup(group)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors border ${
                      active
                        ? 'bg-ink text-butter border-ink'
                        : 'bg-white/70 text-ink/75 border-ink/15 hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {group} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* All Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((proj) => {
              const cardLinks =
                proj.links && proj.links.length > 0
                  ? proj.links
                  : [
                      ...(proj.websiteUrl ? [{ label: 'Live Site', url: proj.websiteUrl, kind: 'live' as const }] : []),
                      ...(proj.githubUrl ? [{ label: 'GitHub', url: proj.githubUrl, kind: 'github' as const }] : []),
                    ];

              return (
                <article
                  key={proj.id}
                  className="bg-white/80 border border-ink/15 hover:border-ink/35 rounded-2xl p-5 sm:p-6 shadow-xs notched-box flex flex-col justify-between transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: proj.accentColor }}
                        />
                        <span className="font-mono text-xs font-semibold text-ink/55">
                          {proj.number}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-ink/65">
                          {proj.badge}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="text-[11px] font-mono uppercase tracking-wider text-kelp hover:underline"
                      >
                        Spec &rarr;
                      </button>
                    </div>

                    <div>
                      {proj.websiteUrl || proj.githubUrl ? (
                        <a
                          href={proj.websiteUrl || proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/title inline-flex items-center gap-1.5 text-lg font-semibold text-ink hover:text-kelp tracking-tight uppercase transition-colors"
                        >
                          <span>{proj.title}</span>
                          <Icon
                            icon="solar:arrow-right-up-linear"
                            className="w-4 h-4 text-ink/50 group-hover/title:text-kelp transition-colors"
                          />
                        </a>
                      ) : (
                        <h4 className="text-lg font-semibold text-ink tracking-tight uppercase">
                          {proj.title}
                        </h4>
                      )}
                      <p className="text-xs font-mono text-ink/60 mt-0.5">{proj.tagline}</p>
                      {proj.websiteUrl && (
                        <a
                          href={proj.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-1 text-[11px] font-mono text-kelp hover:underline break-all"
                        >
                          {proj.websiteUrl.replace('https://', '')}
                        </a>
                      )}
                    </div>

                    <p className="text-xs text-ink/75 leading-relaxed">{proj.description}</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.tech.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-butter/80 border border-ink/10 text-[10px] font-mono text-ink/75"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct Website & GitHub Links */}
                  <div className="mt-5 pt-3.5 border-t border-ink/10 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {cardLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${
                            link.kind === 'github'
                              ? 'bg-white border border-ink/20 text-ink hover:border-ink'
                              : 'bg-ink text-butter hover:bg-kelp'
                          }`}
                        >
                          <span>{link.label}</span>
                          <Icon icon="solar:arrow-right-up-linear" className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                    {proj.oldName && (
                      <span className="block text-[10px] font-mono text-ink/55">
                        Old name: {proj.oldName}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Open-Source & GSoC Exploration Strip */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/60 border border-ink/15 notched-box space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-ink/10 pb-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-apricot font-bold block">
                  Open-Source &amp; Community Exploration
                </span>
                <h4 className="text-lg sm:text-xl font-medium text-ink mt-0.5">
                  GitHub Repositories &amp; Open-Source Ecosystems
                </h4>
              </div>
              <a
                href="https://github.com/anshgandhi68-sys"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-ink/20 bg-white hover:border-ink text-xs font-mono text-ink transition-colors"
              >
                <span>github.com/anshgandhi68-sys</span>
                <Icon icon="solar:arrow-right-up-linear" className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {openSourceExploration.map((item) => (
                <div
                  key={item.ecosystem}
                  className="p-4 rounded-2xl bg-butter/50 border border-ink/10 space-y-2"
                >
                  <p className="text-xs font-semibold text-ink">{item.ecosystem}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.repos.map((repo) => (
                      <a
                        key={repo}
                        href={`https://github.com/anshgandhi68-sys/${repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-0.5 rounded bg-white border border-ink/15 hover:border-kelp text-[11px] font-mono text-kelp transition-colors"
                      >
                        {repo}
                      </a>
                    ))}
                  </div>
                  <p className="text-[11px] text-ink/70 leading-relaxed">{item.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Deep-Dive Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
