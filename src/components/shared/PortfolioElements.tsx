import React, { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { NAV_LINKS, PROFILE, type Project } from '../../data/portfolio';

export function ProfilePhoto({
  className = '',
  imgClassName = '',
}: {
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] font-semibold text-3xl select-none ${className}`}
        role="img"
        aria-label={PROFILE.photoAlt}
      >
        BK
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[var(--surface)] ${className}`}>
      <img
        src={PROFILE.photo}
        alt={PROFILE.photoAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover object-[50%_20%] ${imgClassName}`}
      />
    </div>
  );
}

export function ProjectVisual({
  project,
  className = '',
  roundedClass = 'rounded-lg',
  borderClass = 'border border-[var(--border)]',
  mono = false,
}: {
  project: Project;
  className?: string;
  roundedClass?: string;
  borderClass?: string;
  mono?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (project.image && !failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[var(--surface)] ${roundedClass} ${borderClass} ${className}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  const isPlainGrey = project.group === 'web-design';

  return (
    <div
      className={`flex flex-col items-center justify-center text-center px-6 py-8 ${
        isPlainGrey
          ? 'bg-[var(--placeholder-bg)] text-[var(--placeholder-ink)]'
          : 'bg-[var(--surface)] text-[var(--ink)]'
      } ${roundedClass} ${borderClass} ${className}`}
    >
      <p
        className={`text-lg sm:text-xl font-semibold tracking-tight text-balance ${
          isPlainGrey ? 'text-[var(--placeholder-ink)]' : 'text-[var(--ink)]'
        } ${mono ? 'font-mono-dev text-base' : ''}`}
      >
        {project.title}
      </p>
      {project.domain && (
        <p
          className={`mt-1.5 text-xs ${
            isPlainGrey
              ? 'text-[var(--placeholder-ink)] opacity-80'
              : 'text-[var(--muted)]'
          }`}
        >
          {project.domain}
        </p>
      )}
      {project.metrics && project.metrics.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {project.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-xl font-bold tabular-nums text-[var(--ink)]">
                {m.value}
              </div>
              <div className="text-[11px] text-[var(--muted)]">{m.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectActions({
  project,
  variant = 'default',
}: {
  project: Project;
  variant?: 'default' | 'mono' | 'brutal' | 'block' | 'minimal';
}) {
  const isMono = variant === 'mono';
  const isBrutal = variant === 'brutal';
  const isMinimal = variant === 'minimal';

  if (project.group === 'data-seo') {
    return (
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
        <span
          className={`inline-flex items-center whitespace-nowrap shrink-0 text-[var(--accent-text)] ${
            isBrutal
              ? 'px-3 py-1.5 border-2 border-[var(--ink)] bg-[var(--surface)] text-[var(--ink)]'
              : isMono
              ? 'font-mono-dev px-2.5 py-1 border border-[var(--border)] bg-[var(--bg)]'
              : 'underline underline-offset-4 decoration-[var(--accent)]'
          }`}
        >
          {project.label || 'Case study'}
        </span>
      </div>
    );
  }

  if (project.group === 'web-design') {
    return (
      <div className="flex flex-wrap items-center gap-3">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass(variant, true)}
          >
            <span>Live site</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  // Software development: Live + Code
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass(variant, true)}
        >
          <span>Live</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      )}
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass(variant, false)}
        >
          <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Code</span>
        </a>
      )}
      {!isMinimal && !project.codeUrl && (
        <span className="text-xs text-[var(--muted)]">[TODO: Code link]</span>
      )}
    </div>
  );
}

function linkClass(
  variant: 'default' | 'mono' | 'brutal' | 'block' | 'minimal',
  primary: boolean
): string {
  const base =
    'inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

  if (variant === 'minimal') {
    return primary
      ? `${base} text-[var(--accent-text)] hover:text-[var(--ink)] underline underline-offset-4`
      : `${base} text-[var(--muted)] hover:text-[var(--ink)] underline underline-offset-4`;
  }

  if (variant === 'mono') {
    return primary
      ? `${base} font-mono-dev text-xs px-3.5 py-2 bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] border border-[var(--accent)]`
      : `${base} font-mono-dev text-xs px-3.5 py-2 bg-[var(--bg)] text-[var(--ink)] border border-[var(--border)] hover:border-[var(--accent)]`;
  }

  if (variant === 'brutal') {
    return primary
      ? `${base} px-4 py-2 bg-[var(--accent)] text-[var(--accent-ink)] brutal-btn font-bold`
      : `${base} px-4 py-2 bg-[var(--bg)] text-[var(--ink)] brutal-btn font-bold`;
  }

  if (variant === 'block') {
    return primary
      ? `${base} px-4 py-2.5 bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 font-semibold`
      : `${base} px-4 py-2.5 border-2 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--surface)] font-semibold`;
  }

  return primary
    ? `${base} px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]`
    : `${base} px-4 py-2 rounded-md border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface)]`;
}

export function HeroActions({
  variant = 'default',
  className = '',
  invert = false,
}: {
  variant?: 'default' | 'mono' | 'brutal' | 'block' | 'glass' | 'editorial';
  className?: string;
  invert?: boolean;
}) {
  const base =
    'inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 min-h-[42px]';

  let primaryCls = `${base} px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]`;
  let secondaryCls = `${base} px-4 py-2.5 rounded-lg border border-[var(--border)] text-[var(--ink)] bg-[var(--bg)] hover:bg-[var(--surface)]`;

  if (invert) {
    primaryCls = `${base} px-5 py-2.5 bg-[var(--bg)] text-[var(--ink)] hover:opacity-90 font-semibold`;
    secondaryCls = `${base} px-4 py-2.5 border border-current text-current hover:opacity-80 font-semibold`;
  } else if (variant === 'mono') {
    primaryCls = `${base} font-mono-dev text-xs px-5 py-2.5 bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]`;
    secondaryCls = `${base} font-mono-dev text-xs px-4 py-2.5 border border-[var(--border)] text-[var(--ink)] bg-[var(--surface)] hover:border-[var(--accent)]`;
  } else if (variant === 'brutal') {
    primaryCls = `${base} px-5 py-2.5 bg-[var(--accent)] text-[var(--accent-ink)] brutal-btn font-bold`;
    secondaryCls = `${base} px-4 py-2.5 bg-[var(--surface)] text-[var(--ink)] brutal-btn font-bold`;
  } else if (variant === 'block') {
    primaryCls = `${base} px-6 py-3 bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] font-bold`;
    secondaryCls = `${base} px-5 py-3 border-2 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--surface)] font-bold`;
  } else if (variant === 'glass') {
    primaryCls = `${base} px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]`;
    secondaryCls = `${base} px-4 py-2.5 rounded-full glass-surface text-[var(--ink)] hover:opacity-90`;
  } else if (variant === 'editorial') {
    primaryCls = `${base} px-5 py-2.5 bg-[var(--ink)] text-[var(--bg)] hover:opacity-90`;
    secondaryCls = `${base} px-4 py-2.5 border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--surface)]`;
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={PROFILE.cvUrl}
        download={PROFILE.cvFileName}
        className={primaryCls}
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Download CV</span>
      </a>
      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={secondaryCls}
      >
        <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>GitHub</span>
      </a>
      <a
        href={PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={secondaryCls}
      >
        <Linkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>LinkedIn</span>
      </a>
      <a href={PROFILE.emailHref} className={secondaryCls}>
        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Email</span>
      </a>
    </div>
  );
}

export function TopNav({
  className = '',
  brandClassName = '',
  linkClassName = '',
  ctaClassName = '',
  borderClassName = 'border-b border-[var(--border)]',
  sticky = true,
  brandLabel = PROFILE.shortName,
}: {
  className?: string;
  brandClassName?: string;
  linkClassName?: string;
  ctaClassName?: string;
  borderClassName?: string;
  sticky?: boolean;
  brandLabel?: string;
}) {
  return (
    <header
      className={`${
        sticky ? 'sticky top-0 z-30' : ''
      } ${borderClassName} bg-[var(--bg)]/95 backdrop-blur-sm ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 sm:gap-8">
        <a
          href="#home"
          className={`text-base sm:text-lg font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 ${brandClassName}`}
        >
          {brandLabel}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-6 text-sm"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline ${linkClassName}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={PROFILE.cvUrl}
          download={PROFILE.cvFileName}
          className={`px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] rounded-md ${ctaClassName}`}
        >
          Download CV
        </a>
      </div>
    </header>
  );
}

