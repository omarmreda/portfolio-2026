import type { Metadata } from "next";
import { Bebas_Neue, Bricolage_Grotesque, Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const bricolage = Bricolage_Grotesque({
  weight: "800",
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: "Omar Reda — Senior Full Stack Developer",
  description:
    "Omar Reda is a senior full stack developer in Cairo. React, Node.js, and TypeScript on a Cloud Fortified Atlassian Marketplace app, plus product sites across the US and the Middle East.",
  authors: [{ name: "Omar Reda", url: "https://www.linkedin.com/in/omarmreda" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${bebas.variable} ${bricolage.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-desk font-sans text-ink" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
