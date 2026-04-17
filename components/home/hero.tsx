"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookNowSheet } from "@/components/site/book-now-sheet";
import { CatMascot } from "@/components/shared/cat-mascot";
import { GrainOverlay } from "@/components/shared/grain-overlay";
import { ChevronDown, Star } from "lucide-react";
import { SITE } from "@/content/site";

const EASE_OUT = [0.22, 1, 0.36, 1] as [number, number, number, number];
const EASE_IN_OUT = [0.42, 0, 0.58, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, delay },
  }),
};

export function Hero() {
  return (
    <section className="relative min-h-dvh flex items-center overflow-hidden">
      {/* Studio-interior background */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/brand/studio-interior.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark/red gradient overlay for text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,16,18,0.78) 0%, rgba(26,10,10,0.86) 60%, rgba(20,16,18,0.95) 100%)",
          }}
        />
        {/* Red radial hotspot behind the cat */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 55% at 50% 45%, rgba(185,28,28,0.35) 0%, transparent 65%)",
          }}
        />
      </div>
      <GrainOverlay />

      {/* Gold hairlines (chinatown lantern-frame) */}
      <div
        aria-hidden="true"
        className="absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/50 to-transparent"
      />

      {/* Decorative lantern corner ornaments */}
      <LanternCornerOrnament className="absolute top-24 left-4 sm:left-8 lg:left-12 w-10 lg:w-14 text-[#C9A14A]/70" />
      <LanternCornerOrnament
        className="absolute top-24 right-4 sm:right-8 lg:right-12 w-10 lg:w-14 text-[#C9A14A]/70"
        flip
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-28 lg:py-32 text-center">
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="text-[10px] sm:text-xs font-medium text-[#C9A14A] tracking-[0.3em] uppercase mb-8 inline-flex items-center gap-3"
        >
          <span className="h-px w-8 bg-[#C9A14A]/60" />
          Victoria&apos;s Chinatown · Est. 2018
          <span className="h-px w-8 bg-[#C9A14A]/60" />
        </motion.p>

        {/* Cat mascot — the star */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.1}
          className="flex justify-center mb-6"
        >
          <CatMascot size="hero" showGlow priority />
        </motion.div>

        {/* Wordmark image (real brand type) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.2}
          className="flex justify-center mb-6"
        >
          <Image
            src="/brand/wordmark.png"
            alt="Red Lantern Tattoo"
            width={520}
            height={140}
            priority
            className="w-72 sm:w-96 lg:w-[460px] h-auto drop-shadow-[0_0_24px_rgba(201,161,74,0.35)]"
          />
        </motion.div>

        {/* Minimal tagline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.3}
          className="text-sm sm:text-base text-[#F5EFE4]/70 mb-10 font-medium tracking-wide"
        >
          Tattoo &amp; Piercing · {SITE.hoursShort} · Walk-ins Welcome
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.4}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10"
        >
          <BookNowSheet>
            <Button
              size="lg"
              className="bg-[#B91C1C] hover:bg-[#8B0000] text-white font-semibold px-8 shadow-[0_0_24px_rgba(185,28,28,0.5)] hover:shadow-[0_0_36px_rgba(185,28,28,0.7)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              Book Now
            </Button>
          </BookNowSheet>

          <Link
            href="/artists"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-[#C9A14A]/40 bg-transparent text-[#F5EFE4] hover:bg-[#C9A14A]/10 hover:border-[#C9A14A]/70 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A14A]"
            )}
          >
            Meet the Artists
          </Link>
        </motion.div>

        {/* Rating pill */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.5}
        >
          <a
            href={SITE.social.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9A14A]/25 bg-[#141012]/40 backdrop-blur-sm hover:border-[#C9A14A]/50 hover:bg-[#141012]/60 transition-all text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A14A]"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 text-[#C9A14A]"
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
            </span>
            <span className="text-[#F5EFE4]/85">
              <strong className="text-[#F5EFE4] font-semibold">
                {SITE.rating}
              </strong>{" "}
              · {SITE.reviewCount}+ Google reviews
            </span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 6, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: EASE_IN_OUT,
        }}
        aria-hidden="true"
      >
        <ChevronDown className="w-5 h-5 text-[#C9A14A]/60" />
      </motion.div>
    </section>
  );
}

/** Decorative gold ornament that evokes a hanging lantern tassel. */
function LanternCornerOrnament({
  className,
  flip,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 120"
      fill="none"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      {/* String */}
      <line x1="30" y1="0" x2="30" y2="20" stroke="currentColor" strokeWidth="1" />
      {/* Lantern body */}
      <ellipse cx="30" cy="40" rx="18" ry="22" fill="currentColor" opacity="0.18" />
      <ellipse
        cx="30"
        cy="40"
        rx="18"
        ry="22"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      {/* Lantern ribs */}
      <line x1="12" y1="40" x2="48" y2="40" stroke="currentColor" strokeWidth="0.8" />
      <path d="M30 20 Q22 40 30 60" stroke="currentColor" strokeWidth="0.6" fill="none" />
      <path d="M30 20 Q38 40 30 60" stroke="currentColor" strokeWidth="0.6" fill="none" />
      {/* Tassel */}
      <line x1="30" y1="62" x2="30" y2="72" stroke="currentColor" strokeWidth="1" />
      <circle cx="30" cy="76" r="3" fill="currentColor" opacity="0.7" />
      <line x1="26" y1="80" x2="24" y2="110" stroke="currentColor" strokeWidth="0.8" />
      <line x1="30" y1="80" x2="30" y2="114" stroke="currentColor" strokeWidth="0.8" />
      <line x1="34" y1="80" x2="36" y2="110" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
