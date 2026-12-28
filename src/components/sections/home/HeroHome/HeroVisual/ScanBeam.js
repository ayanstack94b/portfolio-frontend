"use client";

import { motion, AnimatePresence } from "motion/react";
export default function ScanBeam() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-xl"
    >
      {/* Scanning light */}
      <motion.div
        className="
          absolute
          left-0
          h-px
          w-full
          bg-primary
          shadow-[0_0_12px_3px_rgba(198,106,53,0.45)]
        "
        initial={{ top: "0%", opacity: 0 }}
        animate={{
          top: ["0%", "100%"],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          top: {
            duration: 4.5,
            ease: "linear",
            repeat: Infinity,
            repeatDelay: 0.5,
          },
          opacity: {
            duration: 4.5,
            times: [0, 0.08, 0.85, 1],
            repeat: Infinity,
            repeatDelay: 0.5,
          },
        }}
      />

      {/* Soft scanning glow */}
      <motion.div
        className="
          absolute
          left-0
          h-16
          w-full
          bg-gradient-to-b
          from-primary/15
          to-transparent
        "
        initial={{ top: "-64px", opacity: 0 }}
        animate={{
          top: ["-64px", "100%"],
          opacity: [0, 0.8, 0.8, 0],
        }}
        transition={{
          top: {
            duration: 4.5,
            ease: "linear",
            repeat: Infinity,
            repeatDelay: 0.5,
          },
          opacity: {
            duration: 4.5,
            times: [0, 0.08, 0.85, 1],
            repeat: Infinity,
            repeatDelay: 0.5,
          },
        }}
      />
    </div>
  );
}
