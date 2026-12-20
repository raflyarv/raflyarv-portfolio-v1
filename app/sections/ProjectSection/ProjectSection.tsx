"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/16/solid";
import { AnimatePresence, motion } from "framer-motion";
import ProjectsCard from "@/app/components/ProjectsCard";
import StickySectionHeader from "@/app/components/StickySectionHeader";
import HtmlTag from "@/app/components/HtmlTag";
import rawProjects from "@/public/data/projects.json";
import { ProjectCategory, ProjectsDataset } from "@/app/types/portfolio";

const projectData = rawProjects as ProjectsDataset;

type ProjectFilter = "All" | ProjectCategory;

const FILTERS: ProjectFilter[] = ["All", "Mobile", "Web", "UI/UX"];

export default function ProjectSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectFilter>("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectData.projects;
    return projectData.projects.filter(
      (project) => project.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="w-full mb-16 relative">
      <StickySectionHeader title="Featured Projects" index={3} tag="projects" />

      <div className="px-6 lg:px-8">
        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div
            role="group"
            aria-label="Filter featured projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = selectedCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(filter)}
                  className={`cursor-pointer relative px-3 py-1 rounded-md text-xs border transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground ${
                    isActive
                      ? "text-space-deep border-foreground font-bold"
                      : "text-white/80 border-border-subtle hover:border-white/25 hover:text-white bg-surface-deep/65"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-foreground z-0"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
          <span className="text-[11px] hidden sm:inline">
            <HtmlTag name="builds" attr={`count="${filteredProjects.length}"`} />
          </span>
        </div>

        {/* Project Cards */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectsCard key={project.id} project={project} />
          ))}
        </AnimatePresence>

        {/* Archive CTA */}
        <div className="mt-6 flex items-center justify-between group">
          <Link
            href="/projects"
            className="w-fit flex items-center gap-x-1.5 transition-transform group-hover:translate-x-2 ease-in-out duration-300"
          >
            <p className="text-sm group-hover:text-white transition-colors duration-300 relative">
              View All Projects Archive
              <span className="absolute bottom-0 left-0 h-0.5 bg-white w-0 transition-all duration-300 group-hover:w-full" />
            </p>
            <ArrowUpRightIcon className="size-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white transition-all duration-300" />
          </Link>
          <span className="h-px w-[24%] lg:w-[50%] bg-foreground/60 transition-all duration-300 group-hover:bg-white lg:group-hover:w-[64%]" />
        </div>
      </div>
    </div>
  );
}
