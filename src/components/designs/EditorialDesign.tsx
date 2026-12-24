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

export function EditorialDesign() {
  const leadProject = ALL_PROJECTS[0]; // Shawazi
  const otherSoftware = PROJECT_GROUPS[0].projects.slice(1);
  const webDesign = PROJECT_GROUPS[1].projects;
  const dataSeo = PROJECT_GROUPS[2].projects;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-dm">
      <TopNav
        borderClassName="border-b-2 border-[var(--ink)]"
        brandClassName="font-fraunces text-xl tracking-tight"
        ctaClassName="rounded-none bg-[var(--ink)] text-[var(--bg)] hover:opacity-90"
      />
      <MobileAnchorNav />

      <main className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Oversized Serif Masthead */}
        <section
          id="home"
          className="scroll-mt-20 pt-12 pb-14 sm:pt-20 sm:pb-20 border-b border-[var(--border)]"
        >
          <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1 className="mt-4 font-fraunces font-semibold tracking-tight leading-[1.02] text-[clamp(2.75rem,7vw,5.75rem)] text-balance">
            {PROFILE.fullName}
          </h1>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-stretch pt-8 border-t border-[var(--border)]">
            <div className="md:col-span-7 flex flex-col justify-between">
              <p className="font-editorial-serif text-lg sm:text-2xl leading-relaxed text-[var(--ink)]">
                {PROFILE.intro}
              </p>
              <HeroActions variant="editorial" className="mt-8" />
            </div>
            <div className="md:col-span-5">
              <ProfilePhoto className="w-full h-80 sm:h-96 md:h-full md:min-h-[320px] border border-[var(--border)]" />
            </div>
          </div>
        </section>

        {/* Full-Width Lead Project Spread */}
        <section id="projects" className="scroll-mt-20 py-14 sm:py-20">
          <p className="text-xs font-semibold text-[var(--accent-text)] mb-3">
            Lead Feature · Software Development
          </p>
          <article className="pb-14 border-b-2 border-[var(--ink)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <ProjectVisual
                  project={leadProject}
                  className="aspect-[16/9] w-full"
                  roundedClass="rounded-none"
                  borderClass="border border-[var(--ink)]"
                />
              </div>
              <div className="lg:col-span-5">
                <h2 className="font-fraunces text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                  {leadProject.title}
                </h2>
                <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[var(--muted)]">
                  {leadProject.description}
                </p>
                <StackText stack={leadProject.stack} className="mt-4" />
                <div className="mt-6">
                  <ProjectActions project={leadProject} variant="minimal" />
                </div>
              </div>
            </div>
          </article>

          {/* Two-Column Editorial Spread: Other Software */}
          <div className="py-14 border-b border-[var(--border)]">
            <h3 className="font-fraunces text-2xl sm:text-3xl font-semibold tracking-tight mb-8">
              Software Development
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
              {otherSoftware.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col pt-6 border-t border-[var(--ink)]"
                >
                  <ProjectVisual
                    project={project}
                    className="aspect-[16/10] w-full"
                    roundedClass="rounded-none"
                  />
                  <h4 className="mt-5 font-fraunces text-2xl font-semibold tracking-tight">
                    {project.title}
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)] flex-1">
                    {project.description}
                  </p>
                  <StackText stack={project.stack} className="mt-4" />
                  <div className="mt-4">
                    <ProjectActions project={project} variant="minimal" />
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Web Design (Squarespace) Spread */}
          <div className="py-14 border-b border-[var(--border)]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
              <h3 className="font-fraunces text-2xl sm:text-3xl font-semibold tracking-tight">
                Web Design (Squarespace)
              </h3>
              <p className="text-sm text-[var(--muted)]">
                Client websites and portfolios
              </p>
            </div>
            <WebDesignGrid projects={webDesign} variant="editorial" />
          </div>

          {/* Two-Column Spread: Data, SEO & MEL */}
          <div className="pt-14">
            <h3 className="font-fraunces text-2xl sm:text-3xl font-semibold tracking-tight mb-8">
              Data, SEO & MEL Case Studies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
              {dataSeo.map((project) => (
                <article
                  key={project.id}
                  className="p-6 sm:p-8 bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[var(--accent-text)]">
                      {project.label || 'Case study'}
                    </p>
                    <h4 className="mt-2 font-fraunces text-2xl font-semibold tracking-tight leading-snug">
                      {project.title}
                    </h4>
                    <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">
                      {project.description}
                    </p>
                  </div>
                  {project.metrics && (
                    <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap gap-8">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-fraunces text-2xl font-bold tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-xs text-[var(--muted)]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Index */}
        <section
          id="skills"
          className="scroll-mt-20 py-14 border-t-2 border-[var(--ink)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <h2 className="font-fraunces text-3xl font-semibold tracking-tight">
                Skills
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="font-editorial-serif text-lg sm:text-xl leading-loose text-[var(--ink)]">
                {SKILLS.join('  ·  ')}
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-[var(--border)]"
        >
          <h2 className="font-fraunces text-3xl sm:text-5xl font-semibold tracking-tight text-balance">
            Let us work together
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[var(--muted)] max-w-xl leading-relaxed">
            {PROFILE.contactNote}
          </p>
          <div className="mt-8">
            <ContactLinksRow />
          </div>
        </section>
      </main>

      <SiteFooter className="border-t-2 border-[var(--ink)]" />
    </div>
  );
}
