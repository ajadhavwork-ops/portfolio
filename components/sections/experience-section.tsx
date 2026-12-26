"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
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
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-void)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          {...headerReveal}
          className="mb-12 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-wide text-[var(--accent-lime)] sm:text-[13px]">
              <span aria-hidden="true">{"// "}</span>
              experience
            </p>
            <h2
              id="experience-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
            >
              Internship timeline.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Practical backend, frontend, and client-facing internship roles
            listed strictly from my resume.
          </p>
        </motion.div>

        {/* Vertical timeline */}
        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-[var(--border-strong)]"
          />

          <ol className="space-y-8 sm:space-y-10">
            {EXPERIENCE.map((item, idx) => {
              const isLatest = idx === 0;
              const entryReveal = prefersReducedMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.2 },
                    transition: {
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1] as const,
                    },
                  };

              return (
                <motion.li
                  key={`${item.company}-${item.role}`}
                  {...entryReveal}
                  className="relative pl-8 sm:pl-12"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 h-[15px] w-[15px] rounded-full border-2 ${
                      isLatest
                        ? "border-[var(--accent-lime)] bg-[var(--accent-lime)] ring-4 ring-[var(--accent-lime)]/20"
                        : "border-[var(--border-strong)] bg-[var(--bg-void)]"
                    }`}
                  />

                  <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-7">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                          {item.company}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--accent-lime)] sm:text-[15px]">
                          {item.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:justify-end">
                        <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-[var(--text-primary)]">
                          {item.period}
                        </span>
                        {item.meta && (
                          <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-1 text-[var(--text-secondary)]">
                            {item.meta}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-[var(--border-hairline)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-lime)]/80"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
