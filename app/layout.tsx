import type { Metadata } from "next";
import { Bungee, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/site/theme-provider";
import { LocalBusinessJsonLd } from "@/components/shared/json-ld";
import { LetsChatButton } from "@/components/shared/lets-chat-button";

const displayFont = Bungee({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.redlanterntattoo.com"),
  title: {
    default: "Red Lantern Tattoo & Piercing | Victoria BC",
    template: "%s | Red Lantern Tattoo & Piercing",
  },
  description:
    "Walk-in tattoo and piercing studio in Victoria's Chinatown. Electric & hand-poked tattoos, fine line, piercings. Open 7 days, 11 AM–6 PM. LGBTQ+ friendly · Women-owned.",
  keywords: [
    "tattoo Victoria BC",
    "piercing Victoria BC",
    "walk-in tattoo",
    "hand-poked tattoo",
    "fine line tattoo",
    "Chinatown Victoria",
    "LGBTQ friendly tattoo",
    "women-owned tattoo studio",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://www.redlanterntattoo.com",
    siteName: "Red Lantern Tattoo & Piercing",
    title: "Red Lantern Tattoo & Piercing | Victoria BC",
    description:
      "Walk-in tattoo and piercing studio in Victoria's Chinatown. LGBTQ+ friendly · Women-owned.",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Red Lantern Tattoo & Piercing | Victoria BC",
    description: "Walk-in tattoo & piercing studio in Victoria's Chinatown.",
    images: ["/og/og-default.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/brand/favicon.ico",
    apple: "/brand/apple-touch-icon.png",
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
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        <LocalBusinessJsonLd />
        <ThemeProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <LetsChatButton />
          <Toaster position="bottom-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
