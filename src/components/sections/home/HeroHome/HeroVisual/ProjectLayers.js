"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import heroProjects from "../data/heroProjects";

export default function ProjectLayers({ activeIndex }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const currentProject = heroProjects[activeIndex];

  const nextProject = heroProjects[(activeIndex + 1) % heroProjects.length];

  const layers = [
    { project: nextProject, position: "back" },
    { project: currentProject, position: "front" },
  ];

  useEffect(() => {
    if (!selectedProject) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedProject]);

  return (
    <>
      <div className="absolute inset-0 perspective-[1200px]">
        {layers.map(({ project, position }) => {
          const isFront = position === "front";

          return (
            <AnimatePresence key={position} mode="popLayout">
              <motion.button
                type="button"
                key={project.id}
                onClick={() => setSelectedProject(project)}
                aria-label={`Enlarge ${project.title} screenshot`}
                initial={{
                  opacity: 0,
                  x: isFront ? 100 : -60,
                  y: isFront ? 35 : -20,
                  rotate: isFront ? 9 : -12,
                  scale: 0.88,
                }}
                animate={{
                  opacity: isFront ? 1 : 0.88,
                  x: 0,
                  y: 0,
                  rotate: isFront ? 3 : -6,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  x: isFront ? -120 : 70,
                  y: isFront ? -35 : 25,
                  rotate: isFront ? -12 : 8,
                  scale: 0.9,
                }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformStyle: "preserve-3d",
                  zIndex: isFront ? 20 : 10,
                }}
                className={`
                  group absolute cursor-zoom-in
                  overflow-hidden rounded-xl
                  border border-white/20
                  bg-[#211F1D]
                  text-left
                  shadow-[0_24px_60px_rgba(56,40,32,0.24)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-primary
                  ${
                    isFront
                      ? "right-[1%] bottom-[3%] w-[88%]"
                      : "left-[2%] top-[5%] w-[82%]"
                  }
                `}
              >
                {/* Window header */}
                <div className="flex h-9 items-center justify-between border-b border-white/10 bg-[#292725] px-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#C66A35]" />
                    <span className="h-2 w-2 rounded-full bg-[#D9C8AD]/60" />
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                  </div>

                  <span className="truncate px-2 text-[9px] font-medium tracking-wider text-white/70">
                    {project.title}
                  </span>

                  <span className="flex shrink-0 items-center gap-1 text-[9px] text-white/50">
                    <span className="hidden sm:inline">ZOOM</span>
                    <span>↗</span>
                  </span>
                </div>

                {/* Complete screenshot */}
                <div className="relative aspect-[16/10] w-full bg-[#151412] p-2 sm:p-3">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 85vw, 45vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Hover hint */}
                <div className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 text-[9px] tracking-wider text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  VIEW FULL SCREEN ↗
                </div>
              </motion.button>
            </AnimatePresence>
          );
        })}
      </div>

      {/* Full-screen image preview */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171411]/95 p-4 backdrop-blur-xl sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} full-screen preview`}
              className="relative flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#211F1D] shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              {/* Preview header */}
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-[10px] text-white/50">
                    {selectedProject.category}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close image preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  ✕
                </button>
              </div>

              {/* Full image without cropping */}
              <div className="relative min-h-0 flex-1 bg-[#151412] p-3 sm:p-6">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
