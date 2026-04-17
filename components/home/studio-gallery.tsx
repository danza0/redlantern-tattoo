"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as [number, number, number, number];

/**
 * Image-led "inside the shop" section. Uses the real studio photos
 * from the existing Red Lantern brand assets (flash-covered walls,
 * close-up tattoo flash sheets).
 */
export function StudioGallery() {
  return (
    <section
      className="relative py-24 bg-[#141012] overflow-hidden"
      aria-labelledby="studio-heading"
    >
      {/* Gold hairlines top/bottom (lantern-frame) */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Minimal header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="text-center mb-12"
        >
          <p className="text-[10px] font-medium text-[#C9A14A] tracking-[0.3em] uppercase mb-3 inline-flex items-center gap-3">
            <span className="h-px w-6 bg-[#C9A14A]/50" />
            Inside the Shop
            <span className="h-px w-6 bg-[#C9A14A]/50" />
          </p>
          <h2
            id="studio-heading"
            className="font-display text-3xl sm:text-4xl text-[#F5EFE4]"
          >
            Lantern-lit &amp; <span className="text-[#C9A14A]">flash-covered</span>
          </h2>
        </motion.div>

        {/* Two-image masonry */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {/* Main studio photo — spans 2 cols on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="md:col-span-2 group relative rounded-2xl overflow-hidden border border-[#C9A14A]/20 aspect-[4/3] md:aspect-[16/11]"
          >
            <Image
              src="/brand/studio-interior.jpg"
              alt="The Red Lantern Tattoo studio — red walls covered in framed flash sheets, vintage chairs, hanging lanterns"
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {/* Subtle red + gold gradient on hover */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141012]/70 via-transparent to-transparent"
            />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <p className="text-[10px] font-medium text-[#C9A14A] tracking-[0.25em] uppercase mb-1.5">
                The Studio
              </p>
              <p className="text-[#F5EFE4] font-display text-xl sm:text-2xl">
                551 Fisgard St, Victoria BC
              </p>
            </div>
          </motion.div>

          {/* Flash close-up */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            className="group relative rounded-2xl overflow-hidden border border-[#C9A14A]/20 aspect-square md:aspect-auto"
          >
            <Image
              src="/brand/flash-closeup.jpg"
              alt="Close-up of traditional tattoo flash artwork by the Red Lantern crew"
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141012]/70 via-transparent to-transparent"
            />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <p className="text-[10px] font-medium text-[#C9A14A] tracking-[0.25em] uppercase mb-1.5">
                Flash &amp; Custom
              </p>
              <p className="text-[#F5EFE4] font-display text-xl">
                Traditional, neo-trad, hand-poked
              </p>
            </div>
          </motion.div>
        </div>

        {/* CTA — small */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <Link
            href="/artists"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C9A14A] hover:gap-3 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A14A] rounded-sm"
          >
            See all our artists
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
