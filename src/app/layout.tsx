import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { getSite } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSite();
  const base = process.env.SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(base),
    title: { default: `${s.siteName} | Performance Marketing & Affiliate Network`, template: `%s | ${s.siteName}` },
    description: `${s.siteName} connects publishers and advertisers with CPA, CPL and CPS offers, fast payments and real-time tracking.`,
    openGraph: { title: s.siteName, description: s.tagline, type: "website" },
  };
}

// downloaded at build time and served from this site, so visitors never call Google
const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}><Providers>{children}</Providers></body>
    </html>
  );
}
