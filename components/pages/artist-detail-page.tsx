"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, AtSign, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Artist } from "@/content/artists";
import { GrainOverlay } from "@/components/shared/grain-overlay";

interface Props {
  artist: Artist;
}

export function ArtistDetailPage({ artist }: Props) {
  const contactUrl = `/contact?artist=${artist.slug}`;

  return (
    <>
      {/* Hero */}
      <section
        className="relative py-20 grain overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #141012 0%, #1a0808 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 40% 50% at 50% 90%, rgba(185,28,28,0.12) 0%, transparent 70%)",
          }}
        />
        <GrainOverlay />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/artists"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[#B91C1C] transition-colors mb-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Artists
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="aspect-square max-w-sm mx-auto lg:mx-0 rounded-2xl bg-muted border border-border overflow-hidden"
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-display text-9xl text-muted-foreground/20">
                  {artist.name[0]}
                </span>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-3">
                Artist
              </p>
              <h1 className="font-display text-display text-[#F5EFE4] mb-3">
                {artist.name}
              </h1>
              <p className="text-base text-[#F5EFE4]/60 mb-6">{artist.specialty}</p>

              <div className="flex flex-wrap gap-3">
                {artist.instagram && (
                  <a
                    href={artist.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#B91C1C] hover:bg-[#8B0000] text-white px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    <AtSign className="w-4 h-4" />
                    {artist.instagramHandle ?? "Follow on AtSign"}
                  </a>
                )}

                <Link
                  href={contactUrl}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#F5EFE4]/20 text-[#F5EFE4] hover:bg-[#F5EFE4]/5 hover:border-[#F5EFE4]/40 px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  <Mail className="w-4 h-4" />
                  Request a Booking
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-2xl text-foreground mb-6">
              About {artist.name.split(" ")[0]}
            </h2>
            <div className="text-muted-foreground leading-relaxed space-y-4">
              {artist.bio.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      {artist.gallerySrcs.length > 0 ? (
        <section className="py-20 bg-card" aria-label={`${artist.name}'s gallery`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-2xl text-foreground mb-8"
            >
              Gallery
            </motion.h2>
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {artist.gallerySrcs.map((src, i) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-lg overflow-hidden border border-border"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Gallery image ${i + 1} by ${artist.name}`}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-20 bg-card">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-dashed border-border py-16 px-8"
            >
              <p className="text-muted-foreground text-sm mb-4">
                Gallery coming soon — follow on AtSign to see the latest work.
              </p>
              {artist.instagram && (
                <a
                  href={artist.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#B91C1C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                >
                  <AtSign className="w-4 h-4" />
                  {artist.instagramHandle ?? "View on AtSign"}
                </a>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Booking CTA */}
      <section className="py-16 bg-background border-t border-border">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-xl text-foreground mb-4">
              Ready to book with {artist.name.split(" ")[0]}?
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Use our contact form and mention {artist.name.split(" ")[0]} — we&apos;ll get you connected.
            </p>
            <Link
              href={contactUrl}
              className={cn(
                buttonVariants(),
                "bg-[#B91C1C] hover:bg-[#8B0000] text-white shadow-[0_0_16px_rgba(185,28,28,0.35)] hover:shadow-[0_0_24px_rgba(185,28,28,0.5)] transition-all"
              )}
            >
              Request a Booking with {artist.name.split(" ")[0]}
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
