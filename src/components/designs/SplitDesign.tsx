import React from 'react';
import {
  NAV_LINKS,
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
  SkillsPlain,
  StackText,
} from '../shared/PortfolioElements';
import { WebDesignGrid } from '../shared/WebDesignGrid';

export function SplitDesign() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-dm">
      <MobileAnchorNav className="sticky top-0 z-30" />

      <div className="lg:flex">
        {/* Fixed / Sticky Left Intro Half */}
        <aside
          id="home"
          className="scroll-mt-16 lg:w-[44%] xl:w-[42%] lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto bg-[var(--surface)] border-b lg:border-b-0 lg:border-r border-[var(--border)] px-6 sm:px-10 lg:px-14 py-10 lg:py-14 flex flex-col justify-between gap-10"
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#home"
              className="text-base font-bold tracking-tight text-[var(--ink)] whitespace-nowrap"
            >
              {PROFILE.shortName}
            </a>
            <nav
              aria-label="Split view navigation"
              className="hidden lg:flex items-center gap-5 text-sm"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[var(--muted)] hover:text-[var(--ink)] underline-offset-4 hover:underline whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="max-w-lg">
            <div className="flex items-center gap-5">
              <ProfilePhoto className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border border-[var(--border)] shrink-0" />
              <div>
                <p className="text-sm font-medium text-[var(--accent-text)]">
                  {PROFILE.role}
                </p>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.07] text-balance">
              {PROFILE.fullName}
            </h1>
            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[var(--muted)]">
              {PROFILE.intro}
            </p>
            <HeroActions className="mt-8" />
          </div>

          <div className="pt-6 border-t border-[var(--border)] text-xs text-[var(--muted)] flex flex-wrap items-center justify-between gap-3">
            <a
              href={PROFILE.emailHref}
              className="hover:text-[var(--ink)] underline underline-offset-4"
            >
              {PROFILE.email}
            </a>
            <span>{PROFILE.location}</span>
          </div>
        </aside>

        {/* Scrolling Right Project Showcase Half */}
        <main className="lg:w-[56%] xl:w-[58%] px-6 sm:px-10 lg:px-14 py-12 lg:py-16 space-y-16">
          <section id="projects" className="scroll-mt-16 space-y-14">
            {PROJECT_GROUPS.map((group) => (
              <div key={group.key}>
                <div className="pb-4 border-b border-[var(--border)] mb-7">
                  <h2 className="text-2xl font-bold tracking-tight">
                    {group.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {group.subtitle}
                  </p>
                </div>

                {group.key === 'web-design' ? (
                  <WebDesignGrid projects={group.projects} variant="split" />
                ) : (
                  <div className="space-y-8">
                    {group.projects.map((project) => (
                      <article
                        key={project.id}
                        className="border border-[var(--border)] bg-[var(--surface)] rounded-2xl overflow-hidden"
                      >
                        <ProjectVisual
                          project={project}
                          className="aspect-[16/9] w-full"
                          roundedClass="rounded-none"
                          borderClass="border-b border-[var(--border)]"
                        />
                        <div className="p-6 sm:p-7">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                              {project.title}
                            </h3>
                            {project.domain && (
                              <span className="text-xs text-[var(--muted)]">
                                {project.domain}
                              </span>
                            )}
                          </div>
                          <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">
                            {project.description}
                          </p>
                          <StackText stack={project.stack} className="mt-4" />
                          <div className="mt-5">
                            <ProjectActions project={project} />
                          </div>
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
            className="scroll-mt-16 pt-12 border-t border-[var(--border)]"
          >
            <h2 className="text-2xl font-bold tracking-tight mb-5">Skills</h2>
            <SkillsPlain skills={SKILLS} itemClassName="rounded-lg" />
          </section>

          {/* Contact */}
          <section
            id="contact"
            className="scroll-mt-16 pt-12 border-t border-[var(--border)] pb-8"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Contact
            </h2>
            <p className="mt-3 text-[15px] text-[var(--muted)] max-w-xl leading-relaxed">
              {PROFILE.contactNote}
            </p>
            <div className="mt-6">
              <ContactLinksRow />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
