"use client";

import { motion, useReducedMotion } from "motion/react";



export default function ChatbotWindow({ onClose }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={
        shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }
      }
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed bottom-[108px] right-7 z-[900] flex h-[min(620px,calc(100dvh-140px))] w-[390px] flex-col overflow-hidden rounded-[20px] border border-[var(--color-border)] bg-[var(--color-background)] shadow-[0_20px_70px_rgba(56,40,32,0.18)] max-[767px]:bottom-[88px] max-[767px]:right-5 max-[767px]:h-[min(620px,calc(100dvh-120px))] max-[767px]:w-[calc(100vw-40px)]"
      role="dialog"
      aria-modal="false"
      aria-label="Portfolio assistant"
    >
      {/* Temporary Chat Header */}

      <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
        {/* <div>
          <p className="font-[var(--font-display)] text-xl">Ayon&apos;s Assistant</p>

          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Your guide to my digital work.
          </p>
        </div> */}
        <div>
          <p className="font-[var(--font-display)] text-xl">
            Ayon&apos;s Assistant
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Your guide to my digital work.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-lg transition-colors hover:bg-[var(--color-primary)] hover:text-white"
        >
          ×
        </button>
      </div>

      {/* Temporary Welcome Area */}

      <div className="flex flex-1 flex-col justify-end gap-4 overflow-y-auto p-5">
        <div className="max-w-[85%] rounded-tr-2xl rounded-br-2xl rounded-bl-2xl bg-[var(--color-surface)] p-4 text-sm leading-relaxed">
          Hello! Welcome to my portfolio.
          <br />
          <br />I can help you explore my work, services and how we can work
          together.
        </div>
      </div>

      {/* Temporary Input Area */}

      <div className="border-t border-[var(--color-border)] p-4">
        <p className="text-center text-xs text-[var(--color-muted)]">
          Conversation interface is under development.
        </p>
      </div>
    </motion.section>
  );
}
