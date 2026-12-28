export default function HeroContent() {
  return (
    <div className="hero-content w-full">
      {/* Eyebrow */}
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 bg-primary" />

        <span className="section-label">Digital Product Builder</span>
      </div>

      {/* Main headline */}
      <h1
        id="hero-heading"
        className="
          display-heading
          max-w-[650px]
          text-[clamp(3rem,5.2vw,5rem)]
          leading-[1.08]
          tracking-[-0.045em]
          text-foreground
        "
      >
        I turn business
        <br />
        ideas into useful
        <br />
        <span className="italic text-primary">digital products.</span>
      </h1>

      {/* Supporting description */}
      <p
        className="
          body-text
          mt-7
          max-w-[500px]
          text-sm
          leading-[1.9]
          text-muted
          sm:text-base
        "
      >
        I help founders, entrepreneurs and creative businesses turn ideas into
        practical digital solutions through product thinking, thoughtful design
        and modern web development.
      </p>
    </div>
  );
}
