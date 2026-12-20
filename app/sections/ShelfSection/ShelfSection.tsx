"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import StickySectionHeader from "@/app/components/StickySectionHeader";
import HtmlTag from "@/app/components/HtmlTag";
import ShelfMascot from "@/app/components/ShelfMascot";
import rawShelf from "@/public/data/shelf.json";
import { ShelfCategory, ShelfDataset, ShelfStatus } from "@/app/types/portfolio";

const shelfData = rawShelf as ShelfDataset;

type ShelfFilter = "All" | ShelfCategory;
const FILTERS: ShelfFilter[] = ["All", "Books", "Sci-Fi & Cinema"];

const statusStyle = (status: ShelfStatus): string => {
  switch (status) {
    case "Currently Reading":
    case "Watching":
      return "border-foreground/60 bg-foreground/15 text-foreground";
    case "All-Time Favorite":
      return "border-purple-300/45 bg-purple-400/15 text-purple-100";
    default:
      return "border-white/20 bg-white/5 text-white/80";
  }
};

export default function ShelfSection() {
  const [filter, setFilter] = useState<ShelfFilter>("All");
  const [expandedId, setExpandedId] = useState<string | null>(
    shelfData.items[0]?.id ?? null
  );
  const shouldReduceMotion = useReducedMotion();

  const visibleItems = useMemo(() => {
    if (filter === "All") return shelfData.items;
    return shelfData.items.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="w-full mb-14 relative overflow-x-clip">
      <StickySectionHeader title="Books & Sci-Fi" index={4} tag="shelf" />

      <div className="px-6 lg:px-8">
        <div className="mb-4 flex flex-col gap-3">
          <div className="text-xs">
            <HtmlTag name="log" attr='data-kind="books-scifi"' />
          </div>
          <p className="font-sans text-sm text-copy-secondary leading-relaxed max-w-2xl">
            Beyond code and pipelines, books and science fiction are where I
            recharge and imagine new systems. Hover a card to spot who&apos;s
            peeking from behind, or tap to read my note.
          </p>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter books and sci-fi shelf"
            className="flex flex-wrap gap-2 pt-1"
          >
            {FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(tab)}
                  className={`cursor-pointer relative px-3 py-1 rounded-md text-xs border transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground ${
                    isActive
                      ? "text-space-deep border-foreground font-bold"
                      : "text-white/80 border-border-subtle hover:border-white/25 hover:text-white bg-surface-deep/65"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="shelf-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-foreground z-0"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid with 40px (pt-10) Headroom for 1:1 Peeking Mascots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <motion.div
                  layout="position"
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="shelf-card-item relative isolate pt-10"
                >
                  {/* Blurred fine-line outline mascot peeking behind the nearly opaque card */}
                  <div
                    aria-hidden="true"
                    className="shelf-mascot-peek motion-reduce:transition-none pointer-events-none absolute top-1 right-3 -z-10 text-foreground"
                  >
                    <ShelfMascot
                      mascot={item.mascot}
                      className="w-[120px] h-[76px]"
                    />
                  </div>

                  {/* Nearly opaque card hides the lower body cleanly; hover trigger scoped to .shelf-card */}
                  <div
                    className={`shelf-card relative rounded-lg border transition-colors duration-200 overflow-hidden bg-surface-deep/95 shadow-md ${
                      isExpanded
                        ? "border-foreground/55"
                        : "border-border-subtle hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : item.id)
                      }
                      aria-expanded={isExpanded}
                      aria-controls={`shelf-note-${item.id}`}
                      className="cursor-pointer w-full text-left p-4 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${statusStyle(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                        <span className="text-[11px] text-white/70 shrink-0">
                          {item.medium} · {item.year}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm lg:text-base font-sans font-semibold text-white">
                            {item.title}
                          </h3>
                          <p className="text-xs font-sans text-white/75 mt-0.5">
                            {item.creator}
                          </p>
                        </div>
                        <ChevronDownIcon
                          aria-hidden="true"
                          className={`size-4 text-foreground/85 shrink-0 mt-1 transition-transform duration-200 motion-reduce:transition-none ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-2 py-0.5 rounded-sm bg-space-deep/80 border border-border-subtle text-white/75"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </button>

                    <motion.div
                      id={`shelf-note-${item.id}`}
                      aria-hidden={!isExpanded}
                      initial={false}
                      animate={{
                        height: isExpanded ? "auto" : 0,
                        opacity: isExpanded ? 1 : 0,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.24, ease: "easeInOut" }
                      }
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2.5 border-t border-border-subtle">
                        <p className="text-xs font-sans text-copy-secondary leading-relaxed italic">
                          &ldquo;{item.note}&rdquo;
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-5 text-xs">
          <HtmlTag name="log" closing />
        </div>
      </div>
    </div>
  );
}
