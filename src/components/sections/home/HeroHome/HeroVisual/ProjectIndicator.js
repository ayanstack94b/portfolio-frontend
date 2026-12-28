export default function ProjectIndicator({
  activeIndex,
  setActiveIndex,
  totalProjects,
  projects,
}) {
  const currentProject = projects[activeIndex];

  return (
    <div className="flex items-center justify-between gap-4 border-t border-foreground/15 pt-4">
      {/* Project information */}
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="text-[9px] font-semibold tracking-[0.2em] text-primary">
          CURRENTLY SHOWCASING
        </span>

        <span className="truncate font-display text-base text-foreground sm:text-lg">
          {currentProject.title}
        </span>
      </div>

      {/* Interactive pagination */}
      <div className="flex shrink-0 items-center gap-2">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show project ${index + 1}: ${project.title}`}
            aria-current={activeIndex === index ? "true" : undefined}
            className={`
              h-1.5 rounded-full transition-all duration-300
              focus-visible:outline-2 focus-visible:outline-offset-4
              focus-visible:outline-primary
              ${
                activeIndex === index
                  ? "w-6 bg-primary"
                  : "w-1.5 bg-foreground/25 hover:bg-primary/60"
              }
            `}
          />
        ))}
      </div>

      {/* Project counter */}
      <span className="hidden shrink-0 text-xs font-medium tracking-wider text-muted sm:block">
        {String(activeIndex + 1).padStart(2, "0")} /{" "}
        {String(totalProjects).padStart(2, "0")}
      </span>
    </div>
  );
}
