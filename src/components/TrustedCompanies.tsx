import React from "react";

// Real logo files can be dropped in per company later — swap `logo: null`
// for a path and LogoItem below will render the <img> instead of the
// wordmark text, no markup restructuring needed.
const COMPANIES: { name: string; logo: string | null }[] = [
  { name: "Canara HSBC Life Insurance", logo: null },
  { name: "Aditya Birla Capital", logo: null },
  { name: "ICICI Prudential", logo: null },
  { name: "Future Generali", logo: null },
];

function LogoItem({ company }: { company: { name: string; logo: string | null } }) {
  return (
    <div className="flex items-center justify-center shrink-0 px-8 md:px-12">
      {company.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={company.logo} alt={company.name} className="h-8 md:h-9 w-auto object-contain" />
      ) : (
        <span className="whitespace-nowrap text-[15px] md:text-[17px] font-bold tracking-tight text-muted">
          {company.name}
        </span>
      )}
    </div>
  );
}

export default function TrustedCompanies() {
  // Duplicated once so the CSS translateX(-50%) loop has no visible seam —
  // by the time the first set has scrolled fully offscreen, the second
  // (identical) set is exactly back where the first one started.
  const track = [...COMPANIES, ...COMPANIES];

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1600px] mx-auto px-6 md:px-16">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-2 mb-8 md:mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
            Trusted by leading institutions
          </span>
        </div>

        {/* Static row — shown only when the visitor prefers reduced motion */}
        <div className="hidden motion-reduce:flex items-center justify-center flex-wrap gap-x-12 gap-y-6">
          {COMPANIES.map((company) => (
            <LogoItem key={company.name} company={company} />
          ))}
        </div>

        {/* Animated marquee — edge fade mask via CSS mask-image, paused on
            hover (.marquee-container:hover in globals.css), hidden entirely
            under prefers-reduced-motion in favor of the static row above */}
        <div
          className="marquee-container motion-reduce:hidden relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="marquee-track flex w-max">
            {track.map((company, i) => (
              <LogoItem key={`${company.name}-${i}`} company={company} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
