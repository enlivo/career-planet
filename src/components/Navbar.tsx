"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/jobs", label: "Find Jobs" },
  { href: "/companies", label: "For Companies" },
  { href: "/about", label: "About" },
];

// "/" only counts as active on an exact match (otherwise it'd match every
// route, since every path "starts with" /). Everything else matches its own
// path or a sub-route of it (e.g. "/jobs/123"). Shared by desktop and mobile
// so the two can't drift out of sync with each other.
function isLinkActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Consistent on-brand focus ring for every nav link/button: no ring for
// mouse clicks, a gold ring (not the browser-default blue) for keyboard focus.
const FOCUS_RING =
  "outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold rounded-sm";

// The nav's own approximate height, subtracted from the hero's height so
// the nav turns solid right as the hero image scrolls out from behind it
// rather than exactly at the pixel boundary.
const NAV_HEIGHT = 76;

// Mirrors the homepage hero's h-[75vh] min-h-[600px] / md:h-[80vh]
// min-h-[700px] max-h-[850px] — the hero is viewport-relative now, so this
// computes the same value from the live viewport instead of a fixed guess.
function getHeroHeight() {
  if (window.innerWidth < 768) {
    return Math.max(window.innerHeight * 0.75, 600);
  }
  return Math.min(Math.max(window.innerHeight * 0.8, 700), 850);
}

export default function Navbar() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Tracks scroll position, only relevant while on the homepage.
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    // Off the homepage there's no hero to scroll past — isPastHero below
    // already accounts for that from isHomepage directly, so there's
    // nothing for this effect to subscribe to.
    if (!isHomepage) return;

    const onScroll = () => {
      setScrolledPastHero(window.scrollY > getHeroHeight() - NAV_HEIGHT);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHomepage]);

  // Only the homepage has a hero to float over — everywhere else the nav
  // is solid immediately, no scroll dependency needed.
  const isPastHero = !isHomepage || scrolledPastHero;
  const isGlass = !isPastHero;

  const logoTextClass = isGlass ? "text-white" : "text-maroon";
  const inactiveLinkClass = isGlass
    ? "text-white hover:text-white/80"
    : "text-gray-500 hover:text-maroon";
  const activeLinkClass = isGlass
    ? "text-gold hover:text-gold-light"
    : "text-maroon hover:text-maroon-dark";
  const hamburgerClass = isGlass ? "text-white" : "text-maroon";

  return (
    // Fragment, not a single wrapping element: the mobile menu overlay below
    // must be a SIBLING of <header>, not a child of it. <header> carries a
    // backdrop-filter when glass, and any element with an active filter/
    // backdrop-filter becomes a new containing block for fixed-position
    // descendants — a fixed child would then size itself against the
    // header's own ~76px box instead of the viewport, instead of covering
    // the full screen. That was the actual bug: the overlay wasn't really
    // full-screen, so hero content outside its (wrongly small) box stayed
    // visible and clickable underneath it.
    <>
    <header
      className="fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color] duration-300"
      style={
        isGlass
          ? {
              background: "rgba(43,17,24,0.55)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderColor: "rgba(255,255,255,0.12)",
            }
          : {
              background: "#ffffff",
              borderColor: "rgba(0,0,0,0.06)",
            }
      }
    >
      <nav className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

        {/* 1. Left: Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className={FOCUS_RING}>
             <img src="/logo/careerplanet-logo.png" alt="CareerPlanet Logo" className="h-10 w-auto object-contain" />
          </Link>
          <Link
            href="/"
            className={`text-xl font-medium tracking-tighter transition-colors duration-300 ${logoTextClass} ${FOCUS_RING}`}
          >
            CareerPlanet
          </Link>
        </div>

        {/* 2. Center: Desktop Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href, pathname);
            return active ? (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] font-semibold border-b-2 border-gold pb-0.5 transition-colors duration-300 ${activeLinkClass} ${FOCUS_RING}`}
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] font-medium transition-colors duration-300 ${inactiveLinkClass} ${FOCUS_RING}`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* 3. Right: Desktop 'Contact Us' Button — gold/maroon contrasts well on both states, no change needed */}
        <Link
          href="/contact"
          className={`hidden md:block bg-maroon hover:bg-maroon-dark text-gold text-sm font-medium py-3.5 px-8 rounded-[16px] transition-colors ${FOCUS_RING}`}
        >
          Contact Us
        </Link>

        {/* Mobile Hamburger Button */}
        <button
            className={`md:hidden p-2 transition-colors duration-300 ${hamburgerClass} ${FOCUS_RING}`}
            onClick={() => setIsMenuOpen(true)}
        >
            <Menu className="w-6 h-6" />
        </button>

      </nav>
    </header>

      {/* Mobile Menu Overlay — a sibling of <header>, not a child (see the
          comment above the Fragment for why that matters). Solid opaque
          white — dark maroon/ink text is what's used inside it, so white is
          the correct pairing here, not the desktop nav's dark glass; no
          backdrop-filter or transparency at all, unlike the header above.
          Covers the full viewport (fixed inset-0) at z-[60], above the
          header's z-50, and being fully opaque it naturally blocks all
          clicks/taps to the hero content behind it — nothing further is
          needed for that. */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col p-6 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                    <img src="/logo/careerplanet-logo.png" alt="CareerPlanet Logo" className="h-8 w-auto object-contain" />
                    <span className="text-lg font-medium text-maroon tracking-tighter">CareerPlanet</span>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className={`p-2 bg-gray-100 rounded-full ${FOCUS_RING}`}>
                    <X className="w-5 h-5 text-maroon" />
                </button>
            </div>

            <div className="flex flex-col gap-6 text-2xl font-medium text-ink">
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(link.href, pathname);
                  return active ? (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`border-b-2 border-gold pb-4 text-maroon font-semibold ${FOCUS_RING}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`border-b border-gray-100 pb-4 ${FOCUS_RING}`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-gold bg-maroon px-6 py-4 rounded-2xl text-center mt-4 ${FOCUS_RING}`}
                >
                  Contact Us
                </Link>
            </div>
        </div>
      )}
    </>
  );
}
