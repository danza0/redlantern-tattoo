"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { BookNowSheet } from "@/components/site/book-now-sheet";
import { Menu, Share2, AtSign, MapPin } from "lucide-react";
import { SITE } from "@/content/site";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Artists", href: "/artists" },
  { label: "Piercing", href: "/piercing" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: SITE.social.facebook, Icon: Share2 },
  { label: "AtSign", href: SITE.social.instagram, Icon: AtSign },
  { label: "Google Maps", href: SITE.social.googleMaps, Icon: MapPin },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A14A] rounded-sm"
            aria-label="Red Lantern Tattoo — home"
          >
            <Image
              src="/brand/logo.png"
              alt=""
              width={40}
              height={40}
              priority
              className="w-9 h-9 object-contain drop-shadow-[0_0_8px_rgba(185,28,28,0.35)]"
            />
            <Image
              src="/brand/wordmark.png"
              alt="Red Lantern Tattoo"
              width={520}
              height={140}
              priority
              className="h-7 sm:h-8 w-auto hidden xs:block"
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm ${
                  pathname === href
                    ? "text-[#B91C1C]"
                    : "text-muted-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Social + CTA (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm p-1"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}

            <BookNowSheet>
              <Button
                className="ml-2 bg-[#B91C1C] hover:bg-[#8B0000] text-white font-semibold shadow-[0_0_12px_rgba(185,28,28,0.4)] hover:shadow-[0_0_20px_rgba(185,28,28,0.6)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                size="sm"
              >
                Book Now
              </Button>
            </BookNowSheet>
          </div>

          {/* Mobile: Book Now + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <BookNowSheet>
              <Button
                size="sm"
                className="bg-[#B91C1C] hover:bg-[#8B0000] text-white text-xs shadow-[0_0_10px_rgba(185,28,28,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                Book
              </Button>
            </BookNowSheet>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  />
                }
              >
                <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex flex-col w-72 bg-card border-border"
              >
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1 mt-8 flex-1"
                >
                  {NAV_LINKS.map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-3 rounded-lg text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                        pathname === href
                          ? "bg-[#B91C1C]/10 text-[#B91C1C]"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      {label}
                    </Link>
                  ))}
                </nav>

                {/* Social icons at bottom of mobile menu */}
                <div className="flex items-center gap-4 pt-6 pb-4 border-t border-border">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-muted-foreground hover:text-[#B91C1C] transition-colors p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
