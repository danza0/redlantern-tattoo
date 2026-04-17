"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, CheckCircle2, Droplets, Shield, Clock } from "lucide-react";
import { FaqSection } from "@/components/home/faq";
import { GrainOverlay } from "@/components/shared/grain-overlay";
import { SITE } from "@/content/site";
import { PIERCING_FAQ } from "@/content/faq";
import { getArtistBySlug } from "@/content/artists";

const aftercare = [
  {
    icon: Droplets,
    title: "Saline Rinse",
    body: "Clean twice daily with sterile saline spray. No harsh soaps or alcohol.",
  },
  {
    icon: Shield,
    title: "Keep it Dry",
    body: "Avoid submerging in pools, lakes, or hot tubs during the healing period.",
  },
  {
    icon: CheckCircle2,
    title: "Hands Off",
    body: "Resist touching or rotating the jewelry — let it heal undisturbed.",
  },
  {
    icon: Clock,
    title: "Patience",
    body: "Healing times vary (4 weeks to 12 months by placement). Your piercer will guide you.",
  },
];

export function PiercingPage() {
  const sasha = getArtistBySlug("sasha");

  return (
    <>
      {/* Hero */}
      <section
        className="relative py-24 grain overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #141012 0%, #1a0808 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 50% 80%, rgba(185,28,28,0.12) 0%, transparent 70%)",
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
            Professional piercings
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-display text-display text-[#F5EFE4] mb-6"
          >
            Piercing{" "}
            <span className="text-[#B91C1C]">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-[#F5EFE4]/70 max-w-2xl mx-auto mb-8"
          >
            Walk-in piercings welcome during open hours. Book ahead for the best
            experience with Sasha, our dedicated piercing specialist.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <a
              href={SITE.booking.piercing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] hover:bg-[#8B0000] text-white px-8 py-3 font-semibold text-base transition-all shadow-[0_0_20px_rgba(185,28,28,0.4)] hover:shadow-[0_0_32px_rgba(185,28,28,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              Book a Piercing Online
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Sasha profile */}
      {sasha && (
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center rounded-2xl border border-border bg-card p-8 md:p-12"
            >
              {/* Portrait placeholder */}
              <div className="aspect-square max-w-xs mx-auto rounded-2xl bg-muted border border-border flex items-center justify-center">
                <span className="font-display text-8xl text-muted-foreground/20">
                  {sasha.name[0]}
                </span>
              </div>

              <div>
                <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-3">
                  Meet your piercer
                </p>
                <h2 className="font-display text-3xl text-foreground mb-2">{sasha.name}</h2>
                <p className="text-[#B91C1C] text-sm font-medium mb-4">{sasha.specialty}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {sasha.bio}
                </p>
                <a
                  href={SITE.booking.piercing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] hover:bg-[#8B0000] text-white px-6 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  Book with Sasha
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Aftercare */}
      <section className="py-20 bg-card grain" aria-labelledby="aftercare-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-2">
              Healing your piercing
            </p>
            <h2 id="aftercare-heading" className="font-display text-headline">
              Aftercare Guide
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aftercare.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl border border-border bg-background p-6"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#B91C1C]/10 mb-4">
                  <item.icon className="w-6 h-6 text-[#B91C1C]" aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection items={PIERCING_FAQ} heading="Piercing FAQ" />

      {/* Final CTA */}
      <section className="py-16 bg-card border-t border-border">
        <div className="mx-auto max-w-xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-2xl text-foreground mb-4">
              Ready to get pierced?
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Walk in any day between 11 AM and 6 PM, or book ahead to reserve
              your spot with Sasha.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={SITE.booking.piercing}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B91C1C] hover:bg-[#8B0000] text-white px-6 py-2.5 text-sm font-semibold transition-all shadow-[0_0_16px_rgba(185,28,28,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                Book Online
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border text-foreground hover:bg-muted px-6 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
