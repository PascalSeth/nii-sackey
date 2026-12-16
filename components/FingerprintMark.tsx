"use client";

import { motion } from "framer-motion";

interface FingerprintMarkProps {
  className?: string;
}

export function FingerprintMark({ className = "" }: FingerprintMarkProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.04 }}
      className={`group relative flex flex-col items-center justify-center ${className}`}
      aria-label="Ballot thumbprint mark"
      role="img"
    >
      <div className="relative flex items-center justify-center rounded-full p-1 transition-colors duration-300">
        {/* Subtle emerald-gold glow on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#f5c518]/0 blur-md transition-colors duration-500 group-hover:bg-[#f5c518]/12"
        />

        {/* High-craft biometric fingerprint vector */}
        <svg
          viewBox="0 0 88 106"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-[44px] w-[36px] text-white/88 transition-colors duration-300 group-hover:text-white sm:h-[64px] sm:w-[54px] lg:h-[72px] lg:w-[60px]"
        >
          {/* Outer ridge arcs */}
          <path
            d="M17 31C22.5 16 32.5 9 44 9C55.5 9 65.5 16 71 31"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
          <path
            d="M11 45C13 24.5 25.5 15 44 15C62.5 15 75 24.5 77 45C77.5 52 76.5 59 74 66"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
          <path
            d="M10.5 56C11.5 64 14 71.5 18 78"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          {/* Second ridge ring */}
          <path
            d="M16.5 47C17.5 29.5 28 21.5 44 21.5C60 21.5 70.5 29.5 71.5 47C72 56.5 69.5 66 64 75.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.82"
          />
          <path
            d="M16.8 55C18 65.5 22 75 29 83.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.78"
          />
          {/* Third ridge ring */}
          <path
            d="M22.5 49C22.8 34.5 31 27.5 44 27.5C57 27.5 65.2 34.5 65.5 49C65.7 59.5 62 70 55 79.5C52.5 83 49.8 86 47 88.5"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeOpacity="0.92"
          />
          <path
            d="M23.5 58C25.5 69 30.5 78.5 39 87"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
          {/* Fourth ridge ring */}
          <path
            d="M28.5 49.5C28.8 39 34.8 33.5 44 33.5C53.2 33.5 59.2 39 59.5 49.5C59.7 59 56 68.5 49 77.5C46 81.5 42.5 85 38.5 88"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M29.5 58C31.5 66.5 35.5 74 42 80.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
          {/* Inner core loops */}
          <path
            d="M34.5 50.5C34.8 43 38.5 39.5 44 39.5C49.5 39.5 53.2 43 53.5 50.5C53.6 58.5 50 66.5 43.5 73.5"
            stroke="currentColor"
            strokeWidth="2.35"
            strokeLinecap="round"
          />
          <path
            d="M36 59C37.5 64.5 40 69.5 43.5 73.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.72"
          />
          {/* Center whorl */}
          <path
            d="M40.5 51.5C40.5 47.2 42 45.2 44.2 45.2C46.5 45.2 47.8 47.5 47.6 51.8C47.3 57 44.8 62.5 40.5 67"
            stroke="currentColor"
            strokeWidth="2.35"
            strokeLinecap="round"
          />
          <path
            d="M44 51.5C43.8 55.5 42 59.5 39 62.5"
            stroke="#f5c518"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
          {/* Lower base closing ridges */}
          <path
            d="M26 88.5C32 93.5 38.5 96.2 45.5 96.5C52.5 96.8 59.5 93.2 66 86.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.52"
          />
          <path
            d="M52.5 89.5C57.5 86 62 81.5 65.5 76"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
        </svg>
      </div>
    </motion.div>
  );
}

