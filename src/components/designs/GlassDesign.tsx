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

export function GlassDesign() {
  return (
    <div className="min-h-screen glass-canvas text-[var(--ink)] font-jakarta">
      <TopNav
        borderClassName="border-b border-[var(--border)]/70"
        className="bg-[var(--bg)]/70 backdrop-blur-xl"
        ctaClassName="rounded-full"
      />
      <MobileAnchorNav className="bg-[var(--bg)]/70 backdrop-blur-md" />

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-16 space-y-14 sm:space-y-20">
        {/* Frosted Hero Panel */}
        <section
          id="home"
          className="scroll-mt-24 glass-surface rounded-3xl p-7 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-[var(--accent-text)]">
                {PROFILE.role} · {PROFILE.location}
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-balance">
                {PROFILE.fullName}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-2xl">
                {PROFILE.intro}
              </p>
              <HeroActions variant="glass" className="mt-8" />
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="p-2.5 rounded-3xl glass-surface">
                <ProfilePhoto className="w-52 h-52 sm:w-64 sm:h-64 rounded-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 space-y-14">
          {PROJECT_GROUPS.map((group) => (
            <div key={group.key}>
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {group.title}
                </h2>
                <p className="mt-1.5 text-sm text-[var(--muted)]">
                  {group.subtitle}
                </p>
              </div>

              {group.key === 'web-design' ? (
                <WebDesignGrid projects={group.projects} variant="glass" />
              ) : (
                <div
                  className={`grid grid-cols-1 gap-6 ${
                    group.projects.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {group.projects.map((project) => (
                    <article
                      key={project.id}
                      className="glass-surface rounded-3xl p-4 sm:p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div>
                        <ProjectVisual
                          project={project}
                          className="aspect-[16/10] w-full"
                          roundedClass="rounded-2xl"
                          borderClass="border border-[var(--border)]/70"
                        />
                        <div className="px-1 pt-5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-xl font-bold tracking-tight">
                              {project.title}
                            </h3>
                            {project.domain && (
                              <span className="text-xs text-[var(--muted)]">
                                {project.domain}
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                            {project.description}
                          </p>
                          <StackText stack={project.stack} className="mt-3" />
                        </div>
                      </div>
                      <div className="px-1 pt-5 pb-1">
                        <ProjectActions project={project} />
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Skills Frosted Card */}
        <section
          id="skills"
          className="scroll-mt-24 glass-surface rounded-3xl p-7 sm:p-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Skills
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Fullstack development, web design, SEO, and data tools.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {SKILLS.map((skill) => (
              <li
                key={skill}
                className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--bg)]/75 border border-[var(--border)] text-[var(--ink)]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact Frosted Card */}
        <section
          id="contact"
          className="scroll-mt-24 glass-surface rounded-3xl p-7 sm:p-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Contact
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[var(--muted)] max-w-xl leading-relaxed">
            {PROFILE.contactNote}
          </p>
          <div className="mt-7">
            <ContactLinksRow />
          </div>
        </section>
      </main>

      <SiteFooter className="bg-[var(--bg)]/50 backdrop-blur-md" />
    </div>
  );
}
