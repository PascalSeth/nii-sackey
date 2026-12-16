"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Crosshair,
  Eye,
  Play,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export const BALLOT_PAPER_SRC = "/images/ballot%20paper.jpeg";

interface BallotPaperModalProps {
  open: boolean;
  onClose: () => void;
  onOpenVideo?: () => void;
}

/**
 * Cinematic Polling-Booth Official Ballot Paper Viewer:
 * - Spotlight Dimmer Mode isolating Row #8 (Ephraim Nii Tan Sackey) in full brightness
 * - Animated crimson & gold Row #8 highlight + pulsing thumbprint ink ring
 * - Smooth 2x Focus #8 Zoom for crystal-clear reading on mobile & desktop
 * - 3-step election-day guide + one-tap Share Campaign Link for delegates
 */
export function BallotPaperModal({
  open,
  onClose,
  onOpenVideo,
}: BallotPaperModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const [spotlight, setSpotlight] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const handleClose = () => {
    setZoomed(false);
    onClose();
  };

  const handleShare = async () => {
    const shareData = {
      title: "Vote #8 — Retain Ephraim Nii Tan Sackey | NDC",
      text: "On 19th December 2026, locate Slot #8 on the ballot paper and thumbprint for Ephraim Nii Tan Sackey as National Executive Committee Member.",
      url: typeof window !== "undefined" ? window.location.href : "",
    };

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // User cancelled native share sheet
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Official NDC National Executive Elections 2026 Ballot Paper — Slot #8 Ephraim Nii Tan Sackey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#011009]/90 p-2.5 backdrop-blur-md sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24, rotateX: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94dvh] w-full max-w-[740px] flex-col overflow-hidden rounded-2xl border border-[#f5c518]/40 bg-[#042416] shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
          >
            {/* Ghana Tricolor Executive Top Accent Bar */}
            <div aria-hidden="true" className="grid h-1 w-full grid-cols-3">
              <div className="bg-[#ce1126]" />
              <div className="bg-[#fcd116]" />
              <div className="bg-[#007a44]" />
            </div>

            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-gradient-to-r from-[#063420] via-[#073f26] to-[#042416] px-3.5 py-2.5 sm:px-5 sm:py-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1 rounded bg-[#c8102e] px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.14em] text-white shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f5c518]" />
                  SLOT #8
                </span>
                <div>
                  <h2 className="font-display text-xs font-bold uppercase tracking-[0.06em] text-white sm:text-sm">
                    Official Notice of Poll
                  </h2>
                  <p className="font-sans text-[10px] text-emerald-200/85 sm:text-[11px]">
                    Greater Accra Region &bull; 19th December, 2026
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Spotlight toggle */}
                <button
                  type="button"
                  onClick={() => setSpotlight((s) => !s)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.06em] transition-colors sm:px-2.5 sm:text-[10.5px] ${
                    spotlight
                      ? "border-[#f5c518]/70 bg-[#f5c518]/15 text-[#f5c518]"
                      : "border-white/20 bg-white/5 text-white/80 hover:bg-white/10"
                  }`}
                >
                  {spotlight ? (
                    <Crosshair className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span className="hidden xs:inline sm:inline">
                    {spotlight ? "Spotlight On" : "Spotlight Off"}
                  </span>
                </button>

                {/* Focus #8 Zoom toggle */}
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#f5c518]/50 bg-[#073a23] px-2 py-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#f5c518] transition-colors hover:bg-[#0b5031] sm:px-2.5 sm:text-[10.5px]"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Full Sheet</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Focus #8</span>
                    </>
                  )}
                </button>

                {/* Close */}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close ballot paper preview"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white sm:h-8 sm:w-8"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive Ballot Paper Stage */}
            <div className="relative flex-1 overflow-auto bg-[radial-gradient(ellipse_at_center,#06331f_0%,#02140c_100%)] p-2.5 sm:p-4">
              <div className="mx-auto flex w-full items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.65)] ring-1 ring-white/25">
                <motion.div
                  animate={
                    zoomed
                      ? { scale: 2.05, x: "23%", y: "-7%" }
                      : { scale: 1, x: "0%", y: "0%" }
                  }
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full"
                >
                  <Image
                    src={BALLOT_PAPER_SRC}
                    alt="Official NDC National Executive Elections 2026 Notice of Poll showing Ephraim Nii Tan Sackey at slot #8 with thumbprint"
                    width={810}
                    height={1080}
                    unoptimized={true}
                    className="block h-auto w-full select-none"
                  />

                  {/* Cinematic Spotlight Dimmer with Crisp Cutout Window Leaving Row #8 at 100% Brightness */}
                  <AnimatePresence>
                    {spotlight && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="pointer-events-none absolute inset-0"
                      >
                        {/* Top dimmed curtain (above Row #8) */}
                        <div
                          className="absolute inset-x-0 top-0 bg-[#02140c]/48"
                          style={{ height: "54.4%" }}
                        />
                        {/* Bottom dimmed curtain (below Row #8) */}
                        <div
                          className="absolute inset-x-0 bottom-0 bg-[#02140c]/48"
                          style={{ top: "59.2%" }}
                        />
                        {/* Left dimmed margin beside Row #8 */}
                        <div
                          className="absolute left-0 bg-[#02140c]/48"
                          style={{ top: "54.4%", height: "4.8%", width: "3%" }}
                        />
                        {/* Right dimmed column beside Row #8 */}
                        <div
                          className="absolute right-0 bg-[#02140c]/48"
                          style={{ top: "54.4%", height: "4.8%", left: "48.7%" }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Pixel-Locked Animated Crimson & Gold Spotlight Frame on Row #8 */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      boxShadow: [
                        "0 0 0 2px #c8102e, 0 0 0 5px rgba(245,197,24,0.9), 0 0 26px rgba(245,197,24,0.55)",
                        "0 0 0 2.5px #c8102e, 0 0 0 7px rgba(245,197,24,1), 0 0 38px rgba(245,197,24,0.9)",
                        "0 0 0 2px #c8102e, 0 0 0 5px rgba(245,197,24,0.9), 0 0 26px rgba(245,197,24,0.55)",
                      ],
                    }}
                    transition={{
                      duration: 1.7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      top: "54.4%",
                      left: "3%",
                      width: "45.7%",
                      height: "4.8%",
                    }}
                    className="pointer-events-none absolute rounded-[3px]"
                  >
                    {/* Live pulsing ripple right over the blue thumbprint box inside Row #8 */}
                    <motion.span
                      animate={{
                        scale: [0.5, 1.55],
                        opacity: [0.85, 0],
                      }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      style={{ right: "9.5%", top: "14%" }}
                      className="absolute h-[72%] aspect-square rounded-full border-2 border-[#c8102e] bg-[#f5c518]/25"
                    />

                    {/* Expressive animated callout arrow tag */}
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -right-[86px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#da1433] to-[#a80b23] px-2.5 py-0.5 font-display text-[9px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_6px_16px_rgba(0,0,0,0.6)] ring-1 ring-[#f5c518] sm:-right-[108px] sm:px-3 sm:py-1 sm:text-[10px]"
                    >
                      &larr; VOTE #8 HERE
                    </motion.span>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Polling-Day 3-Step Micro-Guide + Share Action */}
            <div className="flex flex-col gap-2.5 border-t border-white/12 bg-[#031b10] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3">
              <ol className="grid grid-cols-3 gap-2 text-[9.5px] sm:gap-4 sm:text-[11px]">
                <li className="flex items-center gap-1.5 text-emerald-100/90">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f5c518] font-display text-[9px] font-extrabold text-[#042416]">
                    1
                  </span>
                  <span>
                    Find <strong className="text-[#f5c518]">#8</strong> Left
                  </span>
                </li>
                <li className="flex items-center gap-1.5 text-emerald-100/90">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f5c518] font-display text-[9px] font-extrabold text-[#042416]">
                    2
                  </span>
                  <span>Confirm Name</span>
                </li>
                <li className="flex items-center gap-1.5 text-emerald-100/90">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f5c518] font-display text-[9px] font-extrabold text-[#042416]">
                    3
                  </span>
                  <span>Thumbprint Box</span>
                </li>
              </ol>

              <div className="flex items-center gap-2">
                {onOpenVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onOpenVideo();
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#c8102e] px-3 py-1.5 font-display text-[10px] font-extrabold uppercase tracking-[0.09em] text-white shadow-sm ring-1 ring-[#f5c518]/60 transition-transform duration-200 hover:scale-[1.03]"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>Watch Video</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#ffe047] to-[#eab308] px-3.5 py-1.5 font-display text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#042416] shadow-[0_6px_16px_rgba(245,197,24,0.35)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" strokeWidth={2.5} />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
