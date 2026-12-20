"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { Dispatch, FormEvent, KeyboardEvent, SetStateAction, useEffect, useRef, useState } from "react";
import rawProfile from "@/public/data/profile.json";
import rawExperience from "@/public/data/experience.json";
import rawProjects from "@/public/data/projects.json";
import rawShelf from "@/public/data/shelf.json";
import {
  ExperienceDataset,
  ProfileData,
  ProjectsDataset,
  ShelfDataset,
} from "@/app/types/portfolio";

const profile = rawProfile as ProfileData;
const experienceData = rawExperience as ExperienceDataset;
const projectsData = rawProjects as ProjectsDataset;
const shelfData = rawShelf as ShelfDataset;

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
  accent?: boolean;
}

interface CommandTerminalProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  onOpenArvLore: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const QUICK_COMMANDS = [
  "whoami",
  "mission",
  "stack",
  "books",
  "projects",
  "arv",
  "help",
];

const INITIAL_HISTORY: TerminalEntry[] = [
  {
    id: 0,
    command: "status --orbit",
    accent: true,
    lines: [
      `LINK ESTABLISHED · ${profile.statusBadge}`,
      `Type a command below or click a quick chip (try: whoami, mission, stack, books, goto shelf, arv).`,
    ],
  },
];

