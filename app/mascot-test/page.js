import RobotMascot from "@/src/components/chatbot/mascot/RobotMascot";

export default function MascotTestPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12">
          <span className="section-label">Portfolio Assistant</span>
          <h1 className="mt-4 text-4xl md:text-5xl">Meet the Robot.</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
            Watch the robot move, explore and interact autonomously.
          </p>
        </header>

        <section className="flex min-h-[480px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
          <RobotMascot size={240} auto />
        </section>

        <p className="mt-5 text-center text-sm text-[var(--color-muted)]">
          Autonomous mode · Random activities
        </p>
      </div>
    </main>
  );
}
