"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookNowSheet } from "@/components/site/book-now-sheet";
import { GrainOverlay } from "@/components/shared/grain-overlay";

export function CtaBand() {
  return (
    <section className="relative py-20 overflow-hidden grain" style={{
      background: "linear-gradient(135deg, #141012 0%, #1a0a0a 50%, #141012 100%)",
    }}>
      {/* Red glow accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(185,28,28,0.15) 0%, transparent 70%)",
        }}
      />
      {/* Gold hairlines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent" />

      <GrainOverlay />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-headline text-[#F5EFE4] mb-4">
            Walk-ins welcome — stop by, or{" "}
            <span className="text-[#B91C1C] glow-red-text">book ahead.</span>
          </h2>
          <p className="text-base text-[#F5EFE4]/60 mb-8">
            Open 7 days a week · 11 AM – 6 PM · 551 Fisgard St, Victoria BC
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowSheet>
              <Button
                size="lg"
                className="bg-[#B91C1C] hover:bg-[#8B0000] text-white font-semibold px-8 shadow-[0_0_24px_rgba(185,28,28,0.5)] hover:shadow-[0_0_40px_rgba(185,28,28,0.7)] transition-all duration-200"
              >
                Book Now
              </Button>
            </BookNowSheet>

            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-[#F5EFE4]/20 text-[#F5EFE4] hover:bg-[#F5EFE4]/5 hover:border-[#F5EFE4]/40"
              )}
            >
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
