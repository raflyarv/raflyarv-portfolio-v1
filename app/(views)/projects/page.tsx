"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeftIcon } from "@heroicons/react/16/solid";
import { AnimatePresence, motion } from "framer-motion";
import rawArchiveProjects from "@/public/data/past-projects.json";
import { ArchiveProjectsCard, HtmlTag, MainFooter } from "@/app/components";
import { PastProjectsDataset, ProjectCategory } from "@/app/types/portfolio";

const archiveProjects = rawArchiveProjects as PastProjectsDataset;

type ArchiveFilter = "All" | ProjectCategory;
const FILTERS: ArchiveFilter[] = ["All", "Web", "UI/UX"];

export default function ProjectArchive() {
  const [filter, setFilter] = useState<ArchiveFilter>("All");

  const filteredArchive = useMemo(() => {
    if (filter === "All") return archiveProjects.projectArchive;
    return archiveProjects.projectArchive.filter(
      (item) => item.category === filter
    );
  }, [filter]);

  return (
    <main className="max-w-296 relative mx-auto py-8 px-6 lg:px-8">
      <div className="w-full flex items-center justify-between sticky top-0 bg-space-deep/75 backdrop-blur-md py-4 px-4 rounded-lg border border-white/10 mb-8 z-20">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-foreground transition-colors"
        >
          <ChevronLeftIcon className="size-5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Orbit</span>
        </Link>

        <h1 className="text-center text-base sm:text-xl font-bold text-white">
          _
          <span className="text-space-deep bg-foreground px-2 py-0.5 rounded-xs">
            Project Archive
          </span>
          |
        </h1>

        <span className="hidden sm:inline text-xs">
          <HtmlTag name="archive" />
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <p className="text-xs lg:text-sm text-white/85 font-sans max-w-xl leading-relaxed">
          Past projects and explorations I&apos;ve shipped across{" "}
          <span className="text-foreground font-medium">
            research collaborations, internships, bootcamps, and university
            courses.
          </span>
        </p>

        <div
          role="group"
          aria-label="Filter archived projects by category"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((item) => {
            const isActive = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(item)}
                className={`cursor-pointer relative px-3 py-1 rounded-md text-xs border transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground ${
                  isActive
                    ? "text-space-deep border-foreground font-bold"
                    : "text-white/80 border-border-subtle hover:border-white/25 hover:text-white bg-surface-deep/65"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="archive-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-foreground z-0"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredArchive.map((proj) => (
            <ArchiveProjectsCard key={proj.title} projectArchive={proj} />
          ))}
        </AnimatePresence>
      </div>

      <MainFooter />
    </main>
  );
}
