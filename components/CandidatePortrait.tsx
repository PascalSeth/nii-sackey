"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Easily replaceable candidate portrait asset.
 * Uses the original high-resolution transparent cutout `/public/images/nii.png`.
 */
export const CANDIDATE_PORTRAIT_SRC = "/images/nii.png";

interface CandidatePortraitProps {
  src?: string;
  alt?: string;
}

export function CandidatePortrait({
  src = CANDIDATE_PORTRAIT_SRC,
  alt = "Ephraim Nii Tan Sackey wearing traditional Ghanaian Kente cloth",
}: CandidatePortraitProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex w-full max-w-[260px] items-end justify-center sm:max-w-[350px] lg:mx-0 lg:max-w-[465px] xl:max-w-[525px]"
    >
      {/* Lush green atmospheric studio halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-1 top-0 -z-10 rounded-full sm:bottom-4 sm:top-2"
        style={{
          background:
            "radial-gradient(ellipse 72% 68% at 50% 44%, rgba(34, 178, 102, 0.52) 0%, rgba(16, 108, 62, 0.26) 48%, transparent 76%)",
          filter: "blur(24px)",
        }}
      />

      {/* Warm golden editorial backlight aura echoing the Kente cloth */}
      <div
        aria-hidden="true"
        className="animate-gold-aura pointer-events-none absolute left-1/2 top-[12%] -z-10 h-[62%] w-[72%] -translate-x-1/2 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 197, 24, 0.26) 0%, rgba(28, 152, 86, 0.15) 48%, transparent 74%)",
          filter: "blur(28px)",
        }}
      />

      {/* Original lossless transparent portrait with soft organic bottom fade */}
      <div className="portrait-blend-mask relative flex w-full justify-center select-none lg:justify-start">
        <Image
          src={src}
          alt={alt}
          width={1080}
          height={1080}
          preload={true}
          unoptimized={true}
          className="h-auto max-h-[32dvh] w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(1,16,9,0.68)] sm:max-h-[46dvh] lg:max-h-[72dvh]"
        />
      </div>
    </motion.figure>
  );
}
