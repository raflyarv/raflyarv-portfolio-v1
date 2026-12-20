"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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
  group: "core" | "hobbies";
}

const CORE_NAV_ITEMS: NavItem[] = [
  { id: "about-me", index: "01", label: "About Me", tag: "about", group: "core" },
  {
    id: "experience",
    index: "02",
    label: "Mission Log",
    tag: "experience",
    group: "core",
  },
  {
    id: "projects",
    index: "03",
    label: "Featured Projects",
    tag: "projects",
    group: "core",
  },
];

const HOBBY_NAV_ITEMS: NavItem[] = [
  {
    id: "shelf",
    index: "04",
    label: "Books & Sci-Fi",
    tag: "shelf",
    group: "hobbies",
  },
];

const ALL_NAV_ITEMS = [...CORE_NAV_ITEMS, ...HOBBY_NAV_ITEMS];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("about-me");
  const [isArvOpen, setIsArvOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const scrollLockRef = useRef<{
    targetId: string | null;
    timer: number | null;
  }>({ targetId: null, timer: null });

  const releaseScrollLock = useCallback(() => {
    if (scrollLockRef.current.timer !== null) {
      window.clearTimeout(scrollLockRef.current.timer);
      scrollLockRef.current.timer = null;
    }
    scrollLockRef.current.targetId = null;
  }, []);

  // Deterministic rAF-throttled scroll spy (handles tall sections like Mission Log cleanly)
  useEffect(() => {
    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;
      if (scrollLockRef.current.targetId) return;

      const sections = ALL_NAV_ITEMS.map((item) =>
        document.getElementById(item.id)
      ).filter((el): el is HTMLElement => el !== null);

      if (sections.length === 0) return;

      // Bottom-of-page guard so short bottom sections always highlight
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const activationY = Math.min(window.innerHeight * 0.3, 260);
      let currentId = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationY) {
          currentId = section.id;
        }
      }
      setActiveSection(currentId);
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(computeActiveSection);
    };

    const handleScrollEnd = () => {
      if (scrollLockRef.current.targetId) {
        releaseScrollLock();
        scheduleCheck();
      }
    };

    const handleUserInterrupt = () => {
      if (scrollLockRef.current.targetId) {
        releaseScrollLock();
      }
    };

    const handleKeyInterrupt = (event: KeyboardEvent) => {
      if (
        scrollLockRef.current.targetId &&
        ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(
          event.key
        )
      ) {
        releaseScrollLock();
      }
    };

    computeActiveSection();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    window.addEventListener("wheel", handleUserInterrupt, { passive: true });
    window.addEventListener("touchstart", handleUserInterrupt, { passive: true });
    window.addEventListener("keydown", handleKeyInterrupt);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      releaseScrollLock();
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("wheel", handleUserInterrupt);
      window.removeEventListener("touchstart", handleUserInterrupt);
      window.removeEventListener("keydown", handleKeyInterrupt);
    };
  }, [releaseScrollLock]);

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

  const navigateToSection = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (!el) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      releaseScrollLock();
      setActiveSection(sectionId);

      if (!prefersReduced) {
        scrollLockRef.current.targetId = sectionId;
        scrollLockRef.current.timer = window.setTimeout(() => {
          releaseScrollLock();
        }, 750);
      }

      el.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    },
    [releaseScrollLock]
  );

  const renderNavItem = (item: NavItem) => {
    const isActive = activeSection === item.id;
    const isHobby = item.group === "hobbies";
    return (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          onClick={(e) => {
            e.preventDefault();
            navigateToSection(item.id);
          }}
          className={`group flex items-center gap-3 text-xs font-bold transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground rounded-xs ${
            isActive
              ? isHobby
                ? "text-purple-200 translate-x-1"
                : "text-foreground translate-x-1"
              : "text-white/70 hover:text-white"
          }`}
        >
          <span
            className={`h-px transition-all duration-300 motion-reduce:transition-none ${
              isActive
                ? isHobby
                  ? "w-10 bg-purple-200"
                  : "w-10 bg-foreground"
                : "w-4 bg-white/35 group-hover:w-7 group-hover:bg-white/75"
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
  };

  return (
    <div className="min-w-full max-w-[100rem] mx-auto min-h-screen grid lg:grid-cols-[minmax(360px,1fr)_2fr] scroll-smooth">
      {/* Left Sticky Command Deck */}
      <aside
        aria-label="Profile overview and navigation"
        className="px-8 pt-12 pb-8 lg:px-14 xl:px-20 lg:py-16 lg:h-screen lg:sticky lg:top-0 flex flex-col justify-between"
      >
        <div>
          {/* Live Orbit Telemetry Pill */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-foreground/35 bg-surface-deep/85 backdrop-blur-md text-[10px] tracking-wider text-white/90"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-foreground opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground" />
            </span>
            <span className="truncate">{profile.statusBadge}</span>
          </motion.div>

          {/* Signature Scattered HTML Tag Greeting */}
          <p className="text-xs sm:text-sm mb-2">
            <HtmlTag name="h1" />{" "}
            <span className="text-foreground">{profile.greeting}</span>{" "}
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
                  className="absolute cursor-pointer inset-0 translate-x-14 -translate-y-6 scale-150 lg:translate-x-16 lg:-translate-y-6 transition-transform duration-200 hover:scale-[1.58] motion-reduce:transition-none"
                />
              </span>
            </h1>
          </div>

          {/* Role Statement */}
          <p className="text-sm text-foreground font-medium mb-1">
            {profile.roleHeadline}
          </p>
          <p className="text-xs font-sans text-white/75 mb-7 leading-relaxed">
            {profile.roleSubline}
          </p>

          {/* Section Navigation — Visually Split Between Core Portfolio & Off-Orbit Hobbies */}
          <nav aria-label="Primary sections" className="hidden lg:block w-full mb-7">
            <p className="text-[10px] tracking-widest text-white/60 mb-2.5">
              {"// CORE PORTFOLIO"}
            </p>
            <ul className="flex flex-col gap-3">
              {CORE_NAV_ITEMS.map(renderNavItem)}
            </ul>

            <div className="my-4 border-t border-border-subtle" />

            <p className="text-[10px] tracking-widest text-purple-200/80 mb-2.5">
              {"// OFF-ORBIT · HOBBIES"}
            </p>
            <ul className="flex flex-col gap-3">
              {HOBBY_NAV_ITEMS.map(renderNavItem)}
            </ul>
          </nav>

          {/* Interactive Terminal Trigger */}
          <button
            type="button"
            onClick={() => setIsTerminalOpen(true)}
            className="cursor-pointer group w-full sm:w-auto lg:w-full flex items-center justify-between gap-3 px-3.5 py-2.5 mb-7 rounded-md border border-white/15 bg-surface-deep/80 hover:border-foreground/65 hover:bg-white/[0.06] backdrop-blur-md transition-all duration-200 text-left focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
          >
            <span className="flex items-center gap-2 text-xs text-white/90 group-hover:text-foreground transition-colors">
              <CommandLineIcon className="size-4 text-foreground" />
              <span>open terminal</span>
            </span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded-sm bg-space-deep border border-white/15 text-white/75 group-hover:text-white">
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
                className="opacity-65 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground rounded-sm"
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

          <div className="flex items-center justify-between text-[10px] text-white/65 pt-1">
            <span>{profile.coordinates}</span>
            <button
              type="button"
              onClick={() => setIsArvOpen(true)}
              className="cursor-pointer hover:text-foreground transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground rounded-xs"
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

        {/* Off-Orbit Horizon Divider separating Core Portfolio (01–03) from Personal Hobbies (04) */}
        <div className="px-6 lg:px-8 my-12">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-300/35 to-foreground/45" />
            <span className="text-[10px] tracking-[0.2em] text-purple-100/90 px-3 py-1 rounded-full border border-purple-300/30 bg-surface-deep/80">
              ✦ BEYOND THE TERMINAL · OFF-ORBIT ✦
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-purple-300/35 to-foreground/45" />
          </div>
          <div className="mt-2 flex justify-center text-[11px]">
            <HtmlTag name="aside" attr='data-section="hobbies"' />
          </div>
        </div>

        <aside
          id="shelf"
          aria-label="Personal hobbies: Books and Sci-Fi"
          data-section="hobbies"
          className="scroll-mt-10"
        >
          <ShelfSection />
        </aside>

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
        aria-label="CLI — open interactive terminal"
        className="cursor-pointer lg:hidden fixed bottom-5 right-5 z-30 flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-foreground/60 bg-space-deep/95 text-foreground shadow-xl backdrop-blur-md text-xs font-bold focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
      >
        <CommandLineIcon className="size-4" />
        <span>CLI</span>
      </button>
    </div>
  );
}
