import JobCard from "./Jobcard";
import { db } from "@/db";
import { jobs } from "@/db/jobs";
import { matches } from "@/db/matches";
import { desc, eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export default async function Jobs() {
  // 1. Get authenticated user's Clerk ID

  const { userId } = await auth();

  // 2. Hide job cards if the user is signed out

  if (!userId) {
    return null;
  }

  // 3. Find the latest match analysis for each job

  const latestMatches = db
    .selectDistinctOn([matches.jobId], {
      jobId: matches.jobId,
      matchScore: matches.matchScore,
    })
    .from(matches)
    .orderBy(matches.jobId, desc(matches.updatedAt))
    .as("latest_matches");

  // 4. Retrieve only jobs belonging to the signed-in user

  const userJobs = await db
    .select({
      id: jobs.id,
      title: jobs.title,
      company: jobs.company,
      location: jobs.location,
      salary: jobs.salary,
      status: jobs.status,
      matchScore: latestMatches.matchScore,
    })
    .from(jobs)
    .leftJoin(
      latestMatches,
      eq(jobs.id, latestMatches.jobId),
    )
    .where(eq(jobs.userId, userId))
    .orderBy(desc(jobs.id));

  // 5. Display job cards

  return (
    <div className="max-w-7xl mx-auto mt-20 mb-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 px-4">
      {userJobs.map((job) => (
        <JobCard
          key={job.id}
          job={{
            id: String(job.id),
            title: job.title,
            company: job.company ?? "",
            location: job.location ?? "",
            salary: job.salary ?? "",
            status: job.status ?? "Saved",
            matchScore: job.matchScore ?? null,
          }}
        />
      ))}
    </div>
  );
}