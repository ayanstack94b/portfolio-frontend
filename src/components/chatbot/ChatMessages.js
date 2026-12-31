"use client";

import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

export default function ChatMessages({
  messages = [],
  isLoading = false,
  isSending = false,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isSending]);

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

      {(isLoading || isSending) && (
        <div className="flex justify-start">
          <div className="rounded-2xl rounded-tl-sm bg-[var(--color-surface)] px-4 py-3 text-xs text-[var(--color-muted)]">
            {isLoading ? "Loading conversation..." : "Thinking..."}
          </div>
        </div>
      )}
    </div>
  );
}
