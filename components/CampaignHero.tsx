"use client";

import { MotionConfig } from "framer-motion";
import { BallotIdentity } from "./BallotIdentity";
import { CampaignBackground } from "./CampaignBackground";
import { CampaignMarquee } from "./CampaignMarquee";
import { CampaignValues } from "./CampaignValues";
import { CandidatePortrait } from "./CandidatePortrait";
import { GhanaCornerFrames } from "./GhanaCornerFrames";

export function CampaignHero() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate flex min-h-dvh w-full flex-col justify-between overflow-x-hidden lg:h-dvh lg:overflow-hidden">
        <CampaignBackground />
        <GhanaCornerFrames />

        {/* Slim Persuasive Broadcast Marquee */}
        <CampaignMarquee />

        {/* Full-screen Single-Page Campaign Hero */}
        <main className="relative z-10 mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center px-3 pb-1.5 pt-2 sm:px-8 sm:pb-3 sm:pt-5 lg:px-12 lg:py-1">
          <div className="grid w-full grid-cols-1 items-center gap-1.5 sm:gap-5 lg:grid-cols-12 lg:gap-8 xl:gap-10">
            {/* LEFT SIDE (Desktop): Dominant Candidate Portrait */}
            <div className="flex items-end justify-center lg:col-span-6 lg:self-end lg:justify-end lg:pr-4">
              <CandidatePortrait />
            </div>

            {/* RIGHT SIDE (Desktop): Ballot #8, Name + Ballot Strip, Red Banner, Campaign Statement */}
            <div className="flex flex-col items-center lg:col-span-6 lg:items-start lg:py-2 lg:pl-2">
              <BallotIdentity />
            </div>
          </div>
        </main>

        {/* Bottom Campaign Values Strip */}
        <CampaignValues />
      </div>
    </MotionConfig>
  );
}
