"use client";

import { motion } from "framer-motion";
import { Award, Handshake, Sun } from "lucide-react";

const values = [
  {
    label: "Stronger Leadership",
    icon: Award,
  },
  {
    label: "Greater Unity",
    icon: Handshake,
  },
  {
    label: "A Brighter Future",
    icon: Sun,
  },
] as const;

export function CampaignValues() {
  return (
    <motion.section
      aria-label="Campaign Values"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 w-full border-t border-white/12 bg-gradient-to-t from-[#02120a]/55 via-[#02120a]/20 to-transparent"
    >
      <div className="mx-auto max-w-5xl px-3 py-2.5 sm:px-8 sm:py-3.5 lg:px-10 lg:py-4">
        <ul className="grid grid-cols-3 divide-x divide-white/15">
          {values.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="group flex flex-col items-center justify-center gap-1 px-1.5 py-0.5 text-center transition-transform duration-300 hover:-translate-y-0.5 sm:flex-row sm:gap-2.5 sm:px-3 sm:text-left"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#f5c518]/45 bg-[#042416]/80 text-[#f5c518] shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition-colors duration-300 group-hover:border-[#f5c518]/85 group-hover:bg-[#094328] sm:h-8 sm:w-8">
                <Icon
                  className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
              <span className="font-display text-[10px] font-semibold leading-tight tracking-[0.02em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] sm:text-[13px] sm:tracking-[0.04em] lg:text-sm">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Discreet Ghana tricolor accent hairline grounding the campaign page with subtle sheen */}
      <div
        aria-hidden="true"
        className="relative grid h-[3px] w-full grid-cols-3 overflow-hidden"
      >
        <div className="bg-[#ce1126]" />
        <div className="bg-[#fcd116]" />
        <div className="bg-[#006b3f]" />
        <span className="animate-banner-sheen pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/65 to-transparent" />
      </div>
    </motion.section>
  );
}
