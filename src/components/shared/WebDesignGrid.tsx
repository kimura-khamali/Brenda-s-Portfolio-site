import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Project } from '../../data/portfolio';
import { ProjectActions, ProjectVisual } from './PortfolioElements';

export type WebDesignVariant =
  | 'minimal'
  | 'mono'
  | 'bento'
  | 'editorial'
  | 'sidebar'
  | 'block'
  | 'glass'
  | 'brutal'
  | 'timeline'
  | 'split';

interface WebDesignGridProps {
  projects: Project[];
  variant: WebDesignVariant;
  initialCount?: number;
}

export function WebDesignGrid({
  projects,
  variant,
  initialCount = 4,
}: WebDesignGridProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, initialCount);
  const remainingCount = Math.max(0, projects.length - initialCount);

  const gridCols =
    variant === 'sidebar' || variant === 'split'
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
      : 'grid grid-cols-1 sm:grid-cols-2 gap-6';

  const cardClass = (() => {
    switch (variant) {
      case 'minimal':
        return 'flex flex-col bg-[var(--bg)] border border-[var(--border)] rounded-lg overflow-hidden';
      case 'mono':
        return 'flex flex-col bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors';
      case 'bento':
        return 'flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5';
      case 'editorial':
        return 'flex flex-col pt-5 border-t border-[var(--ink)]';
      case 'sidebar':
        return 'flex flex-col bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden';
      case 'block':
        return 'flex flex-col bg-[var(--bg)] border-2 border-[var(--ink)]';
      case 'glass':
        return 'flex flex-col glass-surface rounded-3xl p-4 sm:p-5 transition-transform duration-200 hover:-translate-y-0.5';
      case 'brutal':
        return 'flex flex-col brutal-box bg-[var(--surface)] transition-transform duration-150 hover:-translate-y-1';
      case 'timeline':
        return 'flex flex-col bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden';
      case 'split':
        return 'flex flex-col bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden';
    }
  })();

  const imgRounded = (() => {
    switch (variant) {
      case 'bento':
        return 'rounded-xl';
      case 'glass':
        return 'rounded-2xl';
      case 'mono':
      case 'editorial':
      case 'block':
      case 'brutal':
        return 'rounded-none';
      default:
        return 'rounded-none';
    }
  })();

  const imgBorder = (() => {
    switch (variant) {
      case 'bento':
        return 'border border-[var(--border)]';
      case 'glass':
        return 'border border-[var(--border)]/70';
      case 'editorial':
        return 'border border-[var(--border)]';
      case 'block':
        return 'border-b-2 border-[var(--ink)]';
      case 'brutal':
        return 'border-b-[2.5px] border-[var(--ink)]';
      default:
        return 'border-b border-[var(--border)]';
    }
  })();

  const bodyPadding =
    variant === 'bento' || variant === 'glass'
      ? 'pt-4 flex-1 flex flex-col'
      : variant === 'editorial'
      ? 'pt-4 flex-1 flex flex-col'
      : 'p-5 sm:p-6 flex-1 flex flex-col';

  const titleClass = (() => {
    switch (variant) {
      case 'editorial':
      case 'timeline':
        return 'font-fraunces text-xl font-semibold tracking-tight text-[var(--ink)]';
      case 'brutal':
      case 'block':
        return 'text-xl font-extrabold tracking-tight text-[var(--ink)]';
      case 'mono':
        return 'text-lg font-semibold tracking-tight text-[var(--ink)]';
      default:
        return 'text-lg sm:text-xl font-bold tracking-tight text-[var(--ink)]';
    }
  })();

  const actionVariant: 'default' | 'mono' | 'brutal' | 'block' | 'minimal' =
    variant === 'mono'
      ? 'mono'
      : variant === 'brutal'
      ? 'brutal'
      : variant === 'block'
      ? 'block'
      : variant === 'minimal' || variant === 'editorial'
      ? 'minimal'
      : 'default';

  const toggleBtnClass = (() => {
    const base =
      'inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors min-h-[42px]';
    if (variant === 'brutal') {
      return `${base} px-5 py-2.5 bg-[var(--accent)] text-[var(--accent-ink)] brutal-btn font-bold`;
    }
    if (variant === 'mono') {
      return `${base} font-mono-dev text-xs px-5 py-2.5 bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] hover:border-[var(--accent)]`;
    }
    if (variant === 'block') {
      return `${base} px-6 py-3 bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 font-bold`;
    }
    if (variant === 'glass') {
      return `${base} px-5 py-2.5 rounded-full glass-surface text-[var(--ink)] hover:border-[var(--accent)]`;
    }
    if (variant === 'editorial') {
      return `${base} px-5 py-2.5 border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--surface)]`;
    }
    return `${base} px-5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]`;
  })();

  return (
    <div>
      <div className={gridCols}>
        {visible.map((project) => (
          <article key={project.id} className={cardClass}>
            <ProjectVisual
              project={project}
              className="aspect-[16/10] w-full"
              roundedClass={imgRounded}
              borderClass={imgBorder}
              mono={variant === 'mono'}
            />
            <div className={bodyPadding}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className={titleClass}>{project.title}</h4>
                <span
                  className={`text-xs font-medium text-[var(--accent-text)] whitespace-nowrap ${
                    variant === 'mono' ? 'font-mono-dev' : ''
                  }`}
                >
                  Squarespace
                </span>
              </div>
              {project.domain && (
                <p
                  className={`mt-0.5 text-xs text-[var(--muted)] ${
                    variant === 'mono' ? 'font-mono-dev' : ''
                  }`}
                >
                  {project.domain}
                </p>
              )}
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)] flex-1">
                {project.description}
              </p>
              <div className="mt-5">
                <ProjectActions project={project} variant={actionVariant} />
              </div>
            </div>
          </article>
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="mt-8 flex items-center justify-between sm:justify-start gap-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className={toggleBtnClass}
          >
            <span>
              {expanded
                ? 'Show fewer'
                : `Show all (${projects.length})`}
            </span>
            {expanded ? (
              <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          {!expanded && (
            <span className="text-xs text-[var(--muted)] tabular-nums">
              Showing {initialCount} of {projects.length} sites
            </span>
          )}
        </div>
      )}
    </div>
  );
}
