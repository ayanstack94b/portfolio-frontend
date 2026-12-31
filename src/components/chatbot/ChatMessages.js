"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import ChatMessage from "./ChatMessage";

export default function ChatMessages({
  messages = [],
  isLoading = false,
  isSending = false,
  isTyping = false,
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [messages, isSending, isLoading, shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-5"
      aria-live="polite"
      aria-label="Chat conversation"
    >
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}

      {(isLoading || isSending || isTyping) && (
        <div className="flex justify-start">
          <div
            className="flex min-h-[42px] items-center gap-1.5 rounded-2xl rounded-tl-sm bg-[var(--color-surface)] px-4 py-3"
            role="status"
            aria-label={isLoading ? "Loading chat" : "typing..."}
          >
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-muted)]"
                animate={
                  shouldReduceMotion
                    ? { opacity: 0.7 }
                    : {
                        opacity: [0.35, 1, 0.35],
                        y: [0, -4, 0],
                      }
                }
                transition={{
                  duration: 0.8,
                  repeat: shouldReduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                  delay: dot * 0.15,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
