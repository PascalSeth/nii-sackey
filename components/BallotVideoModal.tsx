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
 * Cinematic Campaign & Ballot Video Theater:
 * - Streams `/images/ballotvid.mp4` on demand (zero bytes loaded until opened)
 * - Adapts seamlessly to portrait, square, or widescreen video dimensions
 * - Mobile-first bottom theater sheet on phones; sleek centered theater on desktop
 * - Rendered via portal at z-[100] cleanly above all page layers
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

  // Attempt smooth playback as soon as the theater opens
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
          // If browser blocks unmuted autoplay, fallback to muted autoplay so motion starts right away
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
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#010e08]/92 backdrop-blur-md sm:items-center sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[24px] border-t border-[#f5c518]/40 bg-[#041f13] shadow-[0_-24px_80px_rgba(0,0,0,0.85)] sm:max-w-[820px] sm:rounded-2xl sm:border"
          >
            {/* Ghana Tricolor Executive Top Accent Bar */}
            <div aria-hidden="true" className="grid h-1 w-full grid-cols-3">
              <div className="bg-[#ce1126]" />
              <div className="bg-[#fcd116]" />
              <div className="bg-[#007a44]" />
            </div>

            {/* Theater Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#052818] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded bg-[#c8102e] px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f5c518]" />
                  BALLOT VIDEO
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-xs font-bold uppercase tracking-[0.05em] text-white sm:text-sm">
                    Vote #8 &mdash; Ephraim Nii Tan Sackey
                  </h2>
                  <p className="font-sans text-[10.5px] text-emerald-200/80 sm:text-[11px]">
                    NDC National Executive Elections &bull; Dec 19, 2026
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 text-[#f5c518]" aria-hidden="true" />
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

            {/* Video Stage — adapts cleanly to portrait or widescreen video */}
            <div className="relative flex flex-1 items-center justify-center bg-black">
              <video
                ref={videoRef}
                src={BALLOT_VIDEO_SRC}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="max-h-[66dvh] w-full object-contain sm:max-h-[70dvh]"
              />

              {/* Subtle muted banner cue if autoplay started muted */}
              {isPlaying && isMuted && (
                <button
                  type="button"
                  onClick={toggleMute}
                  className="absolute right-3 top-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#041f13]/85 px-3 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.1em] text-[#f5c518] shadow-lg ring-1 ring-[#f5c518]/60 backdrop-blur-sm transition-transform hover:scale-105"
                >
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tap for Sound</span>
                </button>
              )}

              {/* Big tactile play overlay when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play ballot video"
                  className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/30 transition-colors hover:bg-black/20"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#c8102e] text-white shadow-[0_0_32px_rgba(200,16,46,0.75)] ring-2 ring-[#f5c518] transition-transform hover:scale-105">
                    <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>

            {/* Clean Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#03190f] px-4 py-3 sm:px-6">
              {onOpenBallotPaper ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBallotPaper();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f5c518]/45 bg-[#06321e] px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.09em] text-[#f5c518] transition-colors hover:bg-[#0a4a2d] hover:text-white sm:text-[11px]"
                >
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Ballot Paper (#8)</span>
                </button>
              ) : (
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-200/80">
                  Retain Ephraim &bull; Ballot #8
                </span>
              )}

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ffe047] to-[#eab308] px-3.5 py-1.5 font-display text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#042416] shadow-[0_6px_16px_rgba(245,197,24,0.3)] transition-transform hover:scale-[1.03] sm:text-[11px]"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
