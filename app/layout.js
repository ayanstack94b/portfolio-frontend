import { Manrope, DM_Serif_Display } from "next/font/google";
import "./globals.css";

import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import SmoothScroll from "@/src/components/shared/SmoothScroll";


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
      <body id="top" className="min-h-screen flex flex-col antialiased">
        <SmoothScroll>
          <Navbar />

          {children}

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
