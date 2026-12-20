"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/16/solid";
import { AnimatePresence, motion } from "framer-motion";
import ExperienceCard from "@/app/components/ExperienceCard";
import StickySectionHeader from "@/app/components/StickySectionHeader";
import HtmlTag from "@/app/components/HtmlTag";
import rawExperience from "@/public/data/experience.json";
import { ExperienceDataset, ExperiencePhase } from "@/app/types/portfolio";

const experienceData = rawExperience as ExperienceDataset;

type PhaseFilter = "all" | ExperiencePhase;

interface OrbitNode {
  id: PhaseFilter;
  code: string;
  label: string;
  span: string;
  summary: string;
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: "all",
    code: "ALL",
    label: "Full Trajectory",
    span: "2023 — Present",
    summary:
      "From university lab instruction & BCA internship to CIMB Niaga's CIPTA Program—evolving from App Dev into DevOps & Fullstack.",
  },
  {
    id: "cimb-cipta",
    code: "01",
    label: "CIMB Niaga · CIPTA",
    span: "Jul 2025 — Present",
    summary:
      "1 year as Application Developer (Jul 2025 – Jul 2026) → continuing as DevOps Engineer (Jul 2026 – Present), spanning frontend, backend, infra & React Native revival.",
  },
  {
    id: "internship",
    code: "02",
    label: "BCA Internship",
    span: "Jan — Jul 2024",
    summary:
      "First enterprise banking exposure—rebuilding BCA's API testing Web Shell App with Next.js, Podman, and OpenShift.",
  },
  {
    id: "university",
    code: "03",
    label: "Tarumanagara Uni",
    span: "2023 — 2024",
    summary:
      "UI/UX research collaborations, React Native thesis roots, and teaching web, frontend, and Oracle/Linux labs.",
  },
];

export default function ExperienceSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activePhase, setActivePhase] = useState<PhaseFilter>("all");

  const filteredExperiences = useMemo(() => {
    if (activePhase === "all") return experienceData.experiences;
    return experienceData.experiences.filter((exp) => exp.phase === activePhase);
  }, [activePhase]);

  const currentNode =
    ORBIT_NODES.find((node) => node.id === activePhase) ?? ORBIT_NODES[0];

  return (
    <div className="w-full mb-16 relative">
      <StickySectionHeader title="Mission Log" index={2} tag="experience" />

      <div className="px-6 lg:px-8">
        {/* Interactive Career Orbit Strip */}
        <div className="mb-6 rounded-lg border border-white/10 bg-[--darkerBackground]/65 backdrop-blur-md p-4">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <span className="text-[11px] text-white/60">
              <HtmlTag name="orbit" attr='select="phase"' />
            </span>
            <span className="text-[10px] text-[--foreground]/80 tracking-wider">
              {currentNode.span}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {ORBIT_NODES.map((node) => {
              const isActive = activePhase === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setActivePhase(node.id);
                    setHoveredIndex(null);
                  }}
                  className={`relative px-3 py-1.5 rounded-md text-xs transition-colors duration-200 border ${
                    isActive
                      ? "text-[--space-deep] border-[--foreground] font-bold"
                      : "text-white/75 border-white/10 hover:border-white/25 hover:text-white bg-[--space-deep]/40"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="orbit-phase-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[--foreground] -z-10"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="opacity-70 text-[10px]">{node.code}</span>
                    <span>{node.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <motion.p
            key={currentNode.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-xs font-sans text-white/75 leading-relaxed"
          >
            {currentNode.summary}
          </motion.p>
        </div>

        {/* Experience List */}
        <div className="relative">
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((exp, index) => {
              const prev = filteredExperiences[index - 1];
              const next = filteredExperiences[index + 1];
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
                  isDimmed={hoveredIndex !== null && hoveredIndex !== index}
                  isLinkedPrev={isLinkedPrev}
                  isLinkedNext={isLinkedNext}
                  onHover={() => setHoveredIndex(index)}
                  onLeave={() => setHoveredIndex(null)}
                />
              );
            })}
          </AnimatePresence>
        </div>

        {/* Resume CTA */}
        <div className="mt-6 flex items-center justify-between group">
          <Link
            href="/rafly-resume.pdf"
            className="w-fit flex items-center gap-x-1.5 transition-transform group-hover:translate-x-2 ease-in-out duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className="text-sm group-hover:text-white transition-colors duration-300 relative">
              View Full Resume
              <span className="absolute bottom-0 left-0 h-0.5 bg-white w-0 transition-all duration-300 group-hover:w-full" />
            </p>
            <ArrowUpRightIcon className="size-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white transition-all duration-300" />
          </Link>
          <span className="h-px w-[28%] lg:w-[55%] bg-[--foreground]/60 transition-all duration-300 group-hover:bg-white group-hover:lg:w-[68%]" />
        </div>
      </div>
    </div>
  );
}
