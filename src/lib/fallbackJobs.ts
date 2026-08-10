// TEMPORARY static fallback listings — rendered by JobsContent.tsx and
// CurrentOpportunities.tsx only when the real /api/jobs response comes
// back empty or fails (e.g. a fresh/empty Job table), so those pages
// aren't blank. No Supabase/database involved — these are plain hardcoded
// objects, not backed by any row.
//
// Negative ids + isStaticFallback:true keep them clearly distinguishable
// from real jobs and let both components route "Apply" to a mailto
// fallback instead of the real applyForJob flow, which would otherwise
// try to write an Application row against a jobId that doesn't exist.
//
// Delete this file (and its imports in the two components above) once the
// real Job table reliably has genuine listings.

export interface FallbackJob {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  experience: string;
  tags: string[];
  description: string;
  logoUrl?: string;
  active: boolean;
  posted: string;
  createdAt: string;
  isStaticFallback: true;
}

export const FALLBACK_JOBS: FallbackJob[] = [
  // TEMPORARY static fallback — not backed by a real Job row (id: -1)
  {
    id: -1,
    title: "Insurance Sales Manager",
    company: "Leading Life Insurance Company",
    location: "Bangalore, India",
    type: "Full-time",
    experience: "3-5 years",
    salary: "₹6,00,000 - ₹9,00,000 per annum",
    tags: ["BFSI", "Client Relationships"],
    description:
      "We're looking for a results-driven Insurance Sales Manager to drive new business acquisition and manage client relationships in the life insurance sector.\n\nRequirements:\n- 3+ years of experience in insurance sales or a related BFSI role\n- Strong track record of meeting or exceeding sales targets\n- Excellent communication and relationship-building skills\n- Bachelor's degree in Business, Finance, or a related field",
    active: true,
    posted: "Just now",
    createdAt: "2026-08-01T00:00:00.000Z",
    isStaticFallback: true,
  },
  // TEMPORARY static fallback — not backed by a real Job row (id: -2)
  {
    id: -2,
    title: "Branch Manager",
    company: "Leading Life Insurance Company",
    location: "Bangalore, India",
    type: "Full-time",
    experience: "5-8 years",
    salary: "₹9,00,000 - ₹14,00,000 per annum",
    tags: ["BFSI", "Leadership"],
    description:
      "We're looking for an experienced Branch Manager to lead day-to-day operations, drive business growth, and manage a team of sales and support staff at one of our partner branches in the insurance sector.\n\nRequirements:\n- 5+ years of experience in branch operations or team management, preferably in BFSI/insurance\n- Proven leadership and team-building skills\n- Strong understanding of sales targets, compliance, and branch P&L\n- Bachelor's degree required; MBA preferred",
    active: true,
    posted: "Just now",
    createdAt: "2026-08-01T00:00:00.000Z",
    isStaticFallback: true,
  },
];
