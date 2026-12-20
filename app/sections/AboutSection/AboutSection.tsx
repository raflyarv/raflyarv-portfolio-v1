"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { motion, useReducedMotion } from "framer-motion";
import StickySectionHeader from "@/app/components/StickySectionHeader";
import HtmlTag from "@/app/components/HtmlTag";
import profilePic from "@/public/profile-pic/original.png";
import rawProfile from "@/public/data/profile.json";
import { ProfileData } from "@/app/types/portfolio";

const profile = rawProfile as ProfileData;

export default function AboutSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full mb-16 relative">
      <StickySectionHeader title="About Me" index={1} tag="about" />

      <div className="px-6 lg:px-8">
        <div className="w-full flex flex-col items-center lg:items-start lg:flex-row gap-8">
          {/* Short Punchy Hook + Always-Mounted Cascading Extended Bio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative rounded-lg lg:w-[63%] py-2 lg:px-3 text-left text-[15px] font-sans font-normal leading-7 text-copy-secondary"
          >
            <div className="mb-1.5 -ml-2 lg:-ml-4 text-xs">
              <HtmlTag name="p" attr='class="story"' />
            </div>

            <p className="text-white/90 leading-relaxed">
              {profile.bio.short.lead}{" "}
              <span className="text-foreground font-medium">
                {profile.bio.short.highlightOne}
              </span>
              {profile.bio.short.middle}{" "}
              <span className="text-foreground font-medium">
                {profile.bio.short.highlightTwo}
              </span>{" "}
              {profile.bio.short.end}
            </p>

            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="about-extended-bio"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="cursor-pointer mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-foreground hover:text-white underline underline-offset-4 decoration-foreground/50 transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground rounded-xs"
            >
              <span>{isExpanded ? "Show less" : "Read more"}</span>
              <ChevronDownIcon
                aria-hidden="true"
                className={`size-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Always mounted in DOM; plain text only so aria-hidden cleanly silences collapsed text */}
            <motion.div
              id="about-extended-bio"
              aria-hidden={!isExpanded}
              initial={false}
              animate={{
                height: isExpanded ? "auto" : 0,
                opacity: isExpanded ? 1 : 0,
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.3, ease: "easeInOut" }
              }
              className="overflow-hidden"
            >
              <div className="pt-3.5 space-y-3">
                {profile.bio.extended.map((paragraph, idx) => (
                  <p key={idx} className="text-copy-secondary leading-7">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            <div className="mt-2.5 -ml-2 lg:-ml-4 text-xs">
              <HtmlTag name="p" closing />
            </div>
          </motion.div>

          {/* Interactive Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="group relative inline-block shrink-0 mt-2 lg:mt-4"
          >
            <div className="absolute pointer-events-none inset-0 w-[260px] h-[260px] sm:w-[275px] sm:h-[275px] border border-foreground/80 rounded-md translate-x-3 translate-y-3 lg:translate-x-2 lg:translate-y-2 lg:group-hover:translate-x-3.5 lg:group-hover:translate-y-3.5 transition-transform duration-300 motion-reduce:transition-none" />
            <div className="relative z-[5] w-[260px] h-[260px] sm:w-[275px] sm:h-[275px] overflow-hidden rounded-md border border-border-subtle">
              <Image
                placeholder="blur"
                blurDataURL="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP88TSyHgAHygK3vy14DgAAAABJRU5ErkJggg=="
                priority
                src={profilePic}
                alt="Muhammad T Rafly portrait"
                width={280}
                height={280}
                className="w-full h-full object-cover rounded-md transition-all duration-300 motion-reduce:transition-none lg:group-hover:scale-[1.03]"
              />
              <div className="hidden rounded-md lg:block absolute inset-0 bg-foreground/75 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-300 motion-reduce:transition-none" />
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2 py-1 rounded-sm bg-space-deep/85 backdrop-blur-xs border border-border-subtle text-[10px] font-mono text-white/85">
                <span>IMG::RAFLY.ARV</span>
                <span className="text-foreground">● ACTIVE</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Current Orbit Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {profile.focusOrbit.map((card) => (
            <div
              key={card.label}
              className="group rounded-md border border-border-subtle bg-surface-deep/75 backdrop-blur-md p-4 hover:border-foreground/45 hover:bg-white/[0.06] transition-all duration-300"
            >
              <p className="text-[10px] tracking-widest text-foreground/85 mb-1.5">
                {card.label}
              </p>
              <p className="text-sm font-sans font-semibold text-white mb-1 group-hover:text-foreground transition-colors">
                {card.value}
              </p>
              <p className="text-xs font-sans text-white/75 leading-relaxed">
                {card.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
