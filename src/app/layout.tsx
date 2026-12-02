import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionPrimitives";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SEVEN — Your Wealth. Your Way.",
    template: "%s | SEVEN",
  },
  description:
    "Access credit against eligible investments without having to sell your holdings. SEVEN is developing a portfolio-backed revolving credit facility and card, subject to assessment, approval and collateral arrangements.",
  applicationName: "SEVEN",
  keywords: [
    "SEVEN",
    "portfolio-backed credit",
    "revolving credit facility",
    "portfolio-backed credit card",
    "investment-backed liquidity",
    "fintech",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: "SEVEN",
    title: "SEVEN — Your wealth. Your way.",
    description:
      "Access credit against eligible investments without having to sell your holdings, subject to assessment, approval and collateral arrangements.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEVEN — Your wealth. Your way.",
    description:
      "Portfolio-backed revolving credit and card under development for eligible investors.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${ibmPlexMono.variable} h-full`}
    >
      <head>
        <noscript>
          <style>{`.seven-reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col bg-[#F3F6FA] text-[#0E1A2C] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-[#0E1426] focus:px-4 focus:py-2 focus:text-[13.5px] focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
