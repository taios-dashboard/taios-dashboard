import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PWAServiceWorkerRegistration from "@/components/PWAServiceWorkerRegistration";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TAIOS | Tobee AI Operating System",
  description:
    "AI-ready real estate operating system for Tobee Empires, covering leads, properties, inspections, marketing workflows, and management reporting.",
  applicationName: "TAIOS",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "TAIOS",
    statusBarStyle: "default",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#dc2626",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PWAServiceWorkerRegistration />
        {children}
      </body>
    </html>
  );
}
