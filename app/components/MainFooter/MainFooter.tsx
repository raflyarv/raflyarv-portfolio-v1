import HtmlTag from "../HtmlTag";

export default function MainFooter() {
  return (
    <footer className="flex flex-col px-6 lg:px-8 mt-12 pb-8">
      <div className="w-full mb-3 flex items-center justify-between gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-white/30 via-[--foreground]/40 to-white/20" />
        <p className="text-xs lg:text-sm shrink-0 text-white/90">
          2026 <span className="text-[--foreground]">|</span> RaflyARV
        </p>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <p className="text-xs font-sans text-[--text-secondary] leading-relaxed max-w-xl">
          Crafted by{" "}
          <span className="text-[--foreground] font-medium">
            Muhammad T Rafly
          </span>{" "}
          with <span className="text-[--foreground]">Next.js</span>,{" "}
          <span className="text-[--foreground]">Tailwind CSS</span>,{" "}
          <span className="text-[--foreground]">Framer Motion</span>, and{" "}
          <span className="text-[--foreground]">TypeScript</span>—minimalist by
          design, cosmic at heart.
        </p>
        <span className="text-[11px] shrink-0">
          <HtmlTag name="html" closing />
        </span>
      </div>
    </footer>
  );
}
