"use client";

import Image from "next/image";
import Link from "next/link";
import "./CollaborationCTA.css";

export default function CollaborationCTA() {
  return (
    <section
      className="collaboration-cta"
      aria-labelledby="collaboration-cta-title"
    >
      <div className="collaboration-cta__content">
        <span className="collaboration-cta__eyebrow">
          HAVE A PROJECT IN MIND?
        </span>

        <h2 id="collaboration-cta-title" className="collaboration-cta__title">
          Have an idea worth
          <span> building?</span>
        </h2>

        <p className="collaboration-cta__description">
          Whether you are starting with an early concept or looking to improve
          an existing digital product, let&apos;s talk about how we can bring
          your idea to life.
        </p>

        <Link href="/contact" className="collaboration-cta__button">
          Start a conversation
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="collaboration-cta__visual">
        <Image
          src="/images/collaboration-workflow.webp"
          alt="Idea, design and build process leading to a digital product"
          width={1254}
          height={1254}
          className="collaboration-cta__illustration"
        />
      </div>
    </section>
  );
}
