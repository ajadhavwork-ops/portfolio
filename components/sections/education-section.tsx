"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EDUCATION } from "@/data/portfolio";

export function EducationSection() {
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
      id="education"
      aria-labelledby="education-heading"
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
              education
            </p>
            <h2
              id="education-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
            >
              Academic ledger.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Degree, diploma, and secondary education records.
          </p>
        </motion.div>

        <ol className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {EDUCATION.map((item, idx) => {
            const indexLabel = `0${idx + 1}`;
            const rowReveal = prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: {
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1] as const,
                  },
                };

            return (
              <motion.li
                key={item.institution}
                {...rowReveal}
                className="grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-white/[0.015] sm:py-8 md:grid-cols-12 md:items-center md:gap-6"
              >
                <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-1">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-lime)]">
                    {indexLabel}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {item.period}
                  </span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {item.degree}
                  </p>
                </div>

                <div className="flex md:col-span-3 md:justify-end">
                  <span className="inline-flex rounded-full border border-[var(--accent-lime-border)] bg-[var(--accent-lime-dim)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-lime)]">
                    {item.detail}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
