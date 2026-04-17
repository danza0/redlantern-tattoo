"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, AtSign, Share2 } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { GrainOverlay } from "@/components/shared/grain-overlay";
import { SITE } from "@/content/site";

export function ContactPageComponent() {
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
            Get in touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-display text-display text-[#F5EFE4] mb-6"
          >
            Contact <span className="text-[#B91C1C]">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-[#F5EFE4]/70 max-w-2xl mx-auto"
          >
            Questions, appointments, consultations — we&apos;d love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Form + info */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3 rounded-2xl border border-border bg-card p-8"
            >
              <h2 className="font-display text-2xl text-foreground mb-6">
                Send us a message
              </h2>
              <Suspense fallback={<div className="h-40 animate-pulse rounded-lg bg-muted" />}>
                <ContactForm />
              </Suspense>
            </motion.div>

            {/* Info sidebar */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2 flex flex-col gap-8"
            >
              {/* Hours + Address + Phone */}
              <div className="rounded-xl border border-border bg-card p-6 space-y-5">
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
              </div>

              {/* Social */}
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="text-sm font-semibold text-foreground mb-4">Follow Us</p>
                <div className="flex flex-col gap-3">
                  <a
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                  >
                    <Share2 className="w-4 h-4 shrink-0" />
                    Facebook
                  </a>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
                  >
                    <AtSign className="w-4 h-4 shrink-0" />
                    @red_lantern_tattoo
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden border border-border aspect-video">
                <iframe
                  title="Red Lantern Tattoo location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2644.647706948234!2d-123.36935812286636!3d48.42840117129637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548f748038f8e7b3%3A0x1b6f4e4c5b5c82aa!2s551%20Fisgard%20St%2C%20Victoria%2C%20BC%20V8W%203G9!5e0!3m2!1sen!2sca!4v1713000000000!5m2!1sen!2sca"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}
