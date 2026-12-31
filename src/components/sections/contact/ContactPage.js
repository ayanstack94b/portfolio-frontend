import EnquiryForm from "./EnquiryForm";

const enquiryTopics = [
  "Website and web application development",
  "UI/UX and digital product design",
  "Admin dashboards and business tools",
  "Chatbots and workflow solutions",
  "General collaboration and professional enquiries",
];

export default function ContactPage() {
  return (
    <main className="relative w-full overflow-hidden">
      <section
        aria-labelledby="contact-heading"
        className="container section-padding"
      >
        {/* Page introduction */}
        <div className="mb-14 max-w-3xl md:mb-20">
          <span className="section-label">GET IN TOUCH</span>

          <h1
            id="contact-heading"
            className="mt-5 max-w-3xl font-display text-[clamp(42px,6vw,76px)] leading-[1.08] tracking-[-0.04em] text-[var(--color-foreground)]"
          >
            Have an idea?
            <br />
            Let&apos;s make it{" "}
            <em className="text-[var(--color-primary)]">useful.</em>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-[1.9] text-[var(--color-muted)] md:text-base">
            Tell me what you are trying to build, what problem you are solving,
            or where your business needs help. You do not need to have every
            detail figured out. Start with what you have in mind.
          </p>
        </div>

        {/* Main contact layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left information column */}
          <aside className="lg:sticky lg:top-32">
            <span className="section-label">WHAT WE CAN DISCUSS</span>

            <h2 className="mt-4 max-w-md font-display text-3xl leading-tight tracking-tight text-[var(--color-foreground)] md:text-4xl">
              From an early idea to a working digital product.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-[1.9] text-[var(--color-muted)]">
              Whether you are starting something new or improving an existing
              business, share the challenge and we can explore a practical
              direction.
            </p>

            <ul className="mt-8 space-y-4">
              {enquiryTopics.map((topic, index) => (
                <li
                  key={topic}
                  className="flex items-start gap-4 text-sm leading-relaxed text-[var(--color-foreground)]"
                >
                  <span
                    className="mt-0.5 text-xs font-bold tabular-nums text-[var(--color-primary)]"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>

                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-[var(--color-border)] pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                A useful starting point
              </p>

              <p className="mt-3 max-w-sm text-sm leading-[1.8] text-[var(--color-muted)]">
                Explain what you need, who it is for, and what you want to
                achieve. Even a rough description is enough to begin.
              </p>
            </div>
          </aside>

          {/* Right form column */}
          <div className="surface-card rounded-[var(--radius-xl)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-soft)] sm:p-8 md:p-10">
            <div className="mb-8 border-b border-[var(--color-border)] pb-6">
              <span className="section-label">PROJECT ENQUIRY</span>

              <h2 className="mt-3 font-display text-3xl tracking-tight text-[var(--color-foreground)]">
                Tell me about it.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Share a few details below. I will review your message and take
                it from there.
              </p>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
