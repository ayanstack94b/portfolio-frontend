"use client";

import { motion, useReducedMotion } from "motion/react";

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
      className="fixed bottom-7 right-7 z-[900] flex h-[62px] w-[62px] items-center justify-center rounded-full border border-white/20 bg-[var(--color-primary)] text-white shadow-[0_8px_28px_rgba(56,40,32,0.22)] transition-colors duration-300 hover:bg-[var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] max-[767px]:bottom-5 max-[767px]:right-5 max-[767px]:h-[56px] max-[767px]:w-[56px]"
      initial={false}
      whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.04 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
    >
      <motion.svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: isOpen ? 90 : 0 }}
        transition={{ duration: 0.25 }}
      >
        {isOpen ? (
          <path d="M6 6L18 18M18 6L6 18" />
        ) : (
          <>
            <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-2 2v-9.5A7.5 7.5 0 0 1 10.5 4h2A7.5 7.5 0 0 1 20 11.5Z" />
            <path d="M8 11h.01M12 11h.01M16 11h.01" />
          </>
        )}
      </motion.svg>
    </motion.button>
  );
}
