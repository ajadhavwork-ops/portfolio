"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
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
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          {...headerReveal}
          className="mb-12 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-wide text-[var(--accent-lime)] sm:text-[13px]">
              <span aria-hidden="true">{"// "}</span>
              skills
            </p>
            <h2
              id="skills-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
            >
              Tools &amp; technical foundations.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Grouped strictly by the technical skills listed on my resume across
            full-stack development, AI/ML, databases, and engineering concepts.
          </p>
        </motion.div>

        <ol className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {SKILL_GROUPS.map((group, idx) => {
            const rowReveal = prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: {
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1] as const,
                  },
                };

            return (
              <motion.li
                key={group.index}
                {...rowReveal}
                className="grid grid-cols-1 gap-5 py-7 transition-colors hover:bg-white/[0.015] sm:py-8 md:grid-cols-12 md:items-start md:gap-8 lg:py-9"
              >
                <div className="md:col-span-5">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-lime)]">
                    {group.index}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl lg:text-[26px]">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-4 md:col-span-7">
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {group.description}
                  </p>
                  <ul
                    aria-label={group.title}
                    className="flex flex-wrap gap-2"
                  >
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
