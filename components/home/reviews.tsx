"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import { REVIEWS } from "@/content/reviews";
import { SITE } from "@/content/site";

export function Reviews() {
  return (
    <section
      className="relative py-24 bg-card grain overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      {/* Decorative gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-medium text-[#C9A14A] tracking-widest uppercase mb-2">
            What clients say
          </p>
          <h2 id="reviews-heading" className="font-display text-headline mb-4">
            Loved by Victoria
          </h2>

          {/* Rating badge */}
          <a
            href={SITE.social.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#C9A14A]/30 hover:border-[#C9A14A]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C9A14A] text-[#C9A14A]" aria-hidden="true" />
              ))}
            </span>
            <span className="text-sm font-semibold text-foreground">
              {SITE.rating} on Google
            </span>
            <span className="text-sm text-muted-foreground">
              {SITE.reviewCount}+ reviews
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-background p-6"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3" aria-label={`${review.rating} stars`}>
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-[#C9A14A] text-[#C9A14A]" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="text-sm text-muted-foreground leading-relaxed mb-4">
                &ldquo;{review.excerpt}&rdquo;
              </blockquote>

              <cite className="not-italic text-xs font-semibold text-foreground">
                — {review.name}
              </cite>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href={SITE.social.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#B91C1C] hover:text-[#8B0000] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] rounded-sm"
          >
            Read all reviews on Google
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
