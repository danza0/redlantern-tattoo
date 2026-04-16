"use client";

import Link from "next/link";
import { useState } from "react";
import { Share2, AtSign, MapPin, Sun, Moon, Phone, Clock, MapPinIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CatMascotPlaceholder } from "@/components/shared/cat-mascot";
import { useTheme } from "@/components/site/theme-provider";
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

export function Footer() {
  const { theme, toggleTheme } = useTheme();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer className="relative bg-card border-t border-border grain overflow-hidden">
      {/* Gold hairline top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12">
                <CatMascotPlaceholder size="sm" showGlow={false} />
              </div>
              <div>
                <div className="font-display text-lg leading-tight">
                  <span className="text-[#B91C1C]">Red</span>{" "}
                  <span className="text-foreground">Lantern</span>
                </div>
                <div className="text-xs text-muted-foreground">Tattoo & Piercing</div>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mt-4">
              {SITE.badges.map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-medium px-2 py-1 rounded-full border border-[#C9A14A]/30 text-[#C9A14A]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Nav + contact */}
          <div>
            <h3 className="font-display text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + info */}
          <div>
            <h3 className="font-display text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Visit Us
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <MapPinIcon className="w-4 h-4 mt-0.5 shrink-0 text-[#B91C1C]" />
                <span>
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </span>
              </li>
              <li className="flex gap-2">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#B91C1C]" />
                <span>{SITE.hours}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#B91C1C]" />
                <a
                  href={SITE.phoneHref}
                  className="hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                >
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Stay Connected
            </h3>
            {submitted ? (
              <p className="text-sm text-[#B91C1C] font-medium">
                Thanks for submitting!
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col gap-2">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="footer-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background border-border text-sm h-9 focus-visible:ring-[#B91C1C]"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="bg-[#B91C1C] hover:bg-[#8B0000] text-white w-full"
                >
                  Subscribe
                </Button>
              </form>
            )}

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted-foreground hover:text-[#B91C1C] transition-colors p-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">{SITE.copyright}</p>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-3.5 h-3.5" />
                Light mode
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" />
                Dark mode
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
