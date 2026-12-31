"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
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
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasMenuOpen = useRef(false);

  // =========================================
  // SHARED NAVBAR BEHAVIOUR
  // Scroll direction | Escape | Focus | Scroll lock
  // =========================================

  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) return;

      const currentScroll = window.scrollY;
      const difference = currentScroll - previousScroll.current;

      if (currentScroll <= 20) {
        setVisible(true);
      } else if (Math.abs(difference) > 8) {
        setVisible(difference < 0);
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
  }, [menuOpen]);

  // =========================================
  // MOBILE MENU
  // Escape | Body scroll lock | Focus management
  // =========================================

  useEffect(() => {
    if (!menuOpen) {
      if (wasMenuOpen.current) {
        menuButtonRef.current?.focus();
      }

      wasMenuOpen.current = false;
      return;
    }

    wasMenuOpen.current = true;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      // Keep keyboard focus inside the sidebar
      if (event.key === "Tab") {
        const focusableElements = document.querySelectorAll(
          "#mobile-navigation a[href], #mobile-navigation button:not([disabled])",
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) return;

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // =========================================
  // DESKTOP NAVBAR
  // Brand | Navigation | CTA
  // =========================================

  return (
    <>
      <header
        className={`sticky top-0 z-[1000] border-b border-[var(--color-border)] bg-[var(--color-background)] transition-transform duration-[450ms] ease-in-out ${
          visible || menuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="container flex min-h-[88px] items-center justify-between gap-6 max-[767px]:min-h-[72px]">
          {/* =========================================
              DESKTOP NAVBAR
              Brand | Navigation | CTA
          ========================================= */}

          <div className="desktop-navbar w-full items-center justify-between gap-8">
            {/* Desktop Brand */}

            <Link
              href="/"
              className="group flex shrink-0 items-center gap-3"
              aria-label="Ayon Banerjee - Home"
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={1201}
                height={898}
                priority
                className="h-[50px] w-[54px] object-contain transition-transform duration-300 group-hover:scale-105"
              />

              <span className="flex flex-col leading-tight">
                <strong className=" text-[20px] font-normal tracking-tight">
                  Ayon Banerjee
                </strong>

                <small className="mt-1 text-[11px] font-semibold tracking-wide text-[var(--color-muted)]">
                  Digital Product Builder
                </small>
              </span>
            </Link>

            {/* Desktop Navigation Links */}

            <nav
              className="flex items-center gap-[clamp(20px,2.6vw,38px)]"
              aria-label="Main navigation"
            >
              {navigation.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative py-3 text-[15px] font-bold tracking-[-0.01em] transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-foreground)] hover:text-[var(--color-primary)]"
                    }`}
                  >
                    {item.label}

                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1 left-0 h-[2px] w-full origin-left bg-[var(--color-primary)] transition-transform duration-300 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}

            <Link href="/contact" className="navbar-cta">
              <span>Start a Project</span>

              <span className="cta-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          {/* =========================================
              MOBILE NAVBAR
              Brand | Hamburger
          ========================================= */}

          <div className="mobile-navbar w-full items-center justify-between">
            {/* Mobile Brand */}

            <Link
              href="/"
              className="group flex items-center gap-2.5"
              aria-label="Ayon Banerjee - Home"
              onClick={closeMenu}
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={1201}
                height={898}
                priority
                className="h-[41px] w-[45px] object-contain transition-transform duration-300 group-hover:scale-105"
              />

              <span className="flex flex-col leading-tight">
                <strong className="text-[18px] font-normal">
                  Ayon Banerjee
                </strong>

                <small className="mt-0.5 text-[10px] font-semibold tracking-wide text-[var(--color-muted)]">
                  Digital Product Builder
                </small>
              </span>
            </Link>

            {/* Mobile Hamburger Button */}

            <button
              ref={menuButtonRef}
              type="button"
              className="relative z-[1200] flex h-[46px] w-[46px] shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-[var(--color-border)] bg-transparent transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-surface)]"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(true)}
            >
              <span
                className={`h-[1.5px] w-[19px] rounded-full bg-[var(--color-foreground)] transition-all duration-300 ${
                  menuOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />

              <span
                className={`h-[1.5px] w-[19px] rounded-full bg-[var(--color-foreground)] transition-all duration-300 ${
                  menuOpen ? "scale-x-0 opacity-0" : ""
                }`}
              />

              <span
                className={`h-[1.5px] w-[19px] rounded-full bg-[var(--color-foreground)] transition-all duration-300 ${
                  menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* =========================================
          MOBILE SIDEBAR
          Overlay | Glass Panel | Navigation | CTA
      ========================================= */}

      <div
        className={`fixed inset-0 z-[1100] bg-[rgba(56,40,32,0.48)] backdrop-blur-[3px] transition-all duration-500 ${
          menuOpen
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      >
        <aside
          id="mobile-navigation"
          className={`absolute right-0 top-0 flex h-[100dvh] w-full flex-col overflow-y-auto border-l border-white/60 bg-[rgba(244,239,229,0.88)] px-6 py-7 shadow-[-20px_0_60px_rgba(56,40,32,0.14)] backdrop-blur-[55px] backdrop-saturate-[125%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[420px] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal={menuOpen ? "true" : undefined}
          aria-label="Mobile navigation"
          inert={!menuOpen}
          onClick={(event) => event.stopPropagation()}
        >
          {/* SIDEBAR HEADER */}

          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-6">
            <div className="flex flex-col gap-1">
              <span className=" text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                Ayon Banerjee
              </span>

              <span className="font-[var(--font-display)] text-[25px] leading-tight text-[var(--color-foreground)]">
                Explore.
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="group flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] text-[25px] text-[var(--color-foreground)] transition-all duration-300 hover:rotate-90 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              X
            </button>
          </div>

          {/* NAVIGATION INTRO */}

          <div className="mb-5 mt-9">
            <span className="font-[var(--font-body)] text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Navigate
            </span>

            <p className="mt-2 max-w-[280px] text-[13px] leading-relaxed text-[var(--color-muted)]">
              Explore my work, capabilities, and ideas.
            </p>
          </div>

          {/* MOBILE NAVIGATION LINKS */}

          <nav className="flex flex-col" aria-label="Mobile navigation links">
            {navigation.map((item, index) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={isActive ? "page" : undefined}
                  onClick={closeMenu}
                  className={`group relative flex items-center gap-4 border-b border-[var(--color-border)] py-[19px] transition-all duration-500 ease-out motion-reduce:transition-none ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                  style={{
                    transitionDelay: menuOpen ? `${index * 75}ms` : "0ms",
                  }}
                >
                  {/* Active Indicator */}

                  <span
                    className={`absolute bottom-0 left-0 top-0 w-[2px] origin-center transition-transform duration-300 ${
                      isActive
                        ? "scale-y-100 bg-[var(--color-primary)]"
                        : "scale-y-0 bg-[var(--color-primary)] group-hover:scale-y-100"
                    }`}
                  />

                  {/* Number */}

                  <span
                    className={`w-7 font-[var(--font-body)] text-[11px] tabular-nums transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-muted)]"
                    }`}
                  >
                    0{index + 1}
                  </span>

                  {/* Link Label */}

                  <span
                    className={`flex-1 font-[var(--font-display)] text-[27px] leading-tight transition-all duration-300 group-hover:translate-x-1 ${
                      isActive
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-foreground)] group-hover:text-[var(--color-primary)]"
                    }`}
                  >
                    {item.label}
                  </span>

                  {/* Directional Arrow */}

                  <span
                    aria-hidden="true"
                    className={`text-[18px] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                      isActive
                        ? "translate-x-0 text-[var(--color-primary)] opacity-100"
                        : "translate-x-[-5px] text-[var(--color-muted)] opacity-0 group-hover:translate-x-0 group-hover:text-[var(--color-primary)] group-hover:opacity-100"
                    }`}
                  >
                    ↗
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* BOTTOM ACTION AREA */}

          <div className="mt-auto pt-10">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--color-border)]" />

              <span className=" text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--color-muted)]">
                Have an idea?
              </span>

              <span className="h-px flex-1 bg-[var(--color-border)]" />
            </div>

            {/* MOBILE CTA BUTTON */}

            <Link
              href="/contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="group relative mt-8 flex w-full items-center justify-center gap-4 overflow-hidden border border-[var(--color-primary)] bg-[var(--color-primary)] px-6 py-[17px] text-[14px] font-bold tracking-wide text-white transition-colors duration-300 hover:border-[var(--color-foreground)] hover:bg-[var(--color-foreground)]"
            >
              <span className="relative z-10 font-bolder text-lg text-white">
                Start a Project
              </span>

              <span
                aria-hidden="true"
                className="relative z-10 inline-block text-[19px] font-bold text-white cta-arrow"
              >
                ↗
              </span>
            </Link>

            {/* SIDEBAR FOOTER */}

            <div className="mt-5 flex items-center justify-between">
              <span className="font-[var(--font-body)] text-[10px] text-[var(--color-muted)]">
                Digital Product Builder
              </span>

              <span className=" text-[10px] font-semibold tracking-wide text-[var(--color-muted)]">
                © {new Date().getFullYear()}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
