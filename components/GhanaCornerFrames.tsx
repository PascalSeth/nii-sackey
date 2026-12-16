"use client";

import { motion } from "framer-motion";

/**
 * Single, unified Ghana flag corner frame system:
 * - Clean diagonal sweeping silk Ghana flag ribbons on Top-Left and Bottom-Right
 *   with smooth wind ripple and traveling silk specular sheen.
 * - Zero overlapping box borders or duplicate background ribbons.
 */
export function GhanaCornerFrames() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {/* TOP-LEFT CORNER: Flowing Ghana Flag Ribbon tucked cleanly beneath the top marquee */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-6 sm:top-8"
      >
        <svg
          viewBox="0 0 420 250"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-flag-tl h-[62px] w-[112px] drop-shadow-[0_10px_24px_rgba(0,0,0,0.52)] sm:h-[165px] sm:w-[290px] lg:h-[220px] lg:w-[390px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="frame-tl-red" x1="0" y1="0" x2="1" y2="0.65">
              <stop offset="0%" stopColor="#94081c" />
              <stop offset="46%" stopColor="#e61938" />
              <stop offset="100%" stopColor="#8f071b" />
            </linearGradient>
            <linearGradient id="frame-tl-gold" x1="0" y1="0" x2="1" y2="0.65">
              <stop offset="0%" stopColor="#bf8a05" />
              <stop offset="46%" stopColor="#ffe55c" />
              <stop offset="76%" stopColor="#f5c012" />
              <stop offset="100%" stopColor="#a37304" />
            </linearGradient>
            <linearGradient id="frame-tl-green" x1="0" y1="0" x2="1" y2="0.65">
              <stop offset="0%" stopColor="#044a2b" />
              <stop offset="48%" stopColor="#109b5b" />
              <stop offset="100%" stopColor="#043c23" />
            </linearGradient>
            <linearGradient id="tl-silk-wave-sheen" x1="-0.4" y1="0" x2="0.6" y2="0.4">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="46%" stopColor="#fff8d6" stopOpacity="0.28" />
              <stop offset="54%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-0.9 -0.3"
                to="1.3 0.4"
                dur="5.8s"
                repeatCount="indefinite"
              />
            </linearGradient>
            <clipPath id="tl-flag-clip">
              <path d="M0 142 C102 98 206 48 302 0 H0 Z" />
            </clipPath>
          </defs>

          {/* Subtle depth shadow under ribbon */}
          <path
            d="M0 156 C108 110 218 56 322 0 H292 C194 52 94 98 0 138 Z"
            fill="#02190f"
            opacity="0.52"
          />
          {/* Green band */}
          <path
            d="M0 142 C102 98 206 48 302 0 H232 C146 44 68 80 0 110 Z"
            fill="url(#frame-tl-green)"
          />
          {/* Gold band */}
          <path
            d="M0 112 C86 76 168 38 236 0 H164 C100 35 46 62 0 82 Z"
            fill="url(#frame-tl-gold)"
          />
          {/* Red band */}
          <path
            d="M0 84 C66 56 122 28 168 0 H0 Z"
            fill="url(#frame-tl-red)"
          />
          {/* Animated flowing light ripple clipped strictly to the flag fabric */}
          <rect
            x="0"
            y="0"
            width="310"
            height="150"
            fill="url(#tl-silk-wave-sheen)"
            clipPath="url(#tl-flag-clip)"
          />
          {/* Specular gold ridge sheen */}
          <path
            d="M0 83 C66 55 122 27 167 0"
            stroke="#fff7c2"
            strokeWidth="1.4"
            strokeOpacity="0.78"
          />
          <path
            d="M0 111 C86 75 168 37 235 0"
            stroke="#ffffff"
            strokeWidth="0.9"
            strokeOpacity="0.38"
          />
          {/* Crisp Black Star emblem in the top-left gold fold */}
          <path
            d="M62 63 L64.2 69.4 L71 69.6 L65.6 73.6 L67.6 80 L62 76.2 L56.4 80 L58.4 73.6 L53 69.6 L59.8 69.4 Z"
            fill="#07160f"
            opacity="0.92"
          />
        </svg>
      </motion.div>

      {/* BOTTOM-RIGHT CORNER: Matching Flowing Ghana Flag Ribbon with Iconic Black Star */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0"
      >
        <svg
          viewBox="0 0 440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-flag-br h-[58px] w-[134px] opacity-90 drop-shadow-[0_-8px_22px_rgba(0,0,0,0.52)] sm:h-[132px] sm:w-[300px] sm:opacity-100 lg:h-[175px] lg:w-[410px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="frame-br-red" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#850719" />
              <stop offset="52%" stopColor="#e61938" />
              <stop offset="100%" stopColor="#a30920" />
            </linearGradient>
            <linearGradient id="frame-br-gold" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#b07f05" />
              <stop offset="52%" stopColor="#ffe55c" />
              <stop offset="85%" stopColor="#f5c012" />
              <stop offset="100%" stopColor="#b07d04" />
            </linearGradient>
            <linearGradient id="frame-br-green" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#043f25" />
              <stop offset="54%" stopColor="#109b5b" />
              <stop offset="100%" stopColor="#054e2c" />
            </linearGradient>
            <linearGradient id="br-silk-wave-sheen" x1="0" y1="0.8" x2="1" y2="0.2">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="46%" stopColor="#fff8d6" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-1.1 0.3"
                to="1.2 -0.4"
                dur="6.4s"
                repeatCount="indefinite"
              />
            </linearGradient>
            <clipPath id="br-flag-clip">
              <path d="M78 200 C188 164 312 108 440 28 V200 Z" />
            </clipPath>
          </defs>

          {/* Red upper silk wave */}
          <path
            d="M78 200 C188 164 312 108 440 28 V84 C324 140 222 178 144 200 Z"
            fill="url(#frame-br-red)"
          />
          {/* Gold middle silk wave */}
          <path
            d="M142 200 C238 172 340 128 440 80 V138 C354 170 272 190 210 200 Z"
            fill="url(#frame-br-gold)"
          />
          {/* Green lower silk wave */}
          <path
            d="M208 200 C288 182 368 158 440 132 V200 Z"
            fill="url(#frame-br-green)"
          />
          {/* Animated flowing light ripple clipped strictly to the flag fabric */}
          <rect
            x="70"
            y="24"
            width="375"
            height="180"
            fill="url(#br-silk-wave-sheen)"
            clipPath="url(#br-flag-clip)"
          />
          {/* Specular sheen along silk wave boundaries */}
          <path
            d="M143 200 C238 172 340 128 440 80"
            stroke="#fff7c2"
            strokeWidth="1.3"
            strokeOpacity="0.74"
          />
          <path
            d="M78 200 C188 164 312 108 440 28"
            stroke="#ff788d"
            strokeWidth="1"
            strokeOpacity="0.48"
          />
          {/* Sharp iconic Ghana Black Star inside the gold wave */}
          <path
            d="M364 121 L368.4 133.6 L382 134 L371.2 142 L375 155 L364 147.2 L353 155 L356.8 142 L346 134 L359.6 133.6 Z"
            fill="#07160f"
          />
        </svg>
      </motion.div>
    </div>
  );
}
