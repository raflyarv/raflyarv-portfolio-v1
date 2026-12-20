import React from "react";
import { ShelfMascotId } from "@/app/types/portfolio";

interface ShelfMascotProps {
  mascot?: ShelfMascotId;
  className?: string;
}

/**
 * Handcrafted minimalist fine-line outline mascots/symbols rendered at exact 1:1
 * CSS pixels (`w-[120px] h-[76px]` matching `viewBox="0 0 120 76"`).
 *
 * With `pt-10` (40px) headroom and `top-1` (4px), the card's top border lands at
 * `y = 36` on every viewport. Each mascot places its recognizable silhouette in
 * `y = 6..36` with seamless lower geometry (`y = 37..70`) so the -4px hover nudge
 * smoothly reveals more of the shape without clipping.
 */
export default function ShelfMascot({
  mascot = "default",
  className = "w-[120px] h-[76px]",
}: ShelfMascotProps) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {mascot === "rocky" && (
        <g>
          {/* Rocky's pentagonal faceted Eridian carapace dome (y = 8..44) */}
          <path d="M 38 44 L 44 21 L 60 9 L 76 21 L 82 44" />
          {/* Central pentagonal mineral carapace facets */}
          <polygon points="60,15 70,22 66,33 54,33 50,22" />
          <path d="M 60 9 L 60 15 M 44 21 L 50 22 M 76 21 L 70 22 M 54 33 L 48 44 M 66 33 L 72 44" />
          {/* Tiny Eridian carapace vents / eyes-of-sound texture */}
          <circle cx="60" cy="24" r="2.2" />
          {/* Far-left arched leg peeking and gripping card rim (y <= 36) */}
          <path d="M 41 37 L 26 20 L 15 34" />
          <path d="M 12 33 L 15 34 L 18 33 M 15 34 L 15 36" />
          {/* Inner-left leg perched right on top rim */}
          <path d="M 46 28 L 35 16 L 28 34" />
          <path d="M 26 33 L 28 34 L 30 33" />
          {/* Inner-right leg perched right on top rim */}
          <path d="M 74 28 L 85 16 L 92 34" />
          <path d="M 90 33 L 92 34 L 94 33" />
          {/* Far-right arched leg peeking and gripping card rim */}
          <path d="M 79 37 L 94 20 L 105 34" />
          <path d="M 102 33 L 105 34 L 108 33 M 105 34 L 105 36" />
          {/* Lower body & 5th leg tucked behind the nearly opaque card */}
          <path d="M 40 44 L 50 56 L 70 56 L 80 44 M 60 56 L 60 68" />
        </g>
      )}

      {mascot === "trisolaris" && (
        <g>
          {/* Intersecting chaotic three-body orbital rings rising into y = 6..36 */}
          <ellipse cx="60" cy="34" rx="44" ry="18" transform="rotate(-14 60 34)" />
          <ellipse cx="60" cy="36" rx="38" ry="20" transform="rotate(18 60 36)" />
          <ellipse cx="60" cy="38" rx="22" ry="28" transform="rotate(-6 60 38)" />
          {/* Three suns clearly positioned above y = 36 */}
          <circle cx="34" cy="22" r="4.5" />
          <circle cx="64" cy="12" r="3.2" />
          <circle cx="88" cy="25" r="3.8" />
          {/* Tiny orbital glare ticks */}
          <path d="M 34 15 L 34 13 M 64 6 L 64 4 M 88 18 L 88 16" />
        </g>
      )}

      {mascot === "sandworm" && (
        <g>
          {/* Desert dune horizon right at the rim */}
          <path d="M 10 35 Q 34 28 54 35 T 110 34" />
          {/* Rising Shai-Hulud circular maw & concentric ring segments in y = 7..36 */}
          <path d="M 36 44 C 36 16, 84 16, 84 44" />
          <ellipse cx="60" cy="25" rx="18" ry="14" />
          <ellipse cx="60" cy="25" rx="11" ry="8.5" />
          <ellipse cx="60" cy="25" rx="4.5" ry="3.5" />
          {/* Radial crystal-tooth ticks pointing inward */}
          <path d="M 60 11 L 60 16 M 47 16 L 51 19 M 73 16 L 69 19 M 42 25 L 49 25 M 78 25 L 71 25" />
          {/* Lower worm body segments tucked behind card */}
          <path d="M 38 48 Q 60 40 82 48 M 42 58 Q 60 51 78 58" />
        </g>
      )}

      {mascot === "gargantua" && (
        <g>
          {/* Tilted accretion disk wings across y = 26..36 */}
          <ellipse cx="60" cy="33" rx="48" ry="8" />
          <ellipse cx="60" cy="33" rx="34" ry="4.5" />
          {/* Warped gravitational lensing upper & lower halos */}
          <path d="M 34 33 A 26 24 0 0 1 86 33" />
          <path d="M 39 33 A 21 19 0 0 1 81 33" />
          {/* Event horizon sphere peeking above the card rim */}
          <circle cx="60" cy="33" r="14" />
          {/* Subtle lower gravitational lensing ring tucked behind card */}
          <path d="M 38 35 A 22 20 0 0 0 82 35" />
        </g>
      )}

      {mascot === "rocinante" && (
        <g>
          {/* Sleek angled gunship hull & nose cone emerging in y = 6..36 */}
          <path d="M 42 46 L 68 12 L 82 10 L 80 24 L 58 52" />
          {/* Nose sensor lance & comms antennae */}
          <path d="M 82 10 L 94 6 M 74 11 L 78 7 M 81 18 L 89 15" />
          {/* Hull armor panel lines & dorsal ridge */}
          <path d="M 52 33 L 72 15 M 59 38 L 76 20" />
          {/* Upper starboard stabilizer fin */}
          <path d="M 50 32 L 38 26 L 44 37" />
          {/* Subtle thruster trail lines tucked behind card */}
          <path d="M 44 50 L 34 62 M 50 53 L 41 65 M 56 54 L 49 66" />
        </g>
      )}

      {mascot === "heptapod" && (
        <g>
          {/* Non-linear circular logogram upper ink-ring in y = 7..36 */}
          <path d="M 36 42 A 25 25 0 1 1 84 42" />
          <path d="M 41 38 A 20 20 0 1 1 79 38" strokeWidth={1.0} />
          {/* Delicate organic tendril flourishes around top arc */}
          <path d="M 60 11 C 57 7, 63 5, 66 9" />
          <path d="M 44 17 C 39 14, 34 17, 36 22" />
          <path d="M 76 17 C 82 14, 88 18, 84 23" />
          <path d="M 37 29 C 31 28, 29 33, 33 35" />
          <path d="M 83 29 C 89 27, 92 32, 87 35" />
          {/* Subtle ink dots */}
          <circle cx="51" cy="11" r="1.2" />
          <circle cx="71" cy="12" r="1.4" />
          <circle cx="88" cy="23" r="1.1" />
          {/* Lower arc tucked behind card */}
          <path d="M 40 46 A 24 24 0 0 0 80 46" />
        </g>
      )}

      {mascot === "default" && (
        <g>
          {/* Minimalist open-book pages & orbiting star */}
          <path d="M 28 36 Q 44 26 60 34 Q 76 26 92 36" />
          <path d="M 28 36 L 28 52 Q 44 44 60 52 Q 76 44 92 52 L 92 36" />
          <path d="M 60 34 L 60 52" />
          <path d="M 60 10 L 62 15 L 67 17 L 62 19 L 60 24 L 58 19 L 53 17 L 58 15 Z" />
        </g>
      )}
    </svg>
  );
}