export function MobileAnchorNav({ className = '' }: { className?: string }) {
  return (
    <nav
      aria-label="Section navigation"
      className={`flex sm:hidden items-center gap-5 overflow-x-auto px-5 py-2.5 border-b border-[var(--border)] bg-[var(--bg)] text-sm ${className}`}
    >
      {NAV_LINKS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="text-[var(--muted)] hover:text-[var(--ink)] whitespace-nowrap shrink-0 font-medium"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function StackText({
  stack,
  mono = false,
  className = '',
}: {
  stack: string[];
  mono?: boolean;
  className?: string;
}) {
  if (stack.length === 0) return null;
  return (
    <p
      className={`text-xs text-[var(--muted)] ${
        mono ? 'font-mono-dev' : ''
      } ${className}`}
    >
      {stack.map((item, idx) => (
        <React.Fragment key={item}>
          <span>{item}</span>
          {idx < stack.length - 1 && (
            <span aria-hidden="true" className="mx-2 opacity-60">
              ·
            </span>
          )}
        </React.Fragment>
      ))}
    </p>
  );
}

export function SkillsPlain({
  skills,
  className = '',
  itemClassName = '',
}: {
  skills: string[];
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul
      className={`flex flex-wrap gap-2.5 ${className}`}
      aria-label="Skills"
    >
      {skills.map((skill) => (
        <li
          key={skill}
          className={`px-3.5 py-1.5 text-sm whitespace-nowrap bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] ${itemClassName}`}
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}

export function ContactLinksRow({
  invert = false,
  brutal = false,
  mono = false,
}: {
  invert?: boolean;
  brutal?: boolean;
  mono?: boolean;
}) {
  const linkCls = invert
    ? 'inline-flex items-center gap-2 text-sm font-semibold text-current underline underline-offset-4 hover:opacity-80 whitespace-nowrap'
    : brutal
    ? 'inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold bg-[var(--bg)] text-[var(--ink)] brutal-btn whitespace-nowrap'
    : mono
    ? 'inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-dev bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] hover:border-[var(--accent)] whitespace-nowrap transition-colors'
    : 'inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent-text)] underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--accent)] whitespace-nowrap transition-colors';

  return (
    <div className="flex flex-wrap items-center gap-5 sm:gap-7">
      <a href={PROFILE.emailHref} className={linkCls}>
        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{PROFILE.email}</span>
      </a>
      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>GitHub</span>
      </a>
      <a
        href={PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        <Linkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>LinkedIn</span>
      </a>
    </div>
  );
}

export function SiteFooter({
  className = '',
  textClassName = 'text-[var(--muted)]',
}: {
  className?: string;
  textClassName?: string;
}) {
  return (
    <footer className={`border-t border-[var(--border)] py-8 ${className}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <p className={textClassName}>
          {PROFILE.fullName} · {PROFILE.role} · {PROFILE.location}
        </p>
        <div className={`flex items-center gap-5 ${textClassName}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:opacity-80 underline-offset-4 hover:underline whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
