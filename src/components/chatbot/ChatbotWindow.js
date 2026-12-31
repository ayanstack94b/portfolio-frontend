"use client";

import { motion, useReducedMotion } from "motion/react";

import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import QuickReplies from "./QuickReplies";
import ChatInput from "./ChatInput";

export default function ChatbotWindow({ onClose, chatbot }) {
  const shouldReduceMotion = useReducedMotion();

  const {
    messages,
    isLoading,
    isSending,
    isActive,
    error,
    options,
    links,
    fallbackCta,
    selectOption,
    sendMessage,
  } = chatbot;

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
                  className="text-xs font-medium text-[var(--color-primary)] underline underline-offset-4 hover:opacity-70"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          {!options.length && !links.length && fallbackCta?.url && (
            <a
              href={fallbackCta.url}
              className="text-xs font-medium text-[var(--color-primary)] underline underline-offset-4"
            >
              {fallbackCta.label}
            </a>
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
