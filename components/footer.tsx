import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-void)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-8 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <p>
          &copy; 2026 {PROFILE.name}. All rights reserved.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-lime-border)] hover:text-[var(--accent-lime)]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
