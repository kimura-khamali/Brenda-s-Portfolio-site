import React from 'react';
import {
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

export function BrutalistDesign() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-bricolage">
      <TopNav
        borderClassName="border-b-[3px] border-[var(--ink)]"
        brandClassName="text-lg font-extrabold tracking-tight"
        linkClassName="font-bold text-[var(--ink)]"
        ctaClassName="rounded-none brutal-btn bg-[var(--accent)] text-[var(--accent-ink)] font-bold"
      />
      <MobileAnchorNav className="border-b-[2px] border-[var(--ink)] font-bold" />

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-16">
        {/* Hero */}
        <section
          id="home"
          className="scroll-mt-24 brutal-box-lg bg-[var(--surface)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <span className="inline-block px-3 py-1 bg-[var(--accent)] text-[var(--accent-ink)] border-2 border-[var(--ink)] text-xs font-extrabold">
                {PROFILE.role} · {PROFILE.location}
              </span>
              <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.03] text-balance">
                {PROFILE.fullName}
              </h1>
              <p className="mt-5 font-dm text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-2xl">
                {PROFILE.intro}
              </p>
              <HeroActions variant="brutal" className="mt-8" />
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="brutal-box bg-[var(--bg)] p-2 lg:rotate-1">
                <ProfilePhoto className="w-52 h-56 sm:w-64 sm:h-68 border-2 border-[var(--ink)]" />
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 space-y-14">
          {PROJECT_GROUPS.map((group) => (
            <div key={group.key}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <h2 className="inline-block px-4 py-2 bg-[var(--accent)] text-[var(--accent-ink)] brutal-box text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {group.title}
                </h2>
                <p className="font-dm text-sm font-medium text-[var(--muted)]">
                  {group.subtitle}
                </p>
              </div>

              {group.key === 'web-design' ? (
                <WebDesignGrid projects={group.projects} variant="brutal" />
              ) : (
                <div
                  className={`grid grid-cols-1 gap-7 ${
                    group.projects.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {group.projects.map((project) => (
                    <article
                      key={project.id}
                      className="brutal-box bg-[var(--surface)] flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1"
                    >
                      <div>
                        <ProjectVisual
                          project={project}
                          className="aspect-[16/10] w-full"
                          roundedClass="rounded-none"
                          borderClass="border-b-[2.5px] border-[var(--ink)]"
                        />
                        <div className="p-5 sm:p-6">
                          <h3 className="text-xl font-extrabold tracking-tight">
                            {project.title}
                          </h3>
                          {project.domain && (
                            <p className="mt-1 font-mono-dev text-xs text-[var(--muted)]">
                              {project.domain}
                            </p>
                          )}
                          <p className="mt-3 font-dm text-sm leading-relaxed text-[var(--muted)]">
                            {project.description}
                          </p>
                          <StackText
                            stack={project.stack}
                            mono
                            className="mt-4"
                          />
                        </div>
                      </div>
                      <div className="px-5 pb-6 sm:px-6">
                        <ProjectActions project={project} variant="brutal" />
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="scroll-mt-24 brutal-box-lg bg-[var(--surface)] p-6 sm:p-10"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Skills
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {SKILLS.map((skill, idx) => (
              <li
                key={skill}
                className={`px-4 py-2 text-sm font-bold border-2 border-[var(--ink)] ${
                  idx % 4 === 0
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg)] text-[var(--ink)]'
                }`}
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 brutal-box-lg bg-[var(--accent)] text-[var(--accent-ink)] p-7 sm:p-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Contact
          </h2>
          <p className="mt-3 font-dm text-base max-w-2xl leading-relaxed opacity-95">
            {PROFILE.contactNote}
          </p>
          <div className="mt-7">
            <ContactLinksRow brutal />
          </div>
        </section>
      </main>

      <SiteFooter className="border-t-[3px] border-[var(--ink)] font-dm" />
    </div>
  );
}
