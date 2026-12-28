import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ayon-banerjee-475769340/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/ayanstack94b",
    icon: FaGithub,
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="mt-auto w-full bg-[#2B1D16] text-[#F4EFE5]">
      {/* Main CTA */}
      <section className="w-full">
        <div
          className="
          grid grid-cols-[minmax(0,1fr)_90px]
          md:grid-cols-[minmax(0,1fr)_240px]
          gap-x-3 md:gap-x-16
          gap-y-6
          items-start
          md:items-center
          w-full px-[6%] md:px-[8%]
          py-12 md:py-16
        "
        >
          {/* Heading */}
          <h2
            className="
            col-start-1 row-start-1
            font-display font-normal
            text-[36px] leading-[1.12]
            md:text-[clamp(40px,4vw,54px)]
            tracking-[-0.025em]
          "
          >
            Let&apos;s build
            <br />
            something
            <br className="hidden" />
            <em> together.</em>
          </h2>

          {/* Monogram */}
          <div
            className="
            col-start-2 row-start-1
            w-[90px] md:w-[240px]
            flex items-center justify-center
          "
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={1201}
              height={898}
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Description and CTA */}
          <div
            className="
            col-span-2 row-start-2
            md:col-span-1
            flex flex-col items-start
            gap-5
          "
          >
            <p
              className="
              max-w-[480px]
              text-[13px] md:text-xs
              leading-[1.7]
              text-[#C7B8AB]
            "
            >
              Have an idea or a business challenge? Tell me about it and
              let&apos;s explore how we can turn it into a practical digital
              product.
            </p>

            <Link
              href="/contact"
              className=" inline-flex items-center justify-center gap-2
                        px-5 py-3 rounded-sm
                        bg-[#C66A35] text-white
                        text-xs font-bold
                        transition-colors duration-200
                        hover:!bg-[#F4EFE5] hover:!text-[#382820]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[#C66A35]"
            >
              Start a Conversation
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div
        className="
        border-t border-white/10
        w-full px-[6%] md:px-[8%]
        py-5
      "
      >
        <div
          className="
          flex flex-col gap-5
          md:flex-row md:items-center md:justify-between
        "
        >
          {/* Brand and Socials */}
          <div
            className=" flex items-center justify-between md:justify-start md:gap-7">
            <Link
              href="/"
              aria-label="Ayan Banerjee - Home"
              className="
                inline-flex items-center gap-2
                font-display text-sm
              "
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={1201}
                height={898}
                className="w-[22px] h-[22px] object-contain"
              />
              <span>Ayan Banerjee</span>
            </Link>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="
                    w-8 h-8
                    inline-flex items-center justify-center
                    text-base text-[#F4EFE5]
                    hover:text-[#C66A35]
                    transition-colors
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                  "
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright and Back to Top */}
          <div
            className="
            flex items-center justify-between
            md:justify-end md:gap-8
            text-xs
          "
          >
            <span className="text-white/55">
              © {new Date().getFullYear()} Ayon Banerjee
            </span>

            <a
              href="#top"
              className="
                inline-flex items-center gap-2
                font-semibold
                hover:text-[#C66A35]
                transition-colors
              "
            >
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
