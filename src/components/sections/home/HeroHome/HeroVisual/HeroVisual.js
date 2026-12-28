"use client";

import { useEffect, useState } from "react";
import ProjectLayers from "./ProjectLayers";
import ScanBeam from "./ScanBeam";
import GlitchTransition from "./GlitchTransition";
import ProjectIndicator from "./ProjectIndicator";
import heroProjects from "../data/heroProjects";

export default function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroProjects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative mx-auto aspect-[1/1.05] w-full max-w-[620px] isolate"
      aria-label="Selected digital product showcases"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary opacity-70"
      />

      {/* Visual stage */}
      <div className="absolute inset-x-0 bottom-[18%] top-[5%]">
        <ProjectLayers activeIndex={activeIndex} />

        <GlitchTransition />
        <ScanBeam />
      </div>

      {/* Project indicator */}
      <div className="absolute inset-x-0 bottom-[5%]">
        <ProjectIndicator
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          totalProjects={heroProjects.length}
          projects={heroProjects}
        />
      </div>

      {/* Decorative coordinates */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute right-[3%] top-[8%] text-xl text-primary">
          +
        </span>

        <span className="absolute bottom-[24%] left-[2%] text-xl text-primary">
          +
        </span>

        <span className="absolute right-0 top-[18%] text-[9px] font-medium tracking-[0.2em] text-muted">
          22°34&apos; N / 88°22&apos; E
        </span>
      </div>
    </div>
  );
}
