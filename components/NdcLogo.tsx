"use client";

import { motion } from "framer-motion";

interface NdcLogoProps {
  className?: string;
}

export function NdcLogo({ className = "" }: NdcLogoProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col items-center ${className}`}
    >
      {/* White circular NDC party medallion */}
      <div
        role="img"
        aria-label="National Democratic Congress (NDC) official logo"
        className="relative flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white p-1 shadow-[0_10px_24px_rgba(0,0,0,0.48),0_0_22px_rgba(245,197,24,0.22)] ring-2 ring-[#f5c518]/65 transition-transform duration-300 hover:scale-105 sm:h-[88px] sm:w-[88px] sm:p-1.5 lg:h-[92px] lg:w-[92px] xl:h-[100px] xl:w-[100px]"
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          {/* Dove / bird finial perched on top of the Akatamanso umbrella (facing left) */}
          <path
            d="M57.5 18.8 C55.6 18.4 54.4 17 54.6 15.2 C54.8 13.7 56.2 12.6 58.2 12.2 C60.4 11.7 63 12.6 64 14.6 C64.7 16 64.4 17.8 63.3 19.1"
            fill="#ffffff"
            stroke="#111111"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Small beak pointing left */}
          <path
            d="M54.8 15.1 L52.3 15.9 L54.7 16.9"
            fill="#111111"
          />
          <circle cx="57.4" cy="14.9" r="0.95" fill="#111111" />

          {/* Far-left BLACK canopy panel */}
          <path
            d="M59.2 19.2 C43.5 20 30.8 29.8 26.8 43.2 L32.2 44 C35.5 32.8 45.8 23.6 59.2 20.4 Z"
            fill="#111111"
          />

          {/* Outer-left RED canopy panel */}
          <path
            d="M59.5 19.6 C46.4 22.8 36.2 32.5 33.4 44.2 L41.8 45.4 C44.2 35.6 50.8 26.4 59.5 20.8 Z"
            fill="#CC141B"
          />

          {/* Inner-left WHITE canopy panel (outlined subtly against white badge) */}
          <path
            d="M59.8 20.4 C51.6 26.2 45.2 35.4 43 45.5 L50.8 46.1 C52.4 36.8 55.6 27.8 59.8 21.4 Z"
            fill="#FFFFFF"
          />

          {/* Far-right BLACK canopy panel */}
          <path
            d="M60.8 19.2 C76.5 20 89.2 29.8 93.2 43.2 L87.8 44 C84.5 32.8 74.2 23.6 60.8 20.4 Z"
            fill="#111111"
          />

          {/* Outer-right RED canopy panel */}
          <path
            d="M60.5 19.6 C73.6 22.8 83.8 32.5 86.6 44.2 L78.2 45.4 C75.8 35.6 69.2 26.4 60.5 20.8 Z"
            fill="#CC141B"
          />

          {/* Inner-right WHITE canopy panel */}
          <path
            d="M60.2 20.4 C68.4 26.2 74.8 35.4 77 45.5 L69.2 46.1 C67.6 36.8 64.4 27.8 60.2 21.4 Z"
            fill="#FFFFFF"
          />

          {/* Center GREEN canopy wedge + tapered umbrella pole */}
          <path
            d="M60 20.6 C55.6 27.8 52.4 36.8 50.6 46.4 H57.3 L58.7 61.6 C59 62.6 61 62.6 61.3 61.6 L62.7 46.4 H69.4 C67.6 36.8 64.4 27.8 60 20.6 Z"
            fill="#0A6E22"
          />

          {/* Bold green NDC wordmark */}
          <text
            x="60"
            y="82"
            textAnchor="middle"
            fill="#0A6E22"
            fontFamily="var(--font-sora), sans-serif"
            fontWeight="800"
            fontSize="24"
            letterSpacing="0.8"
          >
            NDC
          </text>

          {/* Stacked NATIONAL DEMOCRATIC CONGRESS */}
          <text
            x="60"
            y="91.5"
            textAnchor="middle"
            fill="#141414"
            fontFamily="var(--font-inter), sans-serif"
            fontWeight="800"
            fontSize="6.7"
            letterSpacing="0.45"
          >
            NATIONAL
          </text>
          <text
            x="60"
            y="99"
            textAnchor="middle"
            fill="#141414"
            fontFamily="var(--font-inter), sans-serif"
            fontWeight="800"
            fontSize="6.7"
            letterSpacing="0.45"
          >
            DEMOCRATIC
          </text>
          <text
            x="60"
            y="106.5"
            textAnchor="middle"
            fill="#141414"
            fontFamily="var(--font-inter), sans-serif"
            fontWeight="800"
            fontSize="6.7"
            letterSpacing="0.45"
          >
            CONGRESS
          </text>
        </svg>
      </div>

      {/* Campaign slogan from reference poster */}
      <p className="mt-1 text-center font-display text-[9.5px] font-semibold tracking-[0.04em] text-emerald-50/95 sm:mt-2 sm:text-xs">
        The Beacon of <span className="text-[#f5c518]">Hope</span>
      </p>
    </motion.div>
  );
}
