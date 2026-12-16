"use client";

import { motion } from "framer-motion";
import { BallotStrip } from "./BallotStrip";
import { NdcLogo } from "./NdcLogo";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function BallotIdentity() {
  return (
    <div className="flex w-full max-w-[470px] flex-col items-center text-center lg:items-start lg:text-left">
      {/* 1. Expressive Ballot-Number Composition + Official NDC Party Seal */}
      <div className="flex flex-nowrap items-center justify-center gap-3.5 sm:gap-7 lg:justify-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12, ease: revealEase }}
          className="flex flex-col items-center lg:items-start"
        >
          {/* Commanding crimson VOTE call-to-action label with subtle live pulse */}
          <span className="inline-flex items-center gap-1.5 border-t border-white/30 bg-gradient-to-r from-[#da1433] via-[#c8102e] to-[#9c0a20] px-2.5 py-0.5 font-display text-[9.5px] font-extrabold uppercase tracking-[0.26em] text-white shadow-[0_6px_18px_rgba(218,20,51,0.52)] sm:px-3.5 sm:py-1 sm:text-[11px] sm:tracking-[0.3em]">
            <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f5c518] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#f5c518] sm:h-2 sm:w-2" />
            </span>
            VOTE NOW
          </span>

          {/* Monumental #8 ballot number */}
          <div
            className="mt-1 font-display text-[3.4rem] font-extrabold leading-[0.86] tracking-[-0.04em] text-white sm:mt-1.5 sm:text-[5.25rem] lg:text-[5.75rem] xl:text-[6.4rem]"
            style={{
              textShadow:
                "0 12px 30px rgba(0, 0, 0, 0.45), 0 2px 0 rgba(255, 255, 255, 0.08)",
            }}
            aria-label="Vote number 8 on the ballot sheet"
          >
            <span className="mr-0.5 inline-block align-baseline text-[0.76em] font-bold text-[#f5c518]">
              #
            </span>
            <span>8</span>
          </div>

          {/* Subtitle underneath #8 */}
          <div className="mt-1 flex items-center gap-1.5 sm:mt-2 sm:gap-2">
            <span
              aria-hidden="true"
              className="h-px w-3 bg-gradient-to-r from-transparent to-emerald-200/50 sm:w-6 lg:hidden"
            />
            <p className="font-sans text-[8.5px] font-semibold uppercase tracking-[0.18em] text-emerald-100/90 sm:text-[11px] sm:tracking-[0.26em]">
              ON THE BALLOT SHEET
            </p>
            <span
              aria-hidden="true"
              className="h-px w-3 bg-gradient-to-l from-transparent to-emerald-200/50 sm:w-8"
            />
          </div>
        </motion.div>

        {/* Subtle vertical divider separating ballot number from NDC emblem */}
        <div
          aria-hidden="true"
          className="h-16 w-px shrink-0 bg-gradient-to-b from-transparent via-white/30 to-transparent sm:h-24"
        />

        {/* Official NDC Logo Medallion + The Beacon of Hope */}
        <NdcLogo className="shrink-0" />
      </div>

      {/* 2. Prominent Candidate Name + Subtle Vertical Divider + Official Ballot Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.26, ease: revealEase }}
        className="mt-2.5 flex items-center justify-center gap-3 sm:mt-5 sm:gap-5 lg:justify-start"
      >
        <h1 className="font-display text-[1.12rem] font-extrabold uppercase leading-[1.02] tracking-[0.03em] text-white sm:text-[1.7rem] lg:text-[1.9rem] xl:text-[2.1rem]">
          <span className="block">EPHRAIM</span>
          <span className="block">NII TAN</span>
          <span className="block">SACKEY</span>
        </h1>

        {/* Subtle vertical architectural divider */}
        <div
          aria-hidden="true"
          className="h-12 w-px shrink-0 bg-gradient-to-b from-transparent via-white/35 to-transparent sm:h-16 lg:h-[78px]"
        />

        {/* Official 3-cell ballot strip: Portrait | NDC Logo | Bold Thumbprint */}
        <BallotStrip className="shrink-0" />
      </motion.div>

      {/* 3. Substantial Red Horizontal Campaign Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12, scaleX: 0.96 }}
        animate={{ opacity: 1, y: 0, scaleX: 1 }}
        transition={{ duration: 0.68, delay: 0.4, ease: revealEase }}
        className="mt-2.5 w-full max-w-[340px] origin-center sm:mt-5 sm:max-w-[440px] lg:origin-left"
      >
        <div className="relative overflow-hidden border-t border-white/25 bg-gradient-to-r from-[#b40d26] via-[#cf1330] to-[#960a1f] px-3 py-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.42)] sm:px-5 sm:py-2.5">
          {/* Refined gold Ghana accent edge bar */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1 bg-[#f5c518] sm:w-1.5"
          />
          {/* Subtle periodic metallic light sheen sweeping across the crimson banner */}
          <span
            aria-hidden="true"
            className="animate-banner-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          <p className="relative font-display text-[9.5px] font-bold uppercase tracking-[0.09em] text-white sm:text-xs sm:tracking-[0.16em]">
            FOR NATIONAL EXECUTIVE COMMITTEE MEMBER
          </p>
        </div>
      </motion.div>

      {/* 4. Campaign Statement: RETAIN EPHRAIM / NII TAN SACKEY */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.54, ease: revealEase }}
        className="mt-2.5 sm:mt-5"
      >
        <p className="font-display text-[0.98rem] font-extrabold uppercase leading-[1.14] tracking-[0.03em] text-white sm:text-[1.35rem] lg:text-[1.5rem] xl:text-[1.65rem]">
          <span>RETAIN </span>
          <span className="relative inline-block text-[#f5c518]">
            EPHRAIM
            {/* Elegant animated curved gold underline beneath EPHRAIM */}
            <svg
              aria-hidden="true"
              viewBox="0 0 210 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full overflow-visible"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M3 11.5C52 3.2 142 1.8 207 9.5"
                stroke="#f5c518"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{
                  duration: 0.85,
                  delay: 0.78,
                  ease: revealEase,
                }}
              />
            </svg>
          </span>
          <span className="mt-0.5 block text-white/95">NII TAN SACKEY</span>
        </p>

        {/* Persuasive rallying line connecting the voter's thumbprint to the campaign vision */}
        <p className="mt-1.5 max-w-[330px] font-sans text-[10.5px] font-medium leading-snug text-emerald-100/88 sm:mt-2.5 sm:max-w-[430px] sm:text-xs lg:text-[13px]">
          Your thumbprint on{" "}
          <span className="font-bold text-[#f5c518]">#8</span> secures proven
          grassroots leadership, unity, and victory together.
        </p>
      </motion.div>
    </div>
  );
}
