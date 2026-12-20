"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/16/solid";
import { motion } from "framer-motion";
import { ProjectArchiveData } from "@/app/types/portfolio";

interface ProjectArchiveProps {
  projectArchive: ProjectArchiveData;
}

export default function ArchiveProjectsCard({
  projectArchive,
}: ProjectArchiveProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.24 }}
      className="w-full h-full bg-[--darkerBackground]/80 backdrop-blur-md border border-white/10 hover:border-[--foreground]/45 rounded-lg flex flex-col py-7 px-6 group lg:hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <Image
            alt="Folder"
            src="/folder-outlined.svg"
            width={46}
            height={46}
            className="opacity-90"
          />
          <span className="text-[10px] px-2 py-0.5 rounded border border-white/10 bg-[--space-deep]/70 text-white/65">
            {projectArchive.category}
          </span>
        </div>

        <div className="flex items-center gap-x-2.5">
          {projectArchive.githubLink && (
            <Link
              href={projectArchive.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${projectArchive.title} GitHub`}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <Image
                alt="GitHub"
                src="/socials/github.svg"
                width={24}
                height={24}
              />
            </Link>
          )}

          {projectArchive.link.includes("figma") ? (
            <Link
              href={projectArchive.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${projectArchive.title} Figma`}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <Image
                src="/socials/figma.svg"
                alt="Figma"
                width={26}
                height={26}
              />
            </Link>
          ) : projectArchive.link ? (
            <Link
              href={projectArchive.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${projectArchive.title} External Link`}
              className="text-white/70 hover:text-[--foreground] transition-colors"
            >
              <ArrowTopRightOnSquareIcon className="size-5" />
            </Link>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col mb-4">
        <h2 className="bg-[--foreground] text-[--space-deep] lg:group-hover:bg-[--space-deep] lg:group-hover:text-[--foreground] transition-colors duration-300 px-2 py-0.5 w-fit mb-1.5 text-sm font-bold rounded-sm">
          {projectArchive.title}
        </h2>
        <p className="text-[11px] text-white/60">{projectArchive.subtitle}</p>
      </div>

      <div className="flex flex-col justify-between flex-1">
        <p className="font-sans text-sm leading-relaxed text-[--text-secondary] mb-5">
          {projectArchive.description}
        </p>

        <div className="text-[11px] text-white/60 flex flex-wrap gap-x-3 gap-y-1.5 pt-3 border-t border-white/10">
          {projectArchive.builtWith.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
