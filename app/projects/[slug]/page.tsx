import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  ImageIcon,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found — Aditya Jadhav" };
  }

  return {
    title: `${project.title} — Case Study | Aditya Jadhav`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const isDraftTeam = project.roleNeedsConfirmation;
  const hasRealGallery = project.screenshotSlots.some((slot) => Boolean(slot.src));

  const doneModules = project.overviewPoints.filter(
    (point) => point.moduleStatus === "done"
  );
  const plannedModules = project.overviewPoints.filter(
    (point) => point.moduleStatus === "planned"
  );

  return (
    <article className="bg-[var(--bg-void)]">
      {/* Case-study header matching reference/04-projects.png */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-void)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-lime)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to projects</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="text-[var(--accent-lime)]">
              <span aria-hidden="true">{"// "}</span>
              {project.teamLabel}
            </span>
            {isDraftTeam ? (
              <span className="rounded-full border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-2.5 py-0.5 text-[11px] text-[var(--status-amber)]">
                Draft &middot; needs confirmation
              </span>
            ) : (
              <span className="rounded-full border border-[var(--accent-lime-border)] bg-[var(--accent-lime-dim)] px-2.5 py-0.5 text-[11px] text-[var(--accent-lime)]">
                {project.role}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.summary}
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 text-sm font-semibold text-[#080909] transition-colors hover:bg-[var(--accent-lime-hover)]"
              >
                <span>View GitHub Repo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-full border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-4 py-2 font-mono text-xs text-[var(--status-amber)]">
                Team repository link withheld pending confirmation
              </span>
            )}
          </div>

          {/* 5-column metadata bar (stacks cleanly on mobile) */}
          <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-5">
            <div className="bg-[var(--bg-surface)] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Type
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {project.teamLabel}
              </dd>
            </div>

            <div className="bg-[var(--bg-surface)] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Timeline
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {project.year}
              </dd>
            </div>

            <div className="bg-[var(--bg-surface)] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Ownership
              </dt>
              <dd
                className={`mt-1 text-sm font-medium ${
                  isDraftTeam
                    ? "text-[var(--status-amber)]"
                    : "text-[var(--accent-lime)]"
                }`}
              >
                {project.role}
              </dd>
            </div>

            <div className="bg-[var(--bg-surface)] p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Status
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {project.status}
              </dd>
            </div>

            <div className="bg-[var(--bg-surface)] p-4 sm:col-span-2 lg:col-span-1">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Primary Stack
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {project.stack.length > 0
                  ? project.stack.slice(0, 3).join(" · ")
                  : "Not specified yet"}
              </dd>
            </div>
          </dl>

          {/* Hero cover image or placeholder screenshot frame */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:p-6">
            {project.coverImage ? (
              <div
                style={
                  project.coverImage.aspectRatio
                    ? { aspectRatio: project.coverImage.aspectRatio }
                    : undefined
                }
                className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] ${
                  project.coverImage.aspectRatio ? "" : "aspect-[16/9]"
                } ${
                  project.coverImage.fit === "contain"
                    ? "bg-[#eef4fb]"
                    : "bg-[var(--bg-void)]"
                }`}
              >
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1152px) 92vw, 1080px"
                  quality={project.coverImage.quality ?? 75}
                  priority
                  className={
                    project.coverImage.fit === "contain"
                      ? "object-contain p-2 sm:p-4"
                      : "object-cover object-center"
                  }
                />
              </div>
            ) : (
              <div className="bg-arch-grid relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-void)] p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    <ImageIcon
                      className="h-3.5 w-3.5 text-[var(--accent-lime)]"
                      aria-hidden="true"
                    />
                    Screenshot placeholder
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {project.index} / 0{PROJECTS.length}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="my-auto grid grid-cols-1 gap-3 py-6 sm:grid-cols-3 sm:gap-4"
                >
                  <div className="flex flex-col gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)]/75 p-4 sm:col-span-2">
                    <div className="h-2.5 w-1/3 rounded-full bg-[var(--accent-lime)]/45" />
                    <div className="h-2 w-3/4 rounded-full bg-white/10" />
                    <div className="mt-2 flex h-20 items-end gap-2 sm:h-28">
                      <span className="h-1/3 flex-1 rounded bg-white/10" />
                      <span className="h-2/3 flex-1 rounded bg-white/15" />
                      <span className="h-1/2 flex-1 rounded bg-[var(--accent-lime)]/30" />
                      <span className="h-full flex-1 rounded bg-[var(--accent-lime)]/55" />
                      <span className="h-3/5 flex-1 rounded bg-white/10" />
                      <span className="h-4/5 flex-1 rounded bg-white/15" />
                    </div>
                  </div>
                  <div className="hidden flex-col gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)]/75 p-4 sm:flex">
                    <div className="h-2.5 w-2/3 rounded-full bg-white/15" />
                    <div className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-void)]" />
                    <div className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-void)]" />
                    <div className="h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-void)]" />
                  </div>
                </div>

                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {project.previewLabel}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contributions / Modules & Tech Stack */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-wide text-[var(--accent-lime)]">
              <span aria-hidden="true">{"// "}</span>
              {isDraftTeam
                ? "draft contributions"
                : project.slug === "vivamate-ai"
                  ? "modules"
                  : "what i built"}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {isDraftTeam
                ? "Draft contributions (pending confirmation)"
                : project.slug === "vivamate-ai"
                  ? "Completed and planned modules"
                  : "Scope & implementation"}
            </h2>

            {isDraftTeam && (
              <p className="mt-3 rounded-xl border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-4 py-3 text-sm leading-relaxed text-[var(--status-amber)]">
                These entries are drafts pending confirmation and are not yet
                listed as confirmed personal contributions.
              </p>
            )}

            {project.slug === "vivamate-ai" ? (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--accent-lime-border)] bg-[var(--bg-card)] p-5">
                  <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-lime)]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Done Modules
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-primary)]">
                    {doneModules.map((item) => (
                      <li
                        key={item.text}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5"
                      >
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5">
                  <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Planned Modules
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                    {plannedModules.map((item) => (
                      <li
                        key={item.text}
                        className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5"
                      >
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <ul className="mt-6 space-y-3">
                {project.overviewPoints.map((point) => (
                  <li
                    key={point.text}
                    className={`flex flex-col gap-2 rounded-xl border p-4 sm:p-5 ${
                      point.needsConfirmation
                        ? "border-[var(--status-amber-border)]/70 bg-[var(--bg-card)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-card)]"
                    }`}
                  >
                    {point.needsConfirmation && (
                      <div>
                        <span className="inline-flex rounded-full border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--status-amber)]">
                          Draft &middot; needs confirmation
                        </span>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-[15px]">
                      {point.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Stack sidebar */}
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Technologies
              </p>
              {project.stack.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  Technology stack details have not been added yet.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Screenshot Gallery */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--bg-void)] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-xs tracking-wide text-[var(--accent-lime)]">
            <span aria-hidden="true">{"// "}</span>
            gallery
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {hasRealGallery ? "Project screenshots" : "Screenshot placeholders"}
          </h2>

          <div
            className={`mt-8 grid grid-cols-1 gap-5 ${
              project.screenshotSlots.length === 4
                ? "md:grid-cols-2 lg:gap-6"
                : "md:grid-cols-3"
            }`}
          >
            {project.screenshotSlots.map((slot, idx) => (
              <figure
                key={slot.label}
                className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)]"
              >
                {slot.src ? (
                  <a
                    href={slot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size screenshot: ${slot.label}`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  >
                    <Image
                      src={slot.src}
                      alt={slot.alt ?? slot.label}
                      fill
                      sizes={
                        project.screenshotSlots.length === 4
                          ? "(max-width: 768px) 100vw, 50vw"
                          : "(max-width: 768px) 100vw, 33vw"
                      }
                      quality={slot.quality ?? 75}
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
                ) : (
                  <div className="bg-arch-grid flex aspect-[16/10] flex-col items-center justify-center gap-2 border-b border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 text-center">
                    <ImageIcon
                      className="h-5 w-5 text-[var(--accent-lime)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Slot 0{idx + 1} &middot; Placeholder
                    </span>
                  </div>
                )}
                <figcaption className="flex flex-col gap-2 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {slot.label}
                    </p>
                    {slot.src && (
                      <a
                        href={slot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--accent-lime)] transition-colors hover:text-[var(--accent-lime-hover)]"
                      >
                        <span>Full size</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {slot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Next project navigation */}
      <section className="bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Next case study
            </p>
            <p className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {nextProject.title}
            </p>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
          >
            <span>Open {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
