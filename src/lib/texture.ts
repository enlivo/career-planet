import type { CSSProperties } from "react";

// Site-wide luxury background texture — generated once here, consumed in
// exactly two places: the root layout (site-wide, light/cream sections)
// and, separately, inside Hero and the footer (CTASection) for a
// dark-tuned variant. See the comment on DARK_TEXTURE_NOISE for why a
// single blend mode can't serve both.

// Small (200x200) inline SVG fine-grain noise via feTurbulence, encoded as
// a data URI. `opacity` is baked into the SVG itself (not the CSS layer)
// so it can differ from the linen-line/glow layers that get combined with
// it in LIGHT_TEXTURE_STYLE below — a single CSS `opacity` on that div
// would scale all of them together.
function noiseDataUri(opacity: number) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>
    <filter id='grain'>
      <feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>
    </filter>
    <rect width='100%' height='100%' filter='url(#grain)' opacity='${opacity}'/>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// Light-section layer (used once, in the root layout): noise + diagonal
// maroon linen lines + two corner gold glows, combined as one background,
// blended with mix-blend-mode: multiply.
//
// Why multiply: multiply(base, blend) = base * blend. Against a white/cream
// base (~1.0), that reduces to the blend layer's own value — fully visible,
// exactly the "normal blend against light sections" the brief calls for.
// The same math is what makes this layer self-limiting on dark backgrounds:
// against maroon (base ~0.1–0.25), the product trends toward the base color
// regardless of the blend layer, so it fades out almost entirely — which is
// *why* the hero and footer need their own separate layer below rather than
// relying on this one to reach them.
export const LIGHT_TEXTURE_STYLE: CSSProperties = {
  backgroundImage: [
    noiseDataUri(0.08),
    "repeating-linear-gradient(45deg, rgba(92,26,43,0.025) 0px, rgba(92,26,43,0.025) 1px, transparent 1px, transparent 12px)",
    "radial-gradient(circle at 0% 0%, rgba(237,201,107,0.06) 0%, transparent 40%)",
    "radial-gradient(circle at 100% 100%, rgba(237,201,107,0.05) 0%, transparent 40%)",
  ].join(", "),
  backgroundRepeat: "repeat, repeat, no-repeat, no-repeat",
  backgroundSize: "200px 200px, auto, 100% 100%, 100% 100%",
  mixBlendMode: "multiply",
};

// Dark-section noise (used inside Hero and CTASection specifically): same
// generator, higher bake-in opacity since soft-light needs more source
// signal to read against a dark base than multiply does against a light
// one. No linen lines or glows here — those were tuned in maroon ink for
// visibility on cream, which would barely register maroon-on-maroon; the
// hero/footer already have their own gold accents doing that job.
//
// Why soft-light and not multiply: multiply(base, blend) collapses toward
// black on a dark base almost regardless of the blend layer (see above) —
// it would barely be visible on maroon. soft-light instead scales with the
// base's own darkness (2 * base * blend for base < 0.5), so it stays
// perceptible without blowing out or muddying the maroon the way a harsher
// mode like overlay can at the extremes.
export const DARK_TEXTURE_NOISE = noiseDataUri(0.14);

export const darkTextureStyle: CSSProperties = {
  backgroundImage: DARK_TEXTURE_NOISE,
  backgroundRepeat: "repeat",
  backgroundSize: "200px 200px",
  mixBlendMode: "soft-light",
};
