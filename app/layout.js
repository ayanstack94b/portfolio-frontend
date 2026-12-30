import { Manrope, DM_Serif_Display } from "next/font/google";
import "./globals.css";

import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import SmoothScroll from "@/src/components/shared/SmoothScroll";
import GlobalBackground from "@/src/components/effects/GlobalBackground";
import Chatbot from "@/src/components/chatbot/Chatbot";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Ayan Banerjee | Digital Product Builder",
    template: "%s | Ayan Banerjee",
  },
  description: "I turn business ideas into useful digital products.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSerifDisplay.variable}`}
    >
      <body id="top" className="min-h-screen antialiased">
        <GlobalBackground />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <SmoothScroll>{children}</SmoothScroll>

          <Footer />
        </div>

        <Chatbot />
      </body>
    </html>
  );
}
