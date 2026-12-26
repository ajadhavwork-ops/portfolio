import { PROFILE } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
      <p className="font-mono text-xs text-[var(--accent-lime)]">
        {"// "}
        {PROFILE.heroEyebrow}
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
        {PROFILE.name}
      </h1>
    </div>
  );
}
