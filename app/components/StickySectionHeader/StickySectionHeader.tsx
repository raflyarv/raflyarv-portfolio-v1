import React from "react";
import HtmlTag from "../HtmlTag";

interface StickySectionHeaderProps {
  title: string;
  index: number;
  tag?: string;
}

export default function StickySectionHeader({
  title,
  index,
  tag,
}: StickySectionHeaderProps) {
  return (
    <div className="w-full sticky top-0 z-20 bg-[--space-deep]/70 backdrop-blur-md py-4 px-6 lg:px-8 mb-4 md:static md:bg-transparent md:backdrop-blur-none border-b border-white/5 md:border-none">
      <div className="flex items-center gap-3">
        <h2 className="text-lg lg:text-xl font-bold text-white shrink-0">
          <span className="text-[--foreground]">{`0${index}. `}</span>
          {title}
        </h2>
        <span className="hidden sm:block h-px flex-1 bg-gradient-to-r from-[--foreground]/35 via-white/10 to-transparent" />
        {tag ? (
          <span className="hidden sm:inline text-xs shrink-0">
            <HtmlTag name={tag} />
          </span>
        ) : null}
      </div>
    </div>
  );
}
