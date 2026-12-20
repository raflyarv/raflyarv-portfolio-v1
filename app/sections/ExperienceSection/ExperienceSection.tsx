"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/16/solid";
import { motion, useReducedMotion } from "framer-motion";
import ExperienceCard from "@/app/components/ExperienceCard";
import StickySectionHeader from "@/app/components/StickySectionHeader";
import HtmlTag from "@/app/components/HtmlTag";
import rawExperience from "@/public/data/experience.json";
import {
  ExperienceData,
  ExperienceDataset,
  ExperienceSubCategory,
  ExperienceTrack,
} from "@/app/types/portfolio";

const experienceData = rawExperience as ExperienceDataset;
const allExperiences = experienceData.experiences;

type TrackFilter = "all" | ExperienceTrack;
type SubFilter = "all" | ExperienceSubCategory;

interface SubFilterOption {
  id: SubFilter;
  label: string;
  track?: ExperienceTrack;
  summary: string;
}

const SUB_FILTER_OPTIONS: SubFilterOption[] = [
  {
    id: "all",
    label: "All Roles",
    summary:
      "Full trajectory from university research & teaching into enterprise banking as an Application Developer and DevOps Engineer.",
  },
  {
    id: "cimb-cipta",
    label: "CIMB Niaga · CIPTA",
    track: "professional",
    summary:
      "1-year Application Developer foundation (Jul 2025 – Jul 2026) → continuing as DevOps Engineer (Jul 2026 – Present) across frontend, backend, and infra.",
  },
  {
    id: "bca-intern",
    label: "BCA Internship",
    track: "professional",
    summary:
      "6-month Front End Developer internship rebuilding BCA's partner API testing Web Shell App with Next.js, Podman, and OpenShift.",
  },
  {
    id: "uni-research",
    label: "UI/UX Research",
    track: "university",
    summary:
      "Multidisciplinary university research collaborations delivering inclusive interfaces like VICARA 3.0 and thesis groundwork.",
  },
  {
    id: "uni-teaching",
    label: "Lab Instructor",
    track: "university",
    summary:
      "Taught 200+ university students across Front End Programming, Web Development, and Oracle Database on Linux.",
  },
];

