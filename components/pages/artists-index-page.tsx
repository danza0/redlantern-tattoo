"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AtSign, ArrowRight } from "lucide-react";
import { ARTISTS } from "@/content/artists";
import { GrainOverlay } from "@/components/shared/grain-overlay";

export function ArtistsIndexPage() {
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
            background: "radial-gradient(ellipse 50% 60% at 50% 80%, rgba(185,28,28,0.12) 0%, transparent 70%)",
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
            The team
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-display text-display text-[#F5EFE4] mb-6"
          >
            Our <span className="text-[#B91C1C]">Artists</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-[#F5EFE4]/70 max-w-xl mx-auto"
          >
            Tattoo appointments are booked directly via each artist&apos;s AtSign.
            Browse their work and reach out!
          </motion.p>
        </div>
      </section>

      {/* Artists grid */}
      <section className="py-24 bg-background" aria-label="Artist list">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARTISTS.map((artist, i) => (
              <motion.article
                key={artist.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group rounded-xl border border-border bg-card overflow-hidden hover:border-[#B91C1C]/40 transition-colors"
              >
                {/* Portrait */}
                <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-7xl text-muted-foreground/20">
                      {artist.name[0]}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#B91C1C]/0 group-hover:bg-[#B91C1C]/8 transition-colors duration-300" />
                </div>

                <div className="p-6">
                  <h2 className="font-display text-xl text-foreground mb-1">
                    {artist.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    {artist.specialty}
                  </p>

                  <div className="flex items-center gap-3">
                    <Link
                      href={`/artists/${artist.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B91C1C] hover:gap-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                    >
                      View Gallery <ArrowRight className="w-4 h-4" />
                    </Link>

                    {artist.instagram && (
                      <a
                        href={artist.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${artist.name} on AtSign`}
                        className="ml-auto text-muted-foreground hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm p-1"
                      >
                        <AtSign className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 text-center text-sm text-muted-foreground"
          >
            Interested in a piercing?{" "}
            <Link
              href="/piercing"
              className="text-[#B91C1C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
            >
              Visit our Piercing page
            </Link>
          </motion.p>
        </div>
      </section>
    </>
  );
}
