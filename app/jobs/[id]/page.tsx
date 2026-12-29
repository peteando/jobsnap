// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { desc, eq } from "drizzle-orm";

// import { db } from "@/db";
// import { jobs } from "@/db/jobs";
// import { coverLetters } from "@/db/coverLetters";

// import MatchAnalysis from "./MatchAnalysis";
// import CoverLetterGenerator from "../../components/cover-letter-generator";

// function DetailList({
//   items,
//   emptyMessage,
// }: {
//   items: string[] | null | undefined;
//   emptyMessage: string;
// }) {
//   if (!items || items.length === 0) {
//     return <p className="mt-4 text-gray-500">{emptyMessage}</p>;
//   }

//   return (
//     <ul className="mt-4 space-y-3">
//       {items.map((item, index) => (
//         <li key={`${item}-${index}`} className="flex gap-3 text-gray-700">
//           <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500" />

//           <span className="leading-7">{item}</span>
//         </li>
//       ))}
//     </ul>
//   );
// }

// function SkillList({
//   skills,
//   emptyMessage,
// }: {
//   skills: string[] | null | undefined;
//   emptyMessage: string;
// }) {
//   if (!skills || skills.length === 0) {
//     return <p className="mt-4 text-gray-500">{emptyMessage}</p>;
//   }

//   return (
//     <div className="mt-4 flex flex-wrap gap-2">
//       {skills.map((skill, index) => (
//         <span
//           key={`${skill}-${index}`}
//           className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
//         >
//           {skill}
//         </span>
//       ))}
//     </div>
//   );
// }

// export default async function JobPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;

//   const jobId = Number(id);

//   if (!Number.isInteger(jobId) || jobId <= 0) {
//     notFound();
//   }

//   const [job] = await db
//     .select()
//     .from(jobs)
//     .where(eq(jobs.id, jobId))
//     .limit(1);

//   if (!job) {
//     notFound();
//   }

//   const [existingCoverLetter] = await db
//     .select()
//     .from(coverLetters)
//     .where(eq(coverLetters.jobId, jobId))
//     .orderBy(desc(coverLetters.updatedAt))
//     .limit(1);

//   const initialCoverLetter = existingCoverLetter
//     ? {
//         id: existingCoverLetter.id,
//         jobId: existingCoverLetter.jobId,
//         resumeId: existingCoverLetter.resumeId,
//         content: existingCoverLetter.content,
//         tone: existingCoverLetter.tone,
//         createdAt: existingCoverLetter.createdAt.toISOString(),
//         updatedAt: existingCoverLetter.updatedAt.toISOString(),
//       }
//     : null;

//   return (
//     <main className="min-h-screen bg-gray-100 py-12">
//       <div className="mx-auto max-w-6xl px-6">
//         <Link
//           href="/dashboard"
//           className="text-sm font-medium text-blue-600 hover:text-blue-700"
//         >
//           ← Back to jobs
//         </Link>

//         <section className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
//           <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">
//                 {job.title}
//               </h1>

//               <p className="mt-2 text-lg text-gray-600">
//                 {job.company || "Company not provided"}
//               </p>

//               <p className="mt-1 text-gray-500">
//                 {job.location || "Location not provided"}
//               </p>
//             </div>

//             <span className="w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-medium capitalize text-blue-700">
//               {job.status || "Saved"}
//             </span>
//           </div>

//           <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
//             <div className="rounded-xl bg-gray-50 p-4">
//               <p className="text-sm text-gray-500">Salary</p>

//               <p className="mt-1 font-semibold text-gray-900">
//                 {job.salary || "Not provided"}
//               </p>
//             </div>

//             <div className="rounded-xl bg-gray-50 p-4">
//               <p className="text-sm text-gray-500">Employment type</p>

//               <p className="mt-1 font-semibold text-gray-900">
//                 {job.employmentType || "Not provided"}
//               </p>
//             </div>

//             <div className="rounded-xl bg-gray-50 p-4">
//               <p className="text-sm text-gray-500">Seniority level</p>

//               <p className="mt-1 font-semibold text-gray-900">
//                 {job.seniorityLevel || "Not provided"}
//               </p>
//             </div>

//             <div className="rounded-xl bg-gray-50 p-4">
//               <p className="text-sm text-gray-500">Status</p>

//               <p className="mt-1 font-semibold capitalize text-gray-900">
//                 {job.status || "Saved"}
//               </p>
//             </div>

//             <div className="rounded-xl bg-gray-50 p-4">
//               <p className="text-sm text-gray-500">Saved</p>

//               <p className="mt-1 font-semibold text-gray-900">
//                 {job.createdAt
//                   ? new Date(job.createdAt).toLocaleDateString("en-AU")
//                   : "Unknown"}
//               </p>
//             </div>
//           </div>
//         </section>

