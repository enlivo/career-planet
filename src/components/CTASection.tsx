import React from "react";
import Link from "next/link";
import { darkTextureStyle } from "@/lib/texture";

export default function CTAFooterCombined() {
  return (
    <section className="w-full bg-white px-2 md:px-4 pb-4 pt-10">

      {/* MASTER CONTAINER: Maroon brand block, gold accents */}
      <div className="relative max-w-[1600px] mx-auto bg-maroon rounded-[48px] md:rounded-[64px] overflow-hidden flex flex-col shadow-2xl shadow-maroon/20">

        {/* Dark-tuned texture for this bg-maroon zone (site-wide texture's
            multiply blend barely reaches this dark a background — see
            src/lib/texture.ts). The nested bg-maroon-dark card below is a
            separate opaque layer, so it gets its own copy further down. */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={darkTextureStyle} />

        {/* =========================================================================
            PART 1: THE CTA SECTION (Top Half)
           ========================================================================= */}
        <div className="relative z-10 w-full py-10 md:py-14 px-6 text-center">

          {/* Label */}
          <div className="flex items-center justify-center gap-4 mb-4 opacity-90">
             <div className="h-[1px] w-8 bg-gold/40"></div>
             <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-light">
               Take The Leap
             </span>
             <div className="h-[1px] w-8 bg-gold/40"></div>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-6xl lg:text-[72px] font-medium text-white mb-5 leading-[1.05] tracking-tighter max-w-4xl mx-auto">
            Ready to hire top talent or <br className="hidden md:block" />
            <span className="text-gold">find your next role?</span>
          </h2>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
            {/* Primary Action: Gold Pill (inverted on maroon bg) */}
            <Link
              href="/companies"
              className="group px-10 py-5 rounded-full bg-gold text-maroon font-bold text-sm tracking-wide transition-all duration-300 hover:bg-gold-light hover:shadow-[0_10px_30px_rgba(237,201,107,0.25)] hover:-translate-y-1 min-w-[200px]"
            >
              Hire With Us
            </Link>

            {/* Secondary Action: Gold Outline */}
            <Link
              href="/about"
              className="group px-10 py-5 rounded-full border border-gold/60 text-gold font-bold text-sm tracking-wide transition-all duration-300 hover:bg-gold hover:text-maroon min-w-[200px]"
            >
              About Us
            </Link>
          </div>
        </div>

        {/* =========================================================================
            PART 2: THE FOOTER SECTION (Nested Maroon-Dark Card)
            Border-top on this wrapper reads as a seam against Part 1 above,
            so the two halves don't blur into one continuous block.
           ========================================================================= */}
        <div className="relative z-10 px-2 md:px-4 pb-2 md:pb-4 pt-4 border-t border-white/10">
          <div className="relative bg-maroon-dark rounded-[40px] p-8 md:p-12 text-white overflow-hidden">

            {/* Own copy of the dark texture — this card is a separate
                opaque bg-maroon-dark layer sitting on top of the outer
                bg-maroon block's texture above, which would otherwise be
                fully hidden behind it. */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={darkTextureStyle} />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

              {/* Left Column: Brand */}
              <div className="lg:col-span-5">
                <h3 className="text-3xl font-bold tracking-tight mb-2 text-gold">Career Planet.</h3>
                <p className="text-white/70 text-base max-w-sm">
                  Connecting elite financial institutions with visionary talent across India.
                </p>
              </div>

              {/* Right Column: Links Grid — every link points to a real page.
                  "For Candidates" only has one genuine destination today
                  (no blog/resources/register page exists yet), so it stays
                  a single link rather than being padded out. */}
              <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">

                {/* Column 1 */}
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-gold">For Companies</h4>
                  <ul className="space-y-3 text-sm text-white/70">
                    <li><Link href="/companies" className="hover:text-gold transition-colors">Hire Talent</Link></li>
                    <li><Link href="/companies#services" className="hover:text-gold transition-colors">Our Process</Link></li>
                  </ul>
                </div>

                {/* Column 2 */}
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-gold">For Candidates</h4>
                  <ul className="space-y-3 text-sm text-white/70">
                    <li><Link href="/jobs" className="hover:text-gold transition-colors">Find Jobs</Link></li>
                  </ul>
                </div>

                {/* Column 3 */}
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-gold">Company</h4>
                  <ul className="space-y-3 text-sm text-white/70">
                    <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
                    <li><Link href="/about#leadership" className="hover:text-gold transition-colors">Our Team</Link></li>
                    <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
                  </ul>
                </div>

              </div>
            </div>

            {/* Bottom Bar: Newsletter + Copyright, combined into one compact row */}
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
              <form className="flex items-center gap-3 w-full md:w-auto">
                <p className="text-xs font-semibold text-gold-light whitespace-nowrap">
                  Get market insights weekly.
                </p>
                <div className="flex gap-2 flex-1 md:flex-none">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full md:w-56 px-4 py-2 bg-white/10 rounded-full text-xs text-white outline-none focus:ring-2 focus:ring-gold/40 transition-all placeholder:text-white/40"
                  />
                  <button className="px-5 py-2 bg-gold text-maroon rounded-full text-xs font-bold hover:bg-gold-light transition-colors whitespace-nowrap">
                    Submit
                  </button>
                </div>
              </form>
              <span className="text-xs text-white/50 whitespace-nowrap">© 2026 Career Planet. All rights reserved.</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
