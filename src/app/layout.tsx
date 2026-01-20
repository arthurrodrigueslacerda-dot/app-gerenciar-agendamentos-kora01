import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "../lib/fonts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kora - Seu tempo no lugar certo",
  description: "Sistema completo de agendamentos para salões, clínicas, barbearias e estúdios. Gerencie seu negócio com simplicidade.",
  keywords: "agendamentos, salão, clínica, barbearia, gestão, marcações, appointments",
  authors: [{ name: "Kora" }],
  openGraph: {
    title: "Kora - Seu tempo no lugar certo",
    description: "Sistema completo de agendamentos para o seu negócio",
    type: "website",
  },
  manifest: "/manifest.json",
  themeColor: "#0A0A23",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Kora",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <head>
        <Script src="/lasy-bridge.js" strategy="beforeInteractive" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
