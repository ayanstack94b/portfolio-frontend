"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import heroProjects from "../data/heroProjects";

export default function ProjectLayers({ activeIndex }) {
  const currentProject = heroProjects[activeIndex];

  const nextProject = heroProjects[(activeIndex + 1) % heroProjects.length];

  const layers = [
    { project: nextProject, position: "back" },
    { project: currentProject, position: "front" },
  ];

  return (
    <div className="absolute inset-0 perspective-[1200px]">
      {layers.map(({ project, position }) => {
        const isFront = position === "front";

        return (
          <AnimatePresence key={position} mode="popLayout">
            <motion.div
              key={project.id}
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
                absolute
                overflow-hidden
                rounded-xl
                border border-white/15
                bg-[#211F1D]
                shadow-[0_24px_60px_rgba(56,40,32,0.22)]
                ${
                  isFront
                    ? "right-[1%] bottom-[3%] w-[82%]"
                    : "left-[2%] top-[5%] w-[78%]"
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

                <span className="text-[9px] font-medium tracking-wider text-white/60">
                  {project.title}
                </span>

                <span className="text-[8px] tracking-wider text-[#C66A35]">
                  UI / UX
                </span>
              </div>

              {/* Project image */}
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 80vw, 40vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        );
      })}
    </div>
  );
}
