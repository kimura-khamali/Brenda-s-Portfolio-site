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
  SkillsPlain,
  StackText,
  TopNav,
} from '../shared/PortfolioElements';
import { WebDesignGrid } from '../shared/WebDesignGrid';

export function TimelineDesign() {
  const groupLabels = new Map(PROJECT_GROUPS.map((g) => [g.key, g.title]));
  const timelineProjects = ALL_PROJECTS.filter((p) => p.group !== 'web-design');
  const webDesignGroup = PROJECT_GROUPS.find((g) => g.key === 'web-design');

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-dm">
      <TopNav
        brandClassName="font-fraunces text-lg tracking-tight"
        ctaClassName="rounded-md"
      />
      <MobileAnchorNav />

      <main className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Intro Header */}
        <section
          id="home"
          className="scroll-mt-20 py-14 sm:py-20 text-center flex flex-col items-center border-b border-[var(--border)]"
        >
          <ProfilePhoto className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[var(--accent)]" />
          <p className="mt-5 text-sm font-medium text-[var(--accent-text)]">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1 className="mt-2 font-fraunces text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-balance">
            {PROFILE.fullName}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-2xl">
            {PROFILE.intro}
          </p>
          <HeroActions className="mt-8 justify-center" />
        </section>

        {/* Vertical Timeline Spine */}
        <section id="projects" className="scroll-mt-20 py-16 sm:py-20">
          <div className="text-center mb-14">
            <h2 className="font-fraunces text-3xl sm:text-4xl font-semibold tracking-tight">
              Project Timeline
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Software builds, client Squarespace websites, and data tracking work
            </p>
          </div>

          <div className="relative">
            {/* Vertical Spine Line */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-px w-px bg-[var(--border)]"
            />

            <div className="space-y-12 sm:space-y-16">
              {timelineProjects.map((project, index) => {
                const isLeft = index % 2 === 0;
                const stepNum = String(index + 1).padStart(2, '0');
                return (
                  <article
                    key={project.id}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start pl-12 md:pl-0"
                  >
                    {/* Spine Node */}
                    <div
                      aria-hidden="true"
                      className="absolute left-4 md:left-1/2 -translate-x-1/2 top-1 w-8 h-8 rounded-full bg-[var(--bg)] border-2 border-[var(--accent)] flex items-center justify-center font-mono-dev text-[11px] font-bold text-[var(--accent-text)] tabular-nums"
                    >
                      {stepNum}
                    </div>

                    {/* Visual Column */}
                    <div
                      className={
                        isLeft
                          ? 'md:order-1 md:pr-8'
                          : 'md:order-2 md:pl-8'
                      }
                    >
                      <ProjectVisual
                        project={project}
                        className="aspect-[16/10] w-full"
                        roundedClass="rounded-xl"
                      />
                    </div>

                    {/* Details Column */}
                    <div
                      className={`bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 ${
                        isLeft
                          ? 'md:order-2 md:ml-4'
                          : 'md:order-1 md:mr-4 md:text-right'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[var(--accent-text)]">
                        {groupLabels.get(project.group)}
                      </p>
                      <h3 className="mt-1.5 font-fraunces text-2xl font-semibold tracking-tight">
                        {project.title}
                      </h3>
                      {project.domain && (
                        <p className="text-xs text-[var(--muted)] mt-1">
                          {project.domain}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                        {project.description}
                      </p>
                      <StackText
                        stack={project.stack}
                        className="mt-4"
                      />
                      <div
                        className={`mt-5 flex ${
                          isLeft ? 'justify-start' : 'justify-start md:justify-end'
                        }`}
                      >
                        <ProjectActions project={project} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {webDesignGroup && (
            <div className="mt-20 pt-14 border-t border-[var(--border)]">
              <div className="text-center mb-10">
                <h3 className="font-fraunces text-2xl sm:text-3xl font-semibold tracking-tight">
                  {webDesignGroup.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {webDesignGroup.subtitle}
                </p>
              </div>
              <WebDesignGrid
                projects={webDesignGroup.projects}
                variant="timeline"
              />
            </div>
          )}
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="scroll-mt-20 py-14 border-t border-[var(--border)]"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-fraunces text-3xl font-semibold tracking-tight">
              Skills
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              The tools and technologies behind these projects.
            </p>
            <SkillsPlain
              skills={SKILLS}
              className="mt-7 justify-center"
              itemClassName="rounded-md"
            />
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 border-t border-[var(--border)] text-center flex flex-col items-center"
        >
          <h2 className="font-fraunces text-3xl sm:text-4xl font-semibold tracking-tight">
            Contact
          </h2>
          <p className="mt-3 text-[15px] text-[var(--muted)] max-w-xl leading-relaxed">
            {PROFILE.contactNote}
          </p>
          <div className="mt-7 flex justify-center">
            <ContactLinksRow />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
