"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTISTS } from "@/content/artists";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  }),
};

export function ArtistsStrip() {
  return (
    <section className="py-24 bg-background" aria-labelledby="artists-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-2">
              Meet the team
            </p>
            <h2
              id="artists-heading"
              className="font-display text-headline"
            >
              Our Artists
            </h2>
          </div>
          <Link
            href="/artists"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B91C1C] hover:gap-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
          >
            See all artists
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Horizontally scrollable cards */}
        <div
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          role="list"
        >
          {ARTISTS.map((artist, i) => (
            <motion.article
              key={artist.slug}
              role="listitem"
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              className="snap-start shrink-0 w-56 rounded-xl border border-border bg-card overflow-hidden group hover:border-[#B91C1C]/40 transition-colors"
            >
              {/* Portrait placeholder */}
              <div className="aspect-square bg-muted relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-4xl text-muted-foreground/30">
                    {artist.name[0]}
                  </span>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#B91C1C]/0 group-hover:bg-[#B91C1C]/10 transition-colors duration-300" />
              </div>

              <div className="p-4">
                <h3 className="font-display text-base text-foreground">
                  {artist.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                  {artist.specialtyShort}
                </p>
                <Link
                  href={`/artists/${artist.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C] hover:gap-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                >
                  View Gallery <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
