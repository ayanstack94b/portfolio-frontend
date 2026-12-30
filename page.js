import RobotMascot from "@/src/components/chatbot/mascot/RobotMascot";

export default function MascotTestPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-16">
          <span className="section-label">Portfolio Assistant</span>

          <h1 className="mt-4 text-4xl md:text-5xl">Meet the Robot.</h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
            A custom animated mascot designed to bring personality and character
            to the portfolio chatbot.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {/* IDLE */}
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <RobotMascot size={180} state="idle" />

            <h2 className="mt-6 font-[var(--font-display)] text-2xl">Idle</h2>

            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Gentle floating and waving.
            </p>
          </div>

          {/* THINKING */}
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <RobotMascot size={180} state="thinking" />

            <h2 className="mt-6 font-[var(--font-display)] text-2xl">
              Thinking
            </h2>

            <p className="mt-2 text-sm text-[var(--color-muted)]">
              A subtle head tilt.
            </p>
          </div>

          {/* LISTENING */}
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <RobotMascot size={180} state="listening" />

            <h2 className="mt-6 font-[var(--font-display)] text-2xl">
              Listening
            </h2>

            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Attentive facial expression.
            </p>
          </div>

          {/* HELPING */}
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <RobotMascot size={180} state="helping" />

            <h2 className="mt-6 font-[var(--font-display)] text-2xl">
              Helping
            </h2>

            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Friendly assistance gesture.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