export default function CommandTerminal({
  isOpen,
  setIsOpen,
  onOpenArvLore,
  onNavigateSection,
}: CommandTerminalProps) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_HISTORY);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryCursor(-1);

    if (normalized === "clear" || normalized === "cls") {
      setEntries([]);
      setInput("");
      return;
    }

    if (normalized === "exit" || normalized === "quit") {
      setInput("");
      setIsOpen(false);
      return;
    }

    if (normalized === "arv") {
      setEntries((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          command: trimmed,
          accent: true,
          lines: ["Decrypting ARV signature lore..."],
        },
      ]);
      setInput("");
      setTimeout(() => {
        setIsOpen(false);
        onOpenArvLore();
      }, 220);
      return;
    }

    if (normalized.startsWith("goto ")) {
      const target = normalized.replace("goto ", "").trim();
      const map: Record<string, string> = {
        about: "about-me",
        "about-me": "about-me",
        mission: "experience",
        experience: "experience",
        projects: "projects",
        shelf: "shelf",
        books: "shelf",
      };
      const sectionId = map[target];
      if (sectionId) {
        setEntries((prev) => [
          ...prev,
          {
            id: nextIdRef.current++,
            command: trimmed,
            accent: true,
            lines: [`Navigating to #${sectionId}...`],
          },
        ]);
        setInput("");
        setTimeout(() => {
          setIsOpen(false);
          onNavigateSection(sectionId);
        }, 180);
        return;
      }
      setEntries((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          command: trimmed,
          lines: [
            `Unknown destination "${target}". Try: goto about | goto mission | goto projects | goto shelf`,
          ],
        },
      ]);
      setInput("");
      return;
    }

    let lines: string[] = [];
    let accent = false;

    switch (normalized) {
      case "help":
        lines = [
          "whoami          — Identity & current focus",
          "mission         — Career orbit (CIMB Niaga CIPTA App Dev -> DevOps)",
          "stack           — Tech stack across FE, BE, DevOps & Mobile",
          "projects        — Featured builds & React Native thesis roots",
          "books           — Reading & Sci-Fi log",
          "goto <section>  — Jump to about | mission | projects | shelf",
          "arv             — Open the ARV signature lore modal",
          "clear           — Clear terminal output",
        ];
        break;

      case "whoami":
        accent = true;
        lines = [
          `${profile.firstName} ${profile.lastName} (${profile.handle})`,
          `${profile.roleHeadline}`,
          `Location : ${profile.location} (${profile.coordinates})`,
          `Status   : ${profile.statusBadge}`,
          `Interests: Fullstack Systems, DevOps, React Native Revival, Space & Sci-Fi Books`,
        ];
        break;

      case "mission":
        lines = experienceData.experiences.slice(0, 3).map((exp) => {
          const span = `${exp.period.start} -> ${exp.period.end}`;
          return `[${span}] ${exp.position} @ ${exp.company}`;
        });
        lines.push("Tip: run `goto mission` to explore the full interactive orbit.");
        break;

      case "stack":
        lines = profile.stackGroups.map(
          (group) => `${group.domain.padEnd(16, " ")} :: ${group.items.join(", ")}`
        );
        break;

      case "projects":
        lines = projectsData.projects.map(
          (proj) =>
            `[${proj.year} · ${proj.category}] ${proj.name} — ${proj.builtWith.join(", ")}`
        );
        break;

      case "books":
      case "shelf":
        lines = shelfData.items.map(
          (item) =>
            `[${item.status}] ${item.title} (${item.creator}) — ${item.medium}`
        );
        break;

      case "contact":
        lines = profile.socials.map((s) => `${s.label.padEnd(10, " ")} -> ${s.href}`);
        break;

      default:
        lines = [
          `Command not recognized: "${trimmed}". Type "help" for available commands.`,
        ];
        break;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: nextIdRef.current++,
        command: trimmed,
        lines,
        accent,
      },
    ]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyCursor + 1, cmdHistory.length - 1);
      setHistoryCursor(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
      } else {
        const next = historyCursor - 1;
        setHistoryCursor(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <Dialog
      open={isOpen}
      onClose={setIsOpen}
      transition
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-space-deep/85 backdrop-blur-xs transition-opacity data-closed:opacity-0 data-enter:duration-200 data-leave:duration-150"
      />
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel
          transition
          className="w-full max-w-2xl overflow-hidden rounded-lg border border-foreground/45 bg-space-deep/95 shadow-2xl backdrop-blur-xl transition-all data-closed:scale-95 data-closed:opacity-0 data-enter:duration-200 data-leave:duration-150"
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-surface-deep">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <DialogTitle className="ml-2 text-xs text-white/80 font-mono">
                raflyarv@orbit:~
              </DialogTitle>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer text-[10px] px-2 py-0.5 rounded-sm border border-white/20 text-white/75 hover:text-white hover:border-white/40 transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
            >
              ESC
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 border-b border-border-subtle bg-surface-deep/50">
            <span className="text-[10px] text-white/65 mr-1">QUICK:</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeCommand(cmd)}
                className="cursor-pointer text-[11px] px-2 py-0.5 rounded-sm border border-border-subtle bg-white/4 text-white/80 hover:border-foreground/60 hover:text-foreground transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Output Buffer */}
          <div
            ref={scrollRef}
            className="h-72 overflow-y-auto px-4 py-3 space-y-3 text-xs font-mono"
          >
            {entries.length === 0 ? (
              <p className="text-white/40">
                Buffer cleared. Type &quot;help&quot; to list commands.
              </p>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <p className="text-foreground">
                    <span className="text-white/45">raflyarv@orbit:~$ </span>
                    {entry.command}
                  </p>
                  <div className="pl-3 space-y-1 border-l border-white/10">
                    {entry.lines.map((line, idx) => (
                      <p
                        key={idx}
                        className={`whitespace-pre-wrap leading-relaxed ${
                          entry.accent ? "text-white/95" : "text-white/75"
                        }`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Command Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-surface-deep/80"
          >
            <span className="text-xs text-foreground shrink-0">
              raflyarv@orbit:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='type "help", "mission", "books", or "goto shelf"...'
              aria-label="Terminal command input"
              className="w-full bg-transparent text-xs text-white placeholder:text-white/35 focus:outline-hidden"
            />
            <button
              type="submit"
              className="cursor-pointer text-[10px] px-2.5 py-1 rounded-sm bg-foreground text-space-deep font-bold hover:opacity-90 transition-opacity shrink-0 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-white"
            >
              RUN
            </button>
          </form>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
