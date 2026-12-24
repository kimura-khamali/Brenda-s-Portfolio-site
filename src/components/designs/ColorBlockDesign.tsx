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

export function ColorBlockDesign() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-jakarta">
      <TopNav
        borderClassName="border-b-2 border-[var(--ink)]"
        brandClassName="font-extrabold tracking-tight text-lg"
        ctaClassName="rounded-none font-bold"
      />
      <MobileAnchorNav />

      <main>
        {/* Full-bleed Accent Colour-Block Hero */}
        <section
          id="home"
          className="scroll-mt-16 bg-[var(--accent)] text-[var(--accent-ink)]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold tracking-wide opacity-90">
                {PROFILE.role} · {PROFILE.location}
              </p>
              <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.03] text-balance">
                {PROFILE.fullName}
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-relaxed max-w-2xl opacity-95">
                {PROFILE.intro}
              </p>
              <HeroActions variant="block" invert className="mt-8" />
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <ProfilePhoto className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 border-4 border-current" />
            </div>
          </div>
        </section>

        {/* Projects in Alternating Full-Bleed Blocks */}
        <section id="projects" className="scroll-mt-16">
          {PROJECT_GROUPS.map((group, idx) => {
            const bgCls =
              idx % 2 === 0 ? 'bg-[var(--bg)]' : 'bg-[var(--surface)]';
            return (
              <div
                key={group.key}
                className={`${bgCls} border-b border-[var(--border)]`}
              >
                <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b-2 border-[var(--ink)]">
                    <div>
                      <p className="text-xs font-extrabold text-[var(--accent-text)]">
                        Section 0{idx + 1}
                      </p>
                      <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight">
                        {group.title}
                      </h2>
                    </div>
                    <p className="text-sm text-[var(--muted)] max-w-md">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="mt-10">
                    {group.key === 'web-design' ? (
                      <WebDesignGrid
                        projects={group.projects}
                        variant="block"
                      />
                    ) : (
                      <div
                        className={`grid grid-cols-1 gap-8 ${
                          group.projects.length === 2
                            ? 'md:grid-cols-2'
                            : 'md:grid-cols-2 lg:grid-cols-3'
                        }`}
                      >
                        {group.projects.map((project) => (
                          <article
                            key={project.id}
                            className="flex flex-col bg-[var(--bg)] border-2 border-[var(--ink)]"
                          >
                            <ProjectVisual
                              project={project}
                              className="aspect-[16/10] w-full"
                              roundedClass="rounded-none"
                              borderClass="border-b-2 border-[var(--ink)]"
                            />
                            <div className="p-6 flex-1 flex flex-col">
                              <h3 className="text-xl font-extrabold tracking-tight">
                                {project.title}
                              </h3>
                              {project.domain && (
                                <p className="text-xs font-semibold text-[var(--accent-text)] mt-1">
                                  {project.domain}
                                </p>
                              )}
                              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] flex-1">
                                {project.description}
                              </p>
                              <StackText stack={project.stack} className="mt-4" />
                              <div className="mt-5">
                                <ProjectActions project={project} variant="block" />
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Skills Inverted Ink Block */}
        <section
          id="skills"
          className="scroll-mt-16 bg-[var(--ink)] text-[var(--bg)]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Skills
            </h2>
            <p className="mt-2 text-sm opacity-80">
              Technologies, platforms, and data tools I work with.
            </p>
            <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="px-3 py-3 text-center text-sm font-bold border border-current/30"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact Full-Bleed Accent Block */}
        <section
          id="contact"
          className="scroll-mt-16 bg-[var(--accent)] text-[var(--accent-ink)]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
              Get in touch
            </h2>
            <p className="mt-4 text-base sm:text-lg max-w-2xl opacity-95 leading-relaxed">
              {PROFILE.contactNote}
            </p>
            <div className="mt-8">
              <ContactLinksRow invert />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter className="bg-[var(--bg)]" />
    </div>
  );
}
