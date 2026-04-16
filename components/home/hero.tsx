"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookNowSheet } from "@/components/site/book-now-sheet";
import { CatMascotPlaceholder } from "@/components/shared/cat-mascot";
import { GrainOverlay } from "@/components/shared/grain-overlay";
import { ChevronDown } from "lucide-react";
import { SITE } from "@/content/site";

const EASE_OUT = [0.22, 1, 0.36, 1] as [number, number, number, number];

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
    <section className="relative min-h-dvh flex items-center grain overflow-hidden">
      {/* Background radial gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 70% 55%, rgba(185,28,28,0.12) 0%, transparent 60%), radial-gradient(ellipse 100% 100% at 50% 100%, rgba(185,28,28,0.06) 0%, transparent 60%)",
        }}
      />
      <GrainOverlay />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text side */}
          <div className="text-center lg:text-left">
            {/* Studio badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-[#C9A14A]/30 text-xs font-medium text-[#C9A14A] tracking-widest uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C] animate-pulse" />
              Victoria&apos;s Chinatown · Est. 2018
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.1}
              className="text-display mb-6"
            >
              Electric &amp;{" "}
              <span className="text-[#B91C1C] glow-red-text">
                Hand-Poked
              </span>{" "}
              Tattoos, and Piercings
            </motion.h1>

            {/* Sub-line */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.2}
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0"
            >
              {SITE.hoursShort} · Walk-ins welcome
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.3}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <BookNowSheet>
                <Button
                  size="lg"
                  className="bg-[#B91C1C] hover:bg-[#8B0000] text-white font-semibold px-8 shadow-[0_0_20px_rgba(185,28,28,0.4)] hover:shadow-[0_0_32px_rgba(185,28,28,0.6)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  Book Now
                </Button>
              </BookNowSheet>

              <Link
                href="/artists"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-border text-foreground hover:bg-muted hover:border-[#B91C1C]/50 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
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
              custom={0.4}
              className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground"
            >
              <a
                href={SITE.social.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
              >
                <span className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#C9A14A]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </span>
                <span>
                  <strong className="text-foreground">{SITE.rating}★</strong>{" "}
                  on Google · {SITE.reviewCount}+ reviews
                </span>
              </a>
            </motion.div>
          </div>

          {/* Cat mascot side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 }}
            className="flex justify-center lg:justify-end"
          >
            <CatMascotPlaceholder size="hero" showGlow />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: [0.42, 0, 0.58, 1] as [number, number, number, number] }}
        aria-hidden="true"
      >
        <ChevronDown className="w-5 h-5 text-muted-foreground/50" />
      </motion.div>
    </section>
  );
}
