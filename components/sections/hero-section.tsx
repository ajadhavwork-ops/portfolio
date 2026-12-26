"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  GitBranch,
  ImageIcon,
} from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeProject = PROJECTS[activeIndex];
  const progressPercent =
    PROJECTS.length > 1 ? (activeIndex / (PROJECTS.length - 1)) * 100 : 0;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % PROJECTS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + PROJECTS.length) % PROJECTS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PROJECTS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      const target = document.getElementById(`hero-project-tab-${nextIndex}`);
      target?.focus();
    }
  };

  const enterTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="hero"
      aria-label="Introduction and featured project preview"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-void)]"
    >
      {/* Architectural grid + ambient radial depth */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-lime)]/[0.06] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-void)]"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-between gap-12 px-5 pb-12 pt-14 sm:px-8 sm:pt-18 lg:px-10 lg:pb-14 lg:pt-20">
        {/* Asymmetric headline + right intro & CTAs */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enterTransition}
            className="lg:col-span-8"
          >
            <p className="mb-5 font-mono text-xs tracking-wide text-[var(--accent-lime)] sm:text-[13px]">
              <span aria-hidden="true">{"// "}</span>
              {PROFILE.heroEyebrow}
            </p>
            <h1 className="text-[clamp(2.65rem,7.2vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)]">
              <span className="block">{PROFILE.heroHeadlineTop}</span>
              <span className="text-stroke-lime mt-1 block">
                {PROFILE.heroHeadlineBottom}
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex flex-col gap-6 lg:col-span-4 lg:pb-2"
          >
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {PROFILE.heroBio}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 text-sm font-semibold text-[#080909] transition-colors hover:bg-[var(--accent-lime-hover)]"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={PROFILE.instagramLabel}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
              >
                <InstagramIcon />
                <span>{PROFILE.instagramLabel}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Interactive showcase frame + bottom timeline scrubber */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex flex-col gap-6"
        >
          {/* Console / Showcase window */}
          <div
            role="tabpanel"
            id={`hero-project-panel-${activeIndex}`}
            aria-labelledby={`hero-project-tab-${activeIndex}`}
            className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)]"
          >
            {/* Window chrome */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--accent-lime)]/70" />
                <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                  preview://{activeProject.slug}
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                {activeProject.roleNeedsConfirmation ? (
                  <span className="rounded-full border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-2.5 py-0.5 text-[var(--status-amber)]">
                    Team · needs confirmation
                  </span>
                ) : (
                  <span className="rounded-full border border-[var(--accent-lime-border)] bg-[var(--accent-lime-dim)] px-2.5 py-0.5 text-[var(--accent-lime)]">
                    {activeProject.role}
                  </span>
                )}
              </div>
            </div>

            {/* Active project preview body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                }
                className="grid grid-cols-1 gap-6 p-5 sm:p-7 md:grid-cols-12 md:items-center md:gap-8"
              >
                {/* Project details */}
                <div className="flex flex-col gap-4 md:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-lime)]">
                    <span>{activeProject.category}</span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      /
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {activeProject.year}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                      {activeProject.title}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {activeProject.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-2 border-l border-[var(--border-hairline)] pl-3.5 text-sm text-[var(--text-secondary)]">
                    {activeProject.previewHighlights.map((highlight) => (
                      <li key={highlight} className="leading-snug">
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeProject.stack.length > 0 ? (
                      <>
                        {activeProject.stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                        {activeProject.stack.length > 6 && (
                          <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                            +{activeProject.stack.length - 6}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                        Stack details pending
                      </span>
                    )}
                  </div>
                </div>

                {/* Original placeholder wireframe visual */}
                <div className="md:col-span-6">
                  <div className="bg-arch-grid relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-void)] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                        <ImageIcon className="h-3 w-3 text-[var(--accent-lime)]" aria-hidden="true" />
                        Screenshot placeholder
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {activeProject.index} / 0{PROJECTS.length}
                      </span>
                    </div>

                    {/* Minimal original UI skeleton geometry */}
                    <div aria-hidden="true" className="my-auto grid grid-cols-3 gap-2.5 py-3">
                      <div className="col-span-2 flex flex-col gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)]/70 p-3">
                        <div className="h-2 w-1/3 rounded-full bg-[var(--accent-lime)]/45" />
                        <div className="h-2 w-4/5 rounded-full bg-white/10" />
                        <div className="mt-1 flex items-end gap-1.5 pt-2">
                          <span className="h-5 flex-1 rounded-sm bg-white/10" />
                          <span className="h-9 flex-1 rounded-sm bg-white/15" />
                          <span className="h-7 flex-1 rounded-sm bg-[var(--accent-lime)]/35" />
                          <span className="h-11 flex-1 rounded-sm bg-[var(--accent-lime)]/60" />
                          <span className="h-6 flex-1 rounded-sm bg-white/10" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)]/70 p-3">
                        <div className="h-2 w-2/3 rounded-full bg-white/15" />
                        <div className="h-6 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-void)]" />
                        <div className="h-6 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-void)]" />
                      </div>
                    </div>

                    <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {activeProject.previewLabel}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom metadata strip + interactive timeline scrubber */}
          <div className="mx-auto w-full max-w-5xl">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs">
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <GitBranch className="h-3.5 w-3.5 text-[var(--accent-lime)]" aria-hidden="true" />
                <span className="text-[var(--accent-lime)]">
                  {activeProject.index} / 0{PROJECTS.length}
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  &middot;
                </span>
                <span>{activeProject.branchTag}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[var(--text-muted)]">
                <span className="hidden sm:inline">
                  {activeProject.status} &middot; {activeProject.teamLabel}
                </span>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 text-[var(--accent-lime)] transition-colors hover:text-[var(--accent-lime-hover)]"
                >
                  <span>Projects below</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Scrubber rail — horizontally scrollable on narrow phones to prevent label collisions */}
            <div className="-mx-2 overflow-x-auto px-2 pb-1">
              <div className="relative min-w-[460px] pt-3 sm:min-w-0">
                {/* Background line inset to dot centers */}
                <div
                  aria-hidden="true"
                  className="absolute left-[7px] right-[7px] top-[18px] h-[2px] rounded-full bg-white/15"
                >
                  {/* Active progress line */}
                  <div
                    style={{ width: `${progressPercent}%` }}
                    className="h-full rounded-full bg-[var(--accent-lime)] transition-[width] duration-300"
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Featured projects preview switcher"
                  className="relative flex items-start justify-between gap-3"
                >
                  {PROJECTS.map((project, index) => {
                    const isActive = index === activeIndex;
                    const isPassed = index <= activeIndex;

                    return (
                      <button
                        key={project.slug}
                        id={`hero-project-tab-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`hero-project-panel-${index}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => setActiveIndex(index)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                        className={`group flex shrink-0 flex-col gap-2.5 whitespace-nowrap focus-visible:rounded-md ${
                          index === 0
                            ? "items-start text-left"
                            : index === PROJECTS.length - 1
                              ? "items-end text-right"
                              : "items-center text-center"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`relative flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 transition-transform ${
                            isActive
                              ? "scale-125 border-[var(--accent-lime)] bg-[var(--accent-lime)] ring-4 ring-[var(--accent-lime)]/20"
                              : isPassed
                                ? "border-[var(--accent-lime)] bg-[var(--accent-lime)]"
                                : "border-white/35 bg-[var(--bg-void)] group-hover:border-[var(--accent-lime)]"
                          }`}
                        />
                        <span
                          className={`font-mono text-[11px] leading-tight transition-colors sm:text-xs ${
                            isActive
                              ? "font-semibold text-[var(--accent-lime)]"
                              : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {project.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
