"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

export default function GlobalBackground() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const smoothScroll = useSpring(scrollY, {
    stiffness: 90,
    damping: 18,
    mass: 0.55,
  });

  // Scroll-linked movement
  const slowY = useTransform(smoothScroll, [0, 3000], [0, 420]);
  const reverseY = useTransform(smoothScroll, [0, 3000], [0, -500]);
  const fastY = useTransform(smoothScroll, [0, 3000], [0, 650]);

  const rotate = useTransform(smoothScroll, [0, 3000], [0, 140]);

  // Breathing animation settings
  const breatheTransition = (duration, delay = 0) => ({
    duration,
    delay,
    repeat: Infinity,
    repeatType: "mirror",
    ease: "easeInOut",
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base atmosphere */}
      <div className="absolute inset-0 bg-background" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(217,200,173,0.12),transparent_70%)]" />

      {/* SPHERE 01 — Soft peach */}
      <motion.div
        style={{ y: slowY }}
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.1, 1],
                opacity: [0.16, 0.25, 0.16],
              }
        }
        transition={breatheTransition(8)}
        className="
          absolute -right-12 top-[8%]
          h-36 w-36 rounded-full
          bg-[radial-gradient(circle_at_32%_28%,#f9e3cf_0%,#edc4a5_35%,#dca982_70%,#c88b6c_100%)]
          opacity-30
          shadow-[inset_-12px_-14px_25px_rgba(56,40,32,0.07)]
          blur-[1px]
        "
      />

      {/* SPHERE 02 — Champagne beige */}
      <motion.div
        style={{ y: reverseY }}
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.06, 1],
                opacity: [0.28, 0.4, 0.28],
              }
        }
        transition={breatheTransition(10, 1)}
        className="
          absolute -left-12 top-[38%]
          h-44 w-44 rounded-full
          bg-[radial-gradient(circle_at_30%_25%,#fff8ed_0%,#eee0c9_38%,#d6bea0_75%,#bda486_100%)]
          opacity-35
          shadow-[inset_-15px_-18px_28px_rgba(56,40,32,0.07)]
          blur-[1px]
        "
      />

      {/* SPHERE 03 — Muted rose clay */}
      <motion.div
        style={{ y: fastY }}
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.08, 1],
                opacity: [0.2, 0.3, 0.2],
              }
        }
        transition={breatheTransition(9, 2)}
        className="
          absolute right-[16%] top-[110%]
          h-28 w-28 rounded-full
          bg-[radial-gradient(circle_at_30%_25%,#f7e5d9_0%,#e7c2ad_40%,#c9957e_80%,#aa7867_100%)]
          opacity-25
          shadow-[inset_-12px_-14px_22px_rgba(56,40,32,0.06)]
        "
      />

      {/* SPHERE 04 — Pale sand */}
      <motion.div
        style={{ y: slowY }}
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.09, 1],
                opacity: [0.25, 0.35, 0.25],
              }
        }
        transition={breatheTransition(11, 1.5)}
        className="
          absolute left-[58%] top-[185%]
          h-20 w-20 rounded-full
          bg-[radial-gradient(circle_at_30%_25%,#fff4df_0%,#e8d3ad_45%,#cbb18a_100%)]
          opacity-30
          shadow-[inset_-10px_-12px_20px_rgba(56,40,32,0.06)]
        "
      />

      {/* TRIANGLE 01 — Soft peach */}
      <motion.div
        style={{ y: reverseY, rotate }}
        animate={reduceMotion ? {} : { opacity: [0.3, 0.48, 0.3] }}
        transition={breatheTransition(9, 1)}
        className="
          absolute left-[18%] top-[16%]
          h-0 w-0
          border-l-[34px] border-r-[34px] border-b-[58px]
          border-l-transparent border-r-transparent
          border-b-[#DCA982]/25
        "
      />

      {/* TRIANGLE 02 — Fine outlined geometry */}
      <motion.div
        style={{ y: fastY, rotate }}
        animate={reduceMotion ? {} : { opacity: [0.12, 0.22, 0.12] }}
        transition={breatheTransition(12, 2)}
        className="
                absolute right-[20%] top-[58%]
                h-20 w-20
                border-2 border-[#B98268]/45
                [clip-path:polygon(50%_0%,100%_100%,0%_100%)]
                "
      />

      {/* TRIANGLE 03 — Pale beige */}
      <motion.div
        style={{ y: slowY, rotate }}
        animate={reduceMotion ? {} : { opacity: [0.12, 0.2, 0.12] }}
        transition={breatheTransition(10, 3)}
        className="
                absolute left-[72%] top-[145%]
                h-0 w-0
                border-l-[24px] border-r-[24px] border-b-[42px]
                border-l-transparent border-r-transparent
                border-b-[#CBB18A]/50
                "
      />

      {/* TRIANGLE 04 — Fine outline */}
      <motion.div
        style={{ y: reverseY, rotate }}
        animate={reduceMotion ? {} : { opacity: [0.1, 0.18, 0.1] }}
        transition={breatheTransition(11, 2)}
        className="
                absolute left-[10%] top-[220%]
                h-14 w-14
                border-2 border-[#C9957E]/40
                [clip-path:polygon(50%_0%,100%_100%,0%_100%)]
                "
      />

      {/* Small ambient accents */}
      <motion.div
        style={{ y: fastY }}
        animate={
          reduceMotion ? {} : { scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }
        }
        transition={breatheTransition(7)}
        className="absolute left-[40%] top-[85%] h-2.5 w-2.5 rounded-full bg-[#DCA982]/40"
      />

      <motion.div
        style={{ y: slowY }}
        animate={
          reduceMotion
            ? {}
            : { scale: [1, 1.25, 1], opacity: [0.15, 0.3, 0.15] }
        }
        transition={breatheTransition(8, 2)}
        className="absolute right-[38%] top-[155%] h-2 w-2 rounded-full bg-[#C6A987]/40"
      />

      <motion.div
        style={{ y: reverseY }}
        animate={
          reduceMotion
            ? {}
            : { scale: [1, 1.2, 1], opacity: [0.12, 0.25, 0.12] }
        }
        transition={breatheTransition(9, 1)}
        className="absolute right-[10%] top-[240%] h-3 w-3 rounded-full bg-[#DCA982]/30"
      />
    </div>
  );
}
