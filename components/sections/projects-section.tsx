"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  const headerReveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-void)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          {...headerReveal}
          className="mb-12 flex flex-col justify-between gap-5 sm:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-wide text-[var(--accent-lime)] sm:text-[13px]">
              <span aria-hidden="true">{"// "}</span>
              projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
            >
              Selected builds &amp; case studies.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Team-project contributions are explicitly marked{" "}
            <span className="font-mono text-xs text-[var(--status-amber)]">
              Draft &middot; needs confirmation
            </span>{" "}
            until final ownership is verified. Screenshots use placeholders for
            now.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featuredWide={PROJECTS.length % 2 === 1 && index === PROJECTS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
