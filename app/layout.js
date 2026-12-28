import { Manrope, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/layout/Navbar";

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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),

  title: {
    default: "Ayan Banerjee | Digital Product Builder",
    template: "%s | Ayan Banerjee",
  },

  description:
    "I turn business ideas into useful digital products. Explore my work in product thinking, UX/UI design, web development and AI-assisted solutions.",

  applicationName: "Ayan Banerjee",

  keywords: [
    "Ayan Banerjee",
    "Digital Product Builder",
    "Product Design",
    "UI UX Design",
    "Web Development",
    "AI Automation",
    "Digital Solutions",
    "Kolkata",
  ],

  authors: [{ name: "Ayan Banerjee" }],

  creator: "Ayan Banerjee",

  openGraph: {
    title: "Ayan Banerjee | Digital Product Builder",
    description: "Turning business ideas into useful digital products.",
    type: "website",
    locale: "en_IN",
    siteName: "Ayan Banerjee",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
};


export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSerifDisplay.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />

        {children}
      </body>
    </html>
  );
}
