"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const EASE_IN_OUT = [0.42, 0, 0.58, 1] as [number, number, number, number];

interface CatMascotProps {
  size?: "xs" | "sm" | "md" | "lg" | "hero";
  showGlow?: boolean;
  className?: string;
  priority?: boolean;
}

const sizeMap: Record<NonNullable<CatMascotProps["size"]>, number> = {
  xs: 48,
  sm: 80,
  md: 160,
  lg: 280,
  hero: 460,
};

/**
 * Red Lantern neko cat mascot — uses the real brand logo (red + gold maneki-neko
 * holding a fish). Applies a subtle breathing animation + red radial glow.
 */
export function CatMascot({
  size = "hero",
  showGlow = true,
  className = "",
  priority = false,
}: CatMascotProps) {
  const px = sizeMap[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: px, height: px }}
    >
      {/* Red radial glow behind the cat */}
      {showGlow && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 55%, rgba(185,28,28,0.5) 0%, rgba(201,161,74,0.18) 38%, transparent 72%)",
            filter: "blur(10px)",
            transform: "scale(1.35)",
          }}
        />
      )}

      {/* Breathing animation wrapper */}
      <motion.div
        className="relative z-10 w-full h-full"
        animate={{ scale: [1, 1.025, 1], y: [0, -3, 0] }}
        transition={{
          duration: 4.2,
          ease: EASE_IN_OUT,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      >
        {/* Gentle wave rotation */}
        <motion.div
          className="w-full h-full"
          animate={{ rotate: [-0.8, 0.8, -0.8] }}
          transition={{
            duration: 5,
            ease: EASE_IN_OUT,
            repeat: Infinity,
            repeatType: "mirror",
          }}
        >
          <Image
            src="/brand/logo.png"
            alt="Red Lantern Tattoo — lucky cat mascot"
            width={px}
            height={px}
            priority={priority}
            className="w-full h-full object-contain"
            style={{
              filter: showGlow
                ? "drop-shadow(0 6px 24px rgba(185,28,28,0.35)) drop-shadow(0 0 18px rgba(201,161,74,0.25))"
                : "drop-shadow(0 2px 6px rgba(20,16,18,0.4))",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

// Kept as an alias for backwards compatibility with existing imports.
export const CatMascotPlaceholder = CatMascot;
