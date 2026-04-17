"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { SITE } from "@/content/site";

export function MapSection() {
  return (
    <section
      className="py-24 bg-card"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-2">
            Find us
          </p>
          <h2 id="location-heading" className="font-display text-headline">
            Victoria&apos;s Chinatown
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 rounded-xl overflow-hidden border border-border aspect-video"
          >
            <iframe
              title="Red Lantern Tattoo & Piercing location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2644.647706948234!2d-123.36935812286636!3d48.42840117129637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548f748038f8e7b3%3A0x1b6f4e4c5b5c82aa!2s551%20Fisgard%20St%2C%20Victoria%2C%20BC%20V8W%203G9!5e0!3m2!1sen!2sca!4v1713000000000!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Address</p>
                <a
                  href={SITE.social.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                >
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <Clock className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Hours</p>
                <p className="text-sm text-muted-foreground">{SITE.hours}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Phone className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Phone</p>
                <a
                  href={SITE.phoneHref}
                  className="text-sm text-muted-foreground hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                >
                  {SITE.phone}
                </a>
              </div>
            </div>

            <a
              href={SITE.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#B91C1C] text-[#B91C1C] px-5 py-2.5 text-sm font-medium hover:bg-[#B91C1C] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
