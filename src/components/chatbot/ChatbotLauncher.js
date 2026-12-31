"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import RobotMascot from "./mascot/RobotMascot";

export default function ChatbotLauncher({ isOpen, onClick }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={
        isOpen ? "Close portfolio assistant" : "Open portfolio assistant"
      }
      aria-expanded={isOpen}
      className="fixed bottom-5 right-5 z-[900] flex h-[130px] w-[120px] items-end justify-center overflow-visible border-0 bg-transparent p-0 shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] max-[767px]:bottom-3 max-[767px]:right-3 max-[767px]:h-[112px] max-[767px]:w-[104px]"
      initial={false}
      whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.04 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
    >
      <RobotMascot
        size={108}
        auto
        className="pointer-events-none max-[767px]:scale-[0.75] origin-bottom"
      />

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.9 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute bottom-[105px] right-[68px] z-10 hidden w-max max-w-[190px] rounded-2xl rounded-br-sm border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-left text-xs font-semibold leading-relaxed text-[var(--color-foreground)] shadow-[0_8px_24px_rgba(56,40,32,0.14)] min-[768px]:block"
          >
            Hey! Can I help you?
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
