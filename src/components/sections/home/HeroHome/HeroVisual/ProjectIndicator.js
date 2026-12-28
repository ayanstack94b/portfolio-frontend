export default function ProjectIndicator() {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-foreground/15 pt-4">
      {/* Project information */}
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="text-[9px] font-semibold tracking-[0.2em] text-primary">
          CURRENTLY SHOWCASING
        </span>

        <span className="truncate font-display text-base text-foreground sm:text-lg">
          Digital Product Interface
        </span>
      </div>

      {/* Pagination indicators */}
      <div
        className="flex shrink-0 items-center gap-2"
        aria-label="Project 1 of 3"
      >
        <span className="h-1.5 w-6 rounded-full bg-primary" />
        <span className="h-1.5 w-1.5 rounded-full bg-foreground/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-foreground/25" />
      </div>

      {/* Project counter */}
      <span className="hidden shrink-0 text-xs font-medium tracking-wider text-muted sm:block">
        01 / 03
      </span>
    </div>
  );
}
