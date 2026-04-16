"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const EASE_IN_OUT = [0.42, 0, 0.58, 1] as [number, number, number, number];

interface CatMascotProps {
  size?: "sm" | "md" | "lg" | "hero";
  showGlow?: boolean;
  className?: string;
}

const sizeMap = {
  sm: 80,
  md: 160,
  lg: 280,
  hero: 480,
};

export function CatMascot({
  size = "hero",
  showGlow = true,
  className = "",
}: CatMascotProps) {
  const px = sizeMap[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: px, height: px }}
      aria-hidden="true"
    >
      {/* Red radial glow behind the cat */}
      {showGlow && (
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 60%, rgba(185,28,28,0.35) 0%, rgba(185,28,28,0.12) 40%, transparent 70%)",
            filter: "blur(8px)",
            transform: "scale(1.3)",
          }}
        />
      )}

      {/* Breathing / idle animation wrapper */}
      <motion.div
        className="relative z-10 w-full h-full"
        animate={{
          scale: [1, 1.02, 1],
          y: [0, -4, 0],
        }}
        transition={{
          duration: 4,
          ease: EASE_IN_OUT,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      >
        {/* Paw wave overlaid on the SVG cat */}
        <motion.div
          className="w-full h-full"
          animate={{ rotate: [0, 1.5, -1.5, 0] }}
          transition={{
            duration: 3.5,
            ease: EASE_IN_OUT,
            repeat: Infinity,
            repeatType: "mirror",
            delay: 0.5,
          }}
        >
          <Image
            src="/brand/cat-mascot.png"
            alt="Red Lantern neko cat mascot"
            width={px}
            height={px}
            priority={size === "hero"}
            className="w-full h-full object-contain drop-shadow-lg"
            style={{
              filter: showGlow
                ? "drop-shadow(0 0 12px rgba(185,28,28,0.5))"
                : undefined,
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* Fallback SVG placeholder used when no real cat image exists yet */
export function CatMascotPlaceholder({
  size = "hero",
  showGlow = true,
  className = "",
}: CatMascotProps) {
  const px = sizeMap[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: px, height: px }}
      aria-hidden="true"
    >
      {showGlow && (
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 60%, rgba(185,28,28,0.35) 0%, rgba(185,28,28,0.12) 40%, transparent 70%)",
            filter: "blur(8px)",
            transform: "scale(1.3)",
          }}
        />
      )}

      <motion.div
        className="relative z-10 w-full h-full flex items-center justify-center"
        animate={{ scale: [1, 1.02, 1], y: [0, -4, 0] }}
        transition={{
          duration: 4,
          ease: EASE_IN_OUT,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      >
        <motion.svg
          viewBox="0 0 200 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: "100%",
            height: "100%",
            filter: showGlow
              ? "drop-shadow(0 0 16px rgba(185,28,28,0.55))"
              : undefined,
          }}
          animate={{ rotate: [0, 1.5, -1.5, 0] }}
          transition={{
            duration: 3.5,
            ease: EASE_IN_OUT,
            repeat: Infinity,
            repeatType: "mirror",
            delay: 0.5,
          }}
        >
          {/* Body */}
          <ellipse cx="100" cy="145" rx="55" ry="60" fill="#F5EFE4" />
          {/* Head */}
          <ellipse cx="100" cy="80" rx="52" ry="48" fill="#F5EFE4" />
          {/* Left ear */}
          <polygon points="55,45 40,10 75,35" fill="#F5EFE4" />
          <polygon points="58,42 47,18 72,34" fill="#B91C1C" />
          {/* Right ear */}
          <polygon points="145,45 160,10 125,35" fill="#F5EFE4" />
          <polygon points="142,42 153,18 128,34" fill="#B91C1C" />
          {/* Eyes */}
          <ellipse cx="82" cy="78" rx="9" ry="10" fill="#141012" />
          <ellipse cx="118" cy="78" rx="9" ry="10" fill="#141012" />
          <circle cx="85" cy="75" r="3" fill="white" />
          <circle cx="121" cy="75" r="3" fill="white" />
          {/* Nose */}
          <path d="M97 90 L103 90 L100 93 Z" fill="#B91C1C" />
          {/* Mouth */}
          <path d="M100 93 Q94 98 90 96" stroke="#141012" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M100 93 Q106 98 110 96" stroke="#141012" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Whiskers */}
          <line x1="60" y1="88" x2="88" y2="91" stroke="#141012" strokeWidth="1" />
          <line x1="60" y1="93" x2="88" y2="93" stroke="#141012" strokeWidth="1" />
          <line x1="112" y1="91" x2="140" y2="88" stroke="#141012" strokeWidth="1" />
          <line x1="112" y1="93" x2="140" y2="93" stroke="#141012" strokeWidth="1" />
          {/* Raised paw (right) */}
          <motion.g
            animate={{ rotate: [-5, 10, -5] }}
            transition={{ duration: 2, repeat: Infinity, ease: EASE_IN_OUT }}
            style={{ transformOrigin: "150px 120px" }}
          >
            <ellipse cx="155" cy="115" rx="22" ry="20" fill="#F5EFE4" />
            <ellipse cx="148" cy="107" rx="6" ry="7" fill="#F5EFE4" />
            <ellipse cx="158" cy="104" rx="6" ry="7" fill="#F5EFE4" />
            <ellipse cx="167" cy="107" rx="5" ry="6" fill="#F5EFE4" />
          </motion.g>
          {/* Left arm */}
          <ellipse cx="53" cy="135" rx="18" ry="22" fill="#F5EFE4" />
          {/* Bib / chest marking */}
          <ellipse cx="100" cy="150" rx="28" ry="32" fill="white" opacity="0.6" />
          {/* Red collar */}
          <path d="M60 110 Q100 125 140 110" stroke="#B91C1C" strokeWidth="8" fill="none" strokeLinecap="round" />
          {/* Gold bell on collar */}
          <circle cx="100" cy="120" r="8" fill="#C9A14A" />
          <line x1="100" y1="124" x2="100" y2="128" stroke="#141012" strokeWidth="1.5" />
          {/* Tail */}
          <path d="M145 190 Q180 175 175 145 Q170 125 155 135" stroke="#F5EFE4" strokeWidth="14" fill="none" strokeLinecap="round" />
          {/* Paw pads */}
          <ellipse cx="53" cy="154" rx="10" ry="7" fill="#B91C1C" opacity="0.5" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
