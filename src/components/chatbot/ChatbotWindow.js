"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import QuickReplies from "./QuickReplies";
import ChatInput from "./ChatInput";

export default function ChatbotWindow({ onClose, chatbot }) {
  const shouldReduceMotion = useReducedMotion();

const {
  messages,
  currentNode,
  isLoading,
  isSending,
  isTyping,
  isActive,
  error,
  options,
  links,
  fallbackCtas = [],
  selectOption,
  sendMessage,
} = chatbot;

const showFallbackActions =
  !currentNode && !options.length && !links.length && fallbackCtas.length > 0;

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
      <ChatHeader onClose={onClose} isActive={isActive} />

      <ChatMessages
        messages={messages}
        isLoading={isLoading}
        isSending={isSending}
        isTyping={isTyping}
      />

      {!isLoading && isActive && (
        <div className="flex flex-col gap-3 px-5 pb-3">
          <QuickReplies
            options={options}
            onSelect={selectOption}
            disabled={isSending}
          />

          {links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {links.map((link) => (
                <a
                  key={`${link.label}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="text-xs font-medium text-[var(--color-primary)] underline underline-offset-4 hover:opacity-70"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          {showFallbackActions && (
            <div className="flex flex-col gap-2">
              {fallbackCtas.map((cta, index) => {
                const isPrimary =
                  cta.label?.toLowerCase() === "connect to ayon";

                if (cta.nextNode) {
                  return (
                    <button
                      key={`${cta.label}-${cta.nextNode}-${index}`}
                      type="button"
                      onClick={() => selectOption(cta)}
                      disabled={isSending}
                      className="w-full rounded-xl border border-[var(--color-border)] px-4 py-3 text-left text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {cta.label}
                    </button>
                  );
                }

                if (cta.url) {
                  return (
                    <Link
                      key={`${cta.label}-${cta.url}-${index}`}
                      href={cta.url}
                      onClick={onClose}
                      className={
                        isPrimary
                          ? "main-cta flex w-full items-center justify-center gap-3"
                          : "w-full rounded-xl border border-[var(--color-border)] px-4 py-3 text-left text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                      }
                    >
                      <span>{cta.label}</span>

                      {isPrimary && (
                        <span className="cta-arrow" aria-hidden="true">
                          →
                        </span>
                      )}
                    </Link>
                  );
                }

                return null;
              })}
            </div>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="px-5 pb-2 text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="border-t border-[var(--color-border)] p-4">
        <ChatInput
          onSend={sendMessage}
          disabled={isLoading || isSending || !isActive}
        />

        <p className="mt-2 text-center text-[10px] text-[var(--color-muted)]">
          Portfolio assistant · Predefined responses
        </p>
      </div>
    </motion.section>
  );
}
