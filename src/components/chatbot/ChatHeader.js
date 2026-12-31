"use client";

export default function ChatHeader({ onClose, isActive = true }) {
  return (
    <header className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
      <div>
        <p className="font-[var(--font-display)] text-xl text-[var(--color-foreground)]">
          Ayon&apos;s Assistant
        </p>

        <div className="mt-1 flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              isActive ? "bg-green-500" : "bg-gray-400"
            }`}
          />

          <p className="text-xs text-[var(--color-muted)]">
            {isActive
              ? "Your guide to my digital work."
              : "Currently unavailable"}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close chat"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-lg text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
      >
        ×
      </button>
    </header>
  );
}
