"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { CANDIDATE_PORTRAIT_SRC } from "./CandidatePortrait";

interface BallotStripProps {
  className?: string;
  onInspectBallot?: () => void;
}

/**
 * Official-style 3-cell Ghana NDC ballot demonstration strip:
 * [ Candidate Portrait | NDC Emblem | Animated Thumbprint Demonstration ]
 * Visually demonstrates where to place your thumbprint on the ballot sheet
 * at the polling centre, with an eye-catching pointer arrow for the first 20s.
 * Clicking opens the full Official Ballot Paper visual preview.
 */
export function BallotStrip({
  className = "",
  onInspectBallot,
}: BallotStripProps) {
  const [showArrowCue, setShowArrowCue] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowArrowCue(false);
    }, 20000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      role="img"
      aria-label="Ballot guide: locate Ephraim Nii Tan Sackey and the NDC emblem on slot #8 and place your thumbprint in the box beside it"
      className={`relative inline-flex flex-col items-end ${className}`}
    >
      {/* Animated Voting Guide Arrow Cue — visible on load for 20s */}
      <AnimatePresence>
        {showArrowCue && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: -10, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.85 }}
            transition={{ duration: 0.45, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -top-7 right-0.5 z-30 flex flex-col items-center sm:-top-9 sm:right-1"
          >
            <motion.div
              animate={{ y: [0, 4.5, 0] }}
              transition={{
                duration: 1.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col items-center"
            >
              {/* Luminous gold callout pill */}
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#ffe047] via-[#f5c518] to-[#eab308] px-2 py-0.5 font-display text-[7.5px] font-extrabold uppercase tracking-[0.1em] text-[#042416] shadow-[0_4px_16px_rgba(245,197,24,0.65)] ring-1 ring-white/70 sm:px-2.5 sm:text-[9px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c8102e]" />
                THUMBPRINT HERE
              </span>

              {/* Crisp animated downward pointer arrow aimed straight at the thumbprint */}
              <svg
                viewBox="0 0 28 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="-mt-0.5 h-3.5 w-5 drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)] sm:h-4 sm:w-6"
              >
                <path
                  d="M14 1 V14 M7 9.5 L14 16.5 L21 9.5"
                  stroke="#ffe047"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={onInspectBallot}
        aria-label="Inspect full official NDC 2026 ballot paper highlighting slot #8"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.72, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className={`relative cursor-pointer overflow-hidden rounded-lg border-[2.5px] bg-white text-left shadow-[0_10px_26px_rgba(0,0,0,0.48)] transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c518] ${
          showArrowCue
            ? "border-[#0a6b24] ring-2 ring-[#f5c518]/55 shadow-[0_10px_30px_rgba(245,197,24,0.24)]"
            : "border-[#0a6b24] ring-1 ring-white/25 hover:ring-[#f5c518]/50"
        }`}
      >
        <div className="grid h-[62px] w-[184px] grid-cols-3 divide-x-[2px] divide-[#0a6b24] sm:h-[72px] sm:w-[222px] lg:h-[74px] lg:w-[234px] xl:h-[80px] xl:w-[248px]">
          {/* Cell 1: Crisp Candidate Headshot on White */}
          <div className="relative flex items-end justify-center overflow-hidden bg-white px-0.5 pt-1">
            <Image
              src={CANDIDATE_PORTRAIT_SRC}
              alt="Ephraim Nii Tan Sackey ballot photo"
              width={1080}
              height={1080}
              unoptimized={true}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Cell 2: Crisp NDC Umbrella + Wordmark */}
          <div className="flex items-center justify-center bg-white p-1">
            <svg
              viewBox="0 0 100 106"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full"
            >
              {/* Dove finial */}
              <path
                d="M47.8 14.5 C46 14.1 45 12.8 45.2 11.2 C45.4 9.8 46.7 8.8 48.5 8.5 C50.5 8.1 52.8 8.9 53.7 10.7 C54.3 12 54.1 13.6 53 14.8"
                fill="#ffffff"
                stroke="#111111"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M45.4 11.1 L43 11.8 L45.3 12.8" fill="#111111" />
              <circle cx="47.7" cy="11" r="0.9" fill="#111111" />

              {/* Umbrella canopy panels */}
              <path
                d="M49.2 14.8 C34.8 15.6 23 24.8 19.2 37.2 L24.2 38 C27.2 27.6 36.8 19 49.2 16 Z"
                fill="#111111"
              />
              <path
                d="M49.5 15.2 C37.4 18.2 28 27.2 25.4 38.2 L33.2 39.2 C35.4 30.2 41.5 21.6 49.5 16.4 Z"
                fill="#CC141B"
              />
              <path
                d="M49.8 16 C42.2 21.4 36.4 30 34.4 39.3 L41.6 39.8 C43 31.2 46 22.8 49.8 17 Z"
                fill="#FFFFFF"
              />
              <path
                d="M50.8 14.8 C65.2 15.6 77 24.8 80.8 37.2 L75.8 38 C72.8 27.6 63.2 19 50.8 16 Z"
                fill="#111111"
              />
              <path
                d="M50.5 15.2 C62.6 18.2 72 27.2 74.6 38.2 L66.8 39.2 C64.6 30.2 58.5 21.6 50.5 16.4 Z"
                fill="#CC141B"
              />
              <path
                d="M50.2 16 C57.8 21.4 63.6 30 65.6 39.3 L58.4 39.8 C57 31.2 54 22.8 50.2 17 Z"
                fill="#FFFFFF"
              />
              <path
                d="M50 16.2 C45.8 22.8 42.8 31.2 41.2 40.2 H47.4 L48.8 54.4 C49 55.3 51 55.3 51.2 54.4 L52.6 40.2 H58.8 C57.2 31.2 54.2 22.8 50 16.2 Z"
                fill="#0A6E22"
              />

              {/* NDC green bold */}
              <text
                x="50"
                y="74"
                textAnchor="middle"
                fill="#0A6E22"
                fontFamily="var(--font-sora), sans-serif"
                fontWeight="800"
                fontSize="24"
                letterSpacing="0.5"
              >
                NDC
              </text>

              {/* Stacked full party name */}
              <text
                x="50"
                y="84"
                textAnchor="middle"
                fill="#111111"
                fontFamily="var(--font-inter), sans-serif"
                fontWeight="800"
                fontSize="7"
                letterSpacing="0.35"
              >
                NATIONAL
              </text>
              <text
                x="50"
                y="92"
                textAnchor="middle"
                fill="#111111"
                fontFamily="var(--font-inter), sans-serif"
                fontWeight="800"
                fontSize="7"
                letterSpacing="0.35"
              >
                DEMOCRATIC
              </text>
              <text
                x="50"
                y="100"
                textAnchor="middle"
                fill="#111111"
                fontFamily="var(--font-inter), sans-serif"
                fontWeight="800"
                fontSize="7"
                letterSpacing="0.35"
              >
                CONGRESS
              </text>
            </svg>
          </div>

          {/* Cell 3: Self-Playing Realistic Thumbprint Demonstration Box */}
          <div className="relative flex flex-col items-center justify-center overflow-hidden bg-white p-1 sm:p-1.5">
            {/* Synchronized ink-stamp ripple ring */}
            <motion.span
              aria-hidden="true"
              animate={{
                scale: [0.4, 0.4, 1.55, 1.65],
                opacity: [0, 0.8, 0.15, 0],
              }}
              transition={{
                duration: 2.8,
                times: [0, 0.22, 0.58, 1],
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute h-9 w-9 rounded-full border-[2.5px] border-[#0a6b24]/70 bg-[#0a6b24]/15 sm:h-11 sm:w-11"
            />

            {/* Bold Black Thumbprint simulating a realistic ballot impression stamp */}
            <motion.svg
              viewBox="0 0 88 106"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              animate={{
                scale: [1.16, 0.9, 1.02, 1, 1.16],
                opacity: [0.35, 1, 1, 0.95, 0.35],
              }}
              transition={{
                duration: 2.8,
                times: [0, 0.22, 0.34, 0.82, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative h-[78%] w-auto text-[#0d0d0d]"
            >
              <path
                d="M21 24 C27 14 35.5 9.5 45.5 9.5 C55.5 9.5 64 14.5 69.5 24"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M14 40 C16.5 23 28 15.5 45 15.5 C62 15.5 73.5 23.5 76 41 C77 48.5 76 56 73.5 63.5"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M12.5 52 C13.5 61.5 16 70 20.5 77.5"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M20 43 C21.2 28.5 30.5 22 45 22 C59.5 22 69 29 70 43.5 C70.6 53.5 68 63.5 62.5 73.5"
                stroke="currentColor"
                strokeWidth="4.3"
                strokeLinecap="round"
              />
              <path
                d="M20 53.5 C21.5 64.5 26 74.5 33.5 83.5"
                stroke="currentColor"
                strokeWidth="4.3"
                strokeLinecap="round"
              />
              <path
                d="M26.5 45.5 C27 34 34 28.5 45 28.5 C56 28.5 63 34.5 63.5 46 C63.8 56.5 60 67.5 52.5 78 C49.5 82 46.5 85.5 43 88.5"
                stroke="currentColor"
                strokeWidth="4.3"
                strokeLinecap="round"
              />
              <path
                d="M27.5 56 C29.5 66.5 34.5 76 43 84.5"
                stroke="currentColor"
                strokeWidth="4.3"
                strokeLinecap="round"
              />
              <path
                d="M33 47 C33.5 38.5 38 34.5 45 34.5 C52 34.5 56.8 39 57 47.5 C57.2 56.5 53.5 65.5 46.5 74"
                stroke="currentColor"
                strokeWidth="4.3"
                strokeLinecap="round"
              />
              <path
                d="M34.5 56.5 C36.5 64 40 70.5 46 76.5"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M40 48.5 C40 43.5 42 41 45 41 C48.2 41 50.2 43.8 50 48.5 C49.7 54.5 46.8 60.5 42 65.5"
                stroke="currentColor"
                strokeWidth="4.3"
                strokeLinecap="round"
              />
              <path
                d="M44.8 48.5 C44.5 53 42.5 57.5 39 61"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M27.5 87.5 C33.5 93 40 96 47.5 96 C55 96 62 92 68 84.5"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M54 88 C59 84.5 63.5 79.5 67 73.5"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </motion.svg>

            {/* Synchronized emerald checkmark seal confirming the valid ballot mark */}
            <motion.span
              aria-hidden="true"
              animate={{
                scale: [0, 0, 1.15, 1, 1, 0],
                opacity: [0, 0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 2.8,
                times: [0, 0.24, 0.36, 0.45, 0.8, 0.94],
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#0a6b24] text-white shadow-sm sm:h-4 sm:w-4"
            >
              <Check className="h-2 w-2 sm:h-2.5 sm:w-2.5" strokeWidth={3.2} />
            </motion.span>

            {/* Crisp micro ballot-guide label */}
            <span className="mt-0.5 font-display text-[6px] font-extrabold uppercase tracking-[0.06em] text-[#0a6b24] sm:text-[7px]">
              PLACE THUMBPRINT
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
