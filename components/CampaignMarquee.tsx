"use client";

const REASONS = [
  {
    highlight: "PROVEN NEC LEADERSHIP",
    text: "Elected NDC National Executive Committee Member delivering results",
  },
  {
    highlight: "PARTY SCHOOL RESOURCE PERSON",
    text: "Resource Person at the Ghana Institute of Social Democracy (GISD)",
  },
  {
    highlight: "GRASSROOTS TO NATIONAL",
    text: "Dedicated service across Branch, Constituency, Regional & National levels",
  },
  {
    highlight: "ELECTORAL INTEGRITY",
    text: "NDC National Election Directorates Trainer of Trainers (2020 & 2024)",
  },
  {
    highlight: "PUBLIC SECTOR EXCELLENCE",
    text: "Acting Director of Human Resources, DVLA Ghana",
  },
  {
    highlight: "ACADEMIC & LEGAL DEPTH",
    text: "PhD Programme in International Affairs (LECIAD, UG) & Ghana School of Law Pre-Bar",
  },
  {
    highlight: "UN SDG 16 ADVOCATE",
    text: "Championing Peace, Justice, Accountability & Strong Institutions",
  },
  {
    highlight: "INCLUSIVE VOICE",
    text: "Empowering Youth, Women & Digital Modernisation in Party Administration",
  },
  {
    highlight: "DEC 19 • SLOT #8",
    text: "Retain Experience, Competence & Integrity — Thumbprint #8",
  },
];

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center">
      {REASONS.map((item) => (
        <span
          key={item.highlight}
          className="inline-flex shrink-0 items-center gap-2 pr-6 text-[10.5px] sm:pr-8 sm:text-xs"
        >
          <span className="font-display font-extrabold tracking-[0.08em] text-[#f5c518]">
            {item.highlight}:
          </span>
          <span className="font-sans font-medium text-emerald-50/92">
            {item.text}
          </span>
          <span
            aria-hidden="true"
            className="ml-4 inline-block h-1.5 w-1.5 rotate-45 bg-[#ce1126] ring-1 ring-[#f5c518]/70 sm:ml-6"
          />
        </span>
      ))}
    </div>
  );
}

export function CampaignMarquee() {
  return (
    <aside
      aria-label="Why vote #8 Ephraim Nii Tan Sackey"
      className="group relative z-30 flex h-6 w-full shrink-0 items-center overflow-hidden border-b border-[#f5c518]/25 bg-[#02150c]/92 backdrop-blur-md sm:h-8"
    >
      {/* Anchored crimson broadcast label on left */}
      <div className="relative z-20 flex h-full shrink-0 items-center gap-1.5 bg-gradient-to-r from-[#c8102e] to-[#9c0a20] px-2.5 shadow-[6px_0_16px_rgba(0,0,0,0.5)] sm:px-3.5">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f5c518]" />
        <span className="font-display text-[9px] font-extrabold uppercase tracking-[0.16em] text-white sm:text-[10px]">
          WHY VOTE #8
        </span>
      </div>

      {/* Seamless infinitely scrolling track with soft edge fade */}
      <div
        className="relative flex flex-1 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 3%, black 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 3%, black 96%, transparent 100%)",
        }}
      >
        <div className="animate-campaign-marquee flex w-max items-center whitespace-nowrap">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </div>
    </aside>
  );
}
