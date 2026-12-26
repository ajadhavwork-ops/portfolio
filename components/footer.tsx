import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-void)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 py-8 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <p>
          &copy; 2026 {PROFILE.name} &middot; {PROFILE.location}
        </p>
        <p className="text-[var(--text-secondary)]">{PROFILE.statusPill}</p>
      </div>
    </footer>
  );
}