export default function ExperienceSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeTrack, setActiveTrack] = useState<TrackFilter>("all");
  const [activeSub, setActiveSub] = useState<SubFilter>("all");
  const shouldReduceMotion = useReducedMotion();

  // All counts derived dynamically from public/data/experience.json
  const counts = useMemo(() => {
    const professional = allExperiences.filter(
      (e) => e.track === "professional"
    ).length;
    const university = allExperiences.filter(
      (e) => e.track === "university"
    ).length;
    const bySub: Record<ExperienceSubCategory, number> = {
      "cimb-cipta": allExperiences.filter((e) => e.subCategory === "cimb-cipta")
        .length,
      "bca-intern": allExperiences.filter((e) => e.subCategory === "bca-intern")
        .length,
      "uni-research": allExperiences.filter(
        (e) => e.subCategory === "uni-research"
      ).length,
      "uni-teaching": allExperiences.filter(
        (e) => e.subCategory === "uni-teaching"
      ).length,
    };
    return {
      all: allExperiences.length,
      professional,
      university,
      bySub,
    };
  }, []);

  const visibleSubOptions = useMemo(() => {
    if (activeTrack === "all") return SUB_FILTER_OPTIONS;
    return [
      {
        id: "all" as SubFilter,
        label:
          activeTrack === "professional" ? "All Professional" : "All University",
        summary:
          activeTrack === "professional"
            ? "Industry & enterprise banking experience across PT Bank CIMB Niaga Tbk (CIPTA) and PT Bank Central Asia, Tbk."
            : "Academic research and lab instruction roles at Tarumanagara University.",
      },
      ...SUB_FILTER_OPTIONS.filter((opt) => opt.track === activeTrack),
    ];
  }, [activeTrack]);

  const filteredExperiences = useMemo(() => {
    return allExperiences.filter((exp) => {
      if (activeTrack !== "all" && exp.track !== activeTrack) return false;
      if (activeSub !== "all" && exp.subCategory !== activeSub) return false;
      return true;
    });
  }, [activeTrack, activeSub]);

  const proItems = useMemo(
    () => filteredExperiences.filter((e) => e.track === "professional"),
    [filteredExperiences]
  );

  const uniItems = useMemo(
    () => filteredExperiences.filter((e) => e.track === "university"),
    [filteredExperiences]
  );

  const activeSummary = useMemo(() => {
    const matched = visibleSubOptions.find((opt) => opt.id === activeSub);
    return matched?.summary ?? SUB_FILTER_OPTIONS[0].summary;
  }, [visibleSubOptions, activeSub]);

  const handleTrackSelect = (track: TrackFilter) => {
    setActiveTrack(track);
    setActiveSub("all");
    setHoveredId(null);
  };

  const handleSubSelect = (sub: SubFilter) => {
    setActiveSub(sub);
    setHoveredId(null);
  };

  const renderGroup = (items: ExperienceData[]) =>
    items.map((exp, index) => {
      const prev = items[index - 1];
      const next = items[index + 1];
      const isLinkedPrev = Boolean(
        exp.programGroup && prev?.programGroup === exp.programGroup
      );
      const isLinkedNext = Boolean(
        exp.programGroup && next?.programGroup === exp.programGroup
      );

      return (
        <ExperienceCard
          key={exp.id}
          experience={exp}
          isDimmed={hoveredId !== null && hoveredId !== exp.id}
          isLinkedPrev={isLinkedPrev}
          isLinkedNext={isLinkedNext}
          onHover={() => setHoveredId(exp.id)}
          onLeave={() => setHoveredId(null)}
        />
      );
    });

  const showSplitGroups =
    activeTrack === "all" &&
    activeSub === "all" &&
    proItems.length > 0 &&
    uniItems.length > 0;

  return (
    <div className="w-full mb-16 relative">
      <StickySectionHeader title="Mission Log" index={2} tag="experience" />

      <div className="px-6 lg:px-8">
        {/* Two-Tier Interactive Track & Sub-Category Filter */}
        <div className="mb-6 rounded-lg border border-border-subtle bg-surface-deep/75 backdrop-blur-md p-4">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <span className="text-[11px] text-white/70">
              <HtmlTag name="orbit" attr='filter="track"' />
            </span>
            <span className="text-[10px] text-foreground/85 tracking-wider">
              SHOWING {filteredExperiences.length} OF {counts.all}
            </span>
          </div>

          {/* Tier 1: Primary Track Switcher (All / Professional / University) */}
          <div
            role="group"
            aria-label="Filter experience by track"
            className="grid grid-cols-3 gap-2 mb-3"
          >
            {(
              [
                {
                  id: "all" as TrackFilter,
                  label: "All",
                  count: counts.all,
                  dotClass: "bg-white/75",
                },
                {
                  id: "professional" as TrackFilter,
                  label: "Professional",
                  count: counts.professional,
                  dotClass: "bg-foreground",
                },
                {
                  id: "university" as TrackFilter,
                  label: "University",
                  count: counts.university,
                  dotClass: "bg-purple-300",
                },
              ] as const
            ).map((track) => {
              const isActive = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleTrackSelect(track.id)}
                  className={`cursor-pointer relative px-3 py-2 rounded-md text-xs border transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground ${
                    isActive
                      ? track.id === "university"
                        ? "text-space-deep border-purple-200 font-bold"
                        : "text-space-deep border-foreground font-bold"
                      : "text-white/80 border-border-subtle hover:border-white/25 hover:text-white bg-space-deep/50"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mission-track-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className={`absolute inset-0 rounded-md z-0 ${
                        track.id === "university"
                          ? "bg-purple-200"
                          : "bg-foreground"
                      }`}
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-1.5">
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${track.dotClass}`}
                      />
                    )}
                    <span>{track.label}</span>
                    <span
                      className={`text-[10px] ${
                        isActive ? "text-space-deep/80" : "text-white/65"
                      }`}
                    >
                      ({track.count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tier 2: Specific Contextual Sub-Filter Pills */}
          <div
            role="group"
            aria-label="Filter experience by specific role or organization"
            className="flex flex-wrap gap-1.5 mb-3 pt-2 border-t border-border-subtle"
          >
            {visibleSubOptions.map((sub) => {
              const isActive = activeSub === sub.id;
              const subCount =
                sub.id === "all"
                  ? activeTrack === "all"
                    ? counts.all
                    : activeTrack === "professional"
                    ? counts.professional
                    : counts.university
                  : counts.bySub[sub.id];
              return (
                <button
                  key={`${activeTrack}-${sub.id}`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSubSelect(sub.id)}
                  className={`cursor-pointer px-2.5 py-1 rounded-sm text-[11px] border transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground ${
                    isActive
                      ? "bg-white/15 border-foreground/60 text-foreground font-semibold"
                      : "bg-space-deep/40 border-border-subtle text-white/75 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {sub.label}{" "}
                  <span className="text-[10px] opacity-75">({subCount})</span>
                </button>
              );
            })}
          </div>

          <motion.p
            key={`${activeTrack}-${activeSub}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-xs font-sans text-white/80 leading-relaxed"
          >
            {activeSummary}
          </motion.p>
        </div>

        {/* Experience List (Single keyed container avoids popLayout overlap/flicker) */}
        <motion.div
          key={`${activeTrack}-${activeSub}`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.2, ease: "easeOut" }
          }
          className="relative"
        >
          {showSplitGroups ? (
            <>
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-wider text-foreground">
                  {"// PROFESSIONAL EXPERIENCE"} ({proItems.length})
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-xs bg-foreground/15 border border-foreground/40 text-foreground">
                  INDUSTRY
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-foreground/40 to-transparent" />
              </div>
              {renderGroup(proItems)}

              <div className="mt-8 mb-3 flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-wider text-purple-200">
                  {"// UNIVERSITY & TEACHING"} ({uniItems.length})
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-xs bg-purple-300/15 border border-purple-300/35 text-purple-100">
                  ACADEMIC
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-purple-300/35 to-transparent" />
              </div>
              {renderGroup(uniItems)}
            </>
          ) : (
            renderGroup(filteredExperiences)
          )}
        </motion.div>

        {/* Resume CTA */}
        <div className="mt-6 flex items-center justify-between group">
          <Link
            href="/rafly-resume.pdf"
            className="w-fit flex items-center gap-x-1.5 transition-transform group-hover:translate-x-2 ease-in-out duration-300 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground rounded-xs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className="text-sm group-hover:text-white transition-colors duration-300 relative">
              View Full Resume
              <span className="absolute bottom-0 left-0 h-0.5 bg-white w-0 transition-all duration-300 group-hover:w-full" />
            </p>
            <ArrowUpRightIcon className="size-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white transition-all duration-300" />
          </Link>
          <span className="h-px w-[28%] lg:w-[55%] bg-foreground/60 transition-all duration-300 group-hover:bg-white group-hover:lg:w-[68%]" />
        </div>
      </div>
    </div>
  );
}
