import Link from "next/link";

export default function HeroActions() {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-4">
      {/* Primary CTA */}
      <Link
        href="/contact"
        className="main-cta group inline-flex items-center gap-3"
        aria-label="Discuss a project"
      >
        <span>Discuss a Project</span>

        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </Link>

      {/* Secondary CTA */}
      <Link
        href="/projects"
        className="secondary-cta group inline-flex items-center gap-3"
        aria-label="Explore my work"
      >
        <span>Explore My Work</span>

        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </Link>
    </div>
  );
}
