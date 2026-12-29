import type { Metadata } from "next";
import { DM_Sans, Literata } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Literata({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Oasis Investment Sales | Self-Storage Investment Sales",
    template: "%s | Oasis Investment Sales",
  },
  description:
    "Oasis Investment Sales is a nationwide self-storage investment sales brokerage. Seller representation, broker opinions of value, buyer matching, and in-house offering memorandums.",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Oasis Investment Sales",
    description:
      "Nationwide self-storage investment sales for owners and buyers. Request a broker opinion of value or join the buyer list.",
    type: "website",
    siteName: site.name,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <meta property="og:title" content="Oasis Investment Sales" />
        <meta
          property="og:description"
          content="Nationwide self-storage investment sales for owners and buyers."
        />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
