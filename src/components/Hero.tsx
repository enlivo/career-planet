import React from "react";
import Image from "next/image";
import Link from "next/link";
import { darkTextureStyle } from "@/lib/texture";

// Placeholder stats — swap for real numbers when available
const STATS = [
  { label: "Placements Made", value: "100+" },
  { label: "Partner Institutions", value: "4+" },
  { label: "Avg. Time to Hire", value: "18 Days" },
  { label: "Candidate Database", value: "25,000+" },
];

// Gold-toned gradient placeholders for the trust-row avatars — no real photos needed
const AVATAR_GRADIENTS = [
  "from-gold to-gold-light",
  "from-gold-light to-gold",
  "from-gold to-[#C79A3E]",
  "from-[#C79A3E] to-gold",
];

export default function Hero() {
  return (
    <section className="w-full">

      {/* Full-bleed hero — near-full-viewport, clamped so it can't get
          excessive on very short or very tall/ultrawide screens. Desktop
          eased back from 85vh to 80vh (and the min/max clamps scaled with
          it) as extra headroom margin on top of the object-position fix
          below, per the fallback plan. */}
      <div className="relative w-full h-[75vh] min-h-[600px] md:h-[80vh] md:min-h-[700px] md:max-h-[850px] overflow-hidden">

        {/* Background photo. Horizontal unchanged: subject ~55-81% of the
            width, reception desk from ~83% to the right edge, 72%/75%
            (desktop/mobile) still balances both.
            Vertical corrected from 24% down to 10% at the desktop tier —
            under object-fit:cover, a LOWER Y value is what protects the top
            of the image (0% pins the image's top edge to the container's
            top, cropping the bottom instead; 100% does the reverse). 24%
            was still cropping into his hair, so this moves further toward
            0% rather than away from it. Since the crop is one horizontal
            line across the full image, this uncovers the ceiling
            lights/partitions on the left at the same time as his head.
            Mobile's vertical value is a no-op regardless of number — at
            mobile's narrow/short aspect, object-fit:cover crops the sides
            (width), not the top/bottom (height overflow doesn't happen
            there), so it's left at 20% unchanged. */}
        <Image
          src="/hero/hero-wide.webp"
          alt="CareerPlanet recruitment professional"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_20%] md:object-[72%_10%]"
        />

        {/* Dark gradient overlay, left-to-right, for text readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(43,17,24,0.94) 0%, rgba(43,17,24,0.82) 30%, rgba(43,17,24,0.35) 58%, rgba(43,17,24,0.08) 78%, transparent 100%)",
          }}
        />
        {/* Extra flat wash on mobile only — a safety net for text contrast,
            since the tighter mobile crop shows a different slice of the
            image than the desktop crop the gradient stops were tuned for. */}
        <div className="absolute inset-0 pointer-events-none bg-maroon-dark/15 md:hidden" />

        {/* Dark-tuned texture (site-wide texture's multiply blend barely
            reaches this dark a background — see src/lib/texture.ts) */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={darkTextureStyle} />

        {/* Content — top padding excludes the fixed glass nav's own height
            (~76px) plus a little breathing room from the flex-centering
            calculation below, so the text centers in the space *below* the
            nav rather than the box's full height. That's a function of the
            nav's height, not the hero's, so it stays a constant across
            breakpoints instead of scaling up with the taller box — scaling
            it further would push the content lower than true center. */}
        <div className="relative z-10 h-full flex items-center px-6 md:px-16 pt-24">
          <div className="max-w-[560px]">

            {/* 1. Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
                Insurance &amp; NBFC recruitment
              </span>
            </div>

            {/* 2. Headline */}
            <h1 className="text-[28px] md:text-[36px] lg:text-[44px] font-black text-white mb-5 leading-[1.06] tracking-tight">
              Specialized recruitment for the <span className="text-gold">financial</span> sector
            </h1>

            {/* 3. Subhead */}
            <p className="text-[15px] md:text-lg text-white/75 mb-8 max-w-[400px] font-light leading-relaxed">
              Connecting finance professionals with leading insurance
              companies and NBFCs across India.
            </p>

            {/* 4. CTA row */}
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/companies"
                className="px-8 py-3.5 rounded-[14px] bg-gold text-maroon-dark font-medium text-sm text-center whitespace-nowrap shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] hover:bg-gold-light transition-colors"
              >
                Hire talent
              </Link>

              <Link
                href="/jobs"
                className="text-sm font-semibold text-white border-b-2 pb-1 hover:border-white transition-colors whitespace-nowrap"
                style={{ borderColor: "rgba(255,255,255,0.4)" }}
              >
                Browse roles →
              </Link>
            </div>

            {/* 5. Trust row */}
            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
              <div className="flex -space-x-3 shrink-0">
                {AVATAR_GRADIENTS.map((gradient, i) => (
                  <div
                    key={i}
                    className={`w-9 h-9 rounded-full border-2 border-white/30 bg-gradient-to-br ${gradient}`}
                  />
                ))}
              </div>
              <p className="text-xs text-white/65 leading-snug">
                <span className="text-gold font-bold">4 institutions</span> trust us with their hiring
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Stat band — unchanged, just re-wrapped now that the hero above it is full-bleed */}
      <div className="max-w-[1600px] mx-auto px-4 pt-8 pb-10">
        <div className="rounded-[14px] overflow-hidden bg-maroon/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="group relative bg-[#FCF6EA] px-5 py-6 text-center md:text-left overflow-hidden"
              >
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold to-maroon opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-2xl md:text-3xl font-bold text-maroon">{stat.value}</p>
                <p className="text-xs md:text-sm text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
