"use client";

import { motion } from "framer-motion";

export function GhanaCornerFrames() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {/* Subtle architectural executive border inset (desktop/tablet) */}
      <div className="pointer-events-none absolute inset-3 hidden border border-[#f5c518]/18 sm:inset-4 sm:block lg:inset-5" />

      {/* TOP-LEFT CORNER: Flowing Ghana Flag Ribbon + Crisp Gold Architectural Frame */}
      <motion.div
        initial={{ opacity: 0, x: -16, y: -16 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-0"
      >
        <svg
          viewBox="0 0 420 250"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[74px] w-[132px] drop-shadow-[0_10px_24px_rgba(0,0,0,0.52)] sm:h-[165px] sm:w-[280px] lg:h-[215px] lg:w-[370px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="frame-tl-red" x1="0" y1="0" x2="1" y2="0.65">
              <stop offset="0%" stopColor="#94081c" />
              <stop offset="46%" stopColor="#e11835" />
              <stop offset="100%" stopColor="#8f071b" />
            </linearGradient>
            <linearGradient id="frame-tl-gold" x1="0" y1="0" x2="1" y2="0.65">
              <stop offset="0%" stopColor="#bf8a05" />
              <stop offset="46%" stopColor="#ffe14a" />
              <stop offset="76%" stopColor="#f5c012" />
              <stop offset="100%" stopColor="#a37304" />
            </linearGradient>
            <linearGradient id="frame-tl-green" x1="0" y1="0" x2="1" y2="0.65">
              <stop offset="0%" stopColor="#044a2b" />
              <stop offset="48%" stopColor="#0f9457" />
              <stop offset="100%" stopColor="#043c23" />
            </linearGradient>
          </defs>

          {/* Outer emerald depth lip */}
          <path
            d="M0 156 C108 110 218 56 322 0 H292 C194 52 94 98 0 138 Z"
            fill="#02190f"
            opacity="0.55"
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
          {/* Specular gold ridge sheen */}
          <path
            d="M0 83 C66 55 122 27 167 0"
            stroke="#fff7c2"
            strokeWidth="1.4"
            strokeOpacity="0.72"
          />
          <path
            d="M0 111 C86 75 168 37 235 0"
            stroke="#ffffff"
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />
          {/* Crisp Black Star accent subtle emblem in the top-left gold fold */}
          <path
            d="M62 63 L64.2 69.4 L71 69.6 L65.6 73.6 L67.6 80 L62 76.2 L56.4 80 L58.4 73.6 L53 69.6 L59.8 69.4 Z"
            fill="#07160f"
            opacity="0.9"
          />
        </svg>
      </motion.div>

      {/* TOP-RIGHT CORNER: Crisp Ghana Tricolor & Gold Architectural L-Frame */}
      <motion.div
        initial={{ opacity: 0, x: 12, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-2 top-2 sm:right-4 sm:top-4 lg:right-5 lg:top-5"
      >
        <svg
          viewBox="0 0 116 116"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        >
          {/* Outer Ghana tricolor mitered frame */}
          <path d="M116 0 H18 L24 4.5 H111.5 V92 L116 98 V0 Z" fill="#ce1126" />
          <path d="M109.5 6.5 H32 L37 10.5 H105.5 V79 L109.5 84 V6.5 Z" fill="#fcd116" />
          <path d="M103.5 12.5 H46 L50 16 H100 V66 L103.5 70 V12.5 Z" fill="#007a44" />
          {/* Delicate inner gold hairline accent */}
          <path
            d="M94 22 H60 M94 22 V56"
            stroke="#f5c518"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
        </svg>
      </motion.div>

      {/* BOTTOM-LEFT CORNER: Crisp Ghana Tricolor & Gold Architectural L-Frame */}
      <motion.div
        initial={{ opacity: 0, x: -12, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-2 left-2 hidden sm:bottom-4 sm:left-4 sm:block lg:bottom-5 lg:left-5"
      >
        <svg
          viewBox="0 0 116 116"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        >
          {/* Outer Ghana tricolor mitered frame */}
          <path d="M0 116 H98 L92 111.5 H4.5 V24 L0 18 V116 Z" fill="#ce1126" />
          <path d="M6.5 109.5 H84 L79 105.5 H10.5 V37 L6.5 32 V109.5 Z" fill="#fcd116" />
          <path d="M12.5 103.5 H70 L66 100 H16 V50 L12.5 46 V103.5 Z" fill="#007a44" />
          {/* Delicate inner gold hairline accent */}
          <path
            d="M22 94 H56 M22 94 V60"
            stroke="#f5c518"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
        </svg>
      </motion.div>

      {/* BOTTOM-RIGHT CORNER: Sweeping Ghana Flag Ribbon with Iconic Black Star */}
      <motion.div
        initial={{ opacity: 0, x: 16, y: 16 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0"
      >
        <svg
          viewBox="0 0 440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[54px] w-[124px] opacity-85 drop-shadow-[0_-8px_22px_rgba(0,0,0,0.52)] sm:h-[128px] sm:w-[290px] sm:opacity-100 lg:h-[168px] lg:w-[390px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="frame-br-red" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#850719" />
              <stop offset="52%" stopColor="#e21836" />
              <stop offset="100%" stopColor="#a30920" />
            </linearGradient>
            <linearGradient id="frame-br-gold" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#b07f05" />
              <stop offset="52%" stopColor="#ffe14a" />
              <stop offset="85%" stopColor="#f5c012" />
              <stop offset="100%" stopColor="#b07d04" />
            </linearGradient>
            <linearGradient id="frame-br-green" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#043f25" />
              <stop offset="54%" stopColor="#0f9658" />
              <stop offset="100%" stopColor="#054e2c" />
            </linearGradient>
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
          {/* Specular sheen along silk wave boundaries */}
          <path
            d="M143 200 C238 172 340 128 440 80"
            stroke="#fff7c2"
            strokeWidth="1.2"
            strokeOpacity="0.68"
          />
          <path
            d="M78 200 C188 164 312 108 440 28"
            stroke="#ff788d"
            strokeWidth="1"
            strokeOpacity="0.45"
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
