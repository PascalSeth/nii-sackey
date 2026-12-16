"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";

export function CampaignBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#032014]"
    >
      {/* Rich multi-depth emerald studio gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 68% at 28% 44%, rgba(22, 130, 78, 0.62) 0%, rgba(10, 74, 44, 0.4) 44%, rgba(3, 30, 18, 0.96) 84%), linear-gradient(125deg, #073c24 0%, #052b1a 48%, #02180e 100%)",
        }}
      />

      {/* Warm golden-emerald atmospheric rally lights rising subtly on left & right horizons */}
      <div
        className="animate-rally-pulse absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 36% 28% at 12% 86%, rgba(245, 197, 24, 0.18) 0%, rgba(24, 132, 76, 0.12) 45%, transparent 75%), radial-gradient(ellipse 38% 30% at 88% 84%, rgba(245, 197, 24, 0.2) 0%, rgba(24, 132, 76, 0.12) 45%, transparent 75%)",
        }}
      />

      {/* Subtle floating golden atmospheric light motes for live rally warmth */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: "14%", top: "74%", size: 4, duration: "9s", delay: "0s" },
          { left: "26%", top: "62%", size: 3, duration: "11s", delay: "2.2s" },
          { left: "42%", top: "78%", size: 3.5, duration: "10.5s", delay: "4.1s" },
          { left: "64%", top: "72%", size: 3, duration: "9.5s", delay: "1.4s" },
          { left: "78%", top: "64%", size: 4, duration: "12s", delay: "3.5s" },
          { left: "88%", top: "76%", size: 3.5, duration: "8.8s", delay: "0.7s" },
        ].map((mote, i) => (
          <span
            key={i}
            className="animate-mote absolute rounded-full bg-[#fcd116]/75 blur-[0.8px]"
            style={
              {
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                "--mote-duration": mote.duration,
                "--mote-delay": mote.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Subtle animated atmospheric radial spotlight behind candidate */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="animate-ambient-light absolute -left-20 top-[8%] h-[460px] w-[460px] rounded-full sm:left-[4%] sm:h-[580px] sm:w-[580px] lg:left-[8%] lg:top-[10%] lg:h-[680px] lg:w-[680px]"
        style={{
          background:
            "radial-gradient(circle, rgba(38, 170, 102, 0.34) 0%, rgba(18, 110, 64, 0.16) 44%, transparent 72%)",
          filter: "blur(30px)",
        }}
      />

      {/* Sweeping architectural emerald silk curves across the full canvas (inspired by reference image) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-emerald-silk absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="emerald-ribbon-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#147a49" stopOpacity="0.62" />
            <stop offset="50%" stopColor="#094a2c" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#032114" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="emerald-ribbon-2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#198d56" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0b5533" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#042416" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="emerald-ribbon-3" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#0c5c37" stopOpacity="0.52" />
            <stop offset="60%" stopColor="#147949" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#031e12" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silk-highlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4be096" stopOpacity="0" />
            <stop offset="50%" stopColor="#4be096" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#4be096" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left sweeping emerald fold */}
        <path
          d="M-60 220 C160 110 380 40 620 -20 L740 -20 C480 85 210 190 -60 365 Z"
          fill="url(#emerald-ribbon-1)"
        />
        <path
          d="M-40 530 C130 570 285 690 420 900 L180 900 C95 755 15 675 -40 645 Z"
          fill="url(#emerald-ribbon-3)"
        />

        {/* Right dramatic sweeping layered emerald silk arcs */}
        <path
          d="M1480 20 C1190 95 1015 280 930 520 C1050 360 1220 245 1480 185 Z"
          fill="url(#emerald-ribbon-2)"
        />
        <path
          d="M1480 190 C1230 270 1070 440 975 680 C1110 520 1270 405 1480 355 Z"
          fill="url(#emerald-ribbon-2)"
          opacity="0.78"
        />
        <path
          d="M1480 390 C1285 465 1140 605 1045 810 C1175 685 1320 590 1480 545 Z"
          fill="url(#emerald-ribbon-1)"
          opacity="0.7"
        />

        {/* Subtle luminous silk rim lines tracing the emerald curves */}
        <path
          d="M-60 365 C210 190 480 85 740 -20"
          stroke="url(#silk-highlight)"
          strokeWidth="1.5"
        />
        <path
          d="M930 520 C1050 360 1220 245 1480 185"
          stroke="url(#silk-highlight)"
          strokeWidth="1.5"
        />
        <path
          d="M975 680 C1110 520 1270 405 1480 355"
          stroke="url(#silk-highlight)"
          strokeWidth="1.2"
          opacity="0.7"
        />
      </svg>

      {/* Very faint geometric heritage lattice pattern, softly masked */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.75'%3E%3Cpath d='M36 0L72 36L36 72L0 36Z'/%3E%3Cpath d='M36 14L58 36L36 58L14 36Z' stroke-opacity='0.55'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.18) 65%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.18) 65%, transparent 100%)",
        }}
      />

      {/* Subtle film-grain texture */}
      <div
        className="absolute inset-0 opacity-[0.028] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Rich Ghana Flag Flowing Corner Ribbon — Top Left (similar to reference image) */}
      <svg
        viewBox="0 0 540 310"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute left-0 top-0 h-[165px] w-[275px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)] sm:h-[225px] sm:w-[390px] lg:h-[285px] lg:w-[500px]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="tl-red-silk" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#9d091e" />
            <stop offset="48%" stopColor="#e01734" />
            <stop offset="100%" stopColor="#8c081b" />
          </linearGradient>
          <linearGradient id="tl-gold-silk" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#c48f06" />
            <stop offset="45%" stopColor="#ffe047" />
            <stop offset="78%" stopColor="#f5c012" />
            <stop offset="100%" stopColor="#a87904" />
          </linearGradient>
          <linearGradient id="tl-green-silk" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#044729" />
            <stop offset="45%" stopColor="#0f8d53" />
            <stop offset="100%" stopColor="#053821" />
          </linearGradient>
          <linearGradient id="tl-under-sweep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c6e40" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#032114" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Deep emerald silk shadow under-ribbon */}
        <path
          d="M0 175 C135 128 295 66 470 0 H525 C340 92 170 178 0 285 Z"
          fill="url(#tl-under-sweep)"
        />
        {/* Green Ghana band */}
        <path
          d="M0 148 C118 104 238 52 348 0 H268 C172 48 84 86 0 116 Z"
          fill="url(#tl-green-silk)"
        />
        {/* Gold Ghana band */}
        <path
          d="M0 118 C98 82 192 42 272 0 H192 C118 40 58 68 0 88 Z"
          fill="url(#tl-gold-silk)"
        />
        {/* Red Ghana band */}
        <path
          d="M0 90 C78 62 142 32 196 0 H0 Z"
          fill="url(#tl-red-silk)"
        />
        {/* Crisp silk specular edge highlight along the gold ridge */}
        <path
          d="M0 89 C78 61 142 31 195 0"
          stroke="#fff6b8"
          strokeWidth="1.3"
          strokeOpacity="0.65"
        />
        <path
          d="M0 117 C98 81 192 41 271 0"
          stroke="#ffffff"
          strokeWidth="0.9"
          strokeOpacity="0.32"
        />
      </svg>

      {/* Rich Ghana Flag Flowing Corner Ribbon with Black Star — Bottom Right (similar to reference image) */}
      <svg
        viewBox="0 0 540 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 right-0 z-10 h-[125px] w-[265px] drop-shadow-[0_-10px_28px_rgba(0,0,0,0.48)] sm:h-[165px] sm:w-[375px] lg:h-[210px] lg:w-[490px]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="br-red-silk" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#850719" />
            <stop offset="52%" stopColor="#e01734" />
            <stop offset="100%" stopColor="#a80a21" />
          </linearGradient>
          <linearGradient id="br-gold-silk" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#b07f05" />
            <stop offset="52%" stopColor="#ffe047" />
            <stop offset="85%" stopColor="#f5c012" />
            <stop offset="100%" stopColor="#b88405" />
          </linearGradient>
          <linearGradient id="br-green-silk" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#043f25" />
            <stop offset="55%" stopColor="#0f8f54" />
            <stop offset="100%" stopColor="#054e2c" />
          </linearGradient>
        </defs>

        {/* Red upper wave */}
        <path
          d="M95 240 C230 198 380 132 540 34 V102 C395 170 272 214 176 240 Z"
          fill="url(#br-red-silk)"
        />
        {/* Gold middle wave */}
        <path
          d="M174 240 C290 206 415 154 540 96 V164 C432 204 334 228 258 240 Z"
          fill="url(#br-gold-silk)"
        />
        {/* Green lower wave */}
        <path
          d="M254 240 C354 218 450 188 540 156 V240 Z"
          fill="url(#br-green-silk)"
        />
        {/* Specular silk sheen along wave seams */}
        <path
          d="M175 240 C290 206 415 154 540 96"
          stroke="#fff6b8"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <path
          d="M95 240 C230 198 380 132 540 34"
          stroke="#ff758a"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        {/* Iconic Ghana Black Star centered in the gold band */}
        <path
          d="M446 146 L451.4 161.4 L468 161.8 L454.8 171.6 L459.5 187.4 L446 177.9 L432.5 187.4 L437.2 171.6 L424 161.8 L440.6 161.4 Z"
          fill="#07160f"
        />
      </svg>

      {/* Subtle community crowd silhouette along the bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-[135px] sm:h-[170px] lg:h-[195px]">
        <svg
          viewBox="0 0 1440 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="crowd-back" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b7b4c" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#02150c" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="crowd-front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#073621" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#010f09" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Distant cheering crowd layer */}
          <path
            d="M0 180 V128 C12 126 16 112 24 112 C32 112 36 125 46 126 L54 98 L61 100 L56 125 C64 122 68 110 78 110 C88 110 92 124 104 126 C112 126 118 114 128 114 C136 114 140 123 148 126 L156 96 L164 98 L160 127 C170 125 176 114 186 114 C196 114 202 128 214 130 C226 130 232 117 244 117 C256 117 262 129 274 131 C286 131 292 120 304 120 C316 120 322 132 336 134 C348 134 356 122 368 122 C380 122 388 135 402 136 C416 136 426 124 440 124 C454 124 462 137 478 138 C494 138 504 126 518 126 C532 126 542 138 558 140 C574 140 584 128 598 128 C612 128 622 140 638 142 C654 142 666 130 682 130 C698 130 708 142 724 142 C740 142 752 130 768 130 C784 130 794 141 810 141 C826 141 838 128 854 128 C870 128 880 140 896 140 C912 140 924 126 940 126 C956 126 966 138 982 138 C996 138 1006 124 1020 124 C1034 124 1042 136 1056 136 C1068 136 1076 122 1090 122 C1102 122 1110 133 1122 133 L1130 104 L1138 106 L1134 132 C1146 130 1154 116 1166 116 C1178 116 1186 129 1198 130 C1210 130 1218 115 1230 115 C1242 115 1248 128 1260 128 L1272 95 L1280 98 L1274 127 C1286 124 1292 110 1304 110 C1316 110 1322 124 1334 126 L1346 92 L1354 95 L1348 125 C1360 122 1368 108 1380 108 C1392 108 1398 122 1410 124 L1422 96 L1430 99 L1426 124 L1440 122 V180 Z"
            fill="url(#crowd-back)"
          />

          {/* Foreground crowd silhouettes */}
          <path
            d="M0 180 V106 C10 104 16 88 28 88 C40 88 46 104 56 108 L74 68 L83 72 L70 110 C82 106 88 94 100 94 C112 94 118 110 130 114 L144 82 L152 86 L142 118 C154 114 162 102 174 102 C186 102 194 118 208 122 C222 124 230 112 244 112 C258 112 266 126 282 130 C298 132 308 122 322 122 C336 122 346 136 364 138 C384 140 398 132 414 132 C430 132 444 144 466 146 C490 148 510 142 536 144 C568 146 600 150 640 150 C680 150 720 152 760 150 C800 148 840 146 880 146 C912 146 934 140 956 140 C976 140 990 146 1012 144 C1032 142 1044 128 1060 128 C1076 128 1086 138 1102 136 C1116 134 1126 118 1140 118 C1154 118 1164 130 1178 128 L1194 90 L1202 94 L1190 126 C1204 122 1212 106 1226 106 C1240 106 1248 120 1262 120 L1280 78 L1289 82 L1275 118 C1288 114 1296 98 1310 98 C1324 98 1332 114 1346 116 L1366 70 L1375 74 L1360 114 C1374 110 1382 94 1396 94 C1410 94 1418 110 1432 112 L1440 102 V180 Z"
            fill="url(#crowd-front)"
          />
        </svg>
      </div>

      {/* Subtle bottom ground shading for clean readability of campaign values */}
      <div
        className="absolute inset-x-0 bottom-0 h-[115px]"
        style={{
          background:
            "linear-gradient(to top, rgba(2, 16, 9, 0.88) 0%, rgba(2, 16, 9, 0.35) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}
