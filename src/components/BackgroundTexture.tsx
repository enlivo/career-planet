import { LIGHT_TEXTURE_STYLE } from "@/lib/texture";

// Single site-wide texture layer — rendered once in the root layout
// (src/app/layout.tsx) so every route inherits it automatically with no
// per-page code. Fixed + pointer-events:none so it never scrolls or
// intercepts clicks; sits above ordinary page content (z-40) but below the
// nav (z-50) so the nav itself stays crisp. See src/lib/texture.ts for why
// this specific layer (multiply blend) is tuned for light/cream sections,
// with a separate variant living inside Hero/CTASection for the dark ones.
export default function BackgroundTexture() {
  return <div aria-hidden="true" className="fixed inset-0 z-40 pointer-events-none" style={LIGHT_TEXTURE_STYLE} />;
}
