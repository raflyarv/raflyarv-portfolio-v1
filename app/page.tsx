"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CommandLineIcon } from "@heroicons/react/16/solid";
import { motion } from "framer-motion";
import {
  AboutSection,
  ExperienceSection,
  ProjectSection,
  ShelfSection,
} from "./sections";
import {
  ARVModalDialog,
  CommandTerminal,
  HtmlTag,
  MainFooter,
} from "./components";
import rawProfile from "@/public/data/profile.json";
import { ProfileData } from "./types/portfolio";

const profile = rawProfile as ProfileData;

interface NavItem {
  id: string;
  index: string;
  label: string;
  tag: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "about-me", index: "01", label: "About Me", tag: "about" },
  { id: "experience", index: "02", label: "Mission Log", tag: "experience" },
  { id: "projects", index: "03", label: "Featured Projects", tag: "projects" },
  { id: "shelf", index: "04", label: "Books & Sci-Fi", tag: "shelf" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("about-me");
  const [isArvOpen, setIsArvOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Scroll spy via IntersectionObserver with graceful scroll fallback
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for interactive terminal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  }, []);

  return (
    <div className="min-w-full max-w-[100rem] mx-auto min-h-screen grid lg:grid-cols-[minmax(360px,1fr)_2fr] scroll-smooth">
      {/* Left Sticky Command Deck */}
      <aside className="px-8 pt-12 pb-8 lg:px-14 xl:px-20 lg:py-16 lg:h-screen lg:sticky lg:top-0 flex flex-col justify-between">
        <div>
          {/* Live Orbit Telemetry Pill */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-[--foreground]/35 bg-[--darkerBackground]/80 backdrop-blur-md text-[10px] tracking-wider text-white/85"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[--foreground] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[--foreground]" />
            </span>
            <span className="truncate">{profile.statusBadge}</span>
          </motion.div>

          {/* Signature Scattered HTML Tag Greeting */}
          <p className="text-xs sm:text-sm mb-2">
            <HtmlTag name="h1" />{" "}
            <span className="text-[--foreground]">{profile.greeting}</span>{" "}
            <HtmlTag name="h1" closing />
          </p>

          {/* Identity + ARV Easter Egg */}
          <div className="relative flex mb-3">
            <h1 className="relative lg:flex text-3xl sm:text-4xl text-white font-sans font-semibold tracking-tight">
              {profile.firstName}{" "}
              <span className="inline-flex lg:flex relative lg:ml-2 group/arv">
                {profile.lastName}
                <Image
                  src="/arv-trademark.svg"
                  alt="RaflyARV — double click for lore"
                  title="Double-click for ARV lore"
                  width={250}
                  height={250}
                  onDoubleClick={() => setIsArvOpen(true)}
                  className="absolute cursor-pointer inset-0 translate-x-14 -translate-y-6 scale-150 lg:translate-x-16 lg:-translate-y-6 transition-transform duration-200 hover:scale-[1.58]"
                />
              </span>
            </h1>
          </div>

          {/* Role Statement */}
          <p className="text-sm text-[--foreground] font-medium mb-1">
            {profile.roleHeadline}
          </p>
          <p className="text-xs font-sans text-white/65 mb-7 leading-relaxed">
            {profile.roleSubline}
          </p>

          {/* Section Navigation */}
          <nav aria-label="Primary sections" className="hidden lg:block w-full mb-7">
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToSection(item.id);
                      }}
                      className={`group flex items-center gap-3 text-xs font-bold transition-all duration-200 ${
                        isActive
                          ? "text-[--foreground] translate-x-1"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      <span
                        className={`h-px transition-all duration-300 ${
                          isActive
                            ? "w-10 bg-[--foreground]"
                            : "w-4 bg-white/30 group-hover:w-7 group-hover:bg-white/70"
                        }`}
                      />
                      <span>
                        {item.index}. {item.label}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-normal opacity-80">
                          <HtmlTag name={item.tag} selfClosing />
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Interactive Terminal Trigger */}
          <button
            type="button"
            onClick={() => setIsTerminalOpen(true)}
            className="group w-full sm:w-auto lg:w-full flex items-center justify-between gap-3 px-3.5 py-2.5 mb-7 rounded-md border border-white/15 bg-[--darkerBackground]/75 hover:border-[--foreground]/65 hover:bg-white/[0.06] backdrop-blur-md transition-all duration-200 text-left"
          >
            <span className="flex items-center gap-2 text-xs text-white/85 group-hover:text-[--foreground] transition-colors">
              <CommandLineIcon className="size-4 text-[--foreground]" />
              <span>open terminal</span>
            </span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-[--space-deep] border border-white/15 text-white/60 group-hover:text-white">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Socials & Coordinates Footer */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            {profile.socials.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="opacity-55 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Image
                  src={social.icon}
                  alt={social.label}
                  width={34}
                  height={34}
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] text-white/40 pt-1">
            <span>{profile.coordinates}</span>
            <button
              type="button"
              onClick={() => setIsArvOpen(true)}
              className="hover:text-[--foreground] transition-colors"
            >
              [sig::ARV]
            </button>
          </div>
        </div>
      </aside>

      {/* Right Narrative Column */}
      <main className="relative w-full min-h-screen py-6 lg:py-14 lg:pr-10 xl:pr-14 overflow-visible">
        <section id="about-me" className="scroll-mt-10">
          <AboutSection />
        </section>

        <section id="experience" className="scroll-mt-10">
          <ExperienceSection />
        </section>

        <section id="projects" className="scroll-mt-10">
          <ProjectSection />
        </section>

        <section id="shelf" className="scroll-mt-10">
          <ShelfSection />
        </section>

        <MainFooter />

        <ARVModalDialog isOpen={isArvOpen} setIsOpen={setIsArvOpen} />
        <CommandTerminal
          isOpen={isTerminalOpen}
          setIsOpen={setIsTerminalOpen}
          onOpenArvLore={() => setIsArvOpen(true)}
          onNavigateSection={navigateToSection}
        />
      </main>

      {/* Floating Mobile Terminal Quick Button */}
      <button
        type="button"
        onClick={() => setIsTerminalOpen(true)}
        aria-label="Open interactive terminal"
        className="lg:hidden fixed bottom-5 right-5 z-30 flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-[--foreground]/60 bg-[--space-deep]/90 text-[--foreground] shadow-xl backdrop-blur-md text-xs font-bold"
      >
        <CommandLineIcon className="size-4" />
        <span>CLI</span>
      </button>
    </div>
  );
}
