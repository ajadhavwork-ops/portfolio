"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Award,
  Eye,
  FileText,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";

export function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (previewCert && previewCert.fileType === "image" && previewCert.fileUrl) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [previewCert]);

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
      id="certifications"
      aria-labelledby="certifications-heading"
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
              certifications
            </p>
            <h2
              id="certifications-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
            >
              Certificates &amp; badges.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Course certificates and digital badges. Image certificates open in a
            preview modal; PDFs open in a new tab.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {CERTIFICATIONS.map((cert, idx) => {
            const indexLabel = `0${idx + 1}`;
            const cardReveal = prefersReducedMotion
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
              <motion.article
                key={cert.title}
                {...cardReveal}
                className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-2 text-[var(--accent-lime)]">
                      <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{indexLabel}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 uppercase tracking-wider text-[var(--text-muted)]">
                        {cert.fileType}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-xl">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      {cert.issuer}{" "}
                      <span className="text-[var(--text-muted)]">
                        ({cert.platform})
                      </span>
                    </p>
                  </div>

                  {cert.fileNote && (
                    <p className="flex items-start gap-2 rounded-lg border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-3 py-2 font-mono text-[11px] leading-snug text-[var(--status-amber)]">
                      <AlertCircle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cert.fileNote}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                  {cert.fileUrl ? (
                    cert.fileType === "image" ? (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-4 py-2 text-xs font-semibold text-[#080909] transition-colors hover:bg-[var(--accent-lime-hover)]"
                      >
                        <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>View certificate</span>
                      </button>
                    ) : (
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-4 py-2 text-xs font-semibold text-[#080909] transition-colors hover:bg-[var(--accent-lime-hover)]"
                      >
                        <FileText
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>View certificate</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    )
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--status-amber-border)] bg-[var(--status-amber-dim)] px-4 py-2 font-mono text-[11px] text-[var(--status-amber)]">
                      File pending re-upload
                    </span>
                  )}

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Native accessible preview modal for image certificates */}
      <dialog
        ref={dialogRef}
        aria-labelledby="certificate-preview-title"
        onClose={() => setPreviewCert(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setPreviewCert(null);
          }
        }}
        className="m-auto w-[min(92vw,960px)] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {previewCert && previewCert.fileUrl && (
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-4">
              <div>
                <p className="font-mono text-[11px] text-[var(--accent-lime)]">
                  {previewCert.issuer} &middot; {previewCert.date}
                </p>
                <h3
                  id="certificate-preview-title"
                  className="mt-1 text-base font-bold text-[var(--text-primary)] sm:text-lg"
                >
                  {previewCert.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setPreviewCert(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-void)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[var(--bg-void)] p-3 sm:p-5">
              <Image
                src={previewCert.fileUrl}
                alt={`${previewCert.title} certificate issued by ${previewCert.issuer}`}
                width={1200}
                height={900}
                className="mx-auto h-auto max-h-[72vh] w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-3.5">
              <a
                href={previewCert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-lime)]"
              >
                <span>Open original file</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {previewCert.verifyUrl && (
                <a
                  href={previewCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-lime)] transition-colors hover:text-[var(--accent-lime-hover)]"
                >
                  <span>Verify credential</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
