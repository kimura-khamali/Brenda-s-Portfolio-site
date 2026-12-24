import React from 'react';
import {
  ALL_PROJECTS,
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

export function SidebarDesign() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-jakarta">
      <MobileAnchorNav className="sticky top-0 z-30" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Sticky Left Rail */}
        <aside
          id="home"
          className="scroll-mt-16 lg:col-span-4 xl:col-span-3 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-8"
        >
          <div>
            <ProfilePhoto className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[var(--border)]" />
            <h1 className="mt-5 text-2xl font-bold tracking-tight text-[var(--ink)] leading-tight">
              {PROFILE.fullName}
            </h1>
            <p className="mt-1 text-sm font-medium text-[var(--accent-text)]">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              {PROFILE.intro}
            </p>

            <nav
              aria-label="Sidebar navigation"
              className="hidden lg:flex flex-col gap-1 mt-8 border-t border-[var(--border)] pt-6"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-1.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] hover:translate-x-1 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <HeroActions variant="default" className="gap-2" />
            <p className="text-xs text-[var(--muted)] break-all">
              {PROFILE.email}
            </p>
          </div>
        </aside>

        {/* Right Scrolling Case Studies Column */}
        <main className="lg:col-span-8 xl:col-span-9 px-5 sm:px-10 lg:px-14 py-12 lg:py-16">
          <section id="projects" className="scroll-mt-16">
            <div className="pb-6 border-b border-[var(--border)] flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-3xl font-bold tracking-tight">Case Studies</h2>
              <p className="text-sm text-[var(--muted)] tabular-nums">
                {ALL_PROJECTS.length} selected works
              </p>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {(() => {
                let counter = 0;
                return PROJECT_GROUPS.map((group) => (
                  <div key={group.key} className="py-10">
                    <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-text)] mb-6">
                      {group.title}
                    </h3>
                    {group.key === 'web-design' ? (
                      <WebDesignGrid
                        projects={group.projects}
                        variant="sidebar"
                      />
                    ) : (
                      <div className="space-y-10">
                        {group.projects.map((project) => {
                          counter += 1;
                          const num = String(counter).padStart(2, '0');
                          return (
                            <article
                              key={project.id}
                              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-10 border-b last:border-b-0 border-[var(--border)]"
                            >
                              <div className="md:col-span-2">
                                <span className="font-mono-dev text-2xl sm:text-3xl font-semibold tabular-nums text-[var(--muted)]">
                                  {num}
                                </span>
                              </div>
                              <div className="md:col-span-10 space-y-4">
                                <ProjectVisual
                                  project={project}
                                  className="aspect-[16/9] w-full max-w-2xl"
                                  roundedClass="rounded-lg"
                                />
                                <div>
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <h4 className="text-xl sm:text-2xl font-bold tracking-tight">
                                      {project.title}
                                    </h4>
                                    {project.domain && (
                                      <span className="text-xs text-[var(--muted)]">
                                        {project.domain}
                                      </span>
                                    )}
                                  </div>
                                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)] max-w-2xl">
                                    {project.description}
                                  </p>
                                  <StackText
                                    stack={project.stack}
                                    className="mt-3"
                                  />
                                  <div className="mt-4">
                                    <ProjectActions project={project} />
                                  </div>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ));
              })()}
            </div>
          </section>

          {/* Skills */}
          <section
            id="skills"
            className="scroll-mt-16 py-14 border-t border-[var(--border)]"
          >
            <h2 className="text-2xl font-bold tracking-tight mb-5">Skills</h2>
            <SkillsPlain skills={SKILLS} itemClassName="rounded-md" />
          </section>

          {/* Contact */}
          <section
            id="contact"
            className="scroll-mt-16 py-14 border-t border-[var(--border)]"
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

          <footer className="pt-8 border-t border-[var(--border)] text-xs text-[var(--muted)]">
            {PROFILE.fullName} · {PROFILE.role} · {PROFILE.location}
          </footer>
        </main>
      </div>
    </div>
  );
}
