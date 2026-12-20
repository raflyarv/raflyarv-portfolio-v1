"use client";

import { ArrowUpRightIcon } from "@heroicons/react/16/solid";
import { motion } from "framer-motion";
import Link from "next/link";
import { ExperienceData } from "@/app/types/portfolio";

interface ExperienceProps {
  experience: ExperienceData;
  isDimmed: boolean;
  isLinkedNext?: boolean;
  isLinkedPrev?: boolean;
  onHover: () => void;
  onLeave: () => void;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const formatPeriod = (start: string, end: string): string => {
  const [startYear, startMonthStr] = start.split("-");
  const startMonth = MONTHS[parseInt(startMonthStr, 10) - 1] ?? startMonthStr;

  if (end.toLowerCase() === "present") {
    return `${startMonth} ${startYear} — Present`;
  }

  const [endYear, endMonthStr] = end.split("-");
  const endMonth = MONTHS[parseInt(endMonthStr, 10) - 1] ?? endMonthStr;

  if (startYear === endYear) {
    return `${startMonth} — ${endMonth} ${endYear}`;
  }

  return `${startMonth} ${startYear} — ${endMonth} ${endYear}`;
};

export default function ExperienceCard({
  experience,
  isDimmed,
  isLinkedNext = false,
  isLinkedPrev = false,
  onHover,
  onLeave,
}: ExperienceProps) {
  const isCurrent = experience.period.end.toLowerCase() === "present";
  const isPro = experience.track === "professional";
  const formattedPeriod = formatPeriod(
    experience.period.start,
    experience.period.end
  );

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: isDimmed ? 0.48 : 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24 }}
      className={`relative w-full ${
        isLinkedNext ? "mb-1.5" : "mb-4"
      } flex flex-col lg:flex-row justify-between items-start lg:p-5 p-4 rounded-lg border transition-colors duration-200 backdrop-blur-md ${
        isPro
          ? "border-border-subtle border-l-2 border-l-foreground/75 bg-surface-deep/65 hover:border-foreground/40 hover:bg-white/[0.06] hover:shadow-lg"
          : "border-border-subtle border-l-2 border-l-purple-300/50 bg-surface-deep/45 hover:border-purple-300/40 hover:bg-white/[0.05] hover:shadow-md"
      }`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Linked progression connector for same programGroup (e.g. CIPTA App Dev -> DevOps) */}
      {(isLinkedNext || isLinkedPrev) && (
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col items-center absolute left-2.5 top-0 bottom-0 pointer-events-none"
        >
          <div
            className={`w-px ${
              isLinkedPrev ? "h-6 bg-foreground/45" : "h-6 bg-transparent"
            }`}
          />
          <div
            className={`w-2 h-2 rounded-full shrink-0 ${
              isCurrent
                ? "bg-foreground ring-4 ring-foreground/20"
                : "bg-foreground/65"
            }`}
          />
          <div
            className={`w-px flex-1 ${
              isLinkedNext ? "bg-foreground/45" : "bg-transparent"
            }`}
          />
        </div>
      )}

      {/* Period & Track Telemetry */}
      <div
        className={`w-full lg:w-[29%] shrink-0 mb-3 lg:mb-0 ${
          isLinkedNext || isLinkedPrev ? "lg:pl-3.5" : ""
        }`}
      >
        <div
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs text-[11px] font-bold ${
            isPro
              ? "bg-foreground text-space-deep"
              : "bg-purple-300/20 text-purple-100 border border-purple-300/35"
          }`}
        >
          {isCurrent && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-space-deep opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-space-deep" />
            </span>
          )}
          <span>{formattedPeriod}</span>
        </div>

        <p
          className={`mt-2 text-[10px] tracking-wider uppercase font-semibold ${
            isPro ? "text-foreground/85" : "text-purple-200/85"
          }`}
        >
          {isPro ? "PRO" : "UNI"} · {experience.roleBadge}
        </p>

        {experience.programGroup && (
          <p className="mt-1 text-[10px] tracking-wide text-white/70">
            {isCurrent ? "↑ Continuation · CIPTA" : "Foundation · CIPTA"}
          </p>
        )}

        {experience.domainTags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {experience.domainTags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-1.5 py-0.5 rounded-sm border border-border-subtle text-white/75 bg-space-deep/55"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Role Details */}
      <div className="lg:w-[69%]">
        <div className="flex items-start flex-wrap">
          <h3 className="mb-1.5 text-base lg:text-lg font-sans font-bold text-white leading-snug">
            {experience.position}{" "}
            <span
              className={`inline-flex group/link relative ${
                isPro ? "text-foreground" : "text-purple-200"
              }`}
            >
              {experience.companyWebsite ? (
                <Link
                  className="inline-flex items-center relative focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground rounded-xs"
                  href={experience.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @ {experience.company}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover/link:w-full ${
                      isPro ? "bg-foreground" : "bg-purple-200"
                    }`}
                  />
                  <ArrowUpRightIcon className="size-4 ml-0.5 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform duration-200 motion-reduce:transition-none" />
                </Link>
              ) : (
                <span>@ {experience.company}</span>
              )}
            </span>
          </h3>
        </div>

        <p className="mb-3.5 text-sm font-sans leading-relaxed text-copy-secondary">
          {experience.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {experience.builtWith.map((tech) => (
            <span
              key={tech}
              className="bg-surface-deep/90 border border-border-subtle text-white/85 px-2.5 py-1 rounded-md text-[11px] font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
