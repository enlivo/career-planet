"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Candidate-facing "stand out" moment — sits between the jobs/opportunities
// section and the closing CTA/footer on the homepage.
export default function StandOut() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Fade/slide-up on scroll. No animation library is actually wired up in
  // this project yet (the "animate-in"/"fade-in" classes used elsewhere
  // reference a Tailwind plugin that isn't installed, and Framer Motion
  // isn't a dependency), so this uses a small dependency-free
  // IntersectionObserver + CSS transition to get the same effect.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[400px] md:h-[560px] overflow-hidden"
    >
      {/* Background image — glowing figure sits right-of-center in the source image */}
      <Image
        src="/stand-out.webp"
        alt="A candidate standing out from the crowd"
        fill
        sizes="100vw"
        className="object-cover object-[78%_center] md:object-[68%_center]"
      />

      {/* Dark overlay gradient: strong on the left for text contrast, fading out on the right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(43,17,24,0.85), rgba(43,17,24,0.25))",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-6 md:px-16">
        <div
          className={`max-w-[480px] transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="block text-[11px] font-bold uppercase tracking-[0.3em] text-gold mb-4">
            For candidates
          </span>

          <h2 className="text-[28px] md:text-[40px] font-bold text-white leading-[1.15] tracking-tight mb-4">
            Hundreds apply. One gets the offer.
          </h2>

          <p className="text-[15px] md:text-base text-gold-light/85 font-normal leading-relaxed mb-8">
            We look past the resume for the one who&apos;s actually right for
            the role — and put them in front of the companies who need them.
          </p>

          <Link
            href="/jobs"
            className="inline-block bg-gold text-maroon font-semibold text-sm px-8 py-3.5 rounded-[14px] hover:bg-gold-light transition-colors"
          >
            Browse open roles
          </Link>
        </div>
      </div>
    </section>
  );
}