//         <section className="mt-8 grid gap-8 lg:grid-cols-3">
//           <div className="space-y-8 lg:col-span-2">
//             <section className="rounded-2xl bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-bold text-gray-900">
//                 Full Job Description
//               </h2>

//               <p className="mt-4 whitespace-pre-wrap leading-7 text-gray-700">
//                 {job.description || "No job description was saved."}
//               </p>
//             </section>

//             <section className="rounded-2xl bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-bold text-gray-900">
//                 Responsibilities
//               </h2>

//               <DetailList
//                 items={job.responsibilities}
//                 emptyMessage="No responsibilities were extracted."
//               />
//             </section>

//             <section className="rounded-2xl bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-bold text-gray-900">
//                 Qualifications
//               </h2>

//               <DetailList
//                 items={job.qualifications}
//                 emptyMessage="No qualifications were extracted."
//               />
//             </section>

//             <CoverLetterGenerator
//               jobId={job.id}
//               initialCoverLetter={initialCoverLetter}
//             />

//             <section className="rounded-2xl bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-bold text-gray-900">My Notes</h2>

//               <p className="mt-2 text-sm text-gray-500">
//                 Notes saving can be added after the main job and matching flow
//                 works.
//               </p>

//               <textarea
//                 placeholder="Add notes about this job..."
//                 className="mt-4 min-h-[180px] w-full rounded-xl border border-gray-200 p-4 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
//               />
//             </section>
//           </div>

//           <aside className="space-y-8">
//             <section className="rounded-2xl bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-bold text-gray-900">
//                 Required Skills
//               </h2>

//               <SkillList
//                 skills={job.requiredSkills}
//                 emptyMessage="No required skills were extracted."
//               />
//             </section>

//             <section className="rounded-2xl bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-bold text-gray-900">
//                 Preferred Skills
//               </h2>

//               <SkillList
//                 skills={job.preferredSkills}
//                 emptyMessage="No preferred skills were extracted."
//               />
//             </section>

//             <MatchAnalysis jobId={job.id} />

//             <section className="rounded-2xl bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-bold text-gray-900">Actions</h2>

//               <div className="mt-4 space-y-3">
//                 <button
//                   type="button"
//                   className="w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-800 transition hover:bg-gray-50"
//                 >
//                   Update Status
//                 </button>

//                 <button
//                   type="button"
//                   className="w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-800 transition hover:bg-gray-50"
//                 >
//                   Create Interview Prep
//                 </button>
//               </div>
//             </section>
//           </aside>
//         </section>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  WalletCards,
  CalendarDays,
  Layers,
  FileText,
  ListChecks,
  GraduationCap,
  NotebookPen,
  Tags,
  SlidersHorizontal,
} from "lucide-react";

import { db } from "@/db";
import { jobs } from "@/db/jobs";
import { coverLetters } from "@/db/coverLetters";

import MatchAnalysis from "./MatchAnalysis";
import CoverLetterGenerator from "../../components/cover-letter-generator";

const panelClass =
  "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8";

const headingClass =
  "flex items-center gap-3 text-xl font-semibold tracking-tight text-slate-900";

const headingIconClass = "h-5 w-5 shrink-0 text-violet-600";

const statusStyles: Record<string, string> = {
  saved: "border-slate-200 bg-slate-100 text-slate-700",
  applied: "border-blue-200 bg-blue-50 text-blue-700",
  interview: "border-amber-200 bg-amber-50 text-amber-800",
  offer: "border-emerald-200 bg-emerald-50 text-emerald-700",
  rejected: "border-rose-200 bg-rose-50 text-rose-700",
};

