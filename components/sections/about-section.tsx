"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe, MapPin, Trophy, UserRound } from "lucide-react";
import { EXTRACURRICULAR, LANGUAGES, PROFILE } from "@/data/portfolio";

const ABOUT_FACTS = [
  {
    label: "B.E. Information Technology",
    value: "CGPA 8.05",
    subtext: "Mumbai University · 2024 – 2027 · No Active Backlogs",
  },
  {
    label: "Diploma in Information Technology",
    value: "86.08%",
    subtext: "Government Polytechnic Mumbai · 2021 – 2023",
  },
  {
    label: "Core Focus",
    value: "Full-Stack & AI/ML",
    subtext: "Web apps, REST APIs, ML & computer-vision projects",
  },
] as const;

const ATHLETICS_CHIPS = [
  "District-level Athletics",
  "Long Jump",
  "Discus Throw",
] as const;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait placeholder column */}
          <motion.div {...reveal} className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:mx-0 lg:max-w-none">
              <div
                role="img"
                aria-label="Portrait placeholder for Aditya Jadhav"
                className="bg-arch-grid relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-void)] p-5 sm:aspect-[4/5] sm:p-6"
              >
                {/* Corner registration ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[var(--accent-lime)]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[var(--accent-lime)]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[var(--accent-lime)]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[var(--accent-lime)]/60"
                />

                {/* Top placeholder badge */}
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 uppercase tracking-wider text-[var(--text-secondary)]">
                    <UserRound
                      className="h-3 w-3 text-[var(--accent-lime)]"
                      aria-hidden="true"
                    />
                    Portrait placeholder
                  </span>
                  <span className="text-[var(--text-muted)]">AJ</span>
                </div>

                {/* Centered architectural monogram */}
                <div
                  aria-hidden="true"
                  className="my-auto flex flex-col items-center justify-center gap-3 py-6"
                >
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[var(--accent-lime-border)] bg-[var(--accent-lime-dim)] sm:h-32 sm:w-32">
                    <span className="font-mono text-4xl font-bold tracking-tighter text-[var(--accent-lime)] sm:text-5xl">
                      AJ
                    </span>
                  </div>
                  <div className="h-px w-16 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>

                {/* Bottom location caption */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                    <MapPin
                      className="h-3 w-3 shrink-0 text-[var(--accent-lime)]"
                      aria-hidden="true"
                    />
                    {PROFILE.location}
                  </span>
                  <span>B.E. IT · 2024–2027</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial bio column */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: {
                    duration: 0.48,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1] as const,
                  },
                })}
            className="flex flex-col gap-7 lg:col-span-7"
          >
            <div>
              <p className="font-mono text-xs tracking-wide text-[var(--accent-lime)] sm:text-[13px]">
                <span aria-hidden="true">{"// "}</span>
                about
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
              >
                Full-stack development, applied AI/ML, and client communication.
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              <p>
                I&apos;m {PROFILE.name}, a final-year B.E. Information Technology
                student at A.C. Patil College of Engineering, Kharghar, Navi
                Mumbai (Mumbai University, 2024 – 2027, CGPA 8.05, no active
                backlogs), following a Diploma in Information Technology from
                Government Polytechnic Mumbai (2021 – 2023, 86.08%).
              </p>
              <p>
                I work with Python and JavaScript, with hands-on experience
                building full-stack web applications and AI/ML projects using
                Java, Spring Boot, Flask, and PostgreSQL. I also bring
                practical backend experience with Node.js, Express.js, and
                MongoDB, along with responsive front-end development using HTML,
                CSS, and JavaScript.
              </p>
              <p>
                Alongside engineering, my business development internship gave
                me client-facing experience — pitching services daily,
                converting multiple leads into paying clients, negotiating, and
                gathering requirements clearly.
              </p>
            </div>

            {/* Verified academic & focus strip */}
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-3">
              {ABOUT_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 bg-[var(--bg-card)] p-4 sm:p-5"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-lg font-bold tracking-tight text-[var(--accent-lime)] sm:text-xl">
                    {fact.value}
                  </dd>
                  <dd className="text-xs leading-snug text-[var(--text-secondary)]">
                    {fact.subtext}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Extracurricular athletics & languages chips */}
            <div className="grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]">
                  <Trophy
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-lime)]"
                    aria-hidden="true"
                  />
                  Athletics
                </h3>
                <ul className="flex flex-wrap gap-2" aria-label="Athletics">
                  {ATHLETICS_CHIPS.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {EXTRACURRICULAR[0]}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)]">
                  <Globe
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-lime)]"
                    aria-hidden="true"
                  />
                  Languages
                </h3>
                <ul className="flex flex-wrap gap-2" aria-label="Languages">
                  {LANGUAGES.map((lang) => (
                    <li
                      key={lang}
                      className="rounded-full border border-[var(--accent-lime-border)] bg-[var(--accent-lime-dim)] px-3 py-1 font-mono text-xs text-[var(--accent-lime)]"
                    >
                      {lang}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
