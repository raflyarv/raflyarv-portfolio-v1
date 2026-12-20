"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowTurnDownRightIcon } from "@heroicons/react/16/solid";
import { motion } from "framer-motion";
import { ProjectData } from "@/app/types/portfolio";

interface ProjectProps {
  project: ProjectData;
}

export default function ProjectsCard({ project }: ProjectProps) {
  const isMobile = project.device === "Mobile";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28 }}
      className={`group w-full p-4 lg:p-5 items-center flex flex-col lg:flex-row lg:justify-between gap-6 mb-6 rounded-lg border border-white/10 bg-[--darkerBackground]/45 backdrop-blur-md hover:border-[--foreground]/40 hover:bg-white/[0.06] hover:shadow-lg transition-all duration-300 ${
        !isMobile ? "lg:flex-row-reverse" : ""
      }`}
    >
      {/* Thumbnail Container */}
      <div
        className={`relative flex items-center justify-center rounded-md overflow-hidden bg-[--space-deep]/50 border border-white/5 p-3 shrink-0 ${
          isMobile ? "w-[70%] sm:w-[210px] lg:w-[28%]" : "w-full lg:w-[38%]"
        }`}
      >
        <Image
          priority
          src={project.previewImg}
          alt={project.name}
          className="object-contain transition-transform duration-300 ease-out group-hover:scale-105 max-h-[230px] w-auto"
          width={isMobile ? 200 : 340}
          height={isMobile ? 220 : 220}
        />
      </div>

      {/* Project Content */}
      <div className="w-full lg:flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="text-[11px] font-mono text-white/45">
            {`<!-- ${project.year} · ${project.device} -->`}
          </span>
          {project.highlightTag && (
            <span className="text-[10px] px-2 py-0.5 rounded-full border border-[--foreground]/60 bg-[--foreground]/10 text-[--foreground] font-semibold">
              ★ {project.highlightTag}
            </span>
          )}
        </div>

        <h3 className="w-fit bg-[--foreground] text-[--space-deep] px-2.5 py-0.5 text-sm lg:text-base font-bold mb-1.5 rounded-sm">
          {project.name}
        </h3>

        <div className="flex items-center mb-2.5 text-white/85">
          <ArrowTurnDownRightIcon className="size-4 mr-1.5 text-[--foreground] shrink-0" />
          <p className="text-xs lg:text-sm">
            {project.role}, {project.organization}
          </p>
        </div>

        <p className="font-sans text-sm leading-relaxed text-[--text-secondary] mb-4">
          {project.description}
        </p>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.builtWith.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-md border border-white/10 bg-[--darkerBackground] py-1 px-2.5 text-[11px] text-[--text-secondary]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-x-3 pt-1">
            {project.githubLink && (
              <Link
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub`}
                className="opacity-70 hover:opacity-100 hover:-translate-y-0.5 transition-all"
              >
                <Image
                  src="/socials/github.svg"
                  alt="GitHub"
                  width={30}
                  height={30}
                />
              </Link>
            )}

            {project.gitlabLink && (
              <Link
                href={project.gitlabLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitLab`}
                className="opacity-70 hover:opacity-100 hover:-translate-y-0.5 transition-all"
              >
                <Image
                  src="/socials/gitlab.svg"
                  alt="GitLab"
                  width={34}
                  height={34}
                />
              </Link>
            )}

            {project.figmaLink && (
              <Link
                href={project.figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} Figma`}
                className="opacity-70 hover:opacity-100 hover:-translate-y-0.5 transition-all"
              >
                <Image
                  src="/socials/figma.svg"
                  alt="Figma"
                  width={26}
                  height={26}
                />
              </Link>
            )}

            {project.link && (
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} Live Link`}
                className="opacity-70 hover:opacity-100 hover:-translate-y-0.5 transition-all"
              >
                <Image
                  src="/socials/link.svg"
                  alt="External Link"
                  width={26}
                  height={26}
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
