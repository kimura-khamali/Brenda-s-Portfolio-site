import React from 'react';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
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

export function BentoDesign() {
  const featured = ALL_PROJECTS[0]; // Shawazi
  const restSoftware = PROJECT_GROUPS[0].projects.slice(1);
  const webDesign = PROJECT_GROUPS[1].projects;
  const dataSeo = PROJECT_GROUPS[2].projects;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-jakarta">
      <TopNav ctaClassName="rounded-xl" />
      <MobileAnchorNav />

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {/* Bento Hero Grid */}
        <section
          id="home"
          className="scroll-mt-20 grid grid-cols-1 md:grid-cols-12 gap-4"
        >
          {/* Bio Tile */}
          <div className="md:col-span-7 lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[var(--accent-text)]">
                {PROFILE.role} · {PROFILE.location}
              </p>
              <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-balance">
                {PROFILE.fullName}
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted)]">
                {PROFILE.intro}
              </p>
            </div>
            <HeroActions variant="default" className="mt-7" />
          </div>

          {/* Photo Tile */}
          <div className="md:col-span-5 lg:col-span-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden min-h-[280px]">
            <ProfilePhoto className="w-full h-full min-h-[280px]" />
          </div>

          {/* Right Column Stack: CV & Quick Contact Tiles */}
          <div className="md:col-span-12 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFileName}
              className="rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] p-6 flex flex-col justify-between hover:bg-[var(--accent-hover)] transition-colors min-h-[140px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold opacity-90">Resume</span>
                <Download className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xl font-bold tracking-tight">Download CV</p>
                <p className="text-xs opacity-90 mt-1">PDF · {PROFILE.shortName}</p>
              </div>
            </a>

            <a
              href={PROFILE.emailHref}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between hover:border-[var(--accent)] transition-colors min-h-[140px]"
            >
              <div className="flex items-center justify-between text-[var(--muted)]">
                <span className="text-xs font-semibold">Direct email</span>
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold break-all text-[var(--ink)]">
                  {PROFILE.email}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)]">
                  Send message
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* Featured + Skills Bento Row */}
        <section
          id="projects"
          className="scroll-mt-20 mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4"
        >
          {/* Featured Project Tile */}
          <article className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[var(--accent-text)]">
                Featured · Software Development
              </p>
              <ProjectVisual
                project={featured}
                className="mt-4 aspect-[16/9] w-full"
                roundedClass="rounded-xl"
                borderClass="border border-[var(--border)] bg-[var(--bg)]"
              />
              <h2 className="mt-5 text-2xl font-bold tracking-tight">
                {featured.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {featured.description}
              </p>
              <StackText stack={featured.stack} className="mt-3" />
            </div>
            <div className="mt-5">
              <ProjectActions project={featured} />
            </div>
          </article>

          {/* Skills Bento Tile */}
          <section
            id="skills"
            className="scroll-mt-20 lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-[var(--accent-text)]">
                Stack & Tools
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight">
                Skills
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-xs text-[var(--muted)] tabular-nums">
              {SKILLS.length} core tools across fullstack development, Squarespace, SEO, and data tracking.
            </p>
          </section>
        </section>

        {/* Remaining Software Projects */}
        <div className="mt-10">
          <h3 className="text-lg font-bold tracking-tight mb-4">
            More Software Development
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {restSoftware.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between"
              >
                <div>
                  <ProjectVisual
                    project={project}
                    className="aspect-[16/9] w-full"
                    roundedClass="rounded-xl"
                    borderClass="border border-[var(--border)] bg-[var(--bg)]"
                  />
                  <h4 className="mt-5 text-xl font-bold tracking-tight">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                    {project.description}
                  </p>
                  <StackText stack={project.stack} className="mt-3" />
                </div>
                <div className="mt-5">
                  <ProjectActions project={project} />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Web Design (Squarespace) Bento */}
        <div className="mt-10">
          <h3 className="text-lg font-bold tracking-tight mb-4">
            Web Design (Squarespace)
          </h3>
          <WebDesignGrid projects={webDesign} variant="bento" />
        </div>

        {/* Data, SEO & MEL Bento */}
        <div className="mt-10">
          <h3 className="text-lg font-bold tracking-tight mb-4">
            Data, SEO & MEL
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dataSeo.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between"
              >
                <div>
                  <ProjectVisual
                    project={project}
                    className="min-h-[150px] w-full"
                    roundedClass="rounded-xl"
                    borderClass="border border-[var(--border)] bg-[var(--bg)]"
                  />
                  <h4 className="mt-5 text-lg font-bold tracking-tight">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="mt-5">
                  <ProjectActions project={project} />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Contact Tile */}
        <section
          id="contact"
          className="scroll-mt-20 mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Contact
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-[var(--muted)] max-w-xl">
                {PROFILE.contactNote}
              </p>
            </div>
            <ContactLinksRow />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
