import React from 'react';
import {
  ALL_PROJECTS,
  PROFILE,
  PROJECT_GROUPS,
  SKILLS,
} from '../../data/portfolio';
import {
  ContactLinksRow,
  HeroActions,
  MobileAnchorNav,
  ProfilePhoto,
  ProjectActions,
  ProjectVisual,
  SiteFooter,
  StackText,
  TopNav,
} from '../shared/PortfolioElements';
import { WebDesignGrid } from '../shared/WebDesignGrid';

export function DeveloperDesign() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-dm dev-grid-bg">
      <TopNav
        borderClassName="border-b border-[var(--border)]"
        brandClassName="font-mono-dev text-sm tracking-tight"
        linkClassName="font-mono-dev text-xs"
        ctaClassName="font-mono-dev text-xs rounded-none"
        brandLabel="brenda-khamali"
      />
      <MobileAnchorNav className="font-mono-dev text-xs" />

      <main className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <section
          id="home"
          className="scroll-mt-20 py-12 sm:py-20"
        >
          <div className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-8 border-b border-[var(--border)] font-mono-dev text-xs text-[var(--muted)]">
              <span>{PROFILE.role}</span>
              <span>{PROFILE.location}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-8">
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                  {PROFILE.fullName}
                </h1>
                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[var(--muted)] max-w-2xl">
                  {PROFILE.intro}
                </p>
                <HeroActions variant="mono" className="mt-8" />
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <div className="border border-[var(--border)] p-2 bg-[var(--bg)]">
                  <ProfilePhoto className="w-48 h-48 sm:w-56 sm:h-56" />
                  <p className="mt-2 font-mono-dev text-[11px] text-[var(--muted)] text-center">
                    {PROFILE.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 py-10 sm:py-14">
          <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[var(--border)]">
            <h2 className="text-2xl font-bold tracking-tight font-mono-dev">
              Projects
            </h2>
            <span className="font-mono-dev text-xs text-[var(--muted)] tabular-nums">
              {ALL_PROJECTS.length} entries
            </span>
          </div>

          <div className="space-y-12 mt-10">
            {PROJECT_GROUPS.map((group, groupIndex) => (
              <div key={group.key}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <h3 className="font-mono-dev text-sm font-semibold text-[var(--accent-text)]">
                    0{groupIndex + 1}. {group.title}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">{group.subtitle}</p>
                </div>

                {group.key === 'web-design' ? (
                  <WebDesignGrid projects={group.projects} variant="mono" />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {group.projects.map((project, idx) => (
                      <article
                        key={project.id}
                        className="flex flex-col bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
                      >
                        <ProjectVisual
                          project={project}
                          className="aspect-[16/10] w-full"
                          roundedClass="rounded-none"
                          borderClass="border-b border-[var(--border)]"
                          mono
                        />
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center justify-between gap-2 font-mono-dev text-[11px] text-[var(--muted)]">
                            <span className="tabular-nums">
                              0{groupIndex + 1}.0{idx + 1}
                            </span>
                            {project.domain && <span>{project.domain}</span>}
                          </div>
                          <h4 className="mt-2 text-lg font-semibold text-[var(--ink)] tracking-tight">
                            {project.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] flex-1">
                            {project.description}
                          </p>
                          <StackText
                            stack={project.stack}
                            mono
                            className="mt-4 pt-3 border-t border-[var(--border)]"
                          />
                          <div className="mt-4">
                            <ProjectActions project={project} variant="mono" />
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
        <section id="skills" className="scroll-mt-20 py-14">
          <div className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[var(--border)]">
              <h2 className="font-mono-dev text-xl font-bold">Skills</h2>
              <span className="font-mono-dev text-xs text-[var(--muted)] tabular-nums">
                {SKILLS.length} technologies & tools
              </span>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5 font-mono-dev">
              {SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="px-3 py-1.5 text-xs bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 pb-20 pt-6">
          <div className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-10">
            <h2 className="font-mono-dev text-xl sm:text-2xl font-bold">
              Contact
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[var(--muted)] max-w-2xl leading-relaxed">
              {PROFILE.contactNote}
            </p>
            <div className="mt-6">
              <ContactLinksRow mono />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter className="font-mono-dev bg-[var(--bg)]" />
    </div>
  );
}
