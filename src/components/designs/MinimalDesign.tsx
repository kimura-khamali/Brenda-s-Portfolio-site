import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROFILE,
  PROJECT_GROUPS,
  SEO_OVERVIEW,
  SKILLS,
} from '../../data/portfolio';
import {
  ContactLinksRow,
  HeroActions,
  MobileAnchorNav,
  ProjectActions,
  ProjectVisual,
  SiteFooter,
  StackText,
  TopNav,
} from '../shared/PortfolioElements';
import { HeroMedia } from '../shared/HeroMedia';
import { WebDesignGrid } from '../shared/WebDesignGrid';

export function MinimalDesign() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-dm">
      <TopNav
        borderClassName="border-b border-[var(--border)]"
        brandClassName="font-semibold tracking-tight"
        ctaClassName="rounded-md"
      />
      <MobileAnchorNav />

      <main className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <section
          id="home"
          className="scroll-mt-20 py-14 sm:py-24 border-b border-[var(--border)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
            <div className="md:col-span-7">
              <p className="text-sm font-medium text-[var(--accent-text)]">
                {PROFILE.role} · {PROFILE.location}
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-balance">
                {PROFILE.fullName}
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-2xl">
                {PROFILE.intro}
              </p>
              <HeroActions variant="default" className="mt-8" />
            </div>
            <div className="md:col-span-5 flex md:justify-end">
              <HeroMedia />
            </div>
          </div>
        </section>

        {/* Projects as horizontal rows with thin dividers */}
        <section id="projects" className="scroll-mt-20 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-8 border-b border-[var(--border)]">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Projects
            </h2>
            <p className="text-sm text-[var(--muted)]">
              Software engineering, Squarespace sites, and data tracking
            </p>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {PROJECT_GROUPS.map((group) => (
              <div key={group.key} className="py-12">
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[var(--ink)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {group.subtitle}
                  </p>
                </div>

                {group.key === 'data-seo' && (
                  <div className="mb-10 bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 sm:p-8">
                    <div className="max-w-2xl">
                      <p className="text-xs font-semibold text-[var(--accent-text)]">
                        What SEO does
                      </p>
                      <h4 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]">
                        {SEO_OVERVIEW.heading}
                      </h4>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">
                        {SEO_OVERVIEW.summary}
                      </p>
                    </div>

                    <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[var(--border)]">
                      {SEO_OVERVIEW.pillars.map((pillar) => (
                        <div key={pillar.title}>
                          <h5 className="text-sm font-semibold text-[var(--ink)]">
                            {pillar.title}
                          </h5>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                            {pillar.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[var(--accent-text)]">
                          SEO project
                        </p>
                        <p className="mt-1 text-base font-semibold text-[var(--ink)]">
                          {SEO_OVERVIEW.project.title}
                          <span className="ml-2 text-xs font-normal text-[var(--muted)]">
                            {SEO_OVERVIEW.project.domain}
                          </span>
                        </p>
                        <p className="mt-1 text-sm text-[var(--muted)] max-w-2xl">
                          {SEO_OVERVIEW.project.description}
                        </p>
                        <StackText
                          stack={SEO_OVERVIEW.project.tools}
                          className="mt-2"
                        />
                      </div>
                      <a
                        href={SEO_OVERVIEW.project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] hover:text-[var(--ink)] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        <span>Visit live site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {group.key === 'web-design' ? (
                  <WebDesignGrid projects={group.projects} variant="minimal" />
                ) : (
                  <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                    {group.projects.map((project) => (
                      <article
                        key={project.id}
                        className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start"
                      >
                        <div className="md:col-span-4">
                          <ProjectVisual
                            project={project}
                            className="aspect-[16/10] w-full"
                            roundedClass="rounded-lg"
                          />
                        </div>
                        <div className="md:col-span-8 flex flex-col justify-between min-h-full">
                          <div>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
                                {project.title}
                              </h4>
                              {project.domain && (
                                <span className="text-xs text-[var(--muted)]">
                                  {project.domain}
                                </span>
                              )}
                            </div>
                            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)] max-w-2xl">
                              {project.description}
                            </p>
                            <StackText stack={project.stack} className="mt-3" />
                          </div>
                          <div className="mt-5">
                            <ProjectActions project={project} variant="minimal" />
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="scroll-mt-20 py-16 border-t border-[var(--border)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Core languages, frameworks, web platforms, and tracking tools.
              </p>
            </div>
            <div className="md:col-span-8">
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 border-t border-[var(--border)] pt-6 md:border-t-0 md:pt-0">
                {SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm font-medium text-[var(--ink)] pb-2 border-b border-[var(--border)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-[var(--border)]"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Contact
          </h2>
          <p className="mt-3 text-[15px] text-[var(--muted)] max-w-xl leading-relaxed">
            {PROFILE.contactNote}
          </p>
          <div className="mt-7">
            <ContactLinksRow />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
