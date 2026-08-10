// Inserts ONE placeholder job listing so /jobs and the homepage's "Latest
// Job Openings" section aren't empty.
//
// THIS IS SAMPLE DATA, NOT A REAL LISTING. The Job model (prisma/schema.prisma)
// has no is_sample/draft/internal-note field, so nothing marks this row as
// fake at the data layer — delete it (or replace it with a real listing)
// before real applicants can find it.
//
// Run with: npx tsx scripts/seed-sample-job.ts
// (requires DATABASE_URL to be set in your environment, same as the app)

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const SAMPLE_JOB = {
  title: "Insurance Sales Manager",
  company: "Leading Life Insurance Company",
  location: "Bangalore, India",
  type: "Full-time",
  experience: "3-5 years",
  salary: "₹6,00,000 - ₹9,00,000 per annum",
  tags: ["BFSI", "Client Relationships"],
  description: `We're looking for a results-driven Insurance Sales Manager to drive new business acquisition and manage client relationships in the life insurance sector.

Requirements:
- 3+ years of experience in insurance sales or a related BFSI role
- Strong track record of meeting or exceeding sales targets
- Excellent communication and relationship-building skills
- Bachelor's degree in Business, Finance, or a related field`,
};

async function main() {
  const existing = await prisma.job.findFirst({
    where: { title: SAMPLE_JOB.title, company: SAMPLE_JOB.company },
  });

  if (existing) {
    console.log(`Sample job already exists (id ${existing.id}) — skipping insert.`);
    return;
  }

  const job = await prisma.job.create({
    data: {
      ...SAMPLE_JOB,
      posted: "Just now",
      active: true,
      applicants: 0,
    },
  });

  console.log(`Inserted sample job — id ${job.id}: "${job.title}" at ${job.company}`);
  console.log("Reminder: this is placeholder data. Delete or replace it before real traffic hits the site.");
}

main()
  .catch((e) => {
    console.error("Failed to seed sample job:", e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
