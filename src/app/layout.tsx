import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
  axes: ["opsz"],
});

const description =
  "Omar Reda is a senior full stack developer in Cairo, open to relocating to Germany, the Netherlands or Portugal. React, Node.js, and TypeScript on a Cloud Fortified Atlassian Marketplace app.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.omarreda.dev"),
  title: "Omar Reda — Senior Full Stack Developer",
  description,
  alternates: { canonical: "/" },
  authors: [{ name: "Omar Reda", url: "https://www.omarreda.dev" }],
  openGraph: {
    type: "website",
    url: "https://www.omarreda.dev",
    siteName: "Omar Reda",
    title: "Omar Reda — I used to build buildings. Now I build software.",
    description,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omar Reda — Senior Full Stack Developer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#e3dcd0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${bricolage.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-desk font-sans text-ink" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
