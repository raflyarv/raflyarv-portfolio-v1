"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import StickySectionHeader from "@/app/components/StickySectionHeader";
import HtmlTag from "@/app/components/HtmlTag";
import rawShelf from "@/public/data/shelf.json";
import { ShelfCategory, ShelfDataset, ShelfStatus } from "@/app/types/portfolio";

const shelfData = rawShelf as ShelfDataset;

type ShelfFilter = "All" | ShelfCategory;
const FILTERS: ShelfFilter[] = ["All", "Books", "Sci-Fi & Cinema"];

const statusStyle = (status: ShelfStatus): string => {
  switch (status) {
    case "Currently Reading":
    case "Watching":
      return "border-[--foreground]/60 bg-[--foreground]/15 text-[--foreground]";
    case "All-Time Favorite":
      return "border-purple-300/40 bg-purple-400/15 text-purple-100";
    default:
      return "border-white/15 bg-white/5 text-white/70";
  }
};

export default function ShelfSection() {
  const [filter, setFilter] = useState<ShelfFilter>("All");
  const [expandedId, setExpandedId] = useState<string | null>(
    shelfData.items[0]?.id ?? null
  );

  const visibleItems = useMemo(() => {
    if (filter === "All") return shelfData.items;
    return shelfData.items.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="w-full mb-14 relative">
      <StickySectionHeader title="Books & Sci-Fi" index={4} tag="shelf" />

      <div className="px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-3">
          <div className="text-xs">
            <HtmlTag name="log" attr='type="books-scifi"' />
          </div>
          <p className="font-sans text-sm text-[--text-secondary] leading-relaxed max-w-2xl">
            Beyond code and pipelines, books and science fiction are where I
            recharge and imagine new systems. Tap any entry to read my note.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative px-3 py-1 rounded-md text-xs border transition-colors ${
                    isActive
                      ? "text-[--space-deep] border-[--foreground] font-bold"
                      : "text-white/75 border-white/10 hover:border-white/25 hover:text-white bg-[--darkerBackground]/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="shelf-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[--foreground] -z-10"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className={`rounded-lg border transition-colors duration-200 backdrop-blur-md overflow-hidden ${
                    isExpanded
                      ? "border-[--foreground]/50 bg-white/[0.07]"
                      : "border-white/10 bg-[--darkerBackground]/65 hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : item.id)
                    }
                    aria-expanded={isExpanded}
                    className="w-full text-left p-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-[--foreground]"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${statusStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                      <span className="text-[10px] text-white/45 shrink-0">
                        {item.medium} · {item.year}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm lg:text-base font-sans font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs font-sans text-white/60 mt-0.5">
                          {item.creator}
                        </p>
                      </div>
                      <ChevronDownIcon
                        className={`size-4 text-[--foreground]/80 shrink-0 mt-1 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded bg-[--space-deep]/70 border border-white/10 text-white/65"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-2 border-t border-white/10">
                          <p className="text-xs font-sans text-[--text-secondary] leading-relaxed italic">
                            &ldquo;{item.note}&rdquo;
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-4 text-xs">
          <HtmlTag name="log" closing />
        </div>
      </div>
    </div>
  );
}
