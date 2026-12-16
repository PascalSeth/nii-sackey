"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { BALLOT_PAPER_SRC, BallotPaperModal } from "./BallotPaperModal";
import { BallotStrip } from "./BallotStrip";
import { BallotVideoModal } from "./BallotVideoModal";
import { CANDIDATE_PORTRAIT_SRC } from "./CandidatePortrait";
import { CandidateProfileModal } from "./CandidateProfileModal";
import { NdcLogo } from "./NdcLogo";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function BallotIdentity() {
  const [ballotOpen, setBallotOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      <div className="flex w-full max-w-[475px] flex-col items-center text-center lg:items-start lg:text-left">
        {/* 1. Expressive Ballot-Number Composition + Official NDC Party Seal */}
        <div className="flex flex-nowrap items-center justify-center gap-3.5 sm:gap-7 lg:justify-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.12, ease: revealEase }}
            className="flex flex-col items-center lg:items-start"
          >
            {/* Commanding crimson VOTE label with subtle gold pulse */}
            <span className="inline-flex items-center gap-1.5 border-t border-white/30 bg-gradient-to-r from-[#da1433] via-[#c8102e] to-[#9c0a20] px-2.5 py-0.5 font-display text-[9.5px] font-extrabold uppercase tracking-[0.28em] text-white shadow-[0_6px_18px_rgba(218,20,51,0.52)] sm:px-3.5 sm:py-1 sm:text-[11px] sm:tracking-[0.32em]">
              <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f5c518] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#f5c518] sm:h-2 sm:w-2" />
              </span>
              VOTE
            </span>

            {/* Monumental #8 ballot number */}
            <div
              className="mt-0.5 font-display text-[2.95rem] font-extrabold leading-[0.86] tracking-[-0.04em] text-white sm:mt-1.5 sm:text-[4.8rem] lg:text-[5rem] xl:text-[5.8rem]"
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
          className="mt-3.5 flex items-center justify-center gap-2.5 sm:mt-6 sm:gap-5 lg:mt-6 lg:justify-start xl:mt-7"
        >
          <h1 className="font-display text-[1.02rem] font-extrabold uppercase leading-[1.02] tracking-[0.03em] text-white sm:text-[1.6rem] lg:text-[1.75rem] xl:text-[1.95rem]">
            <span className="block">EPHRAIM</span>
            <span className="block">NII TAN</span>
            <span className="block">SACKEY</span>
          </h1>

          {/* Subtle vertical architectural divider */}
          <div
            aria-hidden="true"
            className="h-11 w-px shrink-0 bg-gradient-to-b from-transparent via-white/35 to-transparent sm:h-16 lg:h-[70px]"
          />

          {/* Official 3-cell ballot strip: Portrait | NDC Logo | Animated Thumbprint */}
          <BallotStrip
            className="shrink-0"
            onInspectBallot={() => setBallotOpen(true)}
          />
        </motion.div>

        {/* 3. Substantial Red Horizontal Campaign Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12, scaleX: 0.96 }}
          animate={{ opacity: 1, y: 0, scaleX: 1 }}
          transition={{ duration: 0.68, delay: 0.4, ease: revealEase }}
          className="mt-2 w-full max-w-[345px] origin-center sm:mt-4 sm:max-w-[455px] lg:mt-3.5 lg:origin-left xl:mt-4"
        >
          <div className="relative overflow-hidden border-t border-white/25 bg-gradient-to-r from-[#b40d26] via-[#cf1330] to-[#960a1f] px-3 py-1 shadow-[0_10px_24px_rgba(0,0,0,0.42)] sm:px-5 sm:py-2">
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
            <p className="relative font-display text-[9px] font-bold uppercase tracking-[0.08em] text-white sm:text-xs sm:tracking-[0.16em]">
              FOR NATIONAL EXECUTIVE COMMITTEE MEMBER
            </p>
          </div>
        </motion.div>

        {/* 4. Campaign Statement + Sleek 3-Tile Executive Media Dock (Ballot Video • Ballot Paper • Profile) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.54, ease: revealEase }}
          className="mt-2 flex w-full flex-col items-center sm:mt-4 lg:mt-3.5 lg:items-start xl:mt-4"
        >
          <p className="font-display text-[0.9rem] font-extrabold uppercase leading-[1.12] tracking-[0.03em] text-white sm:text-[1.28rem] lg:text-[1.35rem] xl:text-[1.52rem]">
            <span>RETAIN </span>
            <span className="relative inline-block text-[#f5c518]">
              EPHRAIM
              {/* Elegant animated curved gold underline beneath EPHRAIM */}
              <svg
                aria-hidden="true"
                viewBox="0 0 210 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute -bottom-1 left-0 h-2 w-full overflow-visible sm:-bottom-1.5 sm:h-2.5"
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

          {/* 3-Tile Executive Campaign Dock — compact single row on mobile & desktop */}
          <div className="mt-2 grid w-full max-w-[345px] grid-cols-3 gap-1.5 sm:mt-4 sm:max-w-[455px] sm:gap-2.5">
            {/* Tile 1: Watch Ballot Video (featured crimson play pulse) */}
            <motion.button
              type="button"
              onClick={() => setVideoOpen(true)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex cursor-pointer flex-col items-center justify-center gap-0.5 overflow-hidden rounded-xl border border-[#f5c518]/55 bg-gradient-to-b from-[#9e0c22]/90 via-[#6f0c1c]/85 to-[#052617]/95 px-1.5 py-1.5 text-center shadow-[0_8px_22px_rgba(0,0,0,0.48)] transition-colors duration-300 hover:border-[#f5c518] sm:flex-row sm:justify-start sm:gap-2.5 sm:px-2.5 sm:py-2 sm:text-left"
            >
              <span
                aria-hidden="true"
                className="animate-banner-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/18 to-transparent"
              />
              <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c8102e] text-white shadow-[0_0_14px_rgba(245,197,24,0.45)] ring-1 ring-[#f5c518] transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f5c518]/45" />
                <Play
                  className="relative ml-0.5 h-2.5 w-2.5 fill-current sm:h-3.5 sm:w-3.5"
                  aria-hidden="true"
                />
              </span>
              <div className="relative min-w-0">
                <span className="hidden font-display text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#f5c518] sm:block">
                  Watch 5:31
                </span>
                <span className="block truncate font-display text-[9.5px] font-extrabold text-white sm:text-[11.5px]">
                  Ballot Video
                </span>
              </div>
            </motion.button>

            {/* Tile 2: Real Official Ballot Paper Preview */}
            <motion.button
              type="button"
              onClick={() => setBallotOpen(true)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex cursor-pointer flex-col items-center justify-center gap-0.5 overflow-hidden rounded-xl border border-white/20 bg-gradient-to-b from-[#073b23]/95 to-[#042315]/95 px-1.5 py-1.5 text-center shadow-[0_8px_22px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#f5c518]/85 sm:flex-row sm:justify-start sm:gap-2.5 sm:px-2.5 sm:py-2 sm:text-left"
            >
              <div className="relative h-6 w-[19px] shrink-0 -rotate-3 overflow-hidden rounded border border-white/60 bg-white shadow-sm transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105 sm:h-9 sm:w-7">
                <Image
                  src={BALLOT_PAPER_SRC}
                  alt="Official 2026 ballot paper preview"
                  width={810}
                  height={1080}
                  unoptimized={true}
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  style={{ top: "54%", left: "6%", width: "44%", height: "9%" }}
                  className="absolute rounded-[1px] bg-[#c8102e]/90 ring-1 ring-[#f5c518]"
                />
              </div>
              <div className="relative min-w-0">
                <span className="hidden font-display text-[8.5px] font-bold uppercase tracking-[0.12em] text-[#f5c518] sm:block">
                  Dec 19 &bull; #8
                </span>
                <span className="block truncate font-display text-[9.5px] font-extrabold text-white sm:text-[11.5px]">
                  Ballot Paper
                </span>
              </div>
            </motion.button>

            {/* Tile 3: Meet Ephraim — Editorial Profile Sheet */}
            <motion.button
              type="button"
              onClick={() => setProfileOpen(true)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex cursor-pointer flex-col items-center justify-center gap-0.5 overflow-hidden rounded-xl border border-white/20 bg-gradient-to-b from-[#073b23]/95 to-[#042315]/95 px-1.5 py-1.5 text-center shadow-[0_8px_22px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#f5c518]/85 sm:flex-row sm:justify-start sm:gap-2.5 sm:px-2.5 sm:py-2 sm:text-left"
            >
              <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border-[1.5px] border-[#f5c518]/85 bg-[#042416] shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9">
                <Image
                  src={CANDIDATE_PORTRAIT_SRC}
                  alt="Ephraim Nii Tan Sackey"
                  width={1080}
                  height={1080}
                  unoptimized={true}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="relative min-w-0">
                <span className="hidden font-display text-[8.5px] font-bold uppercase tracking-[0.12em] text-emerald-200/90 sm:block">
                  NEC &bull; PhD
                </span>
                <span className="block truncate font-display text-[9.5px] font-extrabold text-white sm:text-[11.5px]">
                  Meet Ephraim
                </span>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>

      <BallotVideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onOpenBallotPaper={() => setBallotOpen(true)}
      />

      <BallotPaperModal
        open={ballotOpen}
        onClose={() => setBallotOpen(false)}
        onOpenVideo={() => setVideoOpen(true)}
      />

      <CandidateProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        onOpenBallotPaper={() => setBallotOpen(true)}
      />
    </>
  );
}
