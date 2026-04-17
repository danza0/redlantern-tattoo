"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, AtSign, Share2 } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/content/site";

const EASE_OUT = [0.22, 1, 0.36, 1] as [number, number, number, number];

/**
 * Floating "Let's Chat!" button — bottom-right, mimics the widget on the
 * existing Red Lantern Wix site. Expands into a small panel with quick
 * contact links (call, Instagram, Facebook).
 */
export function LetsChatButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="w-64 rounded-2xl border border-[#C9A14A]/30 bg-[#141012]/95 backdrop-blur-md p-4 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
          >
            <p className="text-[10px] font-medium text-[#C9A14A] tracking-[0.25em] uppercase mb-3">
              Get in touch
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#F5EFE4] hover:bg-[#C9A14A]/10 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C9A14A]" />
                {SITE.phone}
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#F5EFE4] hover:bg-[#C9A14A]/10 transition-colors"
              >
                <AtSign className="w-4 h-4 text-[#C9A14A]" />
                Instagram DM
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#F5EFE4] hover:bg-[#C9A14A]/10 transition-colors"
              >
                <Share2 className="w-4 h-4 text-[#C9A14A]" />
                Facebook Messenger
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close chat menu" : "Open chat menu"}
        className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] hover:bg-[#8B0000] text-white font-semibold px-5 py-3 shadow-[0_0_20px_rgba(185,28,28,0.5)] hover:shadow-[0_0_28px_rgba(185,28,28,0.7)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A14A]"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageCircle className="w-5 h-5" fill="currentColor" strokeWidth={0} />
        )}
        <span className="text-sm">{open ? "Close" : "Let's Chat!"}</span>
      </button>
    </div>
  );
}
