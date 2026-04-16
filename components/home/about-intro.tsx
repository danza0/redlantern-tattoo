"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Heart, Shield, Users } from "lucide-react";

const pillars = [
  {
    icon: Heart,
    title: "Comfort First",
    body: "From your first message to the final reveal, we make sure every step feels easy and personal.",
  },
  {
    icon: Shield,
    title: "Safety Always",
    body: "Hospital-grade sterilization, single-use needles, and premium materials — every time, no exceptions.",
  },
  {
    icon: Users,
    title: "Community-Driven",
    body: "LGBTQ+ friendly and women-owned. A studio where everyone belongs, and everyone leaves with something beautiful.",
  },
];

export function AboutIntro() {
  return (
    <section
      className="relative py-24 bg-card grain overflow-hidden"
      aria-labelledby="about-intro-heading"
    >
      {/* Decorative gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-3">
              Who we are
            </p>
            <h2 id="about-intro-heading" className="font-display text-headline mb-6">
              Victoria&apos;s Friendliest Walk-In Shop
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              Welcome to Red Lantern Tattoo, located in the heart of Victoria&apos;s
              Chinatown. Led by owner and operator Rebecca Lofsnes, our studio is
              dedicated to creating exceptional tattoos in a warm and welcoming
              atmosphere.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Co-owner Cam Davis, renowned for his American Traditional style, often
              visits to collaborate with our talented team. Whether it&apos;s your first
              tattoo or the next addition to your collection, we&apos;re here to make your
              vision a reality.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#B91C1C] hover:gap-3 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
            >
              Our full story <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Three pillars */}
          <div className="flex flex-col gap-5">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex gap-4 rounded-xl border border-border bg-background p-5"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B91C1C]/10">
                  <p.icon className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
