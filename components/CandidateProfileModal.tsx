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

const POLITICAL_CONTRIBUTIONS = [
  "Democratic governance and institutional accountability.",
  "Electoral administration, integrity and transparency.",
  "Political organisation and grassroots mobilisation.",
  "Youth and women's participation in governance.",
  "Political education and leadership development.",
  "Digital transformation and the application of ICT in political administration.",
  "Sustainable Development Goal 16, particularly peace, justice and strong institutions.",
];

const PREVIOUS_CAPACITIES = [
  "Metro Director, Youth Employment Agency (YEA).",
  "YEA secondment to the Ga West Municipal Assembly.",
  "Product Marketing Officer, Standard Chartered Bank.",
  "Sales Representative, Teledata Limited.",
  "Executive Director, SENT Human Development NGO.",
];

const ACADEMIC_INTERESTS = [
  "International relations and foreign policy.",
  "International political economy.",
  "Peace and security.",
  "Democratic governance and institutional development.",
  "Electoral processes and political violence.",
  "Human security and sustainable development.",
  "The relationship between governance and national development.",
];

/**
 * Mobile-first Editorial Candidate Profile Sheet presenting the official
 * biographical document of Ephraim Nii Tan Sackey word-for-word.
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
          aria-label="Ephraim Nii Tan Sackey — Official Profile"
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
            className="relative flex h-[90dvh] w-full flex-col overflow-hidden rounded-t-[24px] border-t border-[#f5c518]/35 bg-[#041e12] shadow-[0_-20px_60px_rgba(0,0,0,0.75)] sm:h-auto sm:max-h-[88dvh] sm:max-w-[680px] sm:rounded-2xl sm:border"
          >
            {/* Mobile drag handle + Sticky Header */}
            <div className="shrink-0 border-b border-white/10 bg-[#052718] px-5 pb-3.5 pt-2.5 sm:px-7 sm:py-4">
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25 sm:hidden"
              />

              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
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
                        EPHRAIM NII TAN SACKEY
                      </h2>
                      <span className="shrink-0 rounded bg-[#c8102e] px-1.5 py-0.5 font-display text-[10px] font-extrabold text-white">
                        #8
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-sans text-[11px] text-[#f5c518] sm:text-xs">
                      Official Candidate Profile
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

            {/* Word-for-Word Official Profile Body */}
            <article className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-7">
              {/* Document Title & Subtitle */}
              <header className="border-b border-white/12 pb-5">
                <h1 className="font-display text-lg font-extrabold uppercase tracking-[0.04em] text-white sm:text-xl">
                  EPHRAIM NII TAN SACKEY
                </h1>
                <p className="mt-1.5 font-sans text-[12.5px] font-medium leading-relaxed text-[#f5c518] sm:text-[13.5px]">
                  Political Leader | Public Sector Administrator | Human
                  Resource Professional | SDG Advocate | Academic Researcher
                </p>
              </header>

              {/* BIOGRAPHICAL PROFILE */}
              <section className="space-y-3.5 py-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    01
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                    BIOGRAPHICAL PROFILE
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/92">
                  Ephraim Nii Tan Sackey is a Ghanaian political leader,
                  public-sector administrator, human resource professional,
                  development advocate and academic researcher with extensive
                  experience in political organisation, public administration,
                  institutional management and grassroots mobilisation.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He is an elected National Executive Committee (NEC) Member of
                  the National Democratic Congress (NDC), where he contributes
                  to national party administration, organisational development,
                  political mobilisation and the advancement of democratic
                  governance. He is a resource person at the party school (Ghana
                  Institute of Social Democracy (GISD)).
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  His political journey reflects years of dedicated service to
                  the NDC, having served at the branch, constituency, region and
                  national levels. He has held various party positions and
                  responsibilities, including Constituency Secretary and
                  Constituency Director of Elections in Ablekuma South
                  Constituency. He has also served as a Trainer of Trainers for
                  the party&apos;s National Election Directorates during the
                  2020 and 2024 general election cycles.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  His experience in electoral administration, political
                  communication, ICT and grassroots organisation has positioned
                  him as a committed advocate for credible elections,
                  institutional accountability and effective political
                  participation.
                </p>
              </section>

              {/* POLITICAL LEADERSHIP AND EXPERIENCE */}
              <section className="space-y-3.5 border-t border-white/10 py-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    02
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                    POLITICAL LEADERSHIP AND EXPERIENCE
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/92">
                  As an elected member of the NDC National Executive Committee,
                  Nii Tan brings considerable organisational and electoral
                  experience to national party leadership.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  His political interests and contributions focus on:
                </p>

                <ul className="space-y-2.5 pl-1">
                  {POLITICAL_CONTRIBUTIONS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-sans text-[14px] leading-[1.68] text-emerald-50/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5c518]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He is particularly interested in strengthening the
                  relationship between political leadership, democratic
                  institutions and sustainable national development.
                </p>
              </section>

              {/* PROFESSIONAL EXPERIENCE AND PUBLIC SERVICE */}
              <section className="space-y-3.5 border-t border-white/10 py-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    03
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                    PROFESSIONAL EXPERIENCE AND PUBLIC SERVICE
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/92">
                  Nii Tan currently serves as Acting Director of Human Resources
                  at the Driver and Vehicle Licensing Authority (DVLA), Ghana.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  In this capacity, he contributes to strategic human resource
                  management, organisational development, workforce planning,
                  performance management, institutional capacity building and
                  the modernisation of human resource systems.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  His professional experience spans public administration, human
                  resource management, business development, sales and
                  marketing, and development-sector leadership.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He has previously served in various capacities, including:
                </p>

                <ul className="space-y-2.5 pl-1">
                  {PREVIOUS_CAPACITIES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-[14px] leading-[1.68] text-emerald-50/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5c518]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He is also a member of the Human Trafficking Management Board,
                  contributing to national efforts towards addressing human
                  trafficking and strengthening institutional responses.
                </p>
              </section>

              {/* EDUCATIONAL BACKGROUND AND ACADEMIC PURSUITS */}
              <section className="space-y-3.5 border-t border-white/10 py-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    04
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                    EDUCATIONAL BACKGROUND AND ACADEMIC PURSUITS
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/92">
                  Nii Tan is committed to continuous learning, professional
                  development and the advancement of knowledge in governance,
                  international relations, security and public administration.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He has been admitted to pursue a four-year PhD programme in
                  International Affairs at the Legon Centre for International
                  Affairs and Diplomacy (LECIAD), University of Ghana, Legon.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  His academic interests include:
                </p>

                <ul className="space-y-2.5 pl-1">
                  {ACADEMIC_INTERESTS.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 font-sans text-[14px] leading-[1.68] text-emerald-50/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5c518]"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  His doctoral research interests include the promotion of peace
                  and security through effective governance, particularly the
                  comparative implementation of Sustainable Development Goal 16
                  in Ghana and Nigeria.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He is also pursuing professional legal studies through the
                  Ghana School of Law Pre-Bar programme, broadening his
                  understanding of legal principles, statutory interpretation,
                  family law and alternative dispute resolution.
                </p>
              </section>

              {/* DEVELOPMENT ADVOCACY AND SOCIAL COMMITMENT */}
              <section className="space-y-3.5 border-t border-white/10 py-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    05
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                    DEVELOPMENT ADVOCACY AND SOCIAL COMMITMENT
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/92">
                  Nii Tan is a strong advocate for the United Nations
                  Sustainable Development Goals (SDGs), particularly SDG 16,
                  which promotes peace, justice and strong institutions.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He believes that sustainable national development requires
                  accountable leadership, effective institutions, inclusive
                  governance, respect for the rule of law and meaningful citizen
                  participation.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  Through his political, professional and development
                  engagements, he seeks to contribute to building institutions
                  that are responsive to citizens&apos; needs and capable of
                  delivering sustainable development outcomes.
                </p>
              </section>

              {/* LEADERSHIP PHILOSOPHY AND VISION */}
              <section className="space-y-3.5 border-t border-white/10 pb-2 pt-6">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#f5c518]">
                    06
                  </span>
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                    LEADERSHIP PHILOSOPHY AND VISION
                  </h3>
                  <span className="h-px flex-1 bg-white/12" />
                </div>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/92">
                  His leadership philosophy is anchored in service, competence,
                  accountability, integrity, inclusion and institutional
                  transformation.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  He believes that leadership should not merely be about
                  occupying positions but about creating opportunities,
                  strengthening institutions, empowering people and delivering
                  measurable results.
                </p>

                <p className="font-sans text-[14px] leading-[1.72] text-emerald-50/90">
                  His long-term vision is to contribute meaningfully to
                  Ghana&apos;s democratic consolidation, public-sector
                  transformation, peace and security, and sustainable
                  socioeconomic development.
                </p>

                <blockquote className="mt-4 border-l-[3px] border-[#f5c518] bg-[#062d1b]/65 py-3.5 pl-4 pr-4">
                  <p className="font-display text-[14px] font-semibold italic leading-relaxed text-white sm:text-[15px]">
                    Ephraim Nii Tan Sackey remains committed to the principle
                    that effective leadership, informed political participation
                    and strong institutions are indispensable to national
                    progress.
                  </p>
                </blockquote>
              </section>
            </article>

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
