"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Work", href: "/work" },
  { label: "What I Do", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const previousScroll = useRef(0);

  // Navbar scroll direction
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const difference = currentScroll - previousScroll.current;

      if (currentScroll <= 20) {
        setVisible(true);
      } else if (Math.abs(difference) > 8) {
        setVisible(difference > 0);
      }

      previousScroll.current = currentScroll;
    };

    previousScroll.current = window.scrollY;

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Mobile menu accessibility and scroll lock
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);



  return (
    <>
      <header
        className={`navbar ${visible || menuOpen ? "navbar-visible" : "navbar-hidden"}`}
      >
        <div className="navbar-inner container">
          {/* Brand */}
          <Link
            href="/"
            className="navbar-brand"
            aria-label="Ayan Banerjee - Home"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={1201}
              height={898}
              priority
              className="navbar-logo"
            />

            <span className="navbar-brand-text">
              <strong>Ayan Banerjee</strong>
              <small>Digital Product Builder</small>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="navbar-links" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`navbar-link ${
                  pathname === item.href ? "active" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link href="/contact" className="navbar-cta">
            <span>Start a Project</span>
            <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="navbar-toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={`mobile-nav-overlay ${menuOpen ? "overlay-visible" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      >
        <aside
          id="mobile-navigation"
          className={`mobile-nav-panel ${menuOpen ? "panel-open" : ""}`}
          role="dialog"
          aria-modal={menuOpen ? "true" : undefined}
          aria-label="Mobile navigation"
          inert={!menuOpen}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mobile-nav-header">
            <span className="mobile-nav-heading">Navigation</span>

            <button
              type="button"
              className="mobile-nav-close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              ×
            </button>
          </div>

          <nav
            className="mobile-nav-links"
            aria-label="Mobile navigation links"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`mobile-nav-link ${
                  pathname === item.href ? "active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-nav-number">0{index + 1}</span>

                <span>{item.label}</span>

                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="mobile-nav-cta"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Start a Project <span aria-hidden="true">↗</span>
          </Link>
        </aside>
      </div>
    </>
  );
}
