"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  FileCheck2,
  Play,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

export const BALLOT_VIDEO_SRC = "/images/ballotvid.mp4";

interface BallotVideoModalProps {
  open: boolean;
  onClose: () => void;
  onOpenBallotPaper?: () => void;
}

/**
 * Responsive Campaign & Ballot Video Theater:
 * - Strictly constrained flex layout (`min-h-0 flex-1`) so neither the video frame,
 *   native player controls, header, nor footer can ever clip on mobile or desktop
 * - Streams `/images/ballotvid.mp4` on demand (zero initial page load cost)
 * - Rendered via portal at z-[100] above all page layers
 */
export function BallotVideoModal({
  open,
  onClose,
  onOpenBallotPaper,
}: BallotVideoModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          video.muted = true;
          setIsMuted(true);
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    }
  }, [open]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleShare = async () => {
    const shareData = {
      title: "Vote #8 — Ephraim Nii Tan Sackey | Official Ballot Video",
      text: "Watch the ballot guide for Slot #8 — Ephraim Nii Tan Sackey for NDC National Executive Committee Member.",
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
      // User dismissed share sheet
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Official Ballot Guide Video — Slot #8 Ephraim Nii Tan Sackey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#010e08]/92 p-2.5 backdrop-blur-md sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[88dvh] max-h-[820px] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-[#f5c518]/40 bg-[#041f13] shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Ghana Tricolor Executive Top Accent Bar */}
            <div
              aria-hidden="true"
              className="grid h-1 w-full shrink-0 grid-cols-3"
            >
              <div className="bg-[#ce1126]" />
              <div className="bg-[#fcd116]" />
              <div className="bg-[#007a44]" />
            </div>

            {/* Theater Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#052818] px-3.5 py-2.5 sm:px-5 sm:py-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[#c8102e] px-2 py-0.5 font-display text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-[10px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f5c518]" />
                  VIDEO #8
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-xs font-bold uppercase tracking-[0.04em] text-white sm:text-sm">
                    Ephraim Nii Tan Sackey
                  </h2>
                  <p className="truncate font-sans text-[10px] text-emerald-200/80 sm:text-[11px]">
                    Official Ballot Guide &bull; Dec 19, 2026
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {isMuted ? (
                    <VolumeX
                      className="h-4 w-4 text-[#f5c518]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Responsive Video Stage — min-h-0 guarantees the full video + controls always fit */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black p-1 sm:p-2">
              <video
                ref={videoRef}
                src={BALLOT_VIDEO_SRC}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="h-full w-full max-h-full max-w-full object-contain"
              />

              {/* Subtle muted banner cue if autoplay started muted */}
              {isPlaying && isMuted && (
                <button
                  type="button"
                  onClick={toggleMute}
                  className="absolute right-3 top-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#041f13]/90 px-3 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.1em] text-[#f5c518] shadow-lg ring-1 ring-[#f5c518]/65 backdrop-blur-sm transition-transform hover:scale-105"
                >
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tap for Sound</span>
                </button>
              )}

              {/* Tactile play overlay when paused (leaves bottom native controls bar unobstructed) */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play ballot video"
                  className="absolute inset-x-0 bottom-12 top-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/15"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c8102e] text-white shadow-[0_0_30px_rgba(200,16,46,0.75)] ring-2 ring-[#f5c518] transition-transform hover:scale-105 sm:h-16 sm:w-16">
                    <Play
                      className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              )}
            </div>

            {/* Clean Footer Action Bar */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-t border-white/10 bg-[#03190f] px-3.5 py-2.5 sm:px-5 sm:py-3">
              {onOpenBallotPaper ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBallotPaper();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f5c518]/45 bg-[#06321e] px-3 py-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#f5c518] transition-colors hover:bg-[#0a4a2d] hover:text-white sm:px-3.5 sm:text-[11px]"
                >
                  <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Ballot Paper (#8)</span>
                </button>
              ) : (
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-200/80">
                  Retain Ephraim &bull; Ballot #8
                </span>
              )}

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ffe047] to-[#eab308] px-3.5 py-1.5 font-display text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-[#042416] shadow-[0_6px_16px_rgba(245,197,24,0.3)] transition-transform hover:scale-[1.03] sm:text-[11px]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" strokeWidth={2.5} />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
