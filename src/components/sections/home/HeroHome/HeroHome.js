import HeroContent from "./HeroContent";
import HeroActions from "./HeroActions";
import HeroCapabilities from "./HeroCapabilities";
import HeroVisual from "./HeroVisual/HeroVisual";

export default function HeroHome() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate w-full overflow-hidden bg-transparent"
    >
      <div className="container section-padding">
        <div
          className="
          grid
          grid-cols-1
          lg:grid-cols-[0.95fr_1.05fr]
          items-center
          gap-12
          lg:gap-16
        "
        >
          {/* Left: Personal introduction */}
          <div className="relative z-10 flex flex-col items-start">
            <HeroContent />

            <HeroActions />

            <HeroCapabilities />
          </div>

          {/* Right: Project showcase */}
          <div className="relative min-w-0 w-full">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
