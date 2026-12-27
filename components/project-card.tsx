import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  featuredWide?: boolean;
}

export function ProjectCard({ project, featuredWide = false }: ProjectCardProps) {
  const isDraftTeam = project.roleNeedsConfirmation;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] transition-colors hover:border-[var(--border-strong)] ${
        featuredWide ? "md:col-span-2 md:grid md:grid-cols-12" : ""
      }`}
    >
      {/* Cover screenshot or placeholder frame */}
      <div
        className={`relative border-b border-[var(--border-hairline)] bg-[var(--bg-void)] p-4 sm:p-5 ${
          featuredWide
            ? "md:col-span-5 md:border-b-0 md:border-r"
            : ""
        }`}
      >
        {project.coverImage ? (
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Open ${project.title} case study`}
            style={
              project.coverImage.aspectRatio
                ? { aspectRatio: project.coverImage.aspectRatio }
                : undefined
            }
            className={`relative block w-full overflow-hidden rounded-xl border border-[var(--border-strong)] transition-colors group-hover:border-[var(--accent-lime-border)] ${
              project.coverImage.aspectRatio ? "" : "aspect-[16/9]"
            } ${
              project.coverImage.fit === "contain"
                ? "bg-[#eef4fb]"
                : "bg-[var(--bg-surface)]"
            }`}
          >
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              fill
              sizes={
                featuredWide
                  ? "(max-width: 768px) 100vw, 40vw"
                  : "(max-width: 768px) 100vw, 50vw"
              }
              quality={project.coverImage.quality ?? 75}
              className={
                project.coverImage.fit === "contain"
                  ? "object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  : project.coverImage.aspectRatio
                    ? "object-cover object-center"
                    : "object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
              }
            />
          </Link>
        ) : (
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Open ${project.title} case study`}
            className="bg-arch-grid relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-[var(--border-strong)] p-4 transition-colors group-hover:border-[var(--accent-lime-border)] md:h-full md:min-h-[200px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                <ImageIcon
                  className="h-3 w-3 shrink-0 text-[var(--accent-lime)]"
                  aria-hidden="true"
                />
                Screenshot placeholder
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {project.index}
              </span>
            </div>

            {/* Original minimalist wireframe geometry */}
            <div
              aria-hidden="true"
              className="my-auto grid grid-cols-3 gap-2 py-4"
            >
              <div className="col-span-2 flex flex-col gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)]/75 p-3">
                <div className="h-2 w-2/5 rounded-full bg-[var(--accent-lime)]/45" />
                <div className="h-2 w-4/5 rounded-full bg-white/10" />
                <div className="mt-1 flex items-end gap-1.5 pt-2">
                  <span className="h-4 flex-1 rounded-sm bg-white/10" />
                  <span className="h-7 flex-1 rounded-sm bg-white/15" />
                  <span className="h-5 flex-1 rounded-sm bg-[var(--accent-lime)]/30" />
                  <span className="h-9 flex-1 rounded-sm bg-[var(--accent-lime)]/55" />
                </div>
              </div>
              <div className="flex flex-col gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)]/75 p-3">
                <div className="h-2 w-2/3 rounded-full bg-white/15" />
                <div className="h-5 rounded border border-[var(--border-hairline)] bg-[var(--bg-void)]" />
                <div className="h-5 rounded border border-[var(--border-hairline)] bg-[var(--bg-void)]" />
              </div>
            </div>

            <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
              {project.previewLabel}
            </p>
          </Link>
        )}
      </div>

      {/* Card body */}
      <div
        className={`flex flex-1 flex-col gap-4 p-5 sm:p-6 ${
          featuredWide ? "md:col-span-7 md:justify-between" : ""
        }`}
      >
        <div className="flex flex-col gap-4">
          {/* Metadata & ownership badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-[var(--text-muted)]">
              {project.teamLabel}
            </span>
            {isDraftTeam ? (
              <span className="rounded-full border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-2.5 py-0.5 text-[var(--status-amber)]">
                Draft &middot; needs confirmation
              </span>
            ) : (
              <span className="rounded-full border border-[var(--accent-lime-border)] bg-[var(--accent-lime-dim)] px-2.5 py-0.5 text-[var(--accent-lime)]">
                {project.role}
              </span>
            )}
          </div>

          {/* Title & summary */}
          <div>
            <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-[var(--accent-lime)]"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {project.subtitle}
            </p>
          </div>

          {/* Contributions / modules preview */}
          {isDraftTeam ? (
            <ul
              aria-label={`${project.title} draft contributions`}
              className="space-y-2.5 border-l border-[var(--status-amber-border)]/70 pl-3.5 text-sm text-[var(--text-secondary)]"
            >
              {project.overviewPoints.map((point) => (
                <li key={point.text} className="leading-snug">
                  <span className="mr-2 inline-block rounded border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-1.5 py-0.5 align-middle font-mono text-[10px] text-[var(--status-amber)]">
                    Draft &middot; needs confirmation
                  </span>
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
          ) : project.slug === "vivamate-ai" ? (
            <div className="space-y-3 text-xs">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-lime)]">
                  Done:
                </span>
                {project.overviewPoints
                  .filter((point) => point.moduleStatus === "done")
                  .map((point) => (
                    <span
                      key={point.text}
                      className="rounded-md border border-[var(--accent-lime-border)] bg-[var(--accent-lime-dim)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-lime)]"
                    >
                      {point.text}
                    </span>
                  ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Planned:
                </span>
                {project.overviewPoints
                  .filter((point) => point.moduleStatus === "planned")
                  .map((point) => (
                    <span
                      key={point.text}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {point.text}
                    </span>
                  ))}
              </div>
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>
          )}

          {/* Tech stack chips */}
          {project.stack.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
              {project.stack.slice(0, 6).map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </li>
              ))}
              {project.stack.length > 6 && (
                <li className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  +{project.stack.length - 6}
                </li>
              )}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-lime)] transition-colors hover:text-[var(--accent-lime-hover)]"
          >
            <span>View case study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
            >
              <span>GitHub Repo</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Repo link pending confirmation
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
