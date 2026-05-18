import { PWAInstallPrompt } from '@/components/shared/PWAInstallPrompt'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PPDB PAUD",
  description:
    "Platform Pendaftaran Peserta Didik Baru (PPDB) PAUD berbasis web dan PWA.",
  keywords: [
    "PPDB",
    "PAUD",
    "Pendaftaran Sekolah",
    "PWA",
    "Next.js",
    "Supabase",
  ],
  authors: [{ name: "PPDB PAUD Team" }],
  icons: {
    icon: "/icon192x192.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",

  openGraph: {
    title: "PPDB PAUD",
    description:
      "Platform PPDB PAUD modern berbasis web dan PWA.",
    url: "https://ppdbpaud.vercel.app",
    siteName: "PPDB PAUD",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "PPDB PAUD",
    description:
      "Platform PPDB PAUD modern berbasis web dan PWA.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        {children}
        <Toaster />
        <PWAInstallPrompt />
      </body>
    </html>
  );
}