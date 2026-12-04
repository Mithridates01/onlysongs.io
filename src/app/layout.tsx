import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import "./globals.css";

// Font files live in the repo (src/app/fonts, OFL-1.1) so builds never fetch
// from Google Fonts, which once failed a deploy. Served from our origin, so the
// CSP stays font-src 'self'.
const sora = localFont({ src: "./fonts/sora.woff2", weight: "100 800", variable: "--font-display" });
const geist = localFont({ src: "./fonts/geist.woff2", weight: "100 900", variable: "--font-body" });
const geistMono = localFont({ src: "./fonts/geist-mono.woff2", weight: "100 900", variable: "--font-mono" });

export const metadata: Metadata = {
  title: "OnlySongs",
  description: "OnlySongs replaces a playing Spotify podcast or audiobook with a song you chose.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0B0C10", colorScheme: "dark" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Reading the request makes every page render per request, so Next can stamp
  // each page's scripts with that request's CSP nonce (see src/middleware.ts).
  await headers();
  return (
    <html lang="en" className={`${sora.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
