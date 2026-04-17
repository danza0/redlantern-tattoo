"use client";

import { motion } from "framer-motion";
import { GrainOverlay } from "@/components/shared/grain-overlay";
import { Heart, Shield, Users, Star } from "lucide-react";

const owners = [
  {
    name: "Rebecca Lofsnes",
    role: "Owner & Operator",
    bio: "Rebecca leads Red Lantern with a passion for clean, intentional work. She specializes in hand-poked finger tattoos, freckle placements, and machine fine-line — bringing quiet elegance to every piece.",
  },
  {
    name: "Cam Davis",
    role: "Co-Owner",
    bio: "Renowned for his American Traditional style, Cam regularly collaborates with the team and connects with clients — bringing decades of craftsmanship and a deep respect for tattooing's heritage.",
  },
];

const whyWalkIn = [
  {
    icon: Heart,
    title: "Comfort",
    body: "No long waits between booking and sitting. Walk in, get tattooed, leave happy.",
  },
  {
    icon: Shield,
    title: "Safety",
    body: "Hospital-grade sterilization, single-use needles, and premium materials — every session.",
  },
  {
    icon: Users,
    title: "Community",
    body: "LGBTQ+ friendly and women-owned. A space where every body and every story is welcome.",
  },
];

const timeline = [
  { year: "2018", event: "Red Lantern opens in Victoria's historic Chinatown" },
  { year: "2020", event: "Studio expands team to include multiple tattoo specialists" },
  { year: "2023", event: "Sasha joins as dedicated piercing specialist" },
  { year: "2024", event: "4.9★ on Google with 200+ reviews" },
  { year: "2025", event: "Continuing to grow — walk-ins always welcome" },
];

export function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 grain overflow-hidden" style={{
        background: "linear-gradient(180deg, #141012 0%, #1a0808 100%)",
      }}>
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 50% 60% at 50% 80%, rgba(185,28,28,0.13) 0%, transparent 70%)",
          }}
        />
        <GrainOverlay />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-4"
          >
            Our story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-display text-display text-[#F5EFE4] mb-6"
          >
            About{" "}
            <span className="text-[#B91C1C]">Red Lantern</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-[#F5EFE4]/70 max-w-2xl mx-auto leading-relaxed"
          >
            Victoria&apos;s friendliest walk-in shop, located in the heart of Chinatown.
            A studio dedicated to exceptional tattoos in a warm, welcoming atmosphere.
          </motion.p>
        </div>
      </section>

      {/* Main copy */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="prose prose-lg max-w-none text-muted-foreground"
          >
            <p>
              Welcome to Red Lantern Tattoo, Victoria&apos;s friendliest walk-in shop
              located in the heart of Chinatown. Led by owner and operator{" "}
              <strong className="text-foreground">Rebecca Lofsnes</strong>, our studio
              is dedicated to creating exceptional tattoos in a warm and welcoming
              atmosphere.
            </p>
            <p>
              Co-owner <strong className="text-foreground">Cam Davis</strong>,
              renowned for his American Traditional style, often visits to collaborate
              with our talented team and engage with our clients. We prioritize your
              comfort and safety as we bring your tattoo ideas to life, ensuring every
              experience is enjoyable and professional.
            </p>
            <p>
              Explore our artists&apos; portfolios and let their creativity inspire you.
              Whether it&apos;s your first tattoo or the next addition to your collection,
              we&apos;re here to help make your vision a reality at Red Lantern Tattoo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Walk In */}
      <section className="py-24 bg-card grain">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/30 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-2">
              Why choose us
            </p>
            <h2 className="font-display text-headline">Why Walk In?</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyWalkIn.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-border bg-background p-8 text-center"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#B91C1C]/10 mb-4">
                  <item.icon className="w-7 h-7 text-[#B91C1C]" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the owners */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-2">
              Leadership
            </p>
            <h2 className="font-display text-headline">Meet the Owners</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {owners.map((owner, i) => (
              <motion.div
                key={owner.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <span className="font-display text-2xl text-muted-foreground/40">
                      {owner.name[0]}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground">{owner.name}</h3>
                    <p className="text-sm text-[#B91C1C]">{owner.role}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{owner.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-card grain">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-2">
              Our journey
            </p>
            <h2 className="font-display text-headline">The Red Lantern Story</h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#B91C1C]/40 via-[#C9A14A]/20 to-transparent" aria-hidden="true" />

            <ul className="space-y-8 pl-16">
              {timeline.map((item, i) => (
                <motion.li
                  key={item.year}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="relative"
                >
                  {/* Dot */}
                  <div className="absolute -left-10 top-1.5 w-3 h-3 rounded-full bg-[#B91C1C] ring-4 ring-background" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#C9A14A] tracking-wider">
                    {item.year}
                  </span>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {item.event}
                  </p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Rating bar */}
      <section className="py-12 bg-background border-t border-border">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C9A14A] text-[#C9A14A]" aria-hidden="true" />
              ))}
            </span>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">4.9 out of 5</strong> — 244+ Google reviews and counting.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