function DetailList({
  items,
  emptyMessage,
}: {
  items: string[] | null | undefined;
  emptyMessage: string;
}) {
  if (!items || items.length === 0) {
    return <p className="mt-4 text-slate-500">{emptyMessage}</p>;
  }

  return (
    <ul className="mt-5 space-y-3">
      {items.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className="flex gap-3 text-slate-600"
        >
          <span
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
            aria-hidden="true"
          />
          <span className="min-w-0 break-words leading-7">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SkillList({
  skills,
  emptyMessage,
}: {
  skills: string[] | null | undefined;
  emptyMessage: string;
}) {
  if (!skills || skills.length === 0) {
    return <p className="mt-4 text-slate-500">{emptyMessage}</p>;
  }

  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <span
          key={`${skill}-${index}`}
          className="max-w-full break-words rounded-lg border border-violet-100 bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-700"
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const jobId = Number(id);

  if (!Number.isInteger(jobId) || jobId <= 0) {
    notFound();
  }

  const [job] = await db
    .select()
    .from(jobs)
    .where(eq(jobs.id, jobId))
    .limit(1);

  if (!job) {
    notFound();
  }

  const [existingCoverLetter] = await db
    .select()
    .from(coverLetters)
    .where(eq(coverLetters.jobId, jobId))
    .orderBy(desc(coverLetters.updatedAt))
    .limit(1);

  const initialCoverLetter = existingCoverLetter
    ? {
        id: existingCoverLetter.id,
        jobId: existingCoverLetter.jobId,
        resumeId: existingCoverLetter.resumeId,
        content: existingCoverLetter.content,
        tone: existingCoverLetter.tone,
        createdAt: existingCoverLetter.createdAt.toISOString(),
        updatedAt: existingCoverLetter.updatedAt.toISOString(),
      }
    : null;

  const statusClass =
    statusStyles[(job.status || "Saved").toLowerCase()] ??
    "border-violet-200 bg-violet-50 text-violet-700";

  return (
    <main className="min-h-screen bg-slate-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-slate-600 transition hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-4"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to jobs
        </Link>

        {/* Job header */}
        <section className={`mt-6 ${panelClass}`}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 sm:h-20 sm:w-20">
                <BriefcaseBusiness
                  className="h-7 w-7 sm:h-9 sm:w-9"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <p className="break-words text-sm font-medium text-slate-500 sm:text-base">
                  {job.company || "Company not provided"}
                </p>

                <h1 className="mt-1 break-words text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  {job.title}
                </h1>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
                  <span className="flex min-w-0 items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span className="break-words">
                      {job.location || "Location not provided"}
                    </span>
                  </span>

                  <span className="flex min-w-0 items-start gap-2">
                    <WalletCards
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span className="break-words font-medium text-slate-800">
                      {job.salary || "Not provided"}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <span
              className={`inline-flex w-fit shrink-0 items-center rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${statusClass}`}
            >
              <span
                className="mr-2 h-1.5 w-1.5 rounded-full bg-current"
                aria-hidden="true"
              />
              {job.status || "Saved"}
            </span>
          </div>

          <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
              <BriefcaseBusiness
                className="mt-0.5 h-5 w-5 shrink-0 text-violet-500"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Employment type
                </p>
                <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                  {job.employmentType || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
              <Layers
                className="mt-0.5 h-5 w-5 shrink-0 text-violet-500"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Seniority level
                </p>
                <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                  {job.seniorityLevel || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
              <CalendarDays
                className="mt-0.5 h-5 w-5 shrink-0 text-violet-500"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Saved
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {job.createdAt
                    ? new Date(job.createdAt).toLocaleDateString("en-AU")
                    : "Unknown"}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="min-w-0 space-y-6 lg:col-span-2">
            <section className={panelClass}>
              <h2 className={headingClass}>
                <FileText
                  className={headingIconClass}
                  aria-hidden="true"
                />
                Full Job Description
              </h2>

              <p className="mt-5 whitespace-pre-wrap break-words border-t border-slate-100 pt-5 leading-7 text-slate-600">
                {job.description || "No job description was saved."}
              </p>
            </section>

            <section className={panelClass}>
              <h2 className={headingClass}>
                <ListChecks
                  className={headingIconClass}
                  aria-hidden="true"
                />
                Responsibilities
              </h2>

              <DetailList
                items={job.responsibilities}
                emptyMessage="No responsibilities were extracted."
              />
            </section>

            <section className={panelClass}>
              <h2 className={headingClass}>
                <GraduationCap
                  className={headingIconClass}
                  aria-hidden="true"
                />
                Qualifications
              </h2>

              <DetailList
                items={job.qualifications}
                emptyMessage="No qualifications were extracted."
              />
            </section>

            <CoverLetterGenerator
              jobId={job.id}
              initialCoverLetter={initialCoverLetter}
            />

            <section className={panelClass}>
              <h2 className={headingClass}>
                <NotebookPen
                  className={headingIconClass}
                  aria-hidden="true"
                />
                My Notes
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Notes saving can be added after the main job and matching
                flow works.
              </p>

              <textarea
                aria-label="Notes about this job"
                placeholder="Add notes about this job..."
                className="mt-5 min-h-[180px] w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-500/20"
              />
            </section>
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-6">
            <section className={panelClass}>
              <h2 className={headingClass}>
                <Tags
                  className={headingIconClass}
                  aria-hidden="true"
                />
                Required Skills
              </h2>

              <SkillList
                skills={job.requiredSkills}
                emptyMessage="No required skills were extracted."
              />
            </section>

            <section className={panelClass}>
              <h2 className={headingClass}>
                <Tags
                  className={headingIconClass}
                  aria-hidden="true"
                />
                Preferred Skills
              </h2>

              <SkillList
                skills={job.preferredSkills}
                emptyMessage="No preferred skills were extracted."
              />
            </section>

            <MatchAnalysis jobId={job.id} />

            <section className={panelClass}>
              <h2 className={headingClass}>
                <SlidersHorizontal
                  className={headingIconClass}
                  aria-hidden="true"
                />
                Actions
              </h2>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  className="w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
                >
                  Update Status
                </button>

                <button
                  type="button"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
                >
                  Create Interview Prep
                </button>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}