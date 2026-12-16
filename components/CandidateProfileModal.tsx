"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FileCheck2, X } from "lucide-react";
import { CANDIDATE_PORTRAIT_SRC } from "./CandidatePortrait";

interface CandidateProfileModalProps {
  open: boolean;
  onClose: () => void;
  onOpenBallotPaper?: () => void;
}

const PARTY_JOURNEY = [
  {
    tier: "National",
    detail:
      "Elected NDC National Executive Committee (NEC) Member & National Election Directorates Trainer of Trainers (2020 & 2024 cycles)",
  },
  {
    tier: "Regional",
    detail: "Greater Accra party administration, mobilisation & election coordination",
  },
  {
    tier: "Constituency",
    detail:
      "Constituency Secretary & Constituency Director of Elections, Ablekuma South Constituency",
  },
  {
    tier: "Branch",
    detail: "Grassroots foundation, branch mobilisation & community organisation",
  },
];

const LEADERSHIP_PILLARS = [
  "Democratic governance and institutional accountability",
  "Electoral administration, integrity and transparency",
  "Political organisation and grassroots mobilisation",
  "Youth and women's participation in governance",
  "Political education and leadership development",
  "Digital transformation and ICT in political administration",
  "UN SDG 16 — peace, justice and strong institutions",
];

const CAREER_TRACK = [
  {
    role: "Acting Director of Human Resources",
    org: "Driver and Vehicle Licensing Authority (DVLA), Ghana",
    current: true,
  },
  {
    role: "Board Member",
    org: "Human Trafficking Management Board, Ghana",
    current: true,
  },
  {
    role: "Metro Director",
    org: "Youth Employment Agency (YEA)",
    current: false,
  },
  {
    role: "YEA Secondment",
    org: "Ga West Municipal Assembly",
    current: false,
  },
  {
    role: "Executive Director",
    org: "SENT Human Development NGO",
    current: false,
  },
  {
    role: "Product Marketing Officer",
    org: "Standard Chartered Bank",
    current: false,
  },
  {
    role: "Sales Representative",
    org: "Teledata Limited",
    current: false,
  },
];

const RESEARCH_AREAS = [
  "International relations & foreign policy",
  "International political economy",
  "Peace & security",
  "Democratic governance & institutional development",
  "Electoral processes & political violence",
  "Human security & sustainable development",
  "Governance & national development",
];

const PHILOSOPHY_VALUES = [
  "Service",
  "Competence",
  "Accountability",
  "Integrity",
  "Inclusion",
  "Institutional Transformation",
];

/**
 * Mobile-first Editorial Candidate Profile Sheet:
 * - Native bottom-sheet drawer on mobile (full width, generous typography, natural vertical scroll)
 * - Clean centered magazine reader on desktop
 * - Minimalist editorial hierarchy with hairlines & vertical timeline rails (no cramped card clutter)
 */
