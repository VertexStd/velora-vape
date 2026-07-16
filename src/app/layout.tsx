import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "VELORA | Premium Vape Experience — Elevate Your Experience",
  description:
    "Discover premium vape devices with modern design and exceptional quality. VELORA — where luxury meets innovation. Visit our flagship store or explore our collection online.",
  keywords: [
    "premium vape",
    "luxury vape shop",
    "vape devices",
    "VELORA",
    "premium devices",
    "vape collection",
  ],
  authors: [{ name: "VELORA" }],
  openGraph: {
    title: "VELORA | Premium Vape Experience",
    description:
      "Premium Devices. Modern Design. Exceptional Quality. Elevate your experience with VELORA.",
    type: "website",
    locale: "en_US",
    siteName: "VELORA",
  },
  twitter: {
    card: "summary_large_image",
    title: "VELORA | Premium Vape Experience",
    description:
      "Premium Devices. Modern Design. Exceptional Quality.",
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
    <html lang="en" className={`${inter.variable} ${syne.variable} scroll-smooth`}>
      <body className="bg-[#050505] font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
