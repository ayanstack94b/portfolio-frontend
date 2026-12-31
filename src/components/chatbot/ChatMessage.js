"use client";

export default function ChatMessage({ message }) {
  const isVisitor = message.role === "visitor";

  return (
    <div
      className={`flex w-full ${isVisitor ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
          isVisitor
            ? "rounded-br-sm bg-[var(--color-primary)] text-white"
            : "rounded-tl-sm bg-[var(--color-surface)] text-[var(--color-foreground)]"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