export function CandidateProfileModal({
  open,
  onClose,
  onOpenBallotPaper,
}: CandidateProfileModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Biographical Profile — Ephraim Nii Tan Sackey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#010e08]/85 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 36 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[90dvh] w-full flex-col overflow-hidden rounded-t-[24px] border-t border-[#f5c518]/35 bg-[#041e12] shadow-[0_-20px_60px_rgba(0,0,0,0.75)] sm:h-auto sm:max-h-[88dvh] sm:max-w-[660px] sm:rounded-2xl sm:border"
          >
            {/* Mobile drag handle + Top Bar */}
            <div className="shrink-0 border-b border-white/10 bg-[#052718] px-5 pb-3.5 pt-2.5 sm:px-7 sm:py-4">
              {/* Mobile handle bar */}
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25 sm:hidden"
              />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-[1.5px] border-[#f5c518] bg-[#073620] sm:h-12 sm:w-12">
                    <Image
                      src={CANDIDATE_PORTRAIT_SRC}
                      alt="Ephraim Nii Tan Sackey"
                      width={1080}
                      height={1080}
                      unoptimized={true}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate font-display text-[15px] font-extrabold uppercase tracking-[0.03em] text-white sm:text-base">
                        Ephraim Nii Tan Sackey
                      </h2>
                      <span className="shrink-0 rounded bg-[#c8102e] px-1.5 py-0.5 font-display text-[10px] font-extrabold text-white">
                        #8
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-sans text-[11.5px] text-emerald-200/80 sm:text-xs">
                      NDC National Executive Committee Member
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close profile"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Clean Continuous Editorial Reading Stream */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-7">
              {/* Role Disciplines & 3-Item Proof Strip */}
              <div className="pb-6">
                <p className="font-sans text-[12px] font-medium leading-relaxed text-[#f5c518] sm:text-[13px]">
                  Political Leader &bull; Public Sector Administrator &bull;
                  Human Resource Professional &bull; SDG Advocate &bull;
                  Academic Researcher
                </p>

                <div className="mt-4 grid grid-cols-3 divide-x divide-white/12 border-y border-white/12 py-3.5 text-center">
                  <div className="px-1.5">
                    <p className="font-display text-[13px] font-extrabold text-white sm:text-sm">
                      NDC NEC
                    </p>
                    <p className="mt-0.5 font-sans text-[10.5px] text-emerald-200/75 sm:text-[11px]">
                      Elected Member
                    </p>
                  </div>
                  <div className="px-1.5">
                    <p className="font-display text-[13px] font-extrabold text-white sm:text-sm">
                      DVLA Ghana
                    </p>
                    <p className="mt-0.5 font-sans text-[10.5px] text-emerald-200/75 sm:text-[11px]">
                      Ag. Director, HR
                    </p>
                  </div>
                  <div className="px-1.5">
                    <p className="font-display text-[13px] font-extrabold text-white sm:text-sm">
                      PhD &bull; Law
                    </p>
                    <p className="mt-0.5 font-sans text-[10.5px] text-emerald-200/75 sm:text-[11px]">
                      UG &amp; GSL
                    </p>
                  </div>
                </div>
              </div>

              {/* 01 — BIOGRAPHICAL PROFILE */}
              <section className="space-y-3.5 pb-7">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    01
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white/95">
                    Biographical Profile
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.7] text-emerald-50/90">
                  Ephraim Nii Tan Sackey is a Ghanaian political leader,
                  public-sector administrator, human resource professional,
                  development advocate and academic researcher with extensive
                  experience in political organisation, public administration,
                  institutional management and grassroots mobilisation.
                </p>

                <p className="font-sans text-[14px] leading-[1.7] text-emerald-100/82">
                  As an elected{" "}
                  <strong className="font-semibold text-white">
                    National Executive Committee (NEC) Member
                  </strong>{" "}
                  of the National Democratic Congress (NDC), he contributes to
                  national party administration, organisational development,
                  political mobilisation and democratic governance. His
                  background in electoral administration, political
                  communication, ICT and grassroots organisation has positioned
                  him as a committed advocate for credible elections,
                  institutional accountability and effective political
                  participation.
                </p>

                {/* Clean Vertical Party Journey Timeline */}
                <div className="pt-2">
                  <p className="mb-3 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-200/80">
                    NDC Service Journey
                  </p>
                  <ol className="relative ml-2 space-y-4 border-l border-[#f5c518]/35 pl-5">
                    {PARTY_JOURNEY.map((step) => (
                      <li key={step.tier} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#041e12] bg-[#f5c518]"
                        />
                        <p className="font-display text-[13px] font-bold text-white">
                          {step.tier} Level
                        </p>
                        <p className="mt-0.5 font-sans text-[13px] leading-relaxed text-emerald-100/78">
                          {step.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* 02 — POLITICAL LEADERSHIP & EXPERIENCE */}
              <section className="space-y-3.5 pb-7">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    02
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white/95">
                    Political Leadership &amp; Focus
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.7] text-emerald-100/85">
                  Nii Tan brings proven organisational and electoral leadership
                  to the NDC National Executive Committee, focusing on
                  strengthening the link between political leadership,
                  democratic institutions and national development:
                </p>

                <ul className="space-y-2.5 pt-0.5">
                  {LEADERSHIP_PILLARS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-sans text-[13.5px] leading-relaxed text-emerald-50/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5c518]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 03 — PROFESSIONAL EXPERIENCE & PUBLIC SERVICE */}
              <section className="space-y-3.5 pb-7">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    03
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white/95">
                    Public Service &amp; Career
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.7] text-emerald-100/85">
                  As{" "}
                  <strong className="font-semibold text-white">
                    Acting Director of Human Resources at DVLA, Ghana
                  </strong>
                  , Nii Tan drives strategic HR management, organisational
                  development, workforce planning, performance management,
                  capacity building and HR system modernisation. His career
                  bridges public administration, banking, telecoms and civil
                  society:
                </p>

                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {CAREER_TRACK.map((item) => (
                    <li
                      key={`${item.role}-${item.org}`}
                      className="flex items-baseline justify-between gap-3 py-2.5"
                    >
                      <div>
                        <p className="font-display text-[13.5px] font-bold text-white">
                          {item.role}
                        </p>
                        <p className="font-sans text-[12.5px] text-emerald-200/78">
                          {item.org}
                        </p>
                      </div>
                      {item.current && (
                        <span className="shrink-0 rounded-full bg-[#f5c518]/15 px-2 py-0.5 font-display text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#f5c518]">
                          Current
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 04 — EDUCATION & ACADEMIC PURSUITS */}
              <section className="space-y-3.5 pb-7">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    04
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white/95">
                    Education &amp; Research
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <div className="space-y-4 border-l-2 border-[#f5c518]/60 pl-4">
                  <div>
                    <p className="font-display text-[14px] font-bold text-white">
                      PhD Programme in International Affairs (4-Year, Admitted)
                    </p>
                    <p className="font-sans text-[12.5px] font-semibold text-[#f5c518]">
                      LECIAD, University of Ghana, Legon
                    </p>
                    <p className="mt-1 font-sans text-[13.5px] leading-relaxed text-emerald-100/82">
                      Doctoral research focuses on promoting peace and security
                      through effective governance — examining the comparative
                      implementation of{" "}
                      <strong className="font-semibold text-white">
                        Sustainable Development Goal 16
                      </strong>{" "}
                      in Ghana and Nigeria.
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-[14px] font-bold text-white">
                      Pre-Bar Professional Legal Studies
                    </p>
                    <p className="font-sans text-[12.5px] font-semibold text-[#f5c518]">
                      Ghana School of Law
                    </p>
                    <p className="mt-1 font-sans text-[13.5px] leading-relaxed text-emerald-100/82">
                      Advancing expertise in legal principles, statutory
                      interpretation, family law and alternative dispute
                      resolution (ADR).
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <p className="mb-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-200/80">
                    Academic &amp; Research Interests
                  </p>
                  <p className="font-sans text-[13px] leading-[1.8] text-emerald-100/80">
                    {RESEARCH_AREAS.join("  •  ")}
                  </p>
                </div>
              </section>

              {/* 05 — DEVELOPMENT ADVOCACY, PHILOSOPHY & VISION */}
              <section className="space-y-4 pb-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    05
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white/95">
                    SDG 16 Advocacy &amp; Vision
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.7] text-emerald-100/85">
                  A passionate champion of{" "}
                  <strong className="font-semibold text-white">
                    UN Sustainable Development Goal 16
                  </strong>{" "}
                  (peace, justice and strong institutions), Nii Tan believes
                  leadership is not merely about occupying positions — it is
                  about creating opportunities, strengthening institutions,
                  empowering people and delivering measurable results for
                  Ghana&apos;s democratic consolidation and socioeconomic
                  development.
                </p>

                {/* Core Leadership Anchors */}
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {PHILOSOPHY_VALUES.map((val) => (
                    <span
                      key={val}
                      className="rounded-full border border-[#f5c518]/35 bg-[#062d1b] px-3 py-1 font-display text-[11.5px] font-semibold text-white"
                    >
                      {val}
                    </span>
                  ))}
                </div>

                {/* Editorial Pull Quote */}
                <blockquote className="mt-4 border-l-[3px] border-[#f5c518] bg-[#062d1b]/65 py-3.5 pl-4 pr-4">
                  <p className="font-display text-[14px] font-bold leading-relaxed text-white sm:text-[15px]">
                    &ldquo;Effective leadership, informed political
                    participation and strong institutions are indispensable to
                    national progress.&rdquo;
                  </p>
                  <footer className="mt-2 font-sans text-[12px] font-semibold text-[#f5c518]">
                    — Ephraim Nii Tan Sackey &bull; Ballot #8
                  </footer>
                </blockquote>
              </section>
            </div>

            {/* Clean Sticky Bottom CTA */}
            {onOpenBallotPaper && (
              <div className="shrink-0 border-t border-white/10 bg-[#03190f] px-5 py-3.5 sm:px-7">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBallotPaper();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#cf1330] via-[#b80e27] to-[#9c0a20] px-4 py-3 font-display text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_8px_22px_rgba(200,16,46,0.45)] ring-1 ring-[#f5c518]/50 transition-transform duration-200 hover:brightness-110 active:scale-[0.99]"
                >
                  <FileCheck2
                    className="h-4 w-4 text-[#f5c518]"
                    aria-hidden="true"
                  />
                  <span>See Slot #8 on Official Ballot Paper</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
